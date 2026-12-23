//! Determine lexical eligibility against the original tree, including references
//! in guards and closures. Apply it only to surviving declarations after cleanup.
use std::collections::{HashMap, HashSet};

use oxc_ast::{
    AstKind,
    ast::{BindingPattern, FunctionBody, Statement, VariableDeclarationKind},
};
use oxc_semantic::{Semantic, SymbolFlags, SymbolId};

pub(super) struct Locals(HashMap<SymbolId, VariableDeclarationKind>);

impl Locals {
    pub(super) fn analyze(semantic: &Semantic<'_>) -> Self {
        let scopes = semantic.scoping();
        let nodes = semantic.nodes();
        let mut plan = HashMap::new();
        // A with-object can intercept both reads and writes at runtime.
        if scopes
            .scope_descendants_from_root()
            .any(|id| scopes.scope_flags(id).is_with())
        {
            return Self(plan);
        }

        // Annex B block-level function declarations can implicitly assign a
        // function-scoped var, even when they have a separate lexical symbol.
        let function_names: HashSet<_> = nodes
            .iter()
            .filter_map(|node| {
                let AstKind::Function(f) = node.kind() else {
                    return None;
                };
                f.id.as_ref().map(|id| id.name.as_str())
            })
            .collect();
        for node in nodes.iter() {
            let AstKind::VariableDeclaration(vars) = node.kind() else {
                continue;
            };
            if !vars.kind.is_var()
                || !matches!(nodes.parent_kind(node.id()), AstKind::FunctionBody(_))
            {
                continue;
            }
            let [decl] = &vars.declarations[..] else {
                continue;
            };
            let BindingPattern::BindingIdentifier(id) = &decl.id else {
                continue;
            };
            let name = id.name.as_str();
            if matches!(name, "arguments" | "eval" | "let" | "yield" | "await")
                || function_names.contains(name)
            {
                continue;
            }
            let Some(symbol) = id.symbol_id.get() else {
                continue;
            };
            let scope = scopes.symbol_scope_id(symbol);
            let flags = scopes.scope_flags(scope);
            if !flags.is_function()
                || flags.contains_direct_eval()
                || scopes.symbol_flags(symbol) != SymbolFlags::FunctionScopedVariable
                || !scopes.symbol_redeclarations(symbol).is_empty()
                || scopes.symbol_span(symbol) != id.span
            {
                continue;
            }
            // Reject captures and all access before initialization, including
            // writes, self-references, and typeof reads that would hit the TDZ.
            if semantic.symbol_references(symbol).any(|reference| {
                reference.scope_id() != scope
                    || semantic.reference_span(reference).start < vars.span.end
            }) {
                continue;
            }
            let kind = if decl.init.is_some() && !scopes.symbol_is_mutated(symbol) {
                VariableDeclarationKind::Const
            } else {
                VariableDeclarationKind::Let
            };
            plan.insert(symbol, kind);
        }
        Self(plan)
    }

    pub(super) fn apply(&self, body: &mut FunctionBody<'_>) {
        for stmt in &mut body.statements {
            if let Statement::VariableDeclaration(vars) = stmt
                && let [decl] = &vars.declarations[..]
                && let BindingPattern::BindingIdentifier(id) = &decl.id
                && let Some(symbol) = id.symbol_id.get()
                && let Some(&kind) = self.0.get(&symbol)
            {
                vars.kind = kind;
            }
        }
    }
}
