//! The early clients implement several data records as a group of getters
//! over private slots. Match both the accessors and their initialization,
//! including the optional reset method used when records are recycled.
use super::*;
use oxc_codegen::{Context, Gen};

fn statement(stmt: &Statement<'_>) -> String {
    let mut js = Codegen::new().with_options(CodegenOptions {
        single_quote: true,
        indent_char: IndentChar::Space,
        indent_width: 4,
        ..CodegenOptions::default()
    });
    stmt.print(&mut js, Context::default());
    js.into_source_text().trim_end().to_owned()
}

fn throws_error(stmt: &Statement<'_>) -> Option<()> {
    let Statement::BlockStatement(block) = stmt else {
        return None;
    };
    let [Statement::ThrowStatement(throw)] = block.body.as_slice() else {
        return None;
    };
    let Expression::NewExpression(new) = &throw.argument else {
        return None;
    };
    let [message] = new.arguments.as_slice() else {
        return None;
    };
    (new.callee.is_specific_id("Error")
        && matches!(message.as_expression(), Some(Expression::StringLiteral(_))))
    .then_some(())
}

struct Slot<'a> {
    local: &'a str,
    get: &'a str,
    set: Option<&'a str>,
    flag: bool,
    methods: String,
}

fn slots<'a>(stmts: &mut &[Statement<'a>], table: &str) -> Option<Vec<Slot<'a>>> {
    let mut fields = Vec::new();
    while let [Statement::VariableDeclaration(decl), getter, rest @ ..] = *stmts {
        if decl.kind.is_const() || decl.kind.is_using() {
            return None;
        }
        let [decl] = decl.declarations.as_slice() else {
            return None;
        };
        let flag = matches!(&decl.init, Some(Expression::BooleanLiteral(b)) if !b.value);
        if !flag && decl.init.is_some() {
            return None;
        }
        let id = decl.id.get_binding_identifier()?.name.as_str();
        let (get, Expression::FunctionExpression(f)) = set_field(getter, table)? else {
            return None;
        };
        let ([ret], params) = body(f)? else {
            return None;
        };
        if !local(id) || !params.is_empty() || !returned(ret)?.is_specific_id(id) {
            return None;
        }
        *stmts = rest;
        let mut set = None;
        if let Some((next, tail)) = rest.split_first()
            && let Some((key, Expression::FunctionExpression(f))) = set_field(next, table)
            && let Some(([stmt], params)) = body(f)
            && let [arg] = params.as_slice()
            && let Some(a) = assignment(stmt)
            && matches!(&a.left, AssignmentTarget::AssignmentTargetIdentifier(lhs) if lhs.name == id)
            && *arg != id
            && a.right.is_specific_id(*arg)
        {
            set = Some(key);
            *stmts = tail;
        }
        let mut methods = statement(getter);
        if set.is_some() {
            writeln!(methods).ok()?;
            methods.push_str(&statement(&rest[0]));
        }
        fields.push(Slot {
            local: id,
            get,
            set,
            flag,
            methods,
        });
    }
    Some(fields)
}

fn option<'a>(stmt: &Statement<'a>, dst: &str, arg: &str) -> Option<&'a str> {
    let a = assignment(stmt)?;
    let AssignmentTarget::AssignmentTargetIdentifier(lhs) = &a.left else {
        return None;
    };
    let Expression::StaticMemberExpression(field) = &a.right else {
        return None;
    };
    (lhs.name == dst && !field.optional && field.object.is_specific_id(arg))
        .then_some(field.property.name.as_str())
}

fn array_option<'a>(stmt: &Statement<'a>, dst: &str, arg: &str) -> Option<&'a str> {
    let Statement::IfStatement(branch) = stmt else {
        return None;
    };
    let Statement::BlockStatement(yes) = &branch.consequent else {
        return None;
    };
    let Statement::BlockStatement(no) = branch.alternate.as_ref()? else {
        return None;
    };
    let ([read], [empty]) = (yes.body.as_slice(), no.body.as_slice()) else {
        return None;
    };
    let field = option(read, dst, arg)?;
    (raw(&branch.test) == format!("{arg}.{field} !== undefined")
        && statement(empty) == format!("{dst} = [];"))
    .then_some(field)
}

struct Contract {
    types: &'static [&'static str],
    generic: &'static str,
    extra: String,
}

// These signatures correspond to the update packets and CS2 stack uses.
// Hitmark values are integers. A headbar retains its definition, a phrase
// retains its decoded type, and chat lines expose text and optional metadata.
// Recognize the public keys and the complete order of guarded fields together.
fn contract(
    slots: &[Slot<'_>],
    keys: &[&str],
    reset: Option<&str>,
    extra: Option<&Statement<'_>>,
    table: &str,
    arg: &str,
    test: &str,
) -> Option<Contract> {
    const NUM: &str = "number";
    const TEXT: &str = "string | undefined";
    let guard = |keys: &[&str]| {
        keys.iter()
            .map(|k| format!("{arg}.{k} !== undefined"))
            .collect::<Vec<_>>()
            .join(" && ")
    };
    let mut extra_method = String::new();
    let (types, generic): (&'static [&'static str], _) = match (keys, reset, extra) {
        (["id", "param", _, _, _], None, None)
            if slots[1].get == "getParam" && test == guard(&[keys[0], keys[2]]) =>
        {
            (&[NUM; 5], "")
        }
        (["type", _, _, _, "duration"], Some("replace"), None) if test == guard(keys) => {
            (&["THeadbarType", NUM, NUM, NUM, NUM], "<THeadbarType>")
        }
        (["id", _, "type", "flags", _, _, _, _, _, _], Some(_), None)
            if test.is_empty() && slots[3].get == "getFlags" =>
        {
            (
                &[
                    NUM,
                    NUM,
                    NUM,
                    NUM,
                    TEXT,
                    TEXT,
                    TEXT,
                    TEXT,
                    "number | undefined",
                    TEXT,
                ],
                "",
            )
        }
        (["id", _, _, "type", "flags", _, _, _, _, _, _, _], Some(_), None)
            if test.is_empty() && slots[4].get == "getFlags" =>
        {
            (
                &[
                    NUM,
                    NUM,
                    NUM,
                    NUM,
                    NUM,
                    TEXT,
                    TEXT,
                    TEXT,
                    TEXT,
                    "number | undefined",
                    TEXT,
                    "{ serialID: number } | undefined",
                ],
                "",
            )
        }
        ([_, _, _], None, Some(write))
            if slots.len() == 3
                && test == format!("{arg} !== undefined && {}", guard(&keys[..2])) =>
        {
            let (key, Expression::FunctionExpression(f)) = set_field(write, table)? else {
                return None;
            };
            let ([line], args) = body(f)? else {
                return None;
            };
            let [index, value] = args.as_slice() else {
                return None;
            };
            let array = slots[2].local;
            if args.contains(&array) || statement(line) != format!("{array}[{index}] = {value};") {
                return None;
            }
            extra_method = format!("    {key}(index: number, value: number): void;\n");
            (&[NUM, "TPhraseType", "number[]"], "<TPhraseType>")
        }
        ([_, _, _, last], None, Some(noop))
            if slots.len() == 5
                && slots[0].flag
                && test == format!("{} && {arg}.{last} != undefined", guard(&keys[..3])) =>
        {
            let (key, Expression::FunctionExpression(f)) = set_field(noop, table)? else {
                return None;
            };
            let ([], args) = body(f)? else { return None };
            if !args.is_empty() || slots[0].set.is_none() || slots[2].set.is_none() {
                return None;
            }
            extra_method = format!("    {key}(): void;\n");
            (&["boolean", NUM, NUM, NUM, "boolean"], "")
        }
        _ => return None,
    };
    if slots.len() != types.len()
        || slots.iter().enumerate().any(|(i, s)| {
            s.flag != (i == 0 && types[0] == "boolean")
                || s.set.is_some() != (types[0] == "boolean" && (i == 0 || i == 2))
        })
    {
        return None;
    }
    Some(Contract {
        types,
        generic,
        extra: extra_method,
    })
}

fn initializer<'p, 'a>(outer: &'p Expression<'a>) -> Option<(&'p Function<'a>, Option<&'a str>)> {
    match outer.without_parentheses() {
        Expression::FunctionExpression(f) => Some((f, None)),
        Expression::CallExpression(call) if !call.optional && call.arguments.is_empty() => {
            let Expression::FunctionExpression(wrapper) = call.callee.without_parentheses() else {
                return None;
            };
            let ([decl, ret], params) = body(wrapper)? else {
                return None;
            };
            let (id, Expression::FunctionExpression(f)) = binding(decl)? else {
                return None;
            };
            (params.is_empty() && local(id) && returned(ret)?.is_specific_id(id))
                .then_some((f, Some(id)))
        }
        _ => None,
    }
}

pub(super) fn record(init: &Expression<'_>, name: &str) -> Option<String> {
    let (f, wrapper) = initializer(init)?;
    let (steps, params) = body(f)?;
    let [arg] = params.as_slice() else {
        return None;
    };
    let [steps @ .., release, ret] = steps else {
        return None;
    };
    let table = ident(returned(ret)?)?;
    let (guard, steps) = if let [Statement::IfStatement(test), rest @ ..] = steps {
        throws_error(&test.consequent)?;
        if test.alternate.is_some() || raw(&test.test) != format!("{arg} === undefined") {
            return None;
        }
        (Some(statement(&steps[0])), rest)
    } else {
        (None, steps)
    };
    let (decl, mut tail) = steps.split_first()?;
    let (id, Expression::ObjectExpression(obj)) = binding(decl)? else {
        return None;
    };
    if id != table || !local(table) || !obj.properties.is_empty() {
        return None;
    }
    let slots = slots(&mut tail, table)?;
    if slots.len() < 3 || statement(release) != format!("{arg} = undefined;") {
        return None;
    }
    let mut locals = HashSet::from([table, *arg]);
    let mut methods = HashSet::new();
    if table == *arg
        || slots.iter().any(|s| {
            !locals.insert(s.local)
                || !methods.insert(s.get)
                || s.set.is_some_and(|key| !methods.insert(key))
        })
    {
        return None;
    }
    // A reusable record publishes its replacement method and invokes a
    // detached alias. Leave that call detached and in the original order.
    let (reset, input, extra, writes) = match tail {
        [method, alias, call] => {
            let (key, Expression::FunctionExpression(f)) = set_field(method, table)? else {
                return None;
            };
            let (writes, args) = body(f)?;
            let [input] = args.as_slice() else {
                return None;
            };
            let (id, value) = binding(alias)?;
            if !local(id)
                || !locals.insert(id)
                || locals.contains(input)
                || !methods.insert(key)
                || raw(value) != format!("{table}.{key}")
                || statement(call) != format!("{id}({arg});")
            {
                return None;
            }
            (Some(key), *input, None, writes)
        }
        [write] => (None, *arg, None, std::slice::from_ref(write)),
        [extra, write] => {
            if !methods.insert(set_field(extra, table)?.0) {
                return None;
            }
            (None, *arg, Some(extra), std::slice::from_ref(write))
        }
        _ => return None,
    };
    let (test, writes) = if let [Statement::IfStatement(test)] = writes {
        let Statement::BlockStatement(block) = &test.consequent else {
            return None;
        };
        throws_error(test.alternate.as_ref()?)?;
        (raw(&test.test), block.body.as_slice())
    } else {
        (String::new(), writes)
    };
    let fields = slots.iter().filter(|s| !s.flag);
    if fields.clone().count() != writes.len() {
        return None;
    }
    let mut keys = Vec::new();
    for (slot, write) in fields.zip(writes) {
        let key = if extra.is_some() && slots.len() == 3 && keys.len() == 2 {
            array_option(write, slot.local, input)?
        } else {
            option(write, slot.local, input)?
        };
        if key == "__proto__" || keys.contains(&key) {
            return None;
        }
        keys.push(key);
    }
    if guard.is_some() != test.is_empty() {
        return None;
    }
    let Contract {
        types,
        generic,
        extra,
    } = contract(&slots, &keys, reset, extra, table, input, &test)?;
    let options = format!("{name}Options{generic}");
    let mut src = format!("interface {options} {{\n");
    let mut api = String::new();
    let mut build = String::new();
    let mut keys = keys.iter();
    for (field, ty) in slots.iter().zip(types) {
        let Slot {
            local,
            get,
            set,
            flag,
            methods,
        } = field;
        if !flag {
            let key = keys.next()?;
            let optional = if *ty == "number[]" { "?" } else { "" };
            writeln!(src, "    {key}{optional}: {ty};").ok()?;
            writeln!(build, "let {local}: {ty};").ok()?;
        } else {
            writeln!(build, "let {local} = false;").ok()?;
        }
        writeln!(api, "    {get}(): {ty};").ok()?;
        if let Some(method) = set {
            writeln!(api, "    {method}(value: {ty}): void;").ok()?;
        }
        writeln!(build, "{methods}").ok()?;
    }
    api.push_str(&extra);
    if let Some(key) = reset {
        writeln!(api, "    {key}(options: {options}): void;").ok()?;
    }
    for stmt in tail {
        let stmt = statement(stmt);
        if let Some(rest) = stmt.strip_prefix("var ") {
            writeln!(build, "const {rest}").ok()?;
        } else {
            writeln!(build, "{stmt}").ok()?;
        }
    }
    // The sole final release cannot be observed: nested functions only
    // close over validated private slots, never the options parameter.
    let optional = if guard.is_some() || generic == "<TPhraseType>" {
        "?"
    } else {
        ""
    };
    let result = format!("{name}Api{generic}");
    let mut function = format!("function {generic}({arg}{optional}: {options}): {result} {{\n");
    if let Some(guard) = guard {
        writeln!(function, "    {}", indent(&guard)).ok()?;
    }
    write!(
        function,
        "    const {table} = {{}} as {result};\n    {}\n    return {table};\n}}",
        indent(build.trim_end())
    )
    .ok()?;
    write!(src, "}}\n\ninterface {result} {{\n{api}}}\n\n").ok()?;
    if let Some(id) = wrapper {
        writeln!(
            src,
            "export const {name} = (function () {{\n    const {id} = {};\n    return {id};\n}})();",
            indent(&function)
        )
        .ok()?;
    } else {
        writeln!(src, "export const {name} = {function};").ok()?;
    }
    Some(src)
}
