//! Recover classic-script tables after symbol renaming. A recognized factory
//! must account for every statement. Unknown operations stay in JavaScript.
mod closures;
mod indexed;
mod shaders;
#[cfg(test)]
mod tests;

use std::collections::{BTreeSet, HashSet};
use std::fmt::Write;

use oxc_ast::ast::{
    AssignmentExpression, AssignmentOperator, AssignmentTarget, BinaryOperator, BindingPattern,
    Expression, Function, ObjectExpression, ObjectPropertyKind, PropertyKey, Statement,
    UnaryOperator,
};
use oxc_codegen::{Codegen, CodegenOptions, IndentChar};

#[derive(Default)]
struct Imports(BTreeSet<String>);

impl Imports {
    // Only references to renamed modules. The linker verifies every import
    // actually resolves to a lifted module in this particular script.
    fn module(&mut self, name: &str) -> Option<()> {
        if !name.as_bytes().first()?.is_ascii_uppercase()
            || !name.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'_')
            || matches!(
                name,
                "Array" | "Object" | "Math" | "Date" | "String" | "Function" | "Number" | "Record"
            )
        {
            return None;
        }
        self.0.insert(name.to_owned());
        Some(())
    }

    fn field(&mut self, expr: &Expression<'_>) -> Option<()> {
        let Expression::StaticMemberExpression(field) = expr else {
            return None;
        };
        if field.optional {
            return None;
        }
        self.module(ident(&field.object)?)
    }

    fn prefix(&self, name: &str) -> Option<String> {
        if self.0.contains(name) {
            return None;
        }
        let mut src = String::new();
        for dep in &self.0 {
            writeln!(src, "import {{ {dep} }} from './{dep}';").ok()?;
        }
        if !src.is_empty() {
            src.push('\n');
        }
        Some(src)
    }
}

pub(crate) fn raw(expr: &Expression<'_>) -> String {
    let mut js = Codegen::new().with_options(CodegenOptions {
        single_quote: true,
        indent_char: IndentChar::Space,
        indent_width: 4,
        ..CodegenOptions::default()
    });
    js.print_expression(expr);
    let printed = js.into_source_text();
    // Codegen protects a statement-leading object/function expression with
    // parentheses. These fragments are only used in expression positions.
    if matches!(
        expr,
        Expression::ObjectExpression(_) | Expression::FunctionExpression(_)
    ) && let Some(value) = printed
        .strip_prefix('(')
        .and_then(|value| value.strip_suffix(')'))
    {
        return value.to_owned();
    }
    printed
}

pub(crate) fn indent(text: &str) -> String {
    text.replace('\n', "\n    ")
}

pub(crate) fn ident<'a>(expr: &Expression<'a>) -> Option<&'a str> {
    let Expression::Identifier(id) = expr else {
        return None;
    };
    Some(id.name.as_str())
}

pub(crate) fn binding<'p, 'a>(stmt: &'p Statement<'a>) -> Option<(&'a str, &'p Expression<'a>)> {
    let Statement::VariableDeclaration(vars) = stmt else {
        return None;
    };
    let [decl] = vars.declarations.as_slice() else {
        return None;
    };
    let BindingPattern::BindingIdentifier(id) = &decl.id else {
        return None;
    };
    if vars.kind.is_using() {
        return None;
    }
    Some((id.name.as_str(), decl.init.as_ref()?))
}

pub(crate) fn body<'p, 'a>(f: &'p Function<'a>) -> Option<(&'p [Statement<'a>], Vec<&'a str>)> {
    let block = f.body.as_ref()?;
    if !block.directives.is_empty()
        || f.id.is_some()
        || f.generator
        || f.r#async
        || f.params.rest.is_some()
    {
        return None;
    }
    let mut params = Vec::new();
    for arg in &f.params.items {
        let BindingPattern::BindingIdentifier(id) = &arg.pattern else {
            return None;
        };
        let name = id.name.as_str();
        if arg.initializer.is_some() || params.contains(&name) || !local(name) {
            return None;
        }
        params.push(name);
    }
    Some((&block.statements, params))
}

pub(crate) fn local(name: &str) -> bool {
    // Restrict copied bindings to the short identifiers in these captures.
    name.len() <= 3
        && name.as_bytes().first().is_some_and(u8::is_ascii_alphabetic)
        && name.bytes().all(|b| b.is_ascii_alphanumeric())
        && !matches!(
            name,
            "let" | "var" | "for" | "new" | "try" | "if" | "do" | "in"
        )
}

pub(crate) fn assignment<'p, 'a>(stmt: &'p Statement<'a>) -> Option<&'p AssignmentExpression<'a>> {
    let Statement::ExpressionStatement(stmt) = stmt else {
        return None;
    };
    let Expression::AssignmentExpression(assign) = &stmt.expression else {
        return None;
    };
    (assign.operator == AssignmentOperator::Assign).then_some(assign)
}

pub(crate) fn set_field<'p, 'a>(
    stmt: &'p Statement<'a>,
    target: &str,
) -> Option<(&'a str, &'p Expression<'a>)> {
    let assign = assignment(stmt)?;
    let AssignmentTarget::StaticMemberExpression(field) = &assign.left else {
        return None;
    };
    let key = field.property.name.as_str();
    if field.optional || !field.object.is_specific_id(target) || key == "__proto__" {
        return None;
    }
    Some((key, &assign.right))
}

pub(crate) fn returned<'p, 'a>(stmt: &'p Statement<'a>) -> Option<&'p Expression<'a>> {
    let Statement::ReturnStatement(ret) = stmt else {
        return None;
    };
    ret.argument.as_ref()
}

type Fields<'p, 'a> = Vec<(&'a str, &'p Expression<'a>)>;

fn fields<'p, 'a>(obj: &'p ObjectExpression<'a>) -> Option<Fields<'p, 'a>> {
    let mut seen = HashSet::new();
    let mut data = Vec::new();
    for p in &obj.properties {
        let ObjectPropertyKind::ObjectProperty(p) = p else {
            return None;
        };
        let PropertyKey::StaticIdentifier(key) = &p.key else {
            return None;
        };
        let key = key.name.as_str();
        if p.shorthand || key == "__proto__" || !seen.insert(key) {
            return None;
        }
        data.push((key, &p.value));
    }
    Some(data)
}

fn math(
    expr: &Expression<'_>,
    args: &[&str],
    owner: &str,
    previous: &HashSet<&str>,
    imports: &mut Imports,
) -> Option<()> {
    match expr.without_parentheses() {
        Expression::NumericLiteral(n) if n.value.is_finite() => Some(()),
        Expression::Identifier(id) if args.contains(&id.name.as_str()) => Some(()),
        Expression::StaticMemberExpression(m) if m.object.is_specific_id(owner) => {
            (!m.optional && previous.contains(m.property.name.as_str())).then_some(())
        }
        Expression::StaticMemberExpression(_) => imports.field(expr.without_parentheses()),
        Expression::UnaryExpression(u)
            if matches!(
                u.operator,
                UnaryOperator::UnaryNegation | UnaryOperator::BitwiseNot
            ) =>
        {
            math(&u.argument, args, owner, previous, imports)
        }
        Expression::BinaryExpression(b)
            if matches!(
                b.operator,
                BinaryOperator::Addition
                    | BinaryOperator::Subtraction
                    | BinaryOperator::Multiplication
                    | BinaryOperator::Division
                    | BinaryOperator::Remainder
                    | BinaryOperator::ShiftLeft
                    | BinaryOperator::ShiftRight
                    | BinaryOperator::ShiftRightZeroFill
                    | BinaryOperator::BitwiseAnd
                    | BinaryOperator::BitwiseOR
                    | BinaryOperator::BitwiseXOR
            ) =>
        {
            math(&b.left, args, owner, previous, imports)?;
            math(&b.right, args, owner, previous, imports)
        }
        _ => None,
    }
}

fn data(expr: &Expression<'_>, imports: &mut Imports) -> Option<()> {
    match expr.without_parentheses() {
        Expression::StringLiteral(_)
        | Expression::BooleanLiteral(_)
        | Expression::NullLiteral(_) => Some(()),
        Expression::ObjectExpression(obj) => {
            for (_, value) in fields(obj)? {
                data(value, imports)?;
            }
            Some(())
        }
        Expression::ArrayExpression(arr) => {
            for elem in &arr.elements {
                data(elem.as_expression()?, imports)?;
            }
            Some(())
        }
        Expression::ConditionalExpression(cond)
            if matches!(cond.test, Expression::BooleanLiteral(_)) =>
        {
            data(&cond.consequent, imports)?;
            data(&cond.alternate, imports)
        }
        _ => math(expr, &[], "", &HashSet::new(), imports),
    }
}

// Some protocols depend on a constant from a companion table with arithmetic
// helpers. Keep ordinary functions (including their inferred names and arity).
fn object(expr: &Expression<'_>, imports: &mut Imports) -> Option<String> {
    let Expression::ObjectExpression(obj) = expr else {
        return None;
    };
    let entries = fields(obj)?;
    if entries.is_empty() {
        return None;
    }
    let mut src = String::from("{\n");
    for (key, value) in entries {
        if let Expression::FunctionExpression(f) = value {
            let (stmts, args) = body(f)?;
            let [ret] = stmts else { return None };
            let result = returned(ret)?;
            math(result, &args, "", &HashSet::new(), imports)?;
            let params = args
                .iter()
                .map(|arg| format!("{arg}: number"))
                .collect::<Vec<_>>()
                .join(", ");
            writeln!(
                src,
                "    {key}: function ({params}): number {{\n        return {};\n    }},",
                raw(result)
            )
            .ok()?;
        } else {
            data(value, imports)?;
            let value = shaders::optional_uniform(value).unwrap_or_else(|| raw(value));
            writeln!(src, "    {key}: {},", indent(&value)).ok()?;
        }
    }
    src.push('}');
    Some(src)
}

// A factory that creates and fills an initially empty object. An assignment
// can read earlier fields. Replacing all assignments with one object literal
// would change those reads and could bypass inherited setters.
fn assigned(table: &str, stmts: &[Statement<'_>], imports: &mut Imports) -> Option<String> {
    let mut previous = HashSet::new();
    let mut seen = HashSet::new();
    let mut declared = String::new();
    let mut writes = String::new();
    for s in stmts {
        let (key, value) = set_field(s, table)?;
        let ty = match value {
            Expression::StringLiteral(_) => "string",
            Expression::BooleanLiteral(_) => "boolean",
            _ => {
                math(value, &[], table, &previous, imports)?;
                "number"
            }
        };
        if !seen.insert(key) {
            return None;
        }
        if ty == "number" {
            previous.insert(key);
        }
        writeln!(declared, "        {key}: {ty};").ok()?;
        writeln!(writes, "    {table}.{key} = {};", raw(value)).ok()?;
    }
    Some(format!(
        "    interface Constants {{\n{declared}    }}\n\n    const {table} = {{}} as Constants;\n{writes}    return {table};"
    ))
}

// Each translation array can be referenced by several public names. Empty
// arrays and repeated writes are intentional and must survive in order.
fn strings(stmts: &[Statement<'_>], ret: &Expression<'_>, imports: &mut Imports) -> Option<String> {
    let Expression::ObjectExpression(obj) = ret else {
        return None;
    };
    let mut arrays = HashSet::new();
    let mut src = String::new();
    for stmt in stmts {
        if let Some((name, Expression::ArrayExpression(a))) = binding(stmt) {
            if !a.elements.is_empty() || !local(name) || !arrays.insert(name) {
                return None;
            }
            writeln!(src, "    const {name}: string[] = [];").ok()?;
        } else {
            let assign = assignment(stmt)?;
            let AssignmentTarget::ComputedMemberExpression(slot) = &assign.left else {
                return None;
            };
            let name = ident(&slot.object)?;
            if !arrays.contains(name) || !matches!(assign.right, Expression::StringLiteral(_)) {
                return None;
            }
            let Expression::StaticMemberExpression(id) = &slot.expression else {
                return None;
            };
            if id.optional || id.property.name != "id" {
                return None;
            }
            imports.field(&id.object)?;
            writeln!(
                src,
                "    {name}[{}] = {};",
                raw(&slot.expression),
                raw(&assign.right)
            )
            .ok()?;
        }
    }
    if arrays.is_empty() || imports.0.iter().any(|i| arrays.contains(i.as_str())) {
        return None;
    }
    for (_, value) in fields(obj)? {
        if !arrays.contains(ident(value)?) {
            return None;
        }
    }
    write!(src, "\n    return {};", indent(&raw(ret))).ok()?;
    Some(src)
}

fn factory(stmts: &[Statement<'_>], imports: &mut Imports) -> Option<String> {
    let (end, stmts) = stmts.split_last()?;
    let ret = returned(end)?;
    if let Expression::ObjectExpression(_) = ret {
        if stmts.is_empty() {
            return Some(format!("    return {};", indent(&object(ret, imports)?)));
        }
        return strings(stmts, ret, imports);
    }
    let (head, steps) = stmts.split_first()?;
    let (table, value) = binding(head)?;
    if !local(table) || !ret.is_specific_id(table) {
        return None;
    }
    let Expression::ObjectExpression(obj) = value else {
        return None;
    };
    if steps.is_empty() {
        return Some(format!(
            "    const {table} = {};\n    return {table};",
            indent(&object(value, imports)?)
        ));
    }
    let result = if obj.properties.is_empty() {
        assigned(table, steps, imports)
            .or_else(|| indexed::assigned_lookup(table, steps, imports))
            .or_else(|| shaders::shader(table, steps, imports))
    } else {
        indexed::emit(table, value, steps, imports)
    }?;
    (!imports.0.contains(table)).then_some(result)
}

/// This is called on the renamed initializer of a safe top-level binding.
pub fn typed_records(init: &Expression<'_>, name: &str) -> Option<String> {
    if let Some(source) = closures::record(init, name) {
        return Some(source);
    }
    let mut imports = Imports::default();
    let module = match init.without_parentheses() {
        Expression::ObjectExpression(obj) => object(init.without_parentheses(), &mut imports)
            .or_else(|| shaders::uniform_types(obj))?,
        Expression::CallExpression(call) if !call.optional && call.arguments.is_empty() => {
            let Expression::FunctionExpression(f) = call.callee.without_parentheses() else {
                return None;
            };
            let (steps, args) = body(f)?;
            let result = factory(steps, &mut imports)?;
            // Some captures have an unused factory parameter. None of the
            // supported expressions can use it as an external module.
            if args.iter().any(|arg| imports.0.contains(*arg)) {
                return None;
            }
            let params = match args.len() {
                0 => "",
                1 => "_unused?: undefined",
                _ => return None,
            };
            format!("(function ({params}) {{\n{result}\n}})()")
        }
        _ => return None,
    };
    Some(format!(
        "{}export const {name} = {module};\n",
        imports.prefix(name)?
    ))
}
