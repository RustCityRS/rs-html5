//! Local, semantics-preserving rewrites for the JavaScript input pass. Rebuild
//! semantic information after this pass before doing any symbol-based renaming.
mod locals;

use oxc_allocator::{Allocator, ArenaVec, TakeIn};
use oxc_ast::{
    ast::{
        BinaryOperator, Expression, FunctionBody, LogicalOperator, Program, Statement,
        UnaryOperator,
    },
    builder::AstBuilder,
};
use oxc_ast_visit::{VisitMut, walk_mut};
use oxc_semantic::{Scoping, SemanticBuilder};
use oxc_span::{GetSpan, Span};

/// Fold integer constants and strip empty debug checks. In function bodies,
/// raise discarded short circuits and conditional returns into explicit branches,
/// inline immediate return aliases, and make eligible locals lexical bindings.
pub fn simplify<'a>(allocator: &'a Allocator, program: &mut Program<'a>) {
    let semantics = SemanticBuilder::new().with_build_nodes(true).build(program);
    if !semantics.diagnostics.is_empty() {
        return;
    }
    let locals = locals::Locals::analyze(&semantics.semantic);
    let scoping = semantics.semantic.into_scoping();
    let ast = AstBuilder::from_program(allocator, program);
    Simplify {
        ast,
        scoping,
        locals,
        in_function: false,
    }
    .visit_program(program);
}

struct Simplify<'a> {
    ast: AstBuilder<'a>,
    scoping: Scoping,
    locals: locals::Locals,
    in_function: bool,
}

/// Stay within exactly representable integers. In particular, don't change
/// the sign of zero or manufacture identifiers for NaN and Infinity.
fn safe_integer(n: f64) -> bool {
    n.fract() == 0.0 && n.abs() < 9_007_199_254_740_992.0 && !(n == 0.0 && n.is_sign_negative())
}

fn integer(expr: &Expression<'_>) -> Option<f64> {
    let (literal, sign) = match expr.without_parentheses() {
        Expression::UnaryExpression(e) if e.operator == UnaryOperator::UnaryNegation => {
            (e.argument.without_parentheses(), -1.0)
        }
        literal => (literal, 1.0),
    };
    let Expression::NumericLiteral(number) = literal else {
        return None;
    };
    let n = sign * number.value;
    safe_integer(n).then_some(n)
}

fn truth(expr: &Expression<'_>) -> Option<bool> {
    match expr.without_parentheses() {
        Expression::BooleanLiteral(b) => Some(b.value),
        Expression::NullLiteral(_) => Some(false),
        _ => integer(expr).map(|value| value != 0.0),
    }
}

impl<'a> Simplify<'a> {
    fn number(&self, span: Span, n: f64) -> Option<Expression<'a>> {
        if !safe_integer(n) {
            return None;
        }
        let literal = Expression::new_numeric_literal(span, n.abs(), None, &self.ast);
        Some(if n < 0.0 {
            Expression::new_unary_expression(span, UnaryOperator::UnaryNegation, literal, &self.ast)
        } else {
            literal
        })
    }

    fn fold(&self, expr: &Expression<'_>) -> Option<Expression<'a>> {
        use BinaryOperator as Op;
        let boolean = |b| Some(Expression::new_boolean_literal(expr.span(), b, &self.ast));
        if let Expression::UnaryExpression(e) = expr {
            return match e.operator {
                UnaryOperator::LogicalNot => boolean(!truth(&e.argument)?),
                UnaryOperator::BitwiseNot => {
                    self.number(e.span, f64::from(!(integer(&e.argument)? as i64 as i32)))
                }
                _ => None,
            };
        }
        let Expression::BinaryExpression(e) = expr else {
            return None;
        };
        let a = integer(&e.left)?;
        let b = integer(&e.right)?;
        // Narrow via i64 to wrap modulo 2^32 before shifting, as JS does.
        let (x, y) = (a as i64 as i32, b as i64 as i32);
        let value = match e.operator {
            Op::Addition => a + b,
            Op::Subtraction => a - b,
            Op::Multiplication => a * b,
            Op::Division => a / b,
            Op::Remainder => a % b,
            Op::ShiftLeft => f64::from(x.wrapping_shl(y as u32)),
            Op::ShiftRight => f64::from(x.wrapping_shr(y as u32)),
            Op::ShiftRightZeroFill => f64::from((x as u32).wrapping_shr(y as u32)),
            Op::BitwiseOR => f64::from(x | y),
            Op::BitwiseAnd => f64::from(x & y),
            Op::BitwiseXOR => f64::from(x ^ y),
            Op::LessThan => return boolean(a < b),
            Op::LessEqualThan => return boolean(a <= b),
            Op::GreaterThan => return boolean(a > b),
            Op::GreaterEqualThan => return boolean(a >= b),
            Op::Equality | Op::StrictEquality => return boolean(a == b),
            Op::Inequality | Op::StrictInequality => return boolean(a != b),
            _ => return None,
        };
        self.number(e.span, value)
    }

    /// Only an adjacent declaration and return, with one binding, one read
    /// and no intervening scope. Never substitute into callee position, where
    /// an extracted method reference would acquire a different receiver.
    fn inline_return(&self, before: &mut Statement<'a>, after: &mut Statement<'a>) -> bool {
        let Statement::VariableDeclaration(vars) = before else {
            return false;
        };
        if vars.kind.is_using() {
            return false;
        }
        let [decl] = &mut vars.declarations[..] else {
            return false;
        };
        let Statement::ReturnStatement(ret) = after else {
            return false;
        };
        let Some(Expression::Identifier(read)) = &ret.argument else {
            return false;
        };
        let Some(binding) = decl.id.get_binding_identifier() else {
            return false;
        };
        let (Some(symbol), Some(reference)) = (binding.symbol_id.get(), read.reference_id.get())
        else {
            return false;
        };
        let scope = self.scoping.symbol_scope_id(symbol);
        let flags = self.scoping.scope_flags(scope);
        if matches!(binding.name.as_str(), "arguments" | "eval")
            || !flags.is_function()
            || flags.contains_direct_eval()
            || self.scoping.get_reference(reference).scope_id() != scope
            || !self.scoping.symbol_redeclarations(symbol).is_empty()
            || self.scoping.get_resolved_reference_ids(symbol) != [reference]
            || decl
                .init
                .as_ref()
                .is_none_or(Expression::is_anonymous_function_definition)
        {
            return false;
        }
        ret.argument = decl.init.take();
        true
    }

    fn block(&self, stmt: Statement<'a>) -> Statement<'a> {
        Statement::new_block_statement(
            stmt.span(),
            ArenaVec::from_array_in([stmt], &self.ast),
            &self.ast,
        )
    }

    fn branch(&self, value: &mut Expression<'a>, returns: bool) -> Statement<'a> {
        let span = value.span();
        let expression = value.take_in(&self.ast);
        self.block(if returns {
            Statement::new_return_statement(span, Some(expression), &self.ast)
        } else {
            Statement::new_expression_statement(span, expression, &self.ast)
        })
    }

    /// Raise conditional expressions only when they provide a whole return
    /// value or their result is discarded. Preserve short-circuit evaluation.
    fn raise(&self, stmt: &mut Statement<'a>) {
        let span = stmt.span();
        let (expr, returns) = match stmt {
            Statement::ReturnStatement(ret) => {
                let Some(arg) = &mut ret.argument else { return };
                (arg, true)
            }
            Statement::ExpressionStatement(s) => (&mut s.expression, false),
            _ => return,
        };
        let (test, yes, no) = match expr.without_parentheses_mut() {
            Expression::ConditionalExpression(cond) => (
                cond.test.take_in(&self.ast),
                self.branch(&mut cond.consequent, returns),
                Some(self.branch(&mut cond.alternate, returns)),
            ),
            Expression::LogicalExpression(logic)
                if !returns && logic.operator != LogicalOperator::Coalesce =>
            {
                let mut test = logic.left.take_in(&self.ast);
                if logic.operator == LogicalOperator::Or {
                    test = Expression::new_unary_expression(
                        test.span(),
                        UnaryOperator::LogicalNot,
                        test,
                        &self.ast,
                    );
                }
                (test, self.branch(&mut logic.right, false), None)
            }
            _ => return,
        };
        *stmt = Statement::new_if_statement(span, test, yes, no, &self.ast);
    }
}

fn empty(stmt: &Statement<'_>) -> bool {
    matches!(stmt, Statement::EmptyStatement(_))
        || matches!(stmt, Statement::BlockStatement(block) if block.body.is_empty())
}

impl<'a> VisitMut<'a> for Simplify<'a> {
    fn visit_expression(&mut self, expr: &mut Expression<'a>) {
        walk_mut::walk_expression(self, expr);
        if let Some(value) = self.fold(expr) {
            *expr = value;
        }
    }

    fn visit_function_body(&mut self, body: &mut FunctionBody<'a>) {
        let outer = self.in_function;
        self.in_function = true;
        walk_mut::walk_function_body(self, body);
        self.locals.apply(body);
        self.in_function = outer;
    }

    fn visit_statements(&mut self, body: &mut ArenaVec<'a, Statement<'a>>) {
        if self.in_function {
            for index in (1..body.len()).rev() {
                let (head, tail) = body.split_at_mut(index);
                if self.inline_return(&mut head[index - 1], &mut tail[0]) {
                    body.remove(index - 1);
                }
            }
        }
        walk_mut::walk_statements(self, body);
        // Avoid making a later string expression into a directive prologue.
        if self.in_function
            && !body.iter().any(|s| {
                matches!(s, Statement::ExpressionStatement(e)
            if matches!(e.expression.without_parentheses(), Expression::StringLiteral(_)))
            })
        {
            body.retain(|stmt| !matches!(stmt, Statement::EmptyStatement(_)));
        }
    }

    fn visit_statement(&mut self, stmt: &mut Statement<'a>) {
        walk_mut::walk_statement(self, stmt);
        if !self.in_function {
            return;
        }
        self.raise(stmt);
        let Statement::IfStatement(branch) = stmt else {
            return;
        };
        if branch.alternate.as_ref().is_some_and(empty) {
            branch.alternate = None;
        }
        // Empty debug scaffolding is common in these releases. Never discard
        // an unreachable block that could contain hoisted var/function bindings.
        let literal = truth(&branch.test);
        if empty(&branch.consequent) && literal.is_some() && branch.alternate.is_none() {
            *stmt = Statement::new_empty_statement(branch.span, &self.ast);
        } else if literal == Some(true)
            && branch.alternate.is_none()
            && matches!(branch.consequent, Statement::BlockStatement(_))
        {
            *stmt = branch.consequent.take_in(&self.ast);
        } else if literal == Some(false)
            && empty(&branch.consequent)
            && matches!(branch.alternate, Some(Statement::BlockStatement(_)))
        {
            *stmt = branch.alternate.take().unwrap();
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use oxc_codegen::Codegen;
    use oxc_parser::Source;
    use oxc_span::SourceType;

    fn print(js: &str, transform: bool) -> String {
        let allocator = Allocator::default();
        let mut parsed = Source::from_str(js, SourceType::script(), &allocator).parse();
        assert!(parsed.diagnostics.is_empty(), "{:?}", parsed.diagnostics);
        if transform {
            simplify(&allocator, &mut parsed.program);
        }
        Codegen::new().build(&parsed.program).code
    }

    fn check(js: &str, expected: &str) {
        let actual = print(js, true);
        assert_eq!(print(&actual, false), print(expected, false), "{js}");
    }

    #[test]
    fn folds_exact_numbers_and_masks_shift_counts() {
        check(
            "const data=[(7 + 9) * 2, (1 << 33) | 1, -1 >>> 0, 4294967297 & 1, !0, 32 < 11];",
            "const data=[32, 3, 4294967295, 1, true, false];",
        );
        for expr in [
            "1 / 0",
            "0 / 0",
            "1 / 2",
            "0 * -1",
            "-8 % 2",
            "(-0) + 1",
            "9007199254740991 + 1",
            "value + 0",
            "object.value * 0",
            "null + 1",
            "'4' + 5",
            "2n + 2n",
        ] {
            let source = format!("const x = {expr};");
            check(&source, &source);
        }
    }

    #[test]
    fn inlines_adjacent_single_read_returns_only() {
        check(
            "function f(x) { var a = x.value; var b = a; return b; }",
            "function f(x) { return x.value; }",
        );
        check(
            "function f(){const v = sideEffect(); return v;}",
            "function f(){return sideEffect();}",
        );
        for body in [
            "var a=foo(); log(); return a;",
            "var a=()=>1; return a;",
            "var a=obj.method;return a();",
        ] {
            let source = format!("function f(x){{{body}}}");
            check(&source, &source.replace("var a", "const a"));
        }
        for body in [
            "record(()=>a); var a=foo(); return a;",
            "var a=a;return a;",
            "var a;var a=x;return a;",
            "let a=class {}; return a;",
            "var a=eval('a');return a;",
            "var arguments = x;return arguments;",
            "with (obj) {var a=1;return a;}",
            "var {a}=x;return a;",
            "var x=3;return x;",
        ] {
            let source = format!("function f(x){{{body}}}");
            check(&source, &source);
        }
    }

    #[test]
    fn uses_const_only_for_initialized_locals_with_no_binding_writes() {
        check(
            "function f() { var point = read(); var x; var y = 0; x = point.x; point.y++; y += x; return y; }",
            "function f() { const point = read(); let x; let y = 0; x = point.x; point.y++; y += x; return y; }",
        );
        for write in [
            "x++",
            "--x",
            "x = next()",
            "x |= 2",
            "x ??= 0",
            "({x} = obj)",
            "[x] = values",
        ] {
            let js = format!("function f() {{ var x = 1; {write}; use(x); }}");
            check(&js, &js.replace("var x", "let x"));
        }
        check(
            "var shared = 4; function a(){var value = shared; use(value)} function b(){var value=0; value++;}",
            "var shared = 4; function a(){const value = shared; use(value)} function b(){let value=0; value++;}",
        );
    }

    #[test]
    fn keeps_hoisted_dynamic_captured_and_repeated_bindings() {
        for source in [
            "var root = 1; use(root);",
            "function f(){use(x); var x=1;}",
            "function f(){x=2; var x;}",
            "function f(){use(typeof x); var x=1;}",
            "function f(){var x=x||0; use(x);}",
            "function f(){var x=1; var x=2; use(x);}",
            "function f(){var x=1; if(flag){var x=2;} use(x);}",
            "function f(x){var x=1; use(arguments);}",
            "function f(x=2){var x; use(x);}",
            "function f({x}){var x=1; use(x);}",
            "function f(){var x=1; use(()=>x);}",
            "function f(){use(g()); var x=1; function g(){return x;}}",
            "function f(){var x=1; if(flag){function x(){}} use(x);}",
            "function f(){var x=1; eval('x = 2'); use(x);}",
            "function f(){var x=1; function g(){eval('x++')} g();}",
            "function f(){var x=1; with(o){x++} use(x);}",
            "function f(){{var x=1;} use(x);}",
            "function f(){while (tick()){var x=1; use(x);}}",
            "function f(){for(var i=0;i<3;i++){queue(()=>i);}}",
            "function f(){for(var p in obj) use(p);}",
            "function f(){if(flag){var x=1;} use(x);}",
            "function f(){var x=1,y=x; use(y);}",
            "function f(){var {x}=read(); use(x);}",
            "function f(){var arguments=1; use(arguments);}",
            "function f(){var let=1; use(let);}",
        ] {
            check(source, source);
        }
    }

    #[test]
    fn raises_discarded_short_circuits_and_conditional_returns() {
        check(
            "function f() { test() && a(); x || b(); y ? t() : u();return obj.flag ? obj.first : obj.second; }",
            "function f() { if (test()) {a();} if (!x) {b();} if (y) {t();} else {u();} if (obj.flag) {return obj.first;} else {return obj.second;} }",
        );
        for source in [
            "function f(){ return x && y; }",
            "function f(){ return (true ? obj.method : another)(); }",
            "function f(){ return typeof (true ? missing : x); }",
            "function f(){ return x ?? y; }",
            "x && y();",
        ] {
            check(source, source);
        }
    }

    #[test]
    fn keeps_bindings_directives_and_observable_tests() {
        check(
            "function f(){ if(false){} if(1<2){ foo(); }else{} if(obj.flag){} }",
            "function f(){ {foo();} if(obj.flag){} }",
        );
        check(
            "function f(){if(false){} 'use strict'; return this;}",
            "function f(){; 'use strict'; return this;}",
        );
        for source in [
            "function f(){if(false){var local=3;} return local;}",
            "function f(){if(false){function local(){}} return local;}",
            "if(false){}",
        ] {
            check(source, source);
        }
    }

    #[test]
    fn archived_client_survives_reanalysis_and_codegen() {
        let file = std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("../../clients/rs3/822/obf/bootstrap.js");
        let js = std::fs::read_to_string(file).unwrap();
        let arena = Allocator::default();
        let mut script = crate::parse(&arena, &js, SourceType::script()).unwrap();
        let old = crate::inspect(&script).unwrap();
        let before = Codegen::new().build(&script).code;
        simplify(&arena, &mut script);
        let bindings = SemanticBuilder::new().with_build_nodes(true).build(&script);
        assert!(bindings.diagnostics.is_empty());
        let printed = Codegen::new()
            .with_scoping(Some(bindings.semantic.into_scoping()))
            .build(&script)
            .code;
        assert!(before.matches("if (false)").count() > printed.matches("if (false)").count() + 400);
        assert!(before.matches("var ").count() > printed.matches("var ").count() + 1_000);
        assert!(printed.contains("const ") && printed.contains("let "));
        let next = crate::parse(&arena, &printed, SourceType::script()).unwrap();
        let validated = SemanticBuilder::new()
            .with_check_syntax_error(true)
            .build(&next);
        assert!(
            validated.diagnostics.is_empty(),
            "{:?}",
            validated.diagnostics.first()
        );
        let new = crate::inspect(&next).unwrap();
        assert_eq!(old.version, new.version);
        assert_eq!(old.workers, new.workers);
    }
}
