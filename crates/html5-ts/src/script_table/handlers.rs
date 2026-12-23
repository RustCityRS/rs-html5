//! Identify the VM's stacks from constructor allocations. Keep the actual
//! archive's keys both in the exported type and in every handler assignment.
use std::collections::{BTreeMap, BTreeSet, HashSet};
use std::fmt::Write;

use oxc_ast::ast::{AssignmentTarget, CallExpression, Expression, Program, Statement};
use oxc_ast_visit::{Visit, walk};

use crate::records::{assignment, binding, body, ident, indent, local, raw, returned, set_field};
mod inference;
use inference::{Context, Shape};

pub struct ScriptState {
    pub(super) table: String,
    pub(super) execute: String,
    pub(super) preload: Option<String>,
    commands: HashSet<String>,
    slots: [String; 8],
    initializers: Initializers,
}

// Some modules retain the client but only access a second injected service.
// Recover the relationship from init(client, client.service), using only
// links present at every direct call of the same initializer.
type Links = BTreeSet<(usize, String, usize)>;

#[derive(Default)]
struct Initializers(BTreeMap<String, (String, Option<Links>)>);

impl<'a> Visit<'a> for Initializers {
    fn visit_call_expression(&mut self, call: &CallExpression<'a>) {
        if let Expression::StaticMemberExpression(target) = &call.callee
            && let Some(module) = ident(&target.object)
            && let Some((key, common)) = self.0.get_mut(module)
            && target.property.name == key.as_str()
        {
            let mut links = Links::new();
            for (index, arg) in call.arguments.iter().enumerate() {
                if arg.as_expression().is_none() {
                    links.clear();
                    break;
                }
                if let Some(Expression::StaticMemberExpression(field)) = arg.as_expression()
                    && !field.optional
                    && let Some(base) = ident(&field.object)
                    && let Some(owner) = call.arguments.iter().position(|other| {
                        other
                            .as_expression()
                            .is_some_and(|e| e.is_specific_id(base))
                    })
                {
                    links.insert((owner, field.property.name.to_string(), index));
                }
            }
            if let Some(common) = common {
                common.retain(|link| links.contains(link));
            } else {
                *common = Some(links);
            }
        }
        walk::walk_call_expression(self, call);
    }
}

fn factory<'p, 'a>(init: &'p Expression<'a>) -> Option<&'p [Statement<'a>]> {
    let Expression::CallExpression(call) = init.without_parentheses() else {
        return None;
    };
    if call.optional || !call.arguments.is_empty() {
        return None;
    }
    let Expression::FunctionExpression(f) = call.callee.without_parentheses() else {
        return None;
    };
    let (stmts, params) = body(f)?;
    params.is_empty().then_some(stmts)
}

fn register<'p, 'a>(
    s: &'p Statement<'a>,
    table: &str,
) -> Option<(&'a str, &'a str, &'p Expression<'a>)> {
    let assign = assignment(s)?;
    let AssignmentTarget::StaticMemberExpression(handler) = &assign.left else {
        return None;
    };
    let Expression::StaticMemberExpression(command) = &handler.object else {
        return None;
    };
    if command.optional
        || handler.optional
        || !command.object.is_specific_id(table)
        || !matches!(assign.right, Expression::FunctionExpression(_))
    {
        return None;
    }
    Some((
        command.property.name.as_str(),
        handler.property.name.as_str(),
        &assign.right,
    ))
}

fn slot<'a>(s: &Statement<'a>, array: Option<&str>) -> Option<(&'a str, f64)> {
    let a = assignment(s)?;
    let AssignmentTarget::StaticMemberExpression(field) = &a.left else {
        return None;
    };
    if !matches!(field.object, Expression::ThisExpression(_)) {
        return None;
    }
    let value = if let Some(array) = array {
        let Expression::NewExpression(new) = &a.right else {
            return None;
        };
        if !new.callee.is_specific_id(array) {
            return None;
        }
        let [size] = new.arguments.as_slice() else {
            return None;
        };
        size.as_expression()?
    } else {
        &a.right
    };
    let Expression::NumericLiteral(n) = value else {
        return None;
    };
    Some((field.property.name.as_str(), n.value))
}

fn stacks(init: &Expression<'_>) -> Option<[String; 8]> {
    let [first, last] = factory(init)? else {
        return None;
    };
    let (name, Expression::FunctionExpression(constructor)) = binding(first)? else {
        return None;
    };
    let Expression::FunctionExpression(create) = returned(last)? else {
        return None;
    };
    let ([ret], _) = body(create)? else {
        return None;
    };
    let Expression::NewExpression(instance) = returned(ret)? else {
        return None;
    };
    if !instance.callee.is_specific_id(name) {
        return None;
    }
    let (fields, _) = body(constructor)?;
    fields.windows(8).find_map(|window| {
        let (sizes, count) = slot(&window[0], Some("Int32Array"))?;
        let (data, rows) = slot(&window[1], Some("Array"))?;
        let (ints, capacity) = slot(&window[2], Some("Int32Array"))?;
        let (ip, 0.0) = slot(&window[3], None)? else {
            return None;
        };
        let (objects, words) = slot(&window[4], Some("Array"))?;
        let (op, 0.0) = slot(&window[5], None)? else {
            return None;
        };
        let (longs, pairs) = slot(&window[6], Some("Array"))?;
        let (lp, 0.0) = slot(&window[7], None)? else {
            return None;
        };
        let names = [sizes, data, ints, ip, objects, op, longs, lp];
        if count != rows
            || capacity <= count
            || capacity != words
            || words != pairs
            || HashSet::from(names).len() != names.len()
        {
            return None;
        }
        Some(names.map(str::to_owned))
    })
}

// A gosub registration also preloads the callee while the decoder reads
// the script. Identify it by the operand lookup, independently of the VM
// execution method and of the obfuscated property name.
fn reads_callee(f: &oxc_ast::ast::Function<'_>) -> bool {
    let Some(([Statement::ExpressionStatement(statement)], args)) = body(f) else {
        return false;
    };
    let [index, operands] = args.as_slice() else {
        return false;
    };
    let Expression::CallExpression(call) = &statement.expression else {
        return false;
    };
    let [id, flag] = call.arguments.as_slice() else {
        return false;
    };
    let Some(Expression::ComputedMemberExpression(read)) = id.as_expression() else {
        return false;
    };
    !call.optional
        && !read.optional
        && read.object.is_specific_id(*operands)
        && read.expression.is_specific_id(*index)
        && matches!(flag.as_expression(), Some(Expression::BooleanLiteral(value)) if !value.value)
}

impl ScriptState {
    pub fn discover(program: &Program<'_>) -> Option<Self> {
        let layout = crate::cs2::discover(program).ok()??;
        let commands = layout
            .entries
            .into_iter()
            .map(|(key, _, _)| key)
            .collect::<HashSet<_>>();
        let mut slots = None;
        let mut handlers = HashSet::new();
        let mut preload = HashSet::new();
        let mut initializers = Initializers::default();
        for (name, init) in html5_js::ordered(program) {
            if let Some(fields) = stacks(init)
                && slots.replace(fields).is_some()
            {
                return None;
            }
            if let Some(stmts) = factory(init) {
                if let Some(start) = stmts
                    .iter()
                    .position(|s| register(s, &layout.class).is_some())
                    && let Some(setup) = Setup::parse(&stmts[..start], &mut BTreeMap::new())
                    && setup.bindings.len() > 1
                    && let Some(key) = setup.key
                {
                    initializers
                        .0
                        .insert(name.to_owned(), (key.to_owned(), None));
                }
                for s in stmts {
                    if let Some((key, method, Expression::FunctionExpression(f))) =
                        register(s, &layout.class)
                        && commands.contains(key)
                        && f.params.rest.is_none()
                    {
                        if f.params.items.len() == 1 {
                            handlers.insert(method);
                        } else if reads_callee(f) {
                            preload.insert(method);
                        }
                    }
                }
            }
        }
        if handlers.len() != 1 {
            return None;
        }
        let execute = handlers.into_iter().next()?;
        if [
            layout.slot_field.as_str(),
            layout.width_field.as_str(),
            "__proto__",
        ]
        .contains(&execute)
        {
            return None;
        }
        let preload = if preload.len() == 1 {
            preload
                .into_iter()
                .next()
                .filter(|key| {
                    ![
                        execute,
                        &layout.slot_field,
                        &layout.width_field,
                        "__proto__",
                    ]
                    .contains(key)
                })
                .map(str::to_owned)
        } else {
            None
        };
        initializers.visit_program(program);
        Some(Self {
            initializers,
            preload,
            table: layout.class,
            execute: execute.to_owned(),
            commands,
            slots: slots?,
        })
    }

    pub(super) fn interface(&self) -> String {
        let [sizes, data, ints, ip, objects, op, longs, lp] = &self.slots;
        format!(
            "
interface PacketLong {{
    high: number;
    low: number;
}}

export interface ClientScriptState<ObjectValue = string, LongValue = PacketLong> {{
    readonly {sizes}: Int32Array;
    readonly {data}: Int32Array[];
    readonly {ints}: Int32Array;
    {ip}: number;
    readonly {objects}: ObjectValue[];
    {op}: number;
    readonly {longs}: LongValue[];
    {lp}: number;
}}
"
        )
    }

    pub fn typed_handlers(&self, init: &Expression<'_>, name: &str) -> Option<String> {
        let stmts = factory(init)?;
        let start = stmts
            .iter()
            .position(|s| register(s, &self.table).is_some())?;
        let (setup, rest) = stmts.split_at(start);
        let mut services = BTreeMap::new();
        let module = if setup.is_empty() {
            None
        } else {
            Some(Setup::parse(setup, &mut services)?)
        };
        let mut deps = BTreeSet::new();
        let end = if let Some(module) = &module {
            let (ret, registrations) = rest.split_last()?;
            if !returned(ret)?.is_specific_id(module.table) {
                return None;
            }
            registrations
        } else {
            rest
        };
        let mut handlers = String::new();
        for s in end {
            let (key, method, Expression::FunctionExpression(handler)) = register(s, &self.table)?
            else {
                return None;
            };
            if method != self.execute || !self.commands.contains(key) {
                return None;
            }
            let (body, args) = body(handler)?;
            let [arg] = args.as_slice() else { return None };
            let mut ctx = Context::new(&self.slots, arg, &mut services, &mut deps)?;
            let source = ctx.lines(body, true)?;
            let ty = if ctx.uses_strings {
                "ClientScriptState<string>"
            } else {
                "ClientScriptState"
            };
            writeln!(
                handlers,
                "    {}.{key}.{method} = function ({arg}: {ty}): void {{",
                self.table
            )
            .ok()?;
            if !source.is_empty() {
                writeln!(handlers, "        {}", indent(&indent(&source))).ok()?;
            }
            handlers.push_str("    };\n");
        }
        if deps.contains(name) || deps.contains(&self.table) {
            return None;
        }
        let mut src = format!(
            "import {{ {0}, type ClientScriptState }} from './{0}';\n",
            self.table
        );
        for dep in deps {
            writeln!(src, "import {{ {dep} }} from './{dep}';").ok()?;
        }
        writeln!(src, "\nexport const {name} = (function () {{").ok()?;
        if let Some(module) = &module {
            let links = self
                .initializers
                .0
                .get(name)
                .and_then(|(_, links)| links.as_ref());
            src.push_str(&module.emit(&services, links)?);
        }
        src.push_str(&handlers);
        if let Some(module) = module {
            writeln!(src, "    return {};", module.table).ok()?;
        }
        src.push_str("})();\n");
        Some(src)
    }
}

// Some handlers only manipulate VM stacks. Others receive services through
// a public initializer and retain those references in the factory closure.
struct Setup<'a> {
    table: &'a str,
    key: Option<&'a str>,
    alias: Option<&'a str>,
    bindings: Vec<(&'a str, &'a str)>,
}

impl<'a> Setup<'a> {
    fn parse(stmts: &[Statement<'a>], services: &mut BTreeMap<String, Shape>) -> Option<Self> {
        let (head, rest) = stmts.split_first()?;
        let (table, Expression::ObjectExpression(obj)) = binding(head)? else {
            return None;
        };
        if !local(table) || !obj.properties.is_empty() {
            return None;
        }
        if rest.is_empty() {
            return Some(Self {
                table,
                key: None,
                alias: None,
                bindings: Vec::new(),
            });
        }
        let (publish, prev) = rest.split_last()?;
        let (key, value) = set_field(publish, table)?;
        let (fun, alias, decls) = if let Some(name) = ident(value) {
            let (last, decls) = prev.split_last()?;
            let (id, fun) = binding(last)?;
            if id != name || !local(id) || id == table {
                return None;
            }
            (fun, Some(name), decls)
        } else {
            (value, None, prev)
        };
        let Expression::FunctionExpression(f) = fun else {
            return None;
        };
        let (assignments, args) = body(f)?;
        if assignments.len() != args.len() || args.len() != decls.len() {
            return None;
        }
        let mut bindings = Vec::new();
        for ((decl, s), arg) in decls.iter().zip(assignments).zip(args) {
            let Statement::VariableDeclaration(vars) = decl else {
                return None;
            };
            let [decl] = vars.declarations.as_slice() else {
                return None;
            };
            let field = decl.id.get_binding_identifier()?.name.as_str();
            let a = assignment(s)?;
            let AssignmentTarget::AssignmentTargetIdentifier(dst) = &a.left else {
                return None;
            };
            if decl.init.is_some()
                || !local(field)
                || field == table
                || Some(field) == alias
                || dst.name != field
                || !a.right.is_specific_id(arg)
                || services
                    .insert(field.to_owned(), Shape::default())
                    .is_some()
            {
                return None;
            }
            bindings.push((field, arg));
        }
        if bindings.iter().any(|(_, arg)| services.contains_key(*arg)) {
            return None;
        }
        Some(Self {
            table,
            key: Some(key),
            alias,
            bindings,
        })
    }

    fn emit(&self, services: &BTreeMap<String, Shape>, links: Option<&Links>) -> Option<String> {
        let table = self.table;
        let Some(key) = self.key else {
            return Some(format!("    const {table} = {{}};\n"));
        };
        let mut src = String::new();
        let mut declarations = String::new();
        let mut args = Vec::new();
        let mut assigned = String::new();
        for (i, (field, arg)) in self.bindings.iter().enumerate() {
            let shape = services.get(*field)?;
            let ty = if matches!(shape, Shape::Unused) {
                let mut fields = String::new();
                let mut seen = HashSet::new();
                for (owner, property, value) in links? {
                    if *owner == i
                        && let Some((target, _)) = self.bindings.get(*value)
                        && !matches!(services.get(*target)?, Shape::Unused)
                    {
                        if !seen.insert(property) {
                            return None;
                        }
                        writeln!(fields, "    readonly {property}: Service{};", value + 1).ok()?;
                    }
                }
                if fields.is_empty() {
                    return None;
                }
                format!("{{\n{fields}}}")
            } else {
                shape.render()?
            };
            let service = format!("Service{}", i + 1);
            writeln!(src, "    interface {service} {}\n", indent(&ty)).ok()?;
            args.push(format!("{arg}: {service}"));
            writeln!(declarations, "    let {field}: {service};").ok()?;
            writeln!(assigned, "        {field} = {arg};").ok()?;
        }
        let args = args.join(", ");
        let target = self.alias.map_or_else(
            || format!("{table}.{key}"),
            |alias| format!("const {alias}"),
        );
        write!(src,"    const {table} = {{}} as {{ {key}({args}): void }};\n{declarations}    {target} = function ({args}) {{\n{assigned}    }};\n").ok()?;
        if let Some(alias) = self.alias {
            writeln!(src, "    {table}.{key} = {alias};").ok()?;
        }
        src.push('\n');
        Some(src)
    }
}
