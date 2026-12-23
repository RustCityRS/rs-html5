//! Lift only self-contained data tables, leaving the original member keys intact.

use std::collections::HashSet;

use oxc_ast::ast::{
    BindingPattern, Expression, ObjectPropertyKind, PropertyKey, Statement, UnaryOperator,
    VariableDeclarationKind,
};
use oxc_codegen::{Codegen, CodegenOptions, IndentChar};

/// The caller establishes that the declaration can be a const and supplies its
/// binding name. This pass checks the initializer without executing client code.
pub fn literal_table(expr: &Expression<'_>, name: &str) -> Option<String> {
    let value = table_value(expr)?.without_parentheses();
    if !matches!(
        value,
        Expression::ObjectExpression(_) | Expression::ArrayExpression(_)
    ) || !is_literal(value)
    {
        return None;
    }

    let mut output = Codegen::new().with_options(CodegenOptions {
        single_quote: true,
        indent_char: IndentChar::Space,
        indent_width: 4,
        ..CodegenOptions::default()
    });
    output.print_str("const ");
    output.print_name(name);
    output.print_str(" = ");
    output.print_expression(value);
    output.print_str(" as const;\n");
    Some(output.into_source_text())
}

// In the shipped client many enums are wrapped in a zero-argument factory.
// Require either a direct return or a single binding returned unchanged.
pub(crate) fn table_value<'s, 'a>(expr: &'s Expression<'a>) -> Option<&'s Expression<'a>> {
    let Expression::CallExpression(call) = expr.without_parentheses() else {
        return Some(expr);
    };
    let Expression::FunctionExpression(factory) = call.callee.without_parentheses() else {
        return None;
    };
    if call.optional
        || !call.arguments.is_empty()
        || factory.r#async
        || factory.generator
        || factory.params.has_parameter()
    {
        return None;
    }
    let body = factory.body.as_ref()?;
    if !body.directives.is_empty() {
        return None;
    }
    match body.statements.as_slice() {
        [Statement::ReturnStatement(ret)] => ret.argument.as_ref(),
        [
            Statement::VariableDeclaration(vars),
            Statement::ReturnStatement(ret),
        ] => {
            let [binding] = vars.declarations.as_slice() else {
                return None;
            };
            let BindingPattern::BindingIdentifier(id) = &binding.id else {
                return None;
            };
            let Expression::Identifier(returned) = ret.argument.as_ref()?.without_parentheses()
            else {
                return None;
            };
            if id.name != returned.name
                || !matches!(
                    vars.kind,
                    VariableDeclarationKind::Var
                        | VariableDeclarationKind::Let
                        | VariableDeclarationKind::Const
                )
            {
                return None;
            }
            binding.init.as_ref()
        }
        _ => None,
    }
}

fn is_literal(expr: &Expression<'_>) -> bool {
    match expr.without_parentheses() {
        Expression::StringLiteral(_)
        | Expression::BooleanLiteral(_)
        | Expression::NullLiteral(_) => true,
        Expression::NumericLiteral(number) => number.value.is_finite(),
        Expression::UnaryExpression(unary) => {
            unary.operator == UnaryOperator::UnaryNegation
                && matches!(&unary.argument, Expression::NumericLiteral(n) if n.value.is_finite())
        }
        Expression::ArrayExpression(array) => array
            .elements
            .iter()
            .all(|item| item.as_expression().is_some_and(is_literal)),
        Expression::ObjectExpression(object) => {
            let mut keys = HashSet::new();
            object.properties.iter().all(|property| {
                let ObjectPropertyKind::ObjectProperty(property) = property else {
                    return false;
                };
                let Some(key) = static_key(&property.key) else {
                    return false;
                };
                key != "__proto__" && keys.insert(key) && is_literal(&property.value)
            })
        }
        _ => false,
    }
}

// Compare equivalent string and integer keys before emitting a TypeScript
// object. Duplicate keys are legal in JavaScript but fail type checking.
fn static_key(key: &PropertyKey<'_>) -> Option<String> {
    match key {
        PropertyKey::StaticIdentifier(id) => Some(id.name.to_string()),
        PropertyKey::StaticStringLiteral(s) => Some(s.value.as_str()?.to_owned()),
        PropertyKey::StaticNumericLiteral(n)
            if n.value.fract() == 0.0 && (0.0..=u32::MAX as f64).contains(&n.value) =>
        {
            Some(n.value.to_string())
        }
        _ => None,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use oxc_allocator::Allocator;
    use oxc_parser::Source;
    use oxc_span::SourceType;

    fn emit(init: &str) -> Option<String> {
        let arena = Allocator::default();
        let script = format!("var oq = {init};");
        let parsed = Source::from_str(&script, SourceType::cjs(), &arena).parse();
        assert!(parsed.diagnostics.is_empty(), "{:?}", parsed.diagnostics);
        let Statement::VariableDeclaration(vars) = &parsed.program.body[0] else {
            unreachable!()
        };
        literal_table(vars.declarations[0].init.as_ref().unwrap(), "Modes")
    }

    #[test]
    fn recognizes_equivalent_factories_and_direct_literals() {
        let table = "{_bwu: 0, _bww: 1, _bwx: -2}";
        for init in [
            table.to_owned(),
            format!("function(){{ var a = {table}; return a }}()"),
            format!("(function(){{ return {table} }})()"),
        ] {
            assert_eq!(
                emit(&init).unwrap(),
                "const Modes = {\n    _bwu: 0,\n    _bww: 1,\n    _bwx: -2\n} as const;\n"
            );
        }
    }

    #[test]
    fn prints_nested_data_without_renaming_keys() {
        let result = emit(r#"[{_a: true, 3: [null, -1], "a-b": "text"}]"#).unwrap();
        assert_eq!(
            result,
            "const Modes = [{\n    _a: true,\n    3: [null, -1],\n    'a-b': 'text'\n}] as const;\n"
        );
    }

    #[test]
    fn rejects_dependencies_effects_and_special_properties() {
        for init in [
            "{get x(){ return 1 }}",
            "{__proto__: null}",
            "{'__proto__': {}}",
            "{1:0, '1':1}",
            "{a:0, 'a':1}",
            "{x: {y: other}}",
            "{x: function(){}}",
            "{[k]: 1}",
            "{...a}",
            "[1,,2]",
            "[3, ...a]",
            "[read()]",
            "function(){var a={x:1};return b}()",
            "function(){var a={x:1};log();return a}()",
            "function(){var a={x:1},b=log();return a}()",
            "function(){return [1]}(sideEffect())",
            "function(x=sideEffect()){return [1]}()",
            "async function(){return [1]}()",
            "function*(){return [1]}()",
        ] {
            assert!(emit(init).is_none(), "{init}");
        }
    }
}
