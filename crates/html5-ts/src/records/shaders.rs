//! Uniform storage records and shader-source factories. Never evaluate GLSL
//! expressions, combine appends or change effect tests or attribute order.
use super::*;
use indexed::exact;

/// The captured shader table sometimes reads a symbolic uniform name that
/// does not exist in the obfuscated GL table. Do not redirect it to one of
/// the numbered entries. This property lookup may genuinely return undefined.
pub(super) fn optional_uniform(value: &Expression<'_>) -> Option<String> {
    let Expression::ObjectExpression(row) = value else {
        return None;
    };
    let items = fields(row)?;
    let [
        ("id", id),
        ("name", name),
        ("type", Expression::StaticMemberExpression(m)),
    ] = items.as_slice()
    else {
        return None;
    };
    if m.property.name != "FLOAT" {
        return None;
    }
    let owner = ident(&m.object)?;
    Some(format!(
        "{{\n    id: {},\n    name: {},\n    type: ({owner} as typeof {owner} & {{ FLOAT?: {{ id: number }} }}).FLOAT\n}}",
        raw(id),
        raw(name)
    ))
}

fn typed_array<'a>(value: &Expression<'a>) -> Option<(&'a str, usize)> {
    let Expression::NewExpression(new) = value else {
        return None;
    };
    let ty = ident(&new.callee)?;
    let [size] = new.arguments.as_slice() else {
        return None;
    };
    let Expression::NumericLiteral(n) = size.as_expression()? else {
        return None;
    };
    if !matches!(ty, "Float32Array" | "Int32Array")
        || !matches!(n.value, 1.0 | 2.0 | 3.0 | 4.0 | 9.0 | 16.0)
    {
        return None;
    }
    Some((ty, n.value as usize))
}

fn check_copy(
    stmts: &[Statement<'_>],
    args: &[&str],
    len: usize,
    cache: Option<&str>,
    compare: bool,
) -> Option<()> {
    let [dst, src] = args else { return None };
    if dst == src {
        return None;
    }
    if len == 1 {
        let expected = if compare {
            let key = cache?;
            format!(
                "this.{key}[0]={src}; if({dst}[0]!==this.{key}[0]){{{dst}[0]=this.{key}[0];return false;}}else{{return true;}}"
            )
        } else {
            format!("{dst}[0]={src};")
        };
        return exact(stmts, &expected).then_some(());
    }
    let mut expected = String::new();
    let flag = if compare {
        let (flag, _) = binding(stmts.first()?)?;
        if !local(flag) || args.contains(&flag) {
            return None;
        }
        write!(expected, "var {flag}=true;").ok()?;
        Some(flag)
    } else {
        None
    };
    let copy = |i: &str| {
        let write = format!("{dst}[{i}]={src}[{i}];");
        match flag {
            Some(flag) => format!("if({dst}[{i}]!=={src}[{i}]){{{write}{flag}=false;}}"),
            None => write,
        }
    };
    if len > 4 {
        let Statement::ForStatement(s) = stmts.get(usize::from(compare))? else {
            return None;
        };
        let Some(oxc_ast::ast::ForStatementInit::VariableDeclaration(vars)) = &s.init else {
            return None;
        };
        let key = vars
            .declarations
            .first()?
            .id
            .get_binding_identifier()?
            .name
            .as_str();
        if !local(key) || args.contains(&key) || Some(key) == flag {
            return None;
        }
        write!(
            expected,
            "for(var {key}=0; {key}<{len}; {key}++){{{}}}",
            copy(key)
        )
        .ok()?;
    } else {
        for i in 0..len {
            expected.push_str(&copy(&i.to_string()));
        }
    }
    if let Some(flag) = flag {
        write!(expected, "return {flag};").ok()?;
    }
    exact(stmts, &expected).then_some(())
}

// Only annotate the parameters of the original functions, preserving this,
// inferred names and the scalar round-trip through the typed scratch array.
pub(super) fn uniform_types(obj: &ObjectExpression<'_>) -> Option<String> {
    let rows = fields(obj)?;
    if rows.is_empty() {
        return None;
    }
    let mut output = String::from("{\n");
    for (name, value) in rows {
        let Expression::ObjectExpression(row) = value else {
            return None;
        };
        let entries = fields(row)?;
        let [("id", id @ Expression::NumericLiteral(_)), rest @ ..] = entries.as_slice() else {
            return None;
        };
        writeln!(output, "    {name}: {{\n        id: {},", raw(id)).ok()?;
        let (cache, methods) = if let [(key, v @ Expression::NewExpression(_)), tail @ ..] = rest {
            writeln!(output, "        {key}: {},", raw(v)).ok()?;
            (Some((*key, typed_array(v)?)), tail)
        } else {
            (None, rest)
        };
        let [(_, Expression::FunctionExpression(make)), _, _] = methods else {
            return None;
        };
        let ([ret], params) = body(make)? else {
            return None;
        };
        if !params.is_empty() {
            return None;
        }
        let alloc = returned(ret)?;
        let buffer = if alloc.is_specific_id("undefined") {
            None
        } else {
            Some(typed_array(alloc)?)
        };
        if cache.map(|(_, a)| a) != buffer.filter(|(_, len)| *len == 1) {
            return None;
        }
        for (i, (key, value)) in methods.iter().enumerate() {
            let Expression::FunctionExpression(f) = value else {
                return None;
            };
            let (stmts, params) = body(f)?;
            let mut js = raw(value);
            if i != 0 {
                if let Some((ty, len)) = buffer {
                    check_copy(stmts, &params, len, cache.map(|(key, _)| key), i == 2)?;
                    let source_ty = if len == 1 {
                        "number"
                    } else {
                        "ArrayLike<number>"
                    };
                    let function = js.find("function")?;
                    let start = function + js[function..].find('(')? + 1;
                    let end = js.find(')')?;
                    let this = if let Some((field, _)) = cache
                        && i == 2
                    {
                        format!("this: {{ {field}: {ty} }}, ")
                    } else {
                        String::new()
                    };
                    js.replace_range(
                        start..end,
                        &format!("{this}{}: {ty}, {}: {source_ty}", params[0], params[1]),
                    );
                    // Only a checked loop counter and a changed flag can
                    // contain a declaration after the AST match above.
                    js = js.replace("var ", "let ");
                } else if !params.is_empty()
                    || !exact(stmts, if i == 1 { "" } else { "return false;" })
                {
                    return None;
                }
            }
            writeln!(output, "        {key}: {},", indent(&indent(&js))).ok()?;
        }
        output.push_str("    },\n");
    }
    output.push('}');
    Some(output)
}

#[derive(Default)]
struct Features<'a> {
    test: Option<&'a str>,
}

impl<'a> Features<'a> {
    fn check(&mut self, test: &Expression<'a>, arg: &str, imports: &mut Imports) -> Option<()> {
        match test.without_parentheses() {
            Expression::UnaryExpression(u) if u.operator == UnaryOperator::LogicalNot => {
                self.check(&u.argument, arg, imports)
            }
            Expression::LogicalExpression(b) => {
                self.check(&b.left, arg, imports)?;
                self.check(&b.right, arg, imports)
            }
            Expression::CallExpression(call) if !call.optional => {
                let Expression::StaticMemberExpression(target) = &call.callee else {
                    return None;
                };
                if target.optional || !target.object.is_specific_id(arg) {
                    return None;
                }
                let name = target.property.name.as_str();
                if self.test.replace(name).is_some_and(|prior| prior != name) {
                    return None;
                }
                let [effect] = call.arguments.as_slice() else {
                    return None;
                };
                imports.field(effect.as_expression()?)
            }
            _ => None,
        }
    }

    fn lines(
        &mut self,
        body: &[Statement<'a>],
        arg: &str,
        dst: &str,
        is_array: bool,
        imports: &mut Imports,
    ) -> Option<String> {
        let mut src = String::new();
        for stmt in body {
            match stmt {
                Statement::IfStatement(branch) => {
                    self.check(&branch.test, arg, imports)?;
                    let Statement::BlockStatement(yes) = &branch.consequent else {
                        return None;
                    };
                    let yes = self.lines(&yes.body, arg, dst, is_array, imports)?;
                    write!(
                        src,
                        "if ({}) {{\n    {}\n}}",
                        raw(&branch.test),
                        indent(&yes)
                    )
                    .ok()?;
                    if let Some(no) = &branch.alternate {
                        let Statement::BlockStatement(block) = no else {
                            return None;
                        };
                        let no = self.lines(&block.body, arg, dst, is_array, imports)?;
                        write!(src, " else {{\n    {}\n}}", indent(&no)).ok()?;
                    }
                    src.push('\n');
                }
                Statement::ExpressionStatement(e) => {
                    if is_array {
                        let Expression::CallExpression(call) = &e.expression else {
                            return None;
                        };
                        let Expression::StaticMemberExpression(target) = &call.callee else {
                            return None;
                        };
                        if target.optional
                            || call.optional
                            || target.property.name != "push"
                            || !target.object.is_specific_id(dst)
                        {
                            return None;
                        }
                        let [elem] = call.arguments.as_slice() else {
                            return None;
                        };
                        imports.field(elem.as_expression()?)?;
                    } else {
                        let Expression::AssignmentExpression(a) = &e.expression else {
                            return None;
                        };
                        let AssignmentTarget::AssignmentTargetIdentifier(id) = &a.left else {
                            return None;
                        };
                        if a.operator != AssignmentOperator::Addition
                            || id.name != dst
                            || !matches!(a.right, Expression::StringLiteral(_))
                        {
                            return None;
                        }
                    }
                    writeln!(src, "{};", raw(&e.expression)).ok()?;
                }
                _ => return None,
            }
        }
        Some(src.trim_end().to_owned())
    }

    fn method(
        &mut self,
        stmts: &[Statement<'a>],
        arg: &str,
        is_array: bool,
        imports: &mut Imports,
    ) -> Option<String> {
        let (last, stmts) = stmts.split_last()?;
        let ret = returned(last)?;
        if stmts.is_empty() {
            return Some(format!("return {};", initial(ret, is_array)?));
        }
        let (first, rest) = stmts.split_first()?;
        let (dst, value) = binding(first)?;
        if !local(dst) || dst == arg || !ret.is_specific_id(dst) {
            return None;
        }
        let lines = self.lines(rest, arg, dst, is_array, imports)?;
        let declaration = if is_array { "const" } else { "let" };
        Some(format!(
            "{declaration} {dst} = {};\n{lines}\nreturn {dst};",
            initial(value, is_array)?
        ))
    }
}

fn initial(value: &Expression<'_>, array: bool) -> Option<String> {
    match value {
        Expression::StringLiteral(_) if !array => Some(raw(value)),
        Expression::NewExpression(new) if array && new.callee.is_specific_id("Array") => {
            let [len] = new.arguments.as_slice() else {
                return None;
            };
            let Expression::NumericLiteral(n) = len.as_expression()? else {
                return None;
            };
            (n.value == 0.0).then(|| "new Array<ShaderConstant>(0)".into())
        }
        _ => None,
    }
}

pub(super) fn shader(
    table: &str,
    steps: &[Statement<'_>],
    imports: &mut Imports,
) -> Option<String> {
    if steps.len() != 3 {
        return None;
    }
    let mut seen = HashSet::new();
    let mut predicate = None;
    let mut props = String::new();
    let mut writes = String::new();
    for (index, step) in steps.iter().enumerate() {
        let (key, Expression::FunctionExpression(f)) = set_field(step, table)? else {
            return None;
        };
        if !seen.insert(key) {
            return None;
        }
        let (stmts, params) = body(f)?;
        let mut features = Features::default();
        let (arg, method) = if index == 0 {
            if !params.is_empty() {
                return None;
            }
            let stmts = match stmts {
                [Statement::BlockStatement(b)] => b.body.as_slice(),
                _ => stmts,
            };
            let [ret] = stmts else { return None };
            ("", format!("return {};", initial(returned(ret)?, false)?))
        } else {
            let [arg] = params.as_slice() else {
                return None;
            };
            (*arg, features.method(stmts, arg, index == 2, imports)?)
        };
        // A constant shader accepts the caller's effect set unchanged. Keep
        // its argument and arity without inventing a required feature test.
        let signature = if index == 0 {
            "()"
        } else if let Some(test) = features.test {
            if predicate.replace(test).is_some_and(|prior| prior != test) {
                return None;
            }
            "(effects: Effects)"
        } else {
            "<T>(effects: T)"
        };
        let ty = if index == 2 {
            "ShaderConstant[]"
        } else {
            "string"
        };
        writeln!(props, "        {key}{signature}: {ty};").ok()?;
        writeln!(
            writes,
            "    {table}.{key} = function ({arg}) {{\n        {}\n    }};",
            indent(&indent(&method))
        )
        .ok()?;
    }
    let effects = predicate.map_or_else(String::new, |test| {
        format!("    interface Effects {{ {test}(effect: number): boolean }}\n")
    });
    Some(format!(
        "{effects}    interface ShaderConstant {{ id: number; name: string }}\n    const {table} = {{}} as {{\n{props}    }};\n{writes}    return {table};"
    ))
}
