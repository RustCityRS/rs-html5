//! Compare obfuscated JavaScript before applying any name mappings.

use std::collections::HashMap;

use oxc_ast::{
    AstKind,
    ast::{Expression, Program, Statement},
};
use oxc_ast_visit::Visit;
use oxc_span::GetSpan;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct FunctionMatch {
    /// Byte offsets of the function in the two unmodified input files.
    pub reference: u32,
    pub target: u32,
    pub nodes: usize,
}

/// Return structural matches in target source order. A match is a naming hint.
/// Two functions may still refer to different objects outside their scopes.
pub fn match_functions(reference: &Program<'_>, target: &Program<'_>) -> Vec<FunctionMatch> {
    let reference = index(reference);
    let mut matches = Vec::new();
    for (shape, candidate) in index(target) {
        if let (Some((target, nodes)), Some(Some((reference, _)))) =
            (candidate, reference.get(&shape))
        {
            matches.push(FunctionMatch {
                reference: *reference,
                target,
                nodes,
            });
        }
    }
    matches.sort_unstable_by_key(|item| item.target);
    matches
}

// A repeated shape is ambiguous even when the other file has only one instance.
// Retain the actual normalized bytes so a hash collision cannot link two names.
type Index = HashMap<Vec<u8>, Option<(u32, usize)>>;

fn index(program: &Program<'_>) -> Index {
    let mut visitor = Collector::default();
    visitor.visit_program(program);
    visitor.index
}

#[derive(Default)]
struct Collector<'a> {
    index: Index,
    active: Vec<Shape<'a>>,
}

impl<'a> Visit<'a> for Collector<'a> {
    fn enter_node(&mut self, kind: AstKind<'a>) {
        if matches!(
            kind,
            AstKind::Function(_) | AstKind::ArrowFunctionExpression(_)
        ) {
            self.active.push(Shape {
                start: kind.span().start,
                ..Shape::default()
            });
        }
        // A closure contributes to the enclosing function and gets an independent
        // signature, so an edit elsewhere in the enclosing class won't hide it.
        for shape in &mut self.active {
            shape.record(kind);
        }
    }

    fn leave_node(&mut self, kind: AstKind<'a>) {
        for shape in &mut self.active {
            shape.bytes.push(u8::MAX);
        }
        if matches!(
            kind,
            AstKind::Function(_) | AstKind::ArrowFunctionExpression(_)
        ) {
            let shape = self.active.pop().unwrap();
            // Avoid linking trivial getters and empty initializers by coincidence.
            if shape.nodes >= 10 {
                self.index
                    .entry(shape.bytes)
                    .and_modify(|entry| *entry = None)
                    .or_insert(Some((shape.start, shape.nodes)));
            }
        }
    }
}

#[derive(Default)]
struct Shape<'a> {
    start: u32,
    nodes: usize,
    names: HashMap<&'a str, u32>,
    bytes: Vec<u8>,
}

pub(super) fn initializer(expr: &Expression<'_>) -> Vec<u8> {
    #[derive(Default)]
    struct Init<'a>(Shape<'a>);
    impl<'a> Visit<'a> for Init<'a> {
        fn enter_node(&mut self, kind: AstKind<'a>) {
            self.0.record(kind);
        }

        fn leave_node(&mut self, _: AstKind<'a>) {
            self.0.bytes.push(u8::MAX);
        }
    }
    let mut visitor = Init::default();
    visitor.visit_expression(expr);
    visitor.0.bytes
}

/// CS2 uses many identical wrappers. Retain their full normalized ASTs, even
/// when a body is too short or too common for the unique function matcher.
pub(super) fn handler_shape<'a>(statements: &[Statement<'a>]) -> Vec<u8> {
    #[derive(Default)]
    struct Handler<'a> {
        shape: Shape<'a>,
        errors: usize,
    }

    impl<'a> Visit<'a> for Handler<'a> {
        fn enter_node(&mut self, kind: AstKind<'a>) {
            if matches!(kind, AstKind::NewExpression(expr) if expr.callee.is_specific_id("Error")) {
                self.errors += 1;
            }
            // Build-specific error numbers change independently of the opcode.
            if self.errors > 0
                && let AstKind::StringLiteral(value) = kind
                && let Some(number) = value.value.as_str().and_then(|s| s.strip_suffix(' '))
                && !number.is_empty()
                && number.bytes().all(|b| b.is_ascii_digit())
            {
                self.shape.bytes.push(kind.ty() as u8);
                self.shape.text(b"# ");
            } else {
                self.shape.record(kind);
            }
        }

        fn leave_node(&mut self, kind: AstKind<'a>) {
            self.shape.bytes.push(u8::MAX);
            if matches!(kind, AstKind::NewExpression(expr) if expr.callee.is_specific_id("Error")) {
                self.errors -= 1;
            }
        }
    }
    let mut collector = Handler::default();
    for stmt in statements {
        collector.visit_statement(stmt);
    }
    collector.shape.bytes
}

impl<'a> Shape<'a> {
    fn text(&mut self, value: &[u8]) {
        self.bytes.extend((value.len() as u32).to_le_bytes());
        self.bytes.extend(value);
    }

    fn identifier(&mut self, name: &'a str, property: bool) {
        // The obfuscator uses _aa through _zzz for members. Short properties
        // such as x, y, id and url are observable and must retain their names.
        let member = name.strip_prefix('_').is_some_and(|s| {
            (2..=3).contains(&s.len()) && s.bytes().all(|c| c.is_ascii_lowercase())
        });
        let compact =
            name.len() <= 2 || (name.len() == 3 && name.bytes().all(|c| c.is_ascii_lowercase()));
        if member || (!property && compact && name != "top") {
            self.bytes.push(1);
            let next = self.names.len() as u32;
            let id = *self.names.entry(name).or_insert(next);
            self.bytes.extend(id.to_le_bytes());
        } else {
            self.bytes.push(0);
            self.text(name.as_bytes());
        }
    }

    fn record(&mut self, kind: AstKind<'a>) {
        self.nodes += 1;
        self.bytes.push(kind.ty() as u8);
        // The visitor traverses children, but operators, literal values and
        // optional expression slots are scalar fields and need their own bytes.
        match kind {
            AstKind::BindingIdentifier(id) => self.identifier(id.name.as_str(), false),
            AstKind::IdentifierReference(id) => self.identifier(id.name.as_str(), false),
            AstKind::IdentifierName(id) => self.identifier(id.name.as_str(), true),
            AstKind::LabelIdentifier(id) => self.identifier(id.name.as_str(), false),
            AstKind::PrivateIdentifier(id) => self.text(id.name.as_str().as_bytes()),
            AstKind::StringLiteral(s) => self.text(s.value.as_bytes()),
            AstKind::NumericLiteral(n) => self.bytes.extend(n.value.to_le_bytes()),
            AstKind::BooleanLiteral(b) => self.bytes.push(b.value as u8),
            AstKind::BigIntLiteral(n) => self.text(n.value.as_str().as_bytes()),
            AstKind::TemplateElement(t) => self.text(t.value.raw.as_str().as_bytes()),
            AstKind::RegExpLiteral(r) => {
                self.text(r.regex.pattern.text.as_str().as_bytes());
                self.bytes.push(r.regex.flags.bits());
            }
            AstKind::BinaryExpression(e) => self.bytes.push(e.operator as u8),
            AstKind::LogicalExpression(e) => self.bytes.push(e.operator as u8),
            AstKind::UnaryExpression(e) => self.bytes.push(e.operator as u8),
            AstKind::AssignmentExpression(e) => self.bytes.push(e.operator as u8),
            AstKind::UpdateExpression(e) => self.bytes.extend([e.operator as u8, e.prefix as u8]),
            AstKind::CallExpression(e) => self.bytes.push(e.optional as u8),
            AstKind::ComputedMemberExpression(e) => self.bytes.push(e.optional as u8),
            AstKind::StaticMemberExpression(e) => self.bytes.push(e.optional as u8),
            AstKind::PrivateFieldExpression(e) => self.bytes.push(e.optional as u8),
            AstKind::ObjectProperty(p) => self
                .bytes
                .extend([p.shorthand as u8, p.key.is_computed() as u8]),
            AstKind::ObjectMethodProperty(p) => {
                self.bytes.extend([p.kind as u8, p.key.is_computed() as u8])
            }
            AstKind::VariableDeclaration(d) => self.bytes.push(d.kind as u8),
            AstKind::ForStatement(s) => self.bytes.extend([
                s.init.is_some() as u8,
                s.test.is_some() as u8,
                s.update.is_some() as u8,
            ]),
            AstKind::ForOfStatement(s) => self.bytes.push(s.r#await as u8),
            AstKind::Function(f) => {
                self.bytes
                    .extend([f.r#type as u8, f.r#async as u8, f.generator as u8])
            }
            AstKind::ArrowFunctionExpression(f) => self.bytes.push(f.r#async as u8),
            AstKind::YieldExpression(e) => self.bytes.push(e.delegate as u8),
            _ => {}
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use oxc_allocator::Allocator;
    use oxc_parser::Source;
    use oxc_span::SourceType;

    fn compare(reference: &str, target: &str) -> Vec<FunctionMatch> {
        let arena = Allocator::default();
        let parse = |source: &str| {
            let result = Source::from_str(source, SourceType::cjs(), &arena).parse();
            assert!(result.diagnostics.is_empty(), "{:?}", result.diagnostics);
            result.program
        };
        match_functions(&parse(reference), &parse(target))
    }

    #[test]
    fn returns_byte_offsets_in_target_order() {
        let a = "/*é*/ var a=function(x){return x._abc + x._abc}, b=function(x){return x._def / 7}";
        let b = "z = function(p){ return p._ww / 7; }; y = function(q){ return q._xx + q._xx; };";
        let found = compare(a, b);
        assert_eq!(found.len(), 2);
        assert_eq!(found[0].reference, a.rfind("function").unwrap() as u32);
        assert_eq!(found[0].target, b.find("function").unwrap() as u32);
        assert_eq!(found[1].reference, a.find("function").unwrap() as u32);
        assert_eq!(found[1].target, b.rfind("function").unwrap() as u32);
    }

    #[test]
    fn preserves_operators_literals_aliasing_and_external_names() {
        let a = "function f(x){return Math.min(x._abc, x._abc + 7)}";
        for b in [
            "function g(y){return Math.min(y._xx, y._yy + 7)}",
            "function g(y){return Math.min(y._xx, y._xx - 7)}",
            "function g(y){return Math.min(y._xx, y._xx + 8)}",
            "function g(y){return Math.max(y._xx, y._xx + 7)}",
            "function g(y){return other.min(y._xx, y._xx + 7)}",
        ] {
            assert!(compare(a, b).is_empty(), "{b}");
        }
    }

    #[test]
    fn rejects_ambiguous_matches_on_either_side() {
        let a = "function a(x){return x._abc + x._abc}";
        let b = "function b(y){return y._aa + y._aa} function c(z){return z._bb + z._bb}";
        assert!(compare(a, b).is_empty());
        assert!(compare(b, a).is_empty());
    }

    #[test]
    fn retains_nested_matches_when_the_outer_function_changes() {
        let a = "function a(){ return n => Math.floor(n * 64) }";
        let b = "function b(){ console.log(7); return x => Math.floor(x * 64) }";
        let found = compare(a, b);
        assert_eq!(found.len(), 1);
        assert_eq!(found[0].target, b.find("x =>").unwrap() as u32);
    }
}
