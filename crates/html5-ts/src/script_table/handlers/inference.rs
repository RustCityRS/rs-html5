//! Infer each service contract only from calls on a captured initializer
//! argument. A conflict, unknown result or unsupported statement cancels the
//! entire module so that no registrations can be dropped or reordered.
use super::*;
use oxc_ast::ast::{
    AssignmentOperator, BinaryOperator, LogicalOperator, SimpleAssignmentTarget, UnaryOperator,
};

#[derive(Debug, Clone, Copy, Eq, PartialEq)]
pub(super) enum Value {
    Number,
    Text,
    Boolean,
    Void,
}
use Value::{Boolean, Number, Text, Void};

impl Value {
    fn ty(self) -> &'static str {
        match self {
            Number => "number",
            Text => "string",
            Boolean => "boolean",
            Void => "void",
        }
    }
}

#[derive(Default)]
pub(super) enum Shape {
    #[default]
    Unused,
    Leaf(Value),
    Object(BTreeMap<String, (Option<Vec<Value>>, Shape)>),
    Array(Box<Shape>),
}

enum Path {
    Field(String, Option<Vec<Value>>),
    Index,
}

impl Shape {
    fn observe(&mut self, steps: &[Path], result: Value) -> Option<Value> {
        match steps.split_first() {
            None => {
                if matches!(self, Self::Unused) {
                    *self = Self::Leaf(result);
                }
                let Self::Leaf(value) = self else { return None };
                Some(*value)
            }
            Some((Path::Field(name, args), rest)) => {
                if matches!(self, Self::Unused) {
                    *self = Self::Object(BTreeMap::new());
                }
                let Self::Object(fields) = self else {
                    return None;
                };
                let (signature, child) = fields
                    .entry(name.clone())
                    .or_insert_with(|| (args.clone(), Self::Unused));
                if signature != args {
                    return None;
                }
                child.observe(rest, result)
            }
            Some((Path::Index, rest)) => {
                if matches!(self, Self::Unused) {
                    *self = Self::Array(Box::default())
                }
                let Self::Array(child) = self else {
                    return None;
                };
                child.observe(rest, result)
            }
        }
    }

    pub(super) fn render(&self) -> Option<String> {
        Some(match self {
            Self::Unused => return None,
            Self::Leaf(value) => value.ty().to_owned(),
            Self::Array(item) => format!("{}[]", item.render()?),
            Self::Object(fields) => {
                let mut src = String::from("{\n");
                for (name, (args, ty)) in fields {
                    let params = if let Some(args) = args {
                        let list = args
                            .iter()
                            .enumerate()
                            .map(|(i, t)| format!("arg{}: {}", i + 1, t.ty()))
                            .collect::<Vec<_>>()
                            .join(", ");
                        format!("({list})")
                    } else {
                        String::new()
                    };
                    writeln!(src, "    {name}{params}: {};", indent(&ty.render()?)).unwrap();
                }
                src.push('}');
                src
            }
        })
    }
}

pub(super) struct Context<'s> {
    slots: &'s [String; 8],
    arg: &'s str,
    services: &'s mut BTreeMap<String, Shape>,
    deps: &'s mut BTreeSet<String>,
    locals: BTreeMap<String, Value>,
    pub(super) uses_strings: bool,
}

impl<'s> Context<'s> {
    pub(super) fn new(
        slots: &'s [String; 8],
        arg: &'s str,
        services: &'s mut BTreeMap<String, Shape>,
        deps: &'s mut BTreeSet<String>,
    ) -> Option<Self> {
        if services.contains_key(arg) {
            return None;
        }
        Some(Self {
            slots,
            arg,
            services,
            deps,
            locals: BTreeMap::new(),
            uses_strings: false,
        })
    }

    fn state(&self, expr: &Expression<'_>) -> Option<usize> {
        let Expression::StaticMemberExpression(field) = expr else {
            return None;
        };
        if field.optional || !field.object.is_specific_id(self.arg) {
            return None;
        }
        self.slots
            .iter()
            .position(|name| name.as_str() == field.property.name)
    }

    fn stack(&mut self, base: &Expression<'_>, index: &Expression<'_>) -> Option<Value> {
        let kind = match self.state(base)? {
            2 => Number,
            4 => {
                self.uses_strings = true;
                Text
            }
            _ => return None,
        };
        self.expect(index, Number)?;
        Some(kind)
    }

    fn path<'a>(&mut self, expr: &Expression<'a>, steps: &mut Vec<Path>) -> Option<&'a str> {
        match expr {
            Expression::Identifier(id) if self.services.contains_key(id.name.as_str()) => {
                Some(id.name.as_str())
            }
            Expression::StaticMemberExpression(target) if !target.optional => {
                let service = self.path(&target.object, steps)?;
                steps.push(Path::Field(target.property.name.to_string(), None));
                Some(service)
            }
            Expression::ComputedMemberExpression(target) if !target.optional => {
                let service = self.path(&target.object, steps)?;
                self.expect(&target.expression, Number)?;
                steps.push(Path::Index);
                Some(service)
            }
            Expression::CallExpression(call) if !call.optional => {
                let Expression::StaticMemberExpression(method) = &call.callee else {
                    return None;
                };
                if method.optional {
                    return None;
                }
                let service = self.path(&method.object, steps)?;
                let mut args = Vec::new();
                for value in &call.arguments {
                    args.push(self.expr(value.as_expression()?, None)?);
                }
                steps.push(Path::Field(method.property.name.to_string(), Some(args)));
                Some(service)
            }
            _ => None,
        }
    }

    fn expect(&mut self, e: &Expression<'_>, ty: Value) -> Option<()> {
        (self.expr(e, Some(ty))? == ty).then_some(())
    }

    fn expr(&mut self, e: &Expression<'_>, hint: Option<Value>) -> Option<Value> {
        let e = e.without_parentheses();
        match e {
            Expression::NumericLiteral(n) if n.value.is_finite() => Some(Number),
            Expression::StringLiteral(_) => Some(Text),
            Expression::BooleanLiteral(_) => Some(Boolean),
            Expression::Identifier(id) => self.locals.get(id.name.as_str()).copied(),
            Expression::UnaryExpression(u) => {
                let ty = match u.operator {
                    UnaryOperator::LogicalNot => Boolean,
                    UnaryOperator::BitwiseNot | UnaryOperator::UnaryNegation => Number,
                    _ => return None,
                };
                self.expect(&u.argument, ty)?;
                Some(ty)
            }
            Expression::LogicalExpression(b)
                if matches!(b.operator, LogicalOperator::Or | LogicalOperator::And) =>
            {
                self.expect(&b.left, Boolean)?;
                self.expect(&b.right, Boolean)?;
                Some(Boolean)
            }
            Expression::BinaryExpression(b) => {
                if matches!(b.operator, BinaryOperator::In | BinaryOperator::Instanceof) {
                    return None;
                }
                let lhs = self.expr(&b.left, Some(Number))?;
                if !b.operator.is_equality() && lhs != Number {
                    return None;
                }
                self.expect(&b.right, lhs)?;
                Some(if b.operator.is_compare() || b.operator.is_equality() {
                    Boolean
                } else {
                    Number
                })
            }
            Expression::ConditionalExpression(c) => {
                self.expect(&c.test, Boolean)?;
                let ty = self.expr(&c.consequent, hint)?;
                self.expect(&c.alternate, ty)?;
                Some(ty)
            }
            Expression::StaticMemberExpression(_) if matches!(self.state(e), Some(3 | 5 | 7)) => {
                Some(Number)
            }
            Expression::ComputedMemberExpression(m)
                if self.state(&m.object).is_some() && !m.optional =>
            {
                self.stack(&m.object, &m.expression)
            }
            Expression::UpdateExpression(u) => {
                let SimpleAssignmentTarget::StaticMemberExpression(m) = &u.argument else {
                    return None;
                };
                if m.optional
                    || !m.object.is_specific_id(self.arg)
                    || ![3, 5, 7]
                        .iter()
                        .any(|i| self.slots[*i].as_str() == m.property.name)
                {
                    return None;
                }
                Some(Number)
            }
            Expression::StaticMemberExpression(m)
                if ident(&m.object).is_some_and(|root| {
                    root.as_bytes().first().is_some_and(u8::is_ascii_uppercase)
                        && !self.services.contains_key(root)
                }) =>
            {
                let name = ident(&m.object)?;
                if m.optional
                    || name.len() < 4
                    || name == self.arg
                    || self.locals.contains_key(name)
                {
                    return None;
                }
                self.deps.insert(name.to_owned());
                Some(Number)
            }
            Expression::CallExpression(call)
                if !call.optional
                    && matches!(&call.callee,Expression::StaticMemberExpression(m) if m.object.is_specific_id("Math")&&!m.optional) =>
            {
                let Expression::StaticMemberExpression(method) = &call.callee else {
                    unreachable!()
                };
                let expected = match method.property.name.as_str() {
                    "random" => 0,
                    "floor" | "ceil" | "abs" | "sqrt" => 1,
                    "pow" | "min" | "max" => 2,
                    _ => return None,
                };
                if call.arguments.len() != expected {
                    return None;
                }
                for a in &call.arguments {
                    self.expect(a.as_expression()?, Number)?;
                }
                Some(Number)
            }
            _ => {
                let result = hint?;
                let mut steps = Vec::new();
                let root = self.path(e, &mut steps)?;
                if steps.is_empty()
                    || (result == Void && !matches!(steps.last(), Some(Path::Field(_, Some(_)))))
                {
                    return None;
                }
                self.services.get_mut(root)?.observe(&steps, result)
            }
        }
    }

    fn operation(&mut self, e: &Expression<'_>) -> Option<()> {
        match e {
            Expression::AssignmentExpression(a) => {
                let ty = match &a.left {
                    AssignmentTarget::ComputedMemberExpression(m)
                        if !m.optional && a.operator == AssignmentOperator::Assign =>
                    {
                        self.stack(&m.object, &m.expression)?
                    }
                    AssignmentTarget::StaticMemberExpression(m)
                        if !m.optional
                            && m.object.is_specific_id(self.arg)
                            && [3, 5, 7]
                                .iter()
                                .any(|i| self.slots[*i].as_str() == m.property.name)
                            && matches!(
                                a.operator,
                                AssignmentOperator::Subtraction
                                    | AssignmentOperator::Addition
                                    | AssignmentOperator::Assign
                            ) =>
                    {
                        Number
                    }
                    _ => return None,
                };
                self.expect(&a.right, ty)
            }
            Expression::UpdateExpression(_) => self.expect(e, Number),
            Expression::CallExpression(_) => self.expect(e, Void),
            _ => None,
        }
    }

    fn block(&mut self, stmt: &Statement<'_>) -> Option<String> {
        let Statement::BlockStatement(b) = stmt else {
            return None;
        };
        Some(format!(
            "{{\n    {}\n}}",
            indent(&self.lines(&b.body, false)?)
        ))
    }

    // Only unique, initialized, unmutated top-level locals can become const.
    // Branch-local var, reassignments, side effects and nested functions are
    // unsupported. The original expression AST determines all stack updates.
    pub(super) fn lines(&mut self, body: &[Statement<'_>], top: bool) -> Option<String> {
        let mut src = String::new();
        for stmt in body {
            match stmt {
                Statement::VariableDeclaration(_) if top => {
                    let (name, value) = binding(stmt)?;
                    if name == self.arg
                        || !local(name)
                        || self.services.contains_key(name)
                        || self.locals.contains_key(name)
                    {
                        return None;
                    }
                    let ty = self.expr(value, Some(Number))?;
                    self.locals.insert(name.to_owned(), ty);
                    writeln!(src, "const {name} = {};", raw(value)).ok()?;
                }
                Statement::ExpressionStatement(s) => {
                    self.operation(&s.expression)?;
                    writeln!(src, "{};", raw(&s.expression)).ok()?;
                }
                Statement::IfStatement(s) => {
                    self.expect(&s.test, Boolean)?;
                    write!(src, "if ({}) {}", raw(&s.test), self.block(&s.consequent)?).ok()?;
                    if let Some(no) = &s.alternate {
                        write!(src, " else {}", self.block(no)?).ok()?;
                    }
                    src.push('\n');
                }
                Statement::BlockStatement(_) => writeln!(src, "{}", self.block(stmt)?).ok()?,
                Statement::ReturnStatement(s) if s.argument.is_none() => src.push_str("return;\n"),
                _ => return None,
            }
        }
        Some(src.trim_end().to_owned())
    }
}
