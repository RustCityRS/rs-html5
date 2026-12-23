//! Reconstruct the command table without changing the identifiers used by
//! opcode handlers in the other classic script fragments.

use std::{collections::HashSet, fmt::Write};

use oxc_allocator::Allocator;
use oxc_ast::ast::{
    AssignmentTarget, BindingPattern, Expression, ForStatementLeft, Statement, VariableDeclaration,
};
use oxc_span::{ContentEq, SourceType};

use crate::cs2::read_table;

mod handlers;
pub use handlers::ScriptState;

fn binding<'a>(vars: &VariableDeclaration<'a>) -> Option<&'a str> {
    let [decl] = vars.declarations.as_slice() else {
        return None;
    };
    let BindingPattern::BindingIdentifier(id) = &decl.id else {
        return None;
    };
    Some(id.name.as_str())
}

fn publication<'a>(stmt: &Statement<'a>) -> Option<(&'a str, &'a str)> {
    let Statement::ExpressionStatement(stmt) = stmt else {
        return None;
    };
    let Expression::AssignmentExpression(assign) = &stmt.expression else {
        return None;
    };
    let AssignmentTarget::StaticMemberExpression(field) = &assign.left else {
        return None;
    };
    let Expression::Identifier(value) = &assign.right else {
        return None;
    };
    Some((field.property.name.as_str(), value.name.as_str()))
}

/// Match the entire executable tail, including both enumeration orders and
/// the exact array bounds. Comparing ASTs tolerates whitespace and comments
/// without allowing additional statements or changed operators.
fn lookup_fields<'a>(steps: &[Statement<'a>], table: &str, slot: &str) -> Option<[&'a str; 3]> {
    let [
        _,
        Statement::ForInStatement(scan),
        _,
        _,
        _,
        limit,
        ids,
        names,
        _,
    ] = steps
    else {
        return None;
    };
    let ForStatementLeft::VariableDeclaration(key) = &scan.left else {
        return None;
    };
    let Statement::BlockStatement(block) = &scan.body else {
        return None;
    };
    let Statement::VariableDeclaration(entry) = block.body.first()? else {
        return None;
    };
    let key = binding(key)?;
    let entry = binding(entry)?;
    let (max_field, max) = publication(limit)?;
    let (id_field, by_id) = publication(ids)?;
    let (name_field, by_name) = publication(names)?;
    let locals = [table, key, entry, max, by_id, by_name, "Array"];
    if HashSet::from(locals).len() != locals.len() {
        return None;
    }
    let expected = format!(
        "function check() {{
            var {max} = -1;
            for (var {key} in {table}) {{
                var {entry} = {table}[{key}];
                if ({entry}.{slot} > {max}) {{ {max} = {entry}.{slot}; }}
            }}
            var {by_id} = new Array({max});
            var {by_name} = new Array({max});
            for (var {key} in {table}) {{
                var {entry} = {table}[{key}];
                {by_id}[{entry}.{slot}] = {entry};
                {by_name}[{entry}.{slot}] = {key};
            }}
            {table}.{max_field} = {max};
            {table}.{id_field} = {by_id};
            {table}.{name_field} = {by_name};
            return {table};
        }}"
    );
    let arena = Allocator::default();
    let js = html5_js::parse(&arena, &expected, SourceType::script()).ok()?;
    let [Statement::FunctionDeclaration(check)] = js.body.as_slice() else {
        return None;
    };
    let expected = &check.body.as_ref()?.statements;
    (steps.len() == expected.len() && steps.iter().zip(expected).all(|(a, b)| a.content_eq(b)))
        .then_some([max_field, id_field, name_field])
}

pub fn typed_table(
    init: &Expression<'_>,
    name: &str,
    state: Option<&ScriptState>,
) -> Option<String> {
    let Expression::CallExpression(call) = init.without_parentheses() else {
        return None;
    };
    let Expression::FunctionExpression(factory) = call.callee.without_parentheses() else {
        return None;
    };
    let body = factory.body.as_ref()?;
    if call.optional
        || !call.arguments.is_empty()
        || factory.id.is_some()
        || factory.params.has_parameter()
        || factory.generator
        || factory.r#async
        || !body.directives.is_empty()
        || name == "Array"
    {
        return None;
    }
    let [Statement::VariableDeclaration(vars), steps @ ..] = body.statements.as_slice() else {
        return None;
    };
    if steps.len() != 9 || (!vars.kind.is_var() && !vars.kind.is_const()) {
        return None;
    }
    let table = binding(vars)?;
    let Expression::ObjectExpression(object) = vars.declarations[0].init.as_ref()? else {
        return None;
    };
    let layout = read_table(name, object).ok()?;
    let slot = &layout.slot_field;
    let wide = &layout.width_field;
    let fields @ [max, ids, names] = lookup_fields(steps, table, slot)?;
    if fields.contains(&"__proto__")
        || HashSet::from(fields).len() != fields.len()
        || layout
            .entries
            .iter()
            .any(|(key, _, _)| fields.contains(&key.as_str()))
    {
        return None;
    }

    let mut commands = String::new();
    let (method, state_type, commands_type) = if let Some(state) = state.filter(|s| s.table == name)
    {
        let mut methods = format!(
            "\n    {}?(state: ClientScriptState): boolean | void;",
            state.execute
        );
        if let Some(method) = &state.preload {
            write!(
                methods,
                "\n    {method}?(index: number, intOperands: Int32Array): void;"
            )
            .ok()?;
        }
        (
            methods,
            state.interface(),
            format!("Record<keyof typeof commands, {name}>"),
        )
    } else {
        (
            String::new(),
            String::new(),
            String::from("typeof commands"),
        )
    };
    for (key, id, large) in layout.entries {
        writeln!(
            commands,
            "        {key}: {{ {slot}: {id}, {wide}: {large} }},"
        )
        .ok()?;
    }
    // Commands are shared objects. Other modules attach handlers to these
    // exact instances. Append metadata only after both for-in passes finish.
    Some(format!(
        "export interface {name} {{
    readonly {slot}: number;
    readonly {wide}: boolean;{method}
}}

export const {name} = (function () {{
    const commands = {{
{commands}    }};
    const entries: Record<string, {name}> = commands;
    let maxId = -1;
    for (const key in entries) {{
        const command = entries[key];
        if (command.{slot} > maxId) {{
            maxId = command.{slot};
        }}
    }}

    const byId = new Array<{name}>(maxId);
    const namesById = new Array<string>(maxId);
    for (const key in entries) {{
        const command = entries[key];
        byId[command.{slot}] = command;
        namesById[command.{slot}] = key;
    }}

    const table = commands as {commands_type} & {{
        {max}: number;
        {ids}: {name}[];
        {names}: string[];
    }};
    table.{max} = maxId;
    table.{ids} = byId;
    table.{names} = namesById;
    return table;
}})();\n{state_type}"
    ))
}

#[cfg(test)]
mod tests {
    use super::*;

    const SCRIPT: &str = "var ops = function() {
        var t = {_a: {id: 1, wide: false}, _b: {id: 0, wide: true}};
        var m = -1;
        for (var k in t) { var v = t[k]; if (v.id > m) { m = v.id } }
        var d = new Array(m);
        var n = new Array(m);
        for (var k in t) { var v = t[k]; d[v.id] = v; n[v.id] = k }
        t._max = m; t._byId = d; t._names = n;
        return t;
    }();";

    fn emit(script: &str) -> Option<String> {
        let arena = Allocator::default();
        let js = html5_js::parse(&arena, script, SourceType::script()).unwrap();
        typed_table(
            html5_js::declarations(&js)["ops"],
            "ClientScriptOpCode",
            None,
        )
    }

    #[test]
    fn keeps_keys_slots_and_lookup_order() {
        let ts = emit(SCRIPT).unwrap();
        let arena = Allocator::default();
        html5_js::parse(&arena, &ts, SourceType::ts()).unwrap();
        assert!(ts.contains("_a: { id: 1, wide: false },\n        _b: { id: 0, wide: true }"));
        assert!(ts.contains("byId[command.id] = command;\n        namesById[command.id] = key;"));
        assert!(ts.contains(
            "table._max = maxId;\n    table._byId = byId;\n    table._names = namesById;"
        ));
    }

    #[test]
    fn emits_the_current_ast_slots_after_remapping() {
        let arena = Allocator::default();
        let mut js = html5_js::parse(&arena, SCRIPT, SourceType::script()).unwrap();
        let layout = crate::cs2::discover(&js).unwrap().unwrap();
        let swap = "cs2\tbootstrap.ops\t_a\t\t1\t\t0\t\ncs2\tbootstrap.ops\t_b\t\t0\t\t1\t\n";
        layout.remap(&mut js, swap).unwrap();
        let ts = typed_table(html5_js::declarations(&js)["ops"], "OpCodes", None).unwrap();
        assert!(ts.contains("_a: { id: 0, wide: false },\n        _b: { id: 1, wide: true }"));
    }

    const STATE: &str = "var State=function(){
        var a=function(){
            this.lengths=new Int32Array(4);this.data=new Array(4);
            this.ints=new Int32Array(20);this.ip=0;
            this.strs=new Array(20);this.sp=0;
            this.longs=new Array(20);this.lp=0;
        };
        return function(){return new a();};
    }();";

    fn handlers(source: &str) -> Option<String> {
        handlers_with_init(source, "")
    }

    fn handlers_with_init(source: &str, caller: &str) -> Option<String> {
        let arena = Allocator::default();
        let script = format!("{SCRIPT} {STATE} var Maths=function(){{{source}}}();{caller}");
        let js = html5_js::parse(&arena, &script, SourceType::script()).unwrap();
        let vm = ScriptState::discover(&js)?;
        let declarations = html5_js::declarations(&js);
        let table = typed_table(declarations["ops"], "ops", Some(&vm))?;
        assert!(table.contains("readonly ints: Int32Array;"));
        assert!(table.contains("readonly strs: ObjectValue[];"));
        assert!(table.contains("ObjectValue = string, LongValue = PacketLong"));
        assert!(table.contains("high: number;") && table.contains("low: number;"));
        let result = vm.typed_handlers(declarations["Maths"], "Maths")?;
        assert!(!result.contains("unknown"));
        html5_js::parse(&arena, &result, SourceType::ts()).unwrap();
        Some(result)
    }

    #[test]
    fn registration_retains_stack_side_effects_and_order() {
        let source="ops._b.run=function(s){s.ip-=2;var a=s.ints[s.ip];var b=s.ints[s.ip+1];s.ints[s.ip++]=a+b;};
                    ops._a.run=function(t){var x=t.ints[--t.ip];t.ints[t.ip++]=Math.floor(Math.random()*x);};";
        let ts = handlers(source).unwrap();
        assert!(ts.find("ops._b.run").unwrap() < ts.find("ops._a.run").unwrap());
        assert!(ts.contains("const a = s.ints[s.ip];"));
        assert!(ts.contains("s.ints[s.ip++] = a + b;"));
        assert!(ts.contains("Math.floor(Math.random() * x)"));
        for bad in [
            source.replace("ops._b", "ops._unknown"),
            source.replace("s.ip-=2;", "s.ip-=2; effect();"),
            source.replace("s.ip-=2;", "s.ip-=2; var b=s.ip;"),
            source.replace("s.ip-=2;", "s.ip-=2; var x=b;"),
            source.replace("ops._b.run", "ops._b.other"),
            source.replace("ops._b.run=", "ops._b.run+="),
            source.replace("s.ip-=2;", "s.unknown-=2;"),
        ] {
            assert!(handlers(&bad).is_none(), "{bad}");
        }
    }

    #[test]
    fn derives_service_methods_from_calls_and_stack_destinations() {
        let source="var b={};var a;var c=function(d){a=d;};b.init=c;
                    ops._a.run=function(s){var x=s.ints[--s.ip];s.ints[s.ip++]=a.users.get(x).count();};
                    ops._b.run=function(s){var x=s.ints[--s.ip];s.strs[s.sp++]=a.users.get(x).name();};return b;";
        let ts = handlers(source).unwrap();
        assert!(ts.contains("get(arg1: number)"));
        assert!(ts.contains("count(): number;"));
        assert!(ts.contains("name(): string;"));
        assert!(ts.contains("ClientScriptState<string>"));
        assert!(ts.contains("b.init = c;"));
        assert!(handlers(&source.replace("name()", "count()")).is_none());
        assert!(handlers(&source.replace("var a;", "var a=read();")).is_none());
    }

    #[test]
    fn retained_client_recovers_only_consistent_service_links() {
        let source = "var b={};var a;var c;b.init=function(d,e){a=d;c=e;};
                      ops._a.run=function(s){s.ints[s.ip++]=c.count();};return b;";
        let caller = "Maths.init(client, client.market); Maths.init(q, q.market);";
        let ts = handlers_with_init(source, caller).unwrap();
        assert!(ts.contains("readonly market: Service2;"));
        assert!(ts.contains("init(d: Service1, e: Service2)"));
        assert!(ts.contains("a = d;\n        c = e;"));
        assert!(handlers_with_init(source, &caller.replace("q.market", "q.items")).is_none());
        assert!(handlers_with_init(source, "Maths.init(q, other.market);").is_none());
        assert!(handlers(source).is_none());
    }

    #[test]
    fn rejects_changed_behavior_and_field_collisions() {
        for script in [
            SCRIPT.replace("function()", "function(arg = effect())"),
            SCRIPT.replace("}();", "}(effect());"),
            SCRIPT.replace("v.id > m", "v.id >= m"),
            SCRIPT.replace("var m = -1", "var m = 0"),
            SCRIPT.replace("new Array(m)", "new Array(m + 1)"),
            SCRIPT.replace("n[v.id] = k", "n[v.id] = v"),
            SCRIPT.replace("return t", "log(t); return t"),
            SCRIPT.replace("return t", "return d"),
            SCRIPT.replace("_a:", "__proto__:"),
            SCRIPT.replace("_names", "__proto__"),
            SCRIPT.replace("_names", "_byId"),
            SCRIPT.replace("_names", "_a"),
            SCRIPT.replace("id: 1", "id: 0"),
            SCRIPT.replace("wide: true", "wide: value"),
        ] {
            assert!(emit(&script).is_none(), "{script}");
        }
    }

    #[test]
    fn recognizes_archived_tables_after_simplification() {
        for root in crate::archives() {
            let revision = root.file_name().unwrap().to_string_lossy();
            let input = std::fs::read_to_string(root.join("obf/bootstrap.js")).unwrap();
            let arena = Allocator::default();
            let mut js = html5_js::parse(&arena, &input, SourceType::script()).unwrap();
            let layout = crate::cs2::discover(&js).unwrap().unwrap();
            html5_js::simplify::simplify(&arena, &mut js);
            let state = ScriptState::discover(&js).expect("expected VM stack layout");
            let mut handlers = 0;
            for (name, init) in html5_js::ordered(&js) {
                if let Some(source) = state.typed_handlers(init, name) {
                    html5_js::parse(&arena, &source, SourceType::ts()).unwrap();
                    assert!(!source.contains("unknown"), "{revision} {name}");
                    handlers += source
                        .matches(&format!(".{} = function", state.execute))
                        .count();
                }
            }
            assert!(
                handlers >= 20,
                "revision {revision} lifted {handlers} handlers"
            );
            let ts = typed_table(
                html5_js::declarations(&js)[layout.class.as_str()],
                &layout.class,
                Some(&state),
            )
            .unwrap();
            html5_js::parse(&arena, &ts, SourceType::ts()).unwrap();
            assert_eq!(ts.matches(": { ").count(), layout.entries.len());
            assert!(
                ts.contains("?(index: number, intOperands: Int32Array): void;"),
                "revision {revision} missing gosub preload"
            );
        }
    }
}
