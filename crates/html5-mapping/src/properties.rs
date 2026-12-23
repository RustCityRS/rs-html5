//! Transfer a property only when paired reads and definitions agree across
//! both scripts. A member name in a JS capture is global to that script.
//! Matching a single method or a spelling cannot establish that correspondence.
use super::{Mapping, Owners, analysis::FunctionMatch, is_module};
use oxc_ast::{
    AstKind,
    ast::{AssignmentTarget, CallExpression, Expression, Program},
};
use oxc_semantic::{ScopeId, Scoping, Semantic, SemanticBuilder, SymbolId};
use oxc_span::GetSpan;
use std::{
    collections::{BTreeMap, HashMap, HashSet},
    fmt::Write,
};

#[derive(Clone, Copy, Debug, PartialEq)]
enum Receiver<'a> {
    This,
    Object,
    Local(usize),
    Module(&'a str),
    External,
}

#[derive(Clone, Copy)]
struct Site<'a> {
    name: &'a str,
    offset: u32,
    receiver: Receiver<'a>,
    definition: bool,
}

#[derive(Default)]
struct Index<'a> {
    sites: Vec<Site<'a>>,
    functions: HashMap<u32, u32>,
    taken: HashSet<&'a str>,
    blocked: HashSet<&'a str>,
}

fn compact(name: &str) -> bool {
    name.strip_prefix('_').is_some_and(|key| {
        (2..=3).contains(&key.len()) && key.bytes().all(|b| b.is_ascii_lowercase())
    })
}

fn root<'p, 'a>(expr: &'p Expression<'a>) -> &'p Expression<'a> {
    match expr.without_parentheses() {
        Expression::StaticMemberExpression(member) => root(&member.object),
        Expression::ComputedMemberExpression(member) => root(&member.object),
        Expression::CallExpression(call) => root(&call.callee),
        Expression::NewExpression(new) => root(&new.callee),
        value => value,
    }
}

fn sends_object(call: &CallExpression<'_>) -> bool {
    match call.callee.without_parentheses() {
        Expression::Identifier(id) => id.name == "postMessage",
        Expression::StaticMemberExpression(member) => matches!(
            member.property.name.as_str(),
            "postMessage" | "send" | "stringify"
        ),
        _ => false,
    }
}

// Follow aliases by resolved symbol, never by spelling. A local named "a" in
// one module may alias window and a different "a" may be a client object.
fn external_symbols(semantic: &Semantic<'_>) -> HashSet<SymbolId> {
    let scoping = semantic.scoping();
    let mut dependencies: HashMap<SymbolId, Vec<SymbolId>> = HashMap::new();
    let mut pending = Vec::new();
    let mut external = HashSet::new();
    for node in semantic.nodes().iter() {
        let (to, from) = match node.kind() {
            AstKind::CallExpression(call) if sends_object(call) => {
                if let Some(Expression::Identifier(id)) = call
                    .arguments
                    .first()
                    .and_then(|argument| argument.as_expression())
                    && let Some(symbol) = scoping.get_reference(id.reference_id()).symbol_id()
                {
                    pending.push(symbol);
                }
                continue;
            }
            AstKind::VariableDeclarator(decl) => {
                let (Some(id), Some(value)) = (decl.id.get_binding_identifier(), &decl.init) else {
                    continue;
                };
                (id.symbol_id(), value)
            }
            AstKind::AssignmentExpression(set) => {
                let AssignmentTarget::AssignmentTargetIdentifier(id) = &set.left else {
                    continue;
                };
                let Some(symbol) = scoping.get_reference(id.reference_id()).symbol_id() else {
                    continue;
                };
                (symbol, &set.right)
            }
            _ => continue,
        };
        let mut values = vec![from];
        while let Some(value) = values.pop() {
            match root(value) {
                Expression::ConditionalExpression(choice) => {
                    values.extend([&choice.consequent, &choice.alternate])
                }
                Expression::LogicalExpression(choice) => {
                    values.extend([&choice.left, &choice.right])
                }
                Expression::Identifier(id) if id.name != "undefined" => {
                    if let Some(symbol) = scoping.get_reference(id.reference_id()).symbol_id() {
                        dependencies.entry(symbol).or_default().push(to);
                    } else {
                        pending.push(to);
                    }
                }
                Expression::ThisExpression(_) if node.scope_id() == scoping.root_scope_id() => {
                    pending.push(to)
                }
                _ => {}
            }
        }
    }
    while let Some(symbol) = pending.pop() {
        if external.insert(symbol)
            && let Some(aliases) = dependencies.get(&symbol)
        {
            pending.extend(aliases);
        }
    }
    external
}

fn receiver<'a>(
    expr: &Expression<'a>,
    scope: ScopeId,
    scoping: &Scoping,
    external: &HashSet<SymbolId>,
) -> Receiver<'a> {
    match root(expr) {
        Expression::ThisExpression(_) if scope != scoping.root_scope_id() => Receiver::This,
        Expression::Identifier(id) => {
            let Some(symbol) = scoping.get_reference(id.reference_id()).symbol_id() else {
                return Receiver::External;
            };
            if external.contains(&symbol) {
                return Receiver::External;
            }
            let origin = scoping.symbol_scope_id(symbol);
            if origin == scoping.root_scope_id() {
                if is_module(id.name.as_str()) {
                    Receiver::Module(id.name.as_str())
                } else {
                    Receiver::External
                }
            } else {
                scoping
                    .scope_ancestors(scope)
                    .position(|s| s == origin)
                    .map_or(Receiver::External, Receiver::Local)
            }
        }
        _ => Receiver::External,
    }
}

impl<'a> Index<'a> {
    fn collect(program: &'a Program<'a>) -> Option<Self> {
        let analysis = SemanticBuilder::new().with_build_nodes(true).build(program);
        if !analysis.diagnostics.is_empty() {
            return None;
        }
        let semantic = analysis.semantic;
        let sc = semantic.scoping();
        if sc.root_unresolved_references().contains_key("eval")
            || sc
                .scope_descendants_from_root()
                .any(|scope| sc.scope_flags(scope).is_with())
        {
            return None;
        }
        let external = external_symbols(&semantic);
        let mut index = Self::default();
        let mut writes = HashSet::new();
        for node in semantic.nodes().iter() {
            match node.kind() {
                kind @ (AstKind::Function(_) | AstKind::ArrowFunctionExpression(_)) => {
                    let span = kind.span();
                    index.functions.insert(span.start, span.end);
                }
                AstKind::AssignmentExpression(set) => {
                    if let AssignmentTarget::StaticMemberExpression(field) = &set.left {
                        writes.insert(field.property.span.start);
                    }
                }
                AstKind::StringLiteral(value) => {
                    if let Some(name) = value.value.as_str() {
                        index.taken.insert(name);
                        index.blocked.insert(name);
                    }
                }
                AstKind::TemplateElement(value) => {
                    let text = value.value.raw.as_str();
                    index.taken.insert(text);
                    index.blocked.insert(text);
                }
                AstKind::IdentifierReference(id) => {
                    index.blocked.insert(id.name.as_str());
                }
                AstKind::BindingIdentifier(id) => {
                    index.blocked.insert(id.name.as_str());
                }
                AstKind::IdentifierName(id) => {
                    let name = id.name.as_str();
                    index.taken.insert(name);
                    if !compact(name) {
                        continue;
                    }
                    let offset = id.span.start;
                    let (receiver, definition) = match semantic.nodes().parent_kind(node.id()) {
                        AstKind::StaticMemberExpression(field) => (
                            receiver(&field.object, node.scope_id(), sc, &external),
                            writes.contains(&offset),
                        ),
                        AstKind::ObjectProperty(property)
                            if !property.shorthand && !property.key.is_computed() =>
                        {
                            // Object literal keys can cross the worker boundary
                            // without ever being read through a local variable.
                            for parent in semantic.nodes().ancestor_kinds(node.id()) {
                                match parent {
                                    AstKind::Function(_) | AstKind::ArrowFunctionExpression(_) => {
                                        break;
                                    }
                                    AstKind::CallExpression(call) if sends_object(call) => {
                                        index.blocked.insert(name);
                                        break;
                                    }
                                    AstKind::VariableDeclarator(decl) => {
                                        if let Some(id) = decl.id.get_binding_identifier()
                                            && external.contains(&id.symbol_id())
                                        {
                                            index.blocked.insert(name);
                                        }
                                        break;
                                    }
                                    _ => {}
                                }
                            }
                            (Receiver::Object, true)
                        }
                        _ => (Receiver::External, false),
                    };
                    if receiver == Receiver::External {
                        index.blocked.insert(name);
                    }
                    index.sites.push(Site {
                        name,
                        offset,
                        receiver,
                        definition,
                    });
                }
                _ => {}
            }
        }
        index.sites.sort_unstable_by_key(|site| site.offset);
        Some(index)
    }

    fn function(&self, start: u32) -> &[Site<'a>] {
        let Some(&end) = self.functions.get(&start) else {
            return &[];
        };
        let begin = self.sites.partition_point(|s| s.offset < start);
        let end = self.sites.partition_point(|s| s.offset < end);
        &self.sites[begin..end]
    }
}

fn protected(path: &str) -> bool {
    path.contains("/protocol/")
        || path.contains("WorkerMessage")
        || [
            "BrowserRuntime",
            "ClientScriptOpCode",
            "Js5NetMessageType",
            "PublicKeys",
            "ClientParameterIDs",
            "ClientParameters",
        ]
        .iter()
        .any(|name| path.ends_with(name))
}

fn usable(name: &str) -> bool {
    name.starts_with(|c: char| c.is_ascii_lowercase())
        && name.len() > 1
        && !matches!(
            name,
            "constructor"
                | "prototype"
                | "then"
                | "toString"
                | "valueOf"
                | "hasOwnProperty"
                | "isPrototypeOf"
                | "propertyIsEnumerable"
                | "toLocaleString"
                | "name"
                | "length"
                | "arguments"
                | "caller"
                | "apply"
                | "call"
                | "bind"
                | "opcode"
                | "serialID"
                | "packet"
                | "messageType"
                | "postMessage"
                | "onmessage"
                | "window"
                | "document"
                | "self"
                | "globalThis"
                | "location"
        )
}

#[derive(Default)]
struct Evidence {
    read: bool,
    definition: Option<u32>,
}

fn link<'a, 'b>(map: &mut HashMap<&'a str, Option<&'b str>>, from: &'a str, to: &'b str) {
    let slot = map.entry(from).or_insert(Some(to));
    if *slot != Some(to) {
        *slot = None;
    }
}

pub(super) fn transfer(
    reference: &Program<'_>,
    target: &Program<'_>,
    names: &Mapping,
    tsv: &str,
    matches: &[FunctionMatch],
    owners: &HashMap<&str, &str>,
) -> String {
    let mut properties = HashMap::new();
    let mut counts = HashMap::new();
    let mut wire = HashSet::new();
    for row in tsv.lines() {
        let cols: Vec<_> = row.split('\t').collect();
        let [kind, scope, member, _, _, _, label, _] = cols.as_slice() else {
            continue;
        };
        if *kind == "wire" {
            wire.insert(*label);
        }
        if *kind == "property" && *scope == "bootstrap" && usable(label) {
            *counts.entry(*label).or_insert(0) += 1;
            properties.insert(*member, *label);
        }
    }
    if properties.is_empty() {
        return String::new();
    }
    let (Some(mut src), Some(mut dst)) = (Index::collect(reference), Index::collect(target)) else {
        return String::new();
    };
    let reference_owners = Owners::new(reference);
    let target_owners = Owners::new(target);
    for site in &src.sites {
        if let Some(module) = reference_owners
            .at(site.offset)
            .and_then(|owner| names.get("bootstrap", owner))
            && protected(&module.path)
        {
            src.blocked.insert(site.name);
        }
    }
    for site in &dst.sites {
        if let Some(module) = target_owners
            .at(site.offset)
            .and_then(|owner| owners.get(owner))
            .and_then(|owner| names.get("bootstrap", owner))
            && protected(&module.path)
        {
            dst.blocked.insert(site.name);
        }
    }
    for fields in names.methods.values() {
        for (key, label) in fields {
            if properties
                .get(key.as_str())
                .is_some_and(|name| *name != label)
            {
                src.blocked.insert(key.as_str());
            }
        }
    }
    let mut forward = HashMap::new();
    let mut reverse = HashMap::new();
    let mut candidates = BTreeMap::new();
    for pair in matches {
        let a = src.function(pair.reference);
        let b = dst.function(pair.target);
        if a.len() != b.len() {
            continue;
        }
        let trusted = pair.nodes >= 50
            && match (
                reference_owners.at(pair.reference),
                target_owners.at(pair.target),
            ) {
                (Some(owner), Some(other)) => {
                    owners.get(other) == Some(&owner) && names.get("bootstrap", owner).is_some()
                }
                _ => false,
            };
        for (left, right) in a.iter().zip(b) {
            // Even weak or unlabelled matches can contradict a proposed pair.
            link(&mut forward, right.name, left.name);
            link(&mut reverse, left.name, right.name);
            let comparable = match (left.receiver, right.receiver) {
                (Receiver::Module(a), Receiver::Module(b)) => owners.get(b) == Some(&a),
                (a, b) => a == b,
            };
            if !trusted || !comparable || left.definition != right.definition {
                continue;
            }
            let entry = candidates
                .entry(right.name)
                .or_insert_with(Evidence::default);
            if right.definition {
                entry.definition.get_or_insert(right.offset);
            } else {
                entry.read = true;
            }
        }
    }
    let mut rows = String::new();
    for (key, evidence) in candidates {
        let (Some(offset), Some(Some(from))) = (evidence.definition, forward.get(key).copied())
        else {
            continue;
        };
        let Some(&label) = properties.get(from) else {
            continue;
        };
        if !evidence.read
            || reverse.get(from) != Some(&Some(key))
            || counts[label] != 1
            || wire.contains(label)
            || src.blocked.contains(from)
            || dst.blocked.contains(key)
            || dst.taken.contains(label)
        {
            continue;
        }
        writeln!(
            rows,
            "property\tbootstrap\t{key}\t\t\t{offset}\t{label}\treference bootstrap.{from}"
        )
        .unwrap();
    }
    rows
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{HEADER, init_mapping};
    use oxc_allocator::Allocator;
    use oxc_span::SourceType;

    fn script(key: &str, offset: u32) -> String {
        format!(
            r#"function(item) {{
            let sum=0;
            for (let i=0; i<item.length; ++i) {{
                sum += item[i] * {offset};
                sum &= 65535;
                sum ^= item[i] << (i & 7);
                sum += i * 41;
            }}
            item.{key}=sum;
            return (item.{key} + 42) & 255;
        }}"#
        )
    }

    fn compare(src: &str, dst: &str, path: &str, rows: &str) -> String {
        let arena = Allocator::default();
        let a = html5_js::parse(&arena, src, SourceType::script()).unwrap();
        let b = html5_js::parse(&arena, dst, SourceType::script()).unwrap();
        let tsv = format!("{HEADER}\nclass\tbootstrap.a\t\t\t0\t\t{path}\t\n{rows}");
        let names = Mapping::parse(&tsv).unwrap();
        let result = init_mapping(&a, &names, &b, &tsv);
        Mapping::parse(&result).unwrap();
        result
            .lines()
            .filter(|line| line.starts_with("property\t"))
            .collect::<Vec<_>>()
            .join("\n")
    }

    const COUNTER: &str = "property\tbootstrap\t_ab\t\t\t\tcounter\t\n";

    #[test]
    fn pairs_read_and_definition_in_known_modules() {
        let src = format!("var a={};", script("_ab", 257));
        let dst = format!("/*λ*/ var z={};", script("_xy", 257));
        let offset = dst.find("_xy").unwrap();
        let expected =
            format!("property\tbootstrap\t_xy\t\t\t{offset}\tcounter\treference bootstrap._ab");
        assert_eq!(compare(&src, &dst, "game/Thing", COUNTER), expected);
        // An unrelated local with the same spelling as the receiver is safe.
        let shadow = format!("{dst} function other(){{var item=window; item._zz=2;}}");
        assert_eq!(compare(&src, &shadow, "game/Thing", COUNTER), expected);
        for path in [
            "game/BrowserRuntime",
            "client/network/protocol/LoginProt",
            "game/ClientScriptOpCode",
        ] {
            assert!(compare(&src, &dst, path, COUNTER).is_empty());
        }
        let readonly = src.replace("item._ab=sum;", "sum+=item._ab;");
        assert!(
            compare(
                &readonly,
                &readonly.replace("_ab", "_xy"),
                "game/Thing",
                COUNTER
            )
            .is_empty()
        );
    }

    #[test]
    fn skips_special_names_wire_fields_and_label_collisions() {
        let src = format!("var a={};", script("_ab", 257));
        let dst = format!("var z={};", script("_xy", 257));
        for rows in [
            COUNTER.replace("counter", "then"),
            COUNTER.replace("counter", "opcode"),
            COUNTER.replace("property", "wire"),
            format!("{COUNTER}wire\th\t_zz\t\t\t\tcounter\t\n"),
            format!("{COUNTER}property\tbootstrap\t_ac\t\t\t\tcounter\t\n"),
            format!("{COUNTER}method\tbootstrap.a\t_ab\t\t\t0\tother\t\n"),
        ] {
            assert!(
                compare(&src, &dst, "game/Thing", &rows).is_empty(),
                "{rows}"
            );
        }
    }

    #[test]
    fn excludes_exposed_keys_aliases_and_dynamic_access() {
        let src = format!("var a={};", script("_ab", 257));
        let dst = format!("var z={};", script("_xy", 257));
        for other in [
            "window._xy=1;",
            "const b=self; const c=b; c._xy=1;",
            "let b=window || self; b._xy=0;",
            "let b=flag ? self : {}; b._xy=0;",
            "postMessage({_xy: 42});",
            "const data={_xy:1}; worker.postMessage(data);",
            "JSON.stringify({_xy:42});",
            "var _xy=1;",
            "value['_xy'];",
            "value[`_xy`];",
            "value.counter=1;",
            "value['counter'];",
            "eval(code);",
        ] {
            assert!(
                compare(&src, &format!("{dst} {other}"), "game/Thing", COUNTER).is_empty(),
                "{other}"
            );
        }
    }

    #[test]
    fn ambiguous_and_contradictory_evidence_is_rejected_both_ways() {
        let module = |first: &str, second: &str| {
            format!(
                "var a=function(){{let b={};let c={};return [b,c]}}();",
                script(first, 257),
                script(second, 103)
            )
        };
        for (src, dst) in [
            (module("_ab", "_cd"), module("_xy", "_xy")),
            (module("_ab", "_ab"), module("_xy", "_zz")),
        ] {
            assert!(compare(&src, &dst, "game/Thing", COUNTER).is_empty());
        }
    }
}
