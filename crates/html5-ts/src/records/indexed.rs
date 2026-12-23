//! Record factories that attach lookup methods and indexes after constructing
//! the table. The sparse arrays reference the same objects as the public keys.
use super::*;
use oxc_allocator::Allocator;
use oxc_ast::ast::{ForStatementLeft, LogicalOperator};
use oxc_span::{ContentEq, SourceType};

// Match the complete loop including its declaration form, operator, block,
// return and alias order. Additional side effects invalidate the pattern.
pub(super) fn exact(stmts: &[Statement<'_>], expected: &str) -> bool {
    let arena = Allocator::default();
    let src = format!("function check(){{{expected}}}");
    let Ok(js) = html5_js::parse(&arena, &src, SourceType::script()) else {
        return false;
    };
    let [Statement::FunctionDeclaration(f)] = js.body.as_slice() else {
        return false;
    };
    let Some(body) = &f.body else { return false };
    stmts.len() == body.statements.len()
        && stmts
            .iter()
            .zip(&body.statements)
            .all(|(actual, expected)| actual.content_eq(expected))
}

fn scan<'p, 'a>(stmt: &'p Statement<'a>) -> Option<(&'a str, &'p [Statement<'a>])> {
    let Statement::ForInStatement(s) = stmt else {
        return None;
    };
    let ForStatementLeft::VariableDeclaration(v) = &s.left else {
        return None;
    };
    let Statement::BlockStatement(block) = &s.body else {
        return None;
    };
    let [key] = v.declarations.as_slice() else {
        return None;
    };
    Some((key.id.get_binding_identifier()?.name.as_str(), &block.body))
}

fn array<'a>(stmt: &Statement<'a>) -> Option<(&'a str, u32)> {
    let (name, Expression::NewExpression(new)) = binding(stmt)? else {
        return None;
    };
    let [size] = new.arguments.as_slice() else {
        return None;
    };
    let Expression::NumericLiteral(n) = size.as_expression()? else {
        return None;
    };
    (new.callee.is_specific_id("Array") && n.value == n.value as u32 as f64)
        .then_some((name, n.value as u32))
}

fn field_name<'a>(expr: &Expression<'a>) -> Option<&'a str> {
    let Expression::StaticMemberExpression(m) = expr else {
        return None;
    };
    (!m.optional).then_some(m.property.name.as_str())
}

fn distinct(names: &[&str]) -> bool {
    names.iter().all(|s| local(s)) && names.iter().collect::<HashSet<_>>().len() == names.len()
}

fn has_field(rows: &Fields<'_, '_>, key: &str) -> Option<()> {
    for (_, value) in rows {
        let Expression::ObjectExpression(item) = value else {
            return None;
        };
        let val = fields(item)?.into_iter().find(|(k, _)| *k == key)?.1;
        math(val, &[], "", &HashSet::new(), &mut Imports::default())?;
    }
    Some(())
}

fn indexed(table: &str, rows: &Fields<'_, '_>, steps: &[Statement<'_>]) -> Option<String> {
    let (index, size) = array(steps.first()?)?;
    let secondary = array(steps.get(1)?);
    let pos = if secondary.is_some() { 2 } else { 1 };
    let (key, loop_body) = scan(steps.get(pos)?)?;
    let (entry, _) = binding(loop_body.first()?)?;
    let AssignmentTarget::ComputedMemberExpression(dst) = &assignment(loop_body.get(1)?)?.left
    else {
        return None;
    };
    let slot = field_name(&dst.expression)?;
    has_field(rows, slot)?;
    let (id_key, _) = set_field(steps.get(pos + 1)?, table)?;
    if rows.iter().any(|(k, _)| *k == id_key) {
        return None;
    }
    let mut locals = vec![table, index, key, entry];
    let mut expected = format!(
        "for(var {key} in {table}){{var {entry}={table}[{key}]; {index}[{entry}.{slot}]={entry};"
    );
    let mut publications = format!("{table}.{id_key}={index};");
    let mut arrays = format!("    const byId = new Array<Entry | undefined>({size});\n");
    let mut stores = format!("        byId[entry.{slot}] = entry;\n");
    let mut props = format!("        {id_key}: (Entry | undefined)[];\n");
    let mut attach = format!("    {table}.{id_key} = byId;\n");
    if let Some((names, capacity)) = secondary {
        let (name_key, _) = set_field(steps.get(pos + 2)?, table)?;
        if rows.iter().any(|(k, _)| *k == name_key) || name_key == id_key {
            return None;
        }
        locals.push(names);
        write!(expected, "{names}[{entry}.{slot}]={key};").ok()?;
        write!(publications, "{table}.{name_key}={names};").ok()?;
        writeln!(
            arrays,
            "    const namesById = new Array<string | undefined>({capacity});"
        )
        .ok()?;
        writeln!(stores, "        namesById[entry.{slot}] = key;").ok()?;
        writeln!(props, "        {name_key}: (string | undefined)[];").ok()?;
        writeln!(attach, "    {table}.{name_key} = namesById;").ok()?;
    }
    if !distinct(&locals) || !exact(&steps[pos..], &format!("{expected}}}{publications}")) {
        return None;
    }
    Some(format!(
        "    type Entry = (typeof records)[keyof typeof records];
    const entries: Record<string, Entry> = records;
{arrays}    for (const key in entries) {{
        const entry = entries[key];
{stores}    }}

    const {table} = records as typeof records & {{
{props}    }};
{attach}    return {table};"
    ))
}

fn contains(table: &str, rows: &Fields<'_, '_>, steps: &[Statement<'_>]) -> Option<String> {
    let [allocate, loop_stmt, predicate, publish] = steps else {
        return None;
    };
    let (ids, size) = array(allocate)?;
    let (key, _) = scan(loop_stmt)?;
    let (test, Expression::FunctionExpression(function)) = binding(predicate)? else {
        return None;
    };
    let (_, args) = body(function)?;
    let [id] = args.as_slice() else { return None };
    let (exposed, _) = set_field(publish, table)?;
    if rows.iter().any(|(k, _)| *k == exposed) || !distinct(&[table, ids, test, key, id]) {
        return None;
    }
    for (_, value) in rows {
        math(value, &[], "", &HashSet::new(), &mut Imports::default())?;
    }
    let expected = format!(
        "for(var {key} in {table}){{ {ids}[{table}[{key}]]={table}[{key}]; }}
 var {test}=function({id}){{ if({ids}[{id}]===undefined){{return false;}}return true; }};
 {table}.{exposed}={test};"
    );
    if !exact(&steps[1..], &expected) {
        return None;
    }
    Some(format!(
        "    const entries: Record<string, number> = records;
    const byId = new Array<number | undefined>({size});
    for (const key in entries) {{
        byId[entries[key]] = entries[key];
    }}
    const {test} = function (id: number): boolean {{
        if (byId[id] === undefined) {{
            return false;
        }}
        return true;
    }};
    const {table} = records as typeof records & {{ {exposed}: typeof {test} }};
    {table}.{exposed} = {test};
    return {table};"
    ))
}

// A second helper in some tables compares a value by identity with specific
// records. Keep the source comparisons (including loose equality) unchanged.
fn membership(e: &Expression<'_>, arg: &str, table: &str, rows: &Fields<'_, '_>) -> Option<()> {
    match e.without_parentheses() {
        Expression::LogicalExpression(or) if or.operator == LogicalOperator::Or => {
            membership(&or.left, arg, table, rows)?;
            membership(&or.right, arg, table, rows)
        }
        Expression::BinaryExpression(b)
            if b.left.is_specific_id(arg)
                && matches!(
                    b.operator,
                    BinaryOperator::Equality | BinaryOperator::StrictEquality
                ) =>
        {
            let Expression::StaticMemberExpression(m) = &b.right else {
                return None;
            };
            (!m.optional
                && m.object.is_specific_id(table)
                && rows.iter().any(|(k, _)| *k == m.property.name.as_str()))
            .then_some(())
        }
        _ => None,
    }
}

fn lookup(table: &str, rows: &Fields<'_, '_>, steps: &[Statement<'_>]) -> Option<String> {
    let (first, tail) = steps.split_first()?;
    let (key, fun, alias, tail) = if let Some((alias, valu)) = binding(first) {
        let (publish, tail) = tail.split_first()?;
        let (key, id) = set_field(publish, table)?;
        if !id.is_specific_id(alias) {
            return None;
        }
        (key, valu, Some(alias), tail)
    } else {
        let (key, value) = set_field(first, table)?;
        (key, value, None, tail)
    };
    let Expression::FunctionExpression(fun) = fun else {
        return None;
    };
    let (stmts, args) = body(fun)?;
    let ([scan_stmt, otherwise], [id]) = (stmts, args.as_slice()) else {
        return None;
    };
    let (k, loop_body) = scan(scan_stmt)?;
    let (entry, _) = binding(loop_body.first()?)?;
    let Statement::IfStatement(cond) = loop_body.get(1)? else {
        return None;
    };
    let Expression::BinaryExpression(eq) = &cond.test else {
        return None;
    };
    let slot = field_name(&eq.left)?;
    let none = match returned(otherwise)? {
        Expression::NullLiteral(_) => "null",
        value if value.is_specific_id("undefined") => "undefined",
        _ => return None,
    };
    let mut locals = vec![table, k, entry, id];
    locals.extend(alias);
    if rows.iter().any(|(name, _)| *name == key) || !distinct(&locals) {
        return None;
    }
    has_field(rows, slot)?;
    let expected = format!(
        "for(var {k} in {table}){{var {entry}={table}[{k}]; if({entry}.{slot}==={id}){{return {entry};}}}}return {none};"
    );
    if !exact(stmts, &expected) {
        return None;
    }
    let mut defs = format!("        {key}(id: number): Entry | {none};\n");
    let mut extra = String::new();
    if let [other] = tail {
        let (check, Expression::FunctionExpression(fun)) = set_field(other, table)? else {
            return None;
        };
        if check == key || rows.iter().any(|(name, _)| *name == check) {
            return None;
        }
        let (stmts, args) = body(fun)?;
        let ([stmt], [arg]) = (stmts, args.as_slice()) else {
            return None;
        };
        if *arg == table {
            return None;
        }
        let condition = returned(stmt)?;
        membership(condition, arg, table, rows)?;
        writeln!(defs, "        {check}(value: Entry): boolean;").ok()?;
        writeln!(extra,"    {table}.{check} = function ({arg}: Entry): boolean {{\n        return {};\n    }};",raw(condition)).ok()?;
    } else if !tail.is_empty() {
        return None;
    }
    let (target, publish) = match alias {
        Some(alias) => (
            format!("const {alias}"),
            format!("    {table}.{key} = {alias};\n"),
        ),
        None => (format!("{table}.{key}"), String::new()),
    };
    Some(format!(
        "    type Entry = (typeof records)[keyof typeof records];
    const entries: Record<string, Entry> = records;
    const {table} = records as typeof records & {{
{defs}    }};
    {target} = function (id: number): Entry | {none} {{
        for (const key in entries) {{
            const entry = entries[key];
            if (entry.{slot} === id) {{
                return entry;
            }}
        }}
        return {none};
    }};
{publish}{extra}    return {table};"
    ))
}

pub(super) fn emit(
    table: &str,
    value: &Expression<'_>,
    steps: &[Statement<'_>],
    imports: &mut Imports,
) -> Option<String> {
    let Expression::ObjectExpression(obj) = value else {
        return None;
    };
    let rows = fields(obj)?;
    data(value, imports)?;
    let end = indexed(table, &rows, steps)
        .or_else(|| contains(table, &rows, steps))
        .or_else(|| lookup(table, &rows, steps))?;
    Some(format!(
        "    const records = {};\n{end}",
        indent(&raw(value))
    ))
}

// Some tables build each record with a property assignment before attaching
// the same get-by-ID method. Keep writes distinct from object initializers.
pub(super) fn assigned_lookup(
    table: &str,
    steps: &[Statement<'_>],
    imports: &mut Imports,
) -> Option<String> {
    let mut rows = Vec::new();
    let mut writes = String::new();
    let mut seen = HashSet::new();
    let mut keys = None;
    let mut props = String::new();
    for s in steps {
        let Some((key, v @ Expression::ObjectExpression(obj))) = set_field(s, table) else {
            break;
        };
        if !seen.insert(key) {
            return None;
        }
        let mut fields_ty = String::new();
        let mut slot_names = Vec::new();
        for (name, value) in fields(obj)? {
            math(value, &[], "", &HashSet::new(), imports)?;
            write!(fields_ty, " {name}: number;").ok()?;
            slot_names.push(name);
        }
        if keys.as_ref().is_some_and(|prior| prior != &slot_names) {
            return None;
        }
        keys = Some(slot_names);
        writeln!(props, "        {key}: {{{fields_ty} }};").ok()?;
        writeln!(writes, "    records.{key} = {};", indent(&raw(v))).ok()?;
        rows.push((key, v));
    }
    if rows.is_empty() {
        return None;
    }
    let end = lookup(table, &rows, &steps[rows.len()..])?;
    Some(format!(
        "    const records = {{}} as {{\n{props}    }};\n{writes}{end}"
    ))
}
