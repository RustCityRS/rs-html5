//! The boot IIFE installs a few short global aliases on window or self.
//! Inline immutable aliases at unbound read sites only. Leave the actual
//! registrations intact for external host code and scripts evaluated later.
use anyhow::{Result, ensure};
use html5_js::ordered;
use oxc_ast::{
    AstKind,
    ast::{AssignmentOperator, AssignmentTarget, Expression, Program, Statement},
};
use oxc_semantic::SemanticBuilder;
use oxc_span::GetSpan;
use std::collections::{HashMap, HashSet};

pub(super) fn fold(program: &Program<'_>) -> Result<Option<String>> {
    let Some((_, init)) = ordered(program).find(|(label, _)| *label == "BrowserRuntime") else {
        return Ok(None);
    };
    let Expression::CallExpression(call) = init.without_parentheses() else {
        return Ok(None);
    };
    let Expression::FunctionExpression(f) = call.callee.without_parentheses() else {
        return Ok(None);
    };
    let Some(body) = &f.body else { return Ok(None) };
    let analysis = SemanticBuilder::new().with_build_nodes(true).build(program);
    ensure!(analysis.diagnostics.is_empty(), "invalid runtime bindings");
    let sem = analysis.semantic;
    let sc = sem.scoping();
    if sc.root_unresolved_references().contains_key("eval")
        || sc
            .scope_descendants_from_root()
            .any(|s| sc.scope_flags(s).is_with())
    {
        return Ok(None);
    }

    // Only a local assigned from both arms of the self/window guard qualifies.
    let mut hosts = HashMap::new();
    let mut writes = HashSet::new();
    let mut repeated = HashSet::new();
    for n in sem.nodes().iter() {
        let key = match n.kind() {
            AstKind::AssignmentExpression(a) => {
                if let AssignmentTarget::AssignmentTargetIdentifier(id) = &a.left
                    && let Expression::Identifier(from) = &a.right
                    && matches!(from.name.as_str(), "window" | "self")
                    && sc.get_reference(from.reference_id()).symbol_id().is_none()
                    && let Some(local) = sc.get_reference(id.reference_id()).symbol_id()
                    && sc.symbol_scope_id(local) == f.scope_id()
                    && a.operator == AssignmentOperator::Assign
                {
                    *hosts.entry(local).or_insert(0) |= if from.name == "self" { 1 } else { 2 };
                }
                a.left
                    .as_member_expression()
                    .and_then(|m| m.static_property_name())
            }
            AstKind::UpdateExpression(u) => u
                .argument
                .as_member_expression()
                .and_then(|m| m.static_property_name()),
            AstKind::UnaryExpression(u) if u.operator.is_delete() => u
                .argument
                .as_member_expression()
                .and_then(|m| m.static_property_name()),
            _ => None,
        };
        if let Some(key) = key.and_then(|s| s.as_str())
            && !writes.insert(key)
        {
            repeated.insert(key);
        }
    }
    let mut edits = Vec::new();
    let mut top: Vec<_> = body.statements.iter().collect();
    while let Some(stmt) = top.pop() {
        if let Statement::BlockStatement(block) = stmt {
            top.extend(&block.body);
            continue;
        }
        let Statement::ExpressionStatement(stmt) = stmt else {
            continue;
        };
        let Expression::AssignmentExpression(a) = &stmt.expression else {
            continue;
        };
        let AssignmentTarget::StaticMemberExpression(member) = &a.left else {
            continue;
        };
        let Expression::Identifier(host) = &member.object else {
            continue;
        };
        let Some(local) = sc.get_reference(host.reference_id()).symbol_id() else {
            continue;
        };
        let key = member.property.name.as_str();
        if a.operator != AssignmentOperator::Assign
            || hosts.get(&local) != Some(&3)
            || repeated.contains(key)
            || sem
                .symbol_references(local)
                .filter(|r| r.is_write())
                .count()
                != 2
        {
            continue;
        }
        let (replacement, binding) = match &a.right {
            Expression::NullLiteral(_) => ("null", None),
            Expression::Identifier(id) => {
                let Some(sym) = sc.get_reference(id.reference_id()).symbol_id() else {
                    continue;
                };
                if sc.symbol_scope_id(sym) != sc.root_scope_id()
                    || sc.symbol_is_mutated(sym)
                    || sc.symbol_span(sym).start >= init.span().start
                    || sc.symbol_declarations(sym).count() != 1
                {
                    continue;
                }
                (id.name.as_str(), Some(sym))
            }
            _ => continue,
        };
        let Some(refs) = sc.root_unresolved_references().get(key) else {
            continue;
        };
        if refs.iter().any(|r| sc.get_reference(*r).is_write()) {
            continue;
        }
        for r in refs {
            let r = sc.get_reference(*r);
            let span = sem.reference_span(r);
            if !r.is_read()
                || span.start < init.span().end
                || binding.is_some_and(|sym| {
                    sc.find_binding(r.scope_id(), replacement.into()) != Some(sym)
                })
                || matches!(sem.nodes().parent_kind(r.node_id()), AstKind::ObjectProperty(p) if p.shorthand)
            {
                continue;
            }
            edits.push((span, replacement));
        }
    }
    if edits.is_empty() {
        return Ok(None);
    }
    edits.sort_unstable_by_key(|(span, _)| span.start);
    let source = program.source_text;
    let mut result = String::with_capacity(source.len());
    let mut end = 0;
    for (span, replacement) in edits {
        result.push_str(&source[end..span.start as usize]);
        result.push_str(replacement);
        end = span.end as usize;
    }
    result.push_str(&source[end..]);
    Ok(Some(result))
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn folds_only_unshadowed_immutable_aliases() {
        let source = "var Heap={}; var BrowserRuntime=function(){var a;if(self!==undefined){a=self}else{a=window}a._nil=null;{a._heap=Heap;}a._moving=null; a._mut=null;}(); var f=function(_nil,Heap){return [_nil,_heap]}; use(_nil,_heap,_moving,_mut,{_nil},this._nil); self._moving=1;_mut=1;";
        let arena = oxc_allocator::Allocator::default();
        let js = html5_js::parse(&arena, source, oxc_span::SourceType::script()).unwrap();
        let out = fold(&js).unwrap().unwrap();
        assert_eq!(out, source.replace("use(_nil,_heap,", "use(null,Heap,"));
    }
}
