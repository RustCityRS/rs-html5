//! Recover CS2 mnemonics from registered handlers in the original bootstraps.
//! Neither a declaration index nor a JVM slot is a cache opcode. This pass
//! only suggests names. The caller always keeps the target's numeric IDs.
use crate::{Mapping, analysis::handler_shape, is_identifier};
use anyhow::{Context, Result, ensure};
use html5_js::ordered;
use oxc_ast::{
    AstKind,
    ast::{
        AssignmentOperator, AssignmentTarget, Expression, Function, ObjectPropertyKind, Program,
        Statement,
    },
};
use oxc_semantic::SemanticBuilder;
use oxc_span::GetSpan;
use std::{
    collections::{HashMap, HashSet},
    fmt::Write,
};

pub struct Table<'a> {
    pub class: &'a str,
    pub entries: &'a [(String, u16, bool)],
    /// Verified by the archive decoder in ID, operand-width order.
    pub fields: [&'a str; 2],
}

const FIELD_NAMES: [&str; 2] = ["opcode", "largeOperand"];

pub struct Names {
    pub mnemonics: Vec<Option<String>>,
    pub properties: String,
}

#[derive(PartialEq, Eq, Hash)]
struct Body {
    statements: Vec<u8>,
    helpers: Vec<(usize, Vec<u8>)>,
}

fn call<'p, 'a>(stmt: &'p Statement<'a>) -> Option<&'p oxc_ast::ast::CallExpression<'a>> {
    let Statement::ExpressionStatement(stmt) = stmt else {
        return None;
    };
    let Expression::CallExpression(call) = &stmt.expression else {
        return None;
    };
    Some(call)
}

// A few otherwise identical revisions change the sequence of field writes to
// a packet. Record the unchanged preparation and send shape separately, for
// use only when the entire registration and operand layouts are identical.
fn packet_shape(body: &[Statement<'_>]) -> Option<(Vec<u8>, usize, Vec<u8>)> {
    let (last, before) = body.split_last()?;
    let send = call(last)?;
    let [packet] = send.arguments.as_slice() else {
        return None;
    };
    let name = packet
        .as_expression()?
        .get_identifier_reference()?
        .name
        .as_str();
    let mut count = 0;
    for stmt in before.iter().rev() {
        let Some(write) = call(stmt) else { break };
        let Expression::StaticMemberExpression(method) = &write.callee else {
            break;
        };
        let Expression::StaticMemberExpression(buffer) = &method.object else {
            break;
        };
        if !buffer.object.is_specific_id(name) || write.arguments.len() != 1 {
            break;
        }
        count += 1;
    }
    let prefix = &before[..before.len() - count];
    if count < 2 || prefix.len() < 3 {
        return None;
    }
    Some((
        handler_shape(prefix),
        count,
        handler_shape(std::slice::from_ref(last)),
    ))
}

struct Handler {
    owner: usize,
    rank: usize,
    body: usize,
    packet: Option<(Vec<u8>, usize, Vec<u8>)>,
}

struct Index {
    handlers: Vec<Option<Handler>>,
    registration: Vec<Vec<usize>>,
    blocked: HashSet<String>,
    occupied: HashSet<String>,
    metadata: [Metadata; 2],
}

// Unlike command keys, these fields are read through aliases of individual
// commands. Require the same complete set of read contexts as the reference,
// and reject writes, computed keys or unrelated definitions.
#[derive(Default)]
struct Metadata {
    declarations: usize,
    reads: Vec<(bool, u8, u8)>,
    error_table: Option<Vec<u8>>,
    conflict: bool,
}

impl Metadata {
    fn record(&mut self, inside: bool, parent: AstKind<'_>, usage: AstKind<'_>) {
        let AstKind::StaticMemberExpression(field) = parent else {
            if inside && matches!(parent, AstKind::ObjectProperty(_)) {
                self.declarations += 1;
            } else {
                self.conflict = true;
            }
            return;
        };
        let detail = match usage {
            AstKind::BinaryExpression(expr) => expr.operator as u8,
            AstKind::AssignmentExpression(expr) if expr.right.span() == field.span => {
                expr.operator as u8
            }
            AstKind::ComputedMemberExpression(expr) if expr.expression.span() == field.span => 0,
            AstKind::IfStatement(stmt) if stmt.test.span() == field.span => 0,
            AstKind::CallExpression(expr)
                if expr.arguments.iter().any(|arg| arg.span() == field.span) =>
            {
                0
            }
            _ => {
                self.conflict = true;
                return;
            }
        };
        self.reads.push((inside, usage.ty() as u8, detail));
    }

    fn verified(&self, count: usize) -> bool {
        !self.conflict && self.declarations == count && !self.reads.is_empty()
    }
}

// The CS2 error display stores the opcode in column three of a five-column
// history row, using the same key. Check where the value comes from, and also
// compare the enclosing function (including its HTML labels) with the reference.
fn error_table<'a>(mut ancestors: impl Iterator<Item = AstKind<'a>>) -> Option<Vec<u8>> {
    let AstKind::ObjectProperty(field) = ancestors.next()? else {
        return None;
    };
    let AstKind::ObjectExpression(row) = ancestors.next()? else {
        return None;
    };
    let [_, _, ObjectPropertyKind::ObjectProperty(column), _, _] = row.properties.as_slice() else {
        return None;
    };
    let AstKind::Function(func) = ancestors.find(|v| matches!(v, AstKind::Function(_)))? else {
        return None;
    };
    let [_, opcode, _, _] = func.params.items.as_slice() else {
        return None;
    };
    let name = opcode.pattern.get_binding_identifier()?.name.as_str();
    if column.span != field.span || !field.value.is_specific_id(name) {
        return None;
    }
    Some(handler_shape(function_body(func)?))
}

fn function_body<'p, 'a>(f: &'p Function<'a>) -> Option<&'p [Statement<'a>]> {
    if f.generator || f.r#async || f.params.rest.is_some() {
        return None;
    }
    Some(&f.body.as_ref()?.statements)
}

// For CC and IF wrappers, the meaningful computation is in the dispatcher
// and function argument. Matching only "return a(state, b)" loses both.
fn fingerprint<'a>(body: &[Statement<'a>], locals: &HashMap<&str, &[Statement<'a>]>) -> Body {
    let mut helpers = Vec::new();
    if let [Statement::ReturnStatement(ret)] = body
        && let Some(Expression::CallExpression(call)) = &ret.argument
    {
        for (index, expr) in std::iter::once(&call.callee)
            .chain(call.arguments.iter().filter_map(|v| v.as_expression()))
            .enumerate()
        {
            if let Some(id) = expr.get_identifier_reference()
                && let Some(function) = locals.get(id.name.as_str())
            {
                helpers.push((index, handler_shape(function)));
            }
        }
    }
    Body {
        statements: handler_shape(body),
        helpers,
    }
}

impl Index {
    fn collect(
        program: &Program<'_>,
        table: &Table<'_>,
        shapes: &mut HashMap<Body, usize>,
    ) -> Result<Self> {
        let analysis = SemanticBuilder::new().with_build_nodes(true).build(program);
        ensure!(
            analysis.diagnostics.is_empty(),
            "invalid bindings in CS2 input"
        );
        let sem = analysis.semantic;
        let sc = sem.scoping();
        let symbol = sc
            .get_root_binding(table.class.into())
            .context("CS2 owner is not a global binding")?;
        let members: HashMap<_, _> = table
            .entries
            .iter()
            .enumerate()
            .map(|(i, (name, _, _))| (name.as_str(), i))
            .collect();
        let is_table = |expr: &Expression<'_>| {
            expr.get_identifier_reference().is_some_and(|id| {
                id.name == table.class
                    && sc.get_reference(id.reference_id()).symbol_id() == Some(symbol)
            })
        };
        let mut handlers: Vec<Option<Handler>> = (0..members.len()).map(|_| None).collect();
        let mut registration = Vec::new();
        let mut methods = HashSet::new();
        let mut blocked = HashSet::new();
        let mut declarations = HashSet::new();
        for (owner, init) in ordered(program) {
            if owner == table.class {
                continue;
            }
            let Expression::CallExpression(factory) = init.without_parentheses() else {
                continue;
            };
            let Expression::FunctionExpression(f) = factory.callee.without_parentheses() else {
                continue;
            };
            let Some(stmts) = function_body(f) else {
                continue;
            };
            let mut locals = HashMap::new();
            for stmt in stmts {
                if let Statement::VariableDeclaration(vars) = stmt {
                    for var in &vars.declarations {
                        if let Some(name) = var.id.get_binding_identifier()
                            && let Some(Expression::FunctionExpression(value)) = &var.init
                            && let Some(body) = function_body(value)
                        {
                            locals.insert(name.name.as_str(), body);
                        }
                    }
                }
            }
            let mut group = Vec::new();
            for stmt in stmts {
                let Statement::ExpressionStatement(stmt) = stmt else {
                    continue;
                };
                let Expression::AssignmentExpression(assign) = &stmt.expression else {
                    continue;
                };
                let AssignmentTarget::StaticMemberExpression(method) = &assign.left else {
                    continue;
                };
                let Expression::StaticMemberExpression(command) = &method.object else {
                    continue;
                };
                if !is_table(&command.object) || assign.operator != AssignmentOperator::Assign {
                    continue;
                }
                let Some(&index) = members.get(command.property.name.as_str()) else {
                    continue;
                };
                let Expression::FunctionExpression(function) = &assign.right else {
                    continue;
                };
                // gosub also publishes a two-argument helper, not a VM entry.
                if function.params.items.len() != 1 {
                    continue;
                }
                let Some(body) = function_body(function) else {
                    continue;
                };
                methods.insert(method.property.name.as_str());
                let next = shapes.len();
                let shape = *shapes.entry(fingerprint(body, &locals)).or_insert(next);
                if !declarations.insert(index) {
                    // Some early builds bind a command twice. Do not assume
                    // which implementation establishes its semantic identity.
                    handlers[index] = None;
                } else {
                    handlers[index] = Some(Handler {
                        owner: registration.len(),
                        rank: group.len(),
                        body: shape,
                        packet: packet_shape(body),
                    });
                }
                group.push(index);
            }
            if !group.is_empty() {
                registration.push(group);
            }
        }
        ensure!(methods.len() <= 1, "ambiguous CS2 execution methods");
        registration.sort_unstable();
        let span = ordered(program)
            .find(|(name, _)| *name == table.class)
            .context("missing command table")?
            .1
            .span();
        // The property rewriter operates on the whole script. Only permit
        // aliases such as "_or" on unrelated objects when the command table
        // never escapes its global binding or uses computed property access.
        let mut closed = true;
        let mut occupied = HashSet::new();
        let mut metadata = [Metadata::default(), Metadata::default()];
        for node in sem.nodes().iter() {
            let name = match node.kind() {
                AstKind::IdentifierName(id) => {
                    if FIELD_NAMES.contains(&id.name.as_str()) {
                        occupied.insert(id.name.to_string());
                    }
                    if let Some(i) = table.fields.iter().position(|key| *key == id.name) {
                        let inside = span.contains_inclusive(id.span);
                        let parent = sem.nodes().parent_kind(node.id());
                        if !inside
                            && i == 0
                            && matches!(parent, AstKind::ObjectProperty(_))
                            && metadata[i].error_table.is_none()
                            && let Some(shape) = error_table(sem.nodes().ancestor_kinds(node.id()))
                        {
                            metadata[i].error_table = Some(shape);
                        } else {
                            metadata[i].record(
                                inside,
                                parent,
                                sem.nodes().parent_kind(sem.nodes().parent_id(node.id())),
                            );
                        }
                    }
                    let table_access = matches!(sem.nodes().parent_kind(node.id()),
                        AstKind::StaticMemberExpression(field) if is_table(&field.object));
                    if table_access || span.contains_inclusive(id.span) {
                        occupied.insert(id.name.to_string());
                        if members.contains_key(id.name.as_str())
                            && (table_access
                                || matches!(
                                    sem.nodes().parent_kind(node.id()),
                                    AstKind::ObjectProperty(_)
                                ))
                        {
                            continue;
                        }
                    }
                    if id.name.starts_with('_') {
                        blocked.insert(id.name.to_string());
                    }
                    continue;
                }
                AstKind::IdentifierReference(id) => {
                    if sc.get_reference(id.reference_id()).symbol_id() == Some(symbol)
                        && !matches!(sem.nodes().parent_kind(node.id()), AstKind::StaticMemberExpression(field) if is_table(&field.object))
                    {
                        closed = false;
                    }
                    id.name.as_str()
                }
                AstKind::BindingIdentifier(id) => id.name.as_str(),
                AstKind::StringLiteral(text) => {
                    let Some(name) = text.value.as_str() else {
                        continue;
                    };
                    name
                }
                AstKind::TemplateElement(element) => element.value.raw.as_str(),
                _ => continue,
            };
            if let Some(i) = table.fields.iter().position(|key| *key == name) {
                metadata[i].conflict = true;
            }
            if name.starts_with('_') || FIELD_NAMES.contains(&name) {
                blocked.insert(name.to_owned());
                occupied.insert(name.to_owned());
            }
        }
        for field in &mut metadata {
            field.reads.sort_unstable();
        }
        if !closed {
            occupied.extend(blocked.iter().cloned());
        }
        Ok(Self {
            handlers,
            registration,
            blocked,
            occupied,
            metadata,
        })
    }
}

// Accept a pair only when every longest alignment of the exact fingerprints
// requires that pair. Equal neighbouring handlers and insertion/deletion ties
// therefore leave holes instead of shifting the remainder of the command set.
fn align(a: &[(usize, bool)], b: &[(usize, bool)]) -> Vec<Option<usize>> {
    let (n, m) = (a.len(), b.len());
    let mut before = vec![vec![0u16; m + 1]; n + 1];
    for i in 0..n {
        for j in 0..m {
            before[i + 1][j + 1] = if a[i] == b[j] {
                before[i][j] + 1
            } else {
                before[i][j + 1].max(before[i + 1][j])
            };
        }
    }
    let total = before[n][m];
    let mut links = vec![None; n];
    let mut after = vec![0u16; m + 1];
    for i in (0..n).rev() {
        let mut row = vec![0; m + 1];
        let mut count = 0;
        let mut candidate = None;
        for j in (0..m).rev() {
            row[j] = if a[i] == b[j] {
                if before[i][j] + 1 + after[j + 1] == total {
                    count += 1;
                    candidate = Some(j);
                }
                after[j + 1] + 1
            } else {
                after[j].max(row[j + 1])
            };
        }
        if count == 1 && (0..=m).all(|j| before[i][j] + after[j] < total) {
            links[i] = candidate;
        }
        after = row;
    }
    links
}

fn correspondence(
    src: &Index,
    dst: &Index,
    reference: &Table<'_>,
    target: &Table<'_>,
) -> Vec<Option<usize>> {
    let same_layout = reference.entries.len() == target.entries.len()
        && !src.registration.is_empty()
        && src.registration == dst.registration
        && reference
            .entries
            .iter()
            .zip(target.entries)
            .all(|(a, b)| a.2 == b.2)
        && src
            .handlers
            .iter()
            .zip(&dst.handlers)
            .all(|pair| match pair {
                (Some(a), Some(b)) => {
                    a.body == b.body || a.packet.is_some() && a.packet == b.packet
                }
                (None, None) => true,
                _ => false,
            });
    if same_layout {
        return (0..target.entries.len()).map(Some).collect();
    }
    let signatures = |index: &Index, table: &Table<'_>, missing| {
        index
            .handlers
            .iter()
            .zip(table.entries)
            .map(|(f, (_, _, wide))| (f.as_ref().map_or(missing, |handler| handler.body), *wide))
            .collect::<Vec<_>>()
    };
    let mut matches = align(
        &signatures(dst, target, usize::MAX),
        &signatures(src, reference, usize::MAX - 1),
    );
    let mut owners = HashMap::new();
    let mut reverse = HashMap::new();
    let mut ranks = HashMap::new();
    for (i, pair) in matches.iter().enumerate() {
        if let Some(j) = pair
            && let (Some(a), Some(b)) = (&dst.handlers[i], &src.handlers[*j])
        {
            owners
                .entry(a.owner)
                .or_insert_with(HashSet::new)
                .insert(b.owner);
            reverse
                .entry(b.owner)
                .or_insert_with(HashSet::new)
                .insert(a.owner);
            ranks
                .entry(a.owner)
                .or_insert_with(Vec::new)
                .push((a.rank, b.rank));
        }
    }
    // Registration order is independent of declaration order. A crossing
    // inside a module contradicts the proposed sequence alignment.
    ranks.retain(|_, group| {
        group.sort_unstable();
        group.windows(2).all(|pair| pair[0].1 < pair[1].1)
    });
    for (i, pair) in matches.iter_mut().enumerate() {
        if let Some(j) = *pair
            && let (Some(a), Some(b)) = (&dst.handlers[i], &src.handlers[j])
            && (owners[&a.owner].len() != 1
                || reverse[&b.owner].len() != 1
                || !ranks.contains_key(&a.owner))
        {
            *pair = None;
        }
    }
    matches
}

pub fn transfer(
    reference: &Program<'_>,
    reference_table: Table<'_>,
    tsv: &str,
    target: &Program<'_>,
    target_table: Table<'_>,
    names: &Mapping,
) -> Result<Names> {
    let mut shapes = HashMap::new();
    let src = Index::collect(reference, &reference_table, &mut shapes)?;
    let dst = Index::collect(target, &target_table, &mut shapes)?;
    let pairs = correspondence(&src, &dst, &reference_table, &target_table);
    let mut labels = HashMap::new();
    let owner = format!("bootstrap.{}", reference_table.class);
    let mut unique = HashSet::new();
    for row in tsv.lines().filter(|line| line.starts_with("cs2\t")) {
        let fields: Vec<_> = row.split('\t').collect();
        let ["cs2", class, member, _, slot, _, _, name] = fields[..] else {
            anyhow::bail!("invalid CS2 reference row")
        };
        ensure!(
            class == owner
                && labels
                    .insert(member, (slot.parse::<u16>()?, name))
                    .is_none(),
            "invalid CS2 reference owner or duplicate member {member}"
        );
        ensure!(
            name.is_empty() || is_identifier(name) && unique.insert(name),
            "invalid or duplicate CS2 mnemonic {name}"
        );
    }
    let mut mnemonics = Vec::new();
    let mut properties = String::new();
    let mut blocked = dst.blocked;
    let mut occupied = dst.occupied;
    if let Some(fields) = names.properties.get("bootstrap") {
        blocked.extend(fields.keys().chain(fields.values()).cloned());
        occupied.extend(fields.keys().chain(fields.values()).cloned());
    }
    for (i, name) in FIELD_NAMES.iter().enumerate() {
        let member = target_table.fields[i];
        if member.starts_with('_')
            && src.metadata[i].verified(reference_table.entries.len())
            && dst.metadata[i].verified(target_table.entries.len())
            && src.metadata[i].reads == dst.metadata[i].reads
            && src.metadata[i].error_table == dst.metadata[i].error_table
            && !occupied.contains(*name)
            && !names.properties.get("bootstrap").is_some_and(|fields| {
                fields.contains_key(member) || fields.values().any(|v| v == member)
            })
        {
            writeln!(
                properties,
                "property\tbootstrap\t{member}\t\t\t\t{name}\treference CS2 {}",
                reference_table.fields[i]
            )?;
        }
    }
    for ((member, _, _), pair) in target_table.entries.iter().zip(pairs) {
        let Some(index) = pair else {
            mnemonics.push(None);
            continue;
        };
        let (key, id, _) = &reference_table.entries[index];
        let &(slot, name) = labels
            .get(key.as_str())
            .with_context(|| format!("missing CS2 reference {key}"))?;
        ensure!(slot == *id, "wrong reference source ID for {key}");
        if name.is_empty() {
            mnemonics.push(None);
            continue;
        }
        mnemonics.push(Some(name.to_owned()));
        let property = format!("_{name}");
        if !blocked.contains(member) && !occupied.contains(&property) {
            writeln!(
                properties,
                "property\tbootstrap\t{member}\t\t\t\t{property}\treference CS2 {key}"
            )?;
        }
    }
    Ok(Names {
        mnemonics,
        properties,
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use oxc_allocator::Allocator;
    use oxc_span::SourceType;

    #[test]
    fn tied_alignments_keep_only_forced_pairs_and_respect_operand_width() {
        let a = (1, false);
        let b = (2, false);
        let c = (3, true);
        assert_eq!(align(&[a, b, c], &[a, b, b, c]), [Some(0), None, Some(3)]);
        assert_eq!(
            align(&[a, b, b, c], &[a, b, c]),
            [Some(0), None, None, Some(2)]
        );
        assert_eq!(
            align(&[a, b, c], &[a, (2, true), c]),
            [Some(0), None, Some(2)]
        );
        assert_eq!(align(&[a, b, c], &[b, a, c]), [None, None, Some(2)]);
    }

    fn fixture(extra: &str, reverse: bool) -> Names {
        let arena = Allocator::default();
        let reference = html5_js::parse(
            &arena,
            r#"
            var a=function(){var q={_ab:{slot:1,wide:false},_ac:{slot:0,wide:false}};return q;}();
            var b=function(){
                var x=function(s){s._xx++}, y=function(s){s._xx--};
                a._ab._run=function(c){return f(c,x)};
                a._ac._run=function(c){return f(c,y)};
            }();
        "#,
            SourceType::script(),
        )
        .unwrap();
        let first = "m._uv._go=function(b){return k(b,i)};";
        let second = "m._uw._go=function(b){return k(b,j)};";
        let handlers = if reverse {
            format!("{second}{first}")
        } else {
            format!("{first}{second}")
        };
        let code=format!("var m=function(){{var t={{_uv:{{code:0,big:false}},_uw:{{code:1,big:false}}}};return t;}}();
            var n=function(){{
                var i=function(r){{r._tt++}}, j=function(r){{r._tt--}};
                {handlers}
            }}();{extra}");
        let target = html5_js::parse(&arena, &code, SourceType::script()).unwrap();
        let src = Table {
            class: "a",
            entries: &[("_ab".into(), 1, false), ("_ac".into(), 0, false)],
            fields: ["slot", "wide"],
        };
        let dst = Table {
            class: "m",
            entries: &[("_uv".into(), 0, false), ("_uw".into(), 1, false)],
            fields: ["code", "big"],
        };
        let tsv = "cs2\tbootstrap.a\t_ab\t858:0:slot:wide\t1\t\t0\tincrement\ncs2\tbootstrap.a\t_ac\t858:0:slot:wide\t0\t\t1\tdecrement\n";
        transfer(&reference, src, tsv, &target, dst, &Mapping::default()).unwrap()
    }

    #[test]
    fn follows_helpers_and_declarations_not_permuted_cache_ids() {
        let result = fixture("", false);
        assert_eq!(
            result.mnemonics,
            [Some("increment".into()), Some("decrement".into())]
        );
        assert!(result.properties.contains("_uv\t\t\t\t_increment\t"));
        assert!(result.properties.contains("_uw\t\t\t\t_decrement\t"));
        assert!(fixture("", true).mnemonics.iter().all(Option::is_none));
    }

    #[test]
    fn metadata_needs_matching_reads_and_no_other_keys_or_writes() {
        fn labels(extra: &str) -> String {
            let arena = Allocator::default();
            let source = html5_js::parse(
                &arena,
                "var a=function(){var q={_ab:{_si:0,_wide:false}};return q;}();
                 if (r._wide) { f(r._si); }
                 function debug(a,b,c,d) { x.push({time:0, trigger:a, _si:b, error:c, js:d}); }",
                SourceType::script(),
            )
            .unwrap();
            let text = format!(
                "var m=function(){{var q={{_cd:{{_id:0,_flag:false}}}};return q;}}();
                 if (s._flag) {{ g(s._id); }}
                 function debug(e,f,g,h) {{ y.push({{time:0, trigger:e, _id:f, error:g, js:h}}); }}
                 {extra}"
            );
            let target = html5_js::parse(&arena, &text, SourceType::script()).unwrap();
            let src = Table {
                class: "a",
                entries: &[("_ab".into(), 0, false)],
                fields: ["_si", "_wide"],
            };
            let dst = Table {
                class: "m",
                entries: &[("_cd".into(), 0, false)],
                fields: ["_id", "_flag"],
            };
            transfer(&source, src, "", &target, dst, &Mapping::default())
                .unwrap()
                .properties
        }
        assert!(labels("").contains("_id\t\t\t\topcode\t"));
        assert!(labels("").contains("_flag\t\t\t\tlargeOperand\t"));
        assert!(labels("x._id=1; x.largeOperand;").is_empty());
        assert!(labels("x.opcode; var y={_flag:1};").is_empty());
        assert!(labels("g(x._id); if (x._flag) {}").is_empty());
        assert!(labels("x['_flag']; x['opcode'];").is_empty());
        assert!(labels("var y={_id:1};").contains("largeOperand"));
        assert!(!labels("var y={_id:1};").contains("opcode"));
    }

    #[test]
    fn blocks_old_key_collisions_and_respects_table_scope() {
        assert_eq!(fixture("self._uv=1;", false).properties.lines().count(), 1);
        assert_eq!(
            fixture("function other(m){return m._uv;}", false)
                .properties
                .lines()
                .count(),
            1
        );
        assert_eq!(
            fixture("m._increment=1;", false).properties.lines().count(),
            1
        );
        assert_eq!(
            fixture("self._increment=1;", false)
                .properties
                .lines()
                .count(),
            2
        );
        assert_eq!(
            fixture("var alias=m; alias._increment=1;", false)
                .properties
                .lines()
                .count(),
            1
        );
        assert_eq!(fixture("m['_uv'];", false).properties.lines().count(), 1);
    }
}
