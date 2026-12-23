//! Empty Gamepad API slots can be null, including before a pad is connected.
use anyhow::Result;
use oxc_allocator::{Allocator, Vec as ArenaVec};
use oxc_ast::ast::{BindingPattern, Expression, Statement};
use oxc_ast_visit::{Visit, walk};
use oxc_span::{GetSpan, SourceType};

struct Polls<'s> {
    source: &'s str,
    guards: Vec<(usize, String)>,
}

fn local<'s>(stmt: &Statement<'_>, source: &'s str) -> Option<(&'s str, &'s str)> {
    let Statement::VariableDeclaration(declarations) = stmt else {
        return None;
    };
    let [decl] = declarations.declarations.as_slice() else {
        return None;
    };
    let BindingPattern::BindingIdentifier(id) = &decl.id else {
        return None;
    };
    Some((
        id.span.source_text(source),
        decl.init.as_ref()?.span().source_text(source),
    ))
}

impl<'a> Visit<'a> for Polls<'_> {
    fn visit_statements(&mut self, body: &ArenaVec<'a, Statement<'a>>) {
        for group in body.windows(3) {
            let [devices, first, Statement::IfStatement(guard)] = group else {
                continue;
            };
            let Some((pads, "navigator.getGamepads()")) = local(devices, self.source) else {
                continue;
            };
            let Some((pad, read)) = local(first, self.source) else {
                continue;
            };
            let test = guard.test.span();
            if read == format!("{pads}[0]")
                && test.source_text(self.source) == format!("{pad} !== undefined")
                && let Statement::BlockStatement(block) = &guard.consequent
                && let Some(Statement::ForStatement(buttons)) = block.body.first()
                && let Some(Expression::BinaryExpression(limit)) = &buttons.test
                && limit.right.span().source_text(self.source) == format!("{pad}.buttons.length")
            {
                self.guards
                    .push((test.end as usize, format!(" && {pad} !== null")));
            }
        }
        walk::walk_statements(self, body);
    }
}

pub(super) fn repair(mut source: String) -> Result<String> {
    let arena = Allocator::default();
    let mut pass = Polls {
        source: &source,
        guards: Vec::new(),
    };
    pass.visit_program(&html5_js::parse(&arena, &source, SourceType::script())?);
    pass.guards.sort_unstable();
    for (end, text) in pass.guards.into_iter().rev() {
        source.insert_str(end, &text);
    }
    Ok(source)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn guard_empty_gamepad_slots_once() {
        let input = "function poll() { const list = navigator.getGamepads(); var pad = list[0]; if (pad !== undefined) { for (var i = 0; i < pad.buttons.length; i++) {} } }";
        let output = repair(input.to_owned()).unwrap();
        assert_eq!(
            output,
            input.replace("!== undefined", "!== undefined && pad !== null")
        );
        assert_eq!(repair(output.clone()).unwrap(), output);
        for other in [
            input.replace("navigator.getGamepads()", "getItems()"),
            input.replace("list[0]", "other[0]"),
            input.replace("pad !==", "other !=="),
            input.replace("pad.buttons", "otherpad.buttons"),
        ] {
            assert_eq!(repair(other.clone()).unwrap(), other);
        }
    }
}
