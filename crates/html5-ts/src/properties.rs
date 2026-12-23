//! JavaScript workers are minified in separate scopes. Use the per-script
//! wire mapping for property definitions and reads on both sides of a message.
use anyhow::{Result, ensure};
use oxc_allocator::Allocator;
use oxc_ast::ast::{
    BinaryExpression, BinaryOperator, BindingIdentifier, ComputedMemberExpression, Expression,
    IdentifierName, Program, PropertyKey, Statement, StringLiteral,
};
use oxc_ast_visit::{VisitMut, walk_mut};
use std::collections::{BTreeMap, BTreeSet, HashSet};

/// A renamed property can have the same spelling as an unrelated original
/// property elsewhere in this script. Keep the evidence local to each module.
#[derive(Default)]
pub struct OriginalNames {
    pub members: BTreeMap<String, Option<String>>,
    pub locals: BTreeSet<String>,
}

struct Properties<'a, 'm> {
    arena: &'a Allocator,
    names: &'m BTreeMap<String, String>,
    seen: HashSet<String>,
    original: OriginalNames,
}

impl<'a> VisitMut<'a> for Properties<'a, '_> {
    fn visit_identifier_name(&mut self, id: &mut IdentifierName<'a>) {
        if let Some(to) = self.record(id.name.as_str()) {
            id.name = self.arena.alloc_str(to).into();
        }
    }
    fn visit_binding_identifier(&mut self, id: &mut BindingIdentifier<'a>) {
        self.original.locals.insert(id.name.to_string());
    }
    fn visit_property_key(&mut self, key: &mut PropertyKey<'a>) {
        if let PropertyKey::StringLiteral(text) | PropertyKey::StaticStringLiteral(text) = key {
            self.key(text);
        }
        walk_mut::walk_property_key(self, key);
    }
    fn visit_computed_member_expression(&mut self, expr: &mut ComputedMemberExpression<'a>) {
        if let Expression::StringLiteral(text) = &mut expr.expression {
            self.key(text);
        }
        walk_mut::walk_computed_member_expression(self, expr);
    }
    fn visit_binary_expression(&mut self, expr: &mut BinaryExpression<'a>) {
        if expr.operator == BinaryOperator::In
            && let Expression::StringLiteral(text) = &mut expr.left
        {
            self.key(text);
        }
        walk_mut::walk_binary_expression(self, expr);
    }
}
impl<'m> Properties<'_, 'm> {
    fn record(&mut self, old: &str) -> Option<&'m str> {
        let new = self.names.get(old).map(String::as_str);
        if new.is_some() {
            self.seen.insert(old.to_owned());
        }
        self.original
            .members
            .entry(new.unwrap_or(old).to_owned())
            .and_modify(|key| {
                if key.as_deref() != Some(old) {
                    *key = None;
                }
            })
            .or_insert_with(|| Some(old.to_owned()));
        new
    }
}
impl<'a> Properties<'a, '_> {
    // Shader symbols and UI strings use the same alphabet as JS keys.
    // A string literal is a property only in a property access or definition.
    fn key(&mut self, text: &mut StringLiteral<'a>) {
        if let Some(old) = text.value.as_str()
            && let Some(to) = self.record(old)
        {
            text.value = self.arena.alloc_str(to).into();
            text.raw = None;
        }
    }
}

pub fn rename<'a>(
    arena: &'a Allocator,
    program: &mut Program<'a>,
    names: &BTreeMap<String, String>,
) -> Result<BTreeMap<String, OriginalNames>> {
    let mut pass = Properties {
        arena,
        names,
        seen: HashSet::new(),
        original: OriginalNames::default(),
    };
    let mut modules = BTreeMap::new();
    for stmt in &mut program.body {
        if let Statement::VariableDeclaration(vars) = stmt {
            for decl in &mut vars.declarations {
                pass.visit_variable_declarator(decl);
                let original = std::mem::take(&mut pass.original);
                if let Some(id) = decl.id.get_binding_identifier() {
                    modules.insert(id.name.to_string(), original);
                }
            }
        } else {
            pass.visit_statement(stmt);
            pass.original = OriginalNames::default();
        }
    }
    for key in names.keys() {
        ensure!(
            pass.seen.contains(key),
            "property {key} is absent from script"
        );
    }
    Ok(modules)
}

#[cfg(test)]
mod tests {
    use super::*;
    use oxc_span::SourceType;
    #[test]
    fn keeps_the_original_spelling_in_each_module() {
        let arena = Allocator::default();
        let mut program = html5_js::parse(
            &arena,
            "var a = { '_old': 1 }, b = { _new: 2 }, c = { _new: 3, _old: 4 };",
            SourceType::script(),
        )
        .unwrap();
        let names = BTreeMap::from([("_old".into(), "_new".into())]);
        let modules = rename(&arena, &mut program, &names).unwrap();
        assert_eq!(modules["a"].members["_new"].as_deref(), Some("_old"));
        assert_eq!(modules["b"].members["_new"].as_deref(), Some("_new"));
        assert_eq!(modules["c"].members["_new"], None);
    }

    #[test]
    fn maps_message_fields_without_touching_locals_or_substrings() {
        let arena = Allocator::default();
        let mut program = html5_js::parse(
            &arena,
            "var _cr = 'prefix_cr'; postMessage({_cr: _cr}); event.data._cr; event.data['_cr'];",
            SourceType::script(),
        )
        .unwrap();
        let names = BTreeMap::from([("_cr".into(), "messageType".into())]);
        rename(&arena, &mut program, &names).unwrap();
        let js = oxc_codegen::Codegen::new().build(&program).code;
        assert!(js.contains("var _cr") && js.contains("prefix_cr"));
        assert_eq!(js.matches("messageType").count(), 3);
        assert!(rename(&arena, &mut program, &names).is_err());
    }
}
