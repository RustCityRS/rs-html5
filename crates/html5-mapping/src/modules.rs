//! A constant table or enum has no methods to match. Pair reads of top-level
//! bindings in already matched functions, then compare the initializers.
use super::{
    Owners,
    analysis::{FunctionMatch, initializer},
    is_module,
};
use html5_js::declarations;
use oxc_ast::{AstKind, ast::Program};
use oxc_semantic::SemanticBuilder;
use oxc_span::GetSpan;
use std::collections::{HashMap, HashSet};

#[derive(Default)]
struct References<'a> {
    ends: HashMap<u32, u32>,
    // Retain local and unresolved uses as empty slots. A shadowed global
    // must neither vote for a module nor shift later reads out of alignment.
    reads: Vec<(u32, Option<&'a str>)>,
}

impl<'a> References<'a> {
    fn collect(program: &'a Program<'a>) -> Self {
        let mut result = Self::default();
        let analysis = SemanticBuilder::new().with_build_nodes(true).build(program);
        let scope = analysis.semantic.scoping();
        if !analysis.diagnostics.is_empty()
            || scope.root_unresolved_references().contains_key("eval")
            || scope
                .scope_descendants_from_root()
                .any(|s| scope.scope_flags(s).is_with())
        {
            return result;
        }
        for node in analysis.semantic.nodes().iter() {
            match node.kind() {
                kind @ (AstKind::Function(_) | AstKind::ArrowFunctionExpression(_)) => {
                    let span = kind.span();
                    result.ends.insert(span.start, span.end);
                }
                AstKind::IdentifierReference(id) => {
                    let reference = scope.get_reference(id.reference_id());
                    let name = id.name.as_str();
                    let global = reference.symbol_id().is_some_and(|symbol| {
                        scope.symbol_scope_id(symbol) == scope.root_scope_id()
                            && is_module(name)
                            && reference.is_read()
                    });
                    result.reads.push((id.span.start, global.then_some(name)));
                }
                _ => {}
            }
        }
        result.reads.sort_unstable_by_key(|r| r.0);
        result
    }

    fn function(&self, start: u32) -> &[(u32, Option<&'a str>)] {
        let Some(&end) = self.ends.get(&start) else {
            return &[];
        };
        let first = self.reads.partition_point(|r| r.0 < start);
        let last = self.reads.partition_point(|r| r.0 < end);
        &self.reads[first..last]
    }
}

pub(super) fn extend<'a, 'b>(
    reference: &'a Program<'a>,
    target: &'b Program<'b>,
    matches: &[FunctionMatch],
    owners: &mut HashMap<&'b str, &'a str>,
) {
    let left = References::collect(reference);
    let right = References::collect(target);
    let source = Owners::new(reference);
    let dest = Owners::new(target);
    let mut forward = HashMap::<_, HashSet<_>>::new();
    let mut reverse = HashMap::<_, HashSet<_>>::new();
    for (&b, &a) in owners.iter() {
        forward.entry(b).or_default().insert(a);
        reverse.entry(a).or_default().insert(b);
    }
    let mut evidence = HashMap::<_, HashSet<_>>::new();
    for pair in matches {
        let l = left.function(pair.reference);
        let r = right.function(pair.target);
        if l.len() != r.len() {
            continue;
        }
        let caller = dest.at(pair.target).filter(|name| {
            pair.nodes >= 30
                && owners
                    .get(name)
                    .is_some_and(|owner| Some(*owner) == source.at(pair.reference))
        });
        for ((_, a), (_, b)) in l.iter().zip(r) {
            let (Some(a), Some(b)) = (*a, *b) else {
                continue;
            };
            // Short or unmatched callers can contradict, but never establish, a link.
            forward.entry(b).or_default().insert(a);
            reverse.entry(a).or_default().insert(b);
            if let Some(caller) = caller {
                evidence.entry((a, b)).or_default().insert(caller);
            }
        }
    }
    let src = declarations(reference);
    let dst = declarations(target);
    for ((a, b), callers) in evidence {
        if owners.contains_key(b) || forward[b].len() != 1 || reverse[a].len() != 1 {
            continue;
        }
        let (Some(x), Some(y)) = (src.get(a), dst.get(b)) else {
            continue;
        };
        // A changed initializer needs independent corroboration from two
        // different modules. Nested matches in one caller count only once.
        if std::mem::discriminant(*x) == std::mem::discriminant(*y)
            && (callers.len() >= 2 || initializer(x) == initializer(y))
        {
            owners.insert(b, a);
        }
    }
}

#[cfg(test)]
mod tests {
    use crate::{HEADER, Mapping, init_mapping};
    use oxc_allocator::Allocator;
    use oxc_span::SourceType;

    fn candidate(read: &str, init: &str) -> bool {
        let function = |name: &str, table: &str, arg: &str| {
            format!(
                "var {name} = function({arg}) {{
                    let x = {table}._ab + 357;
                    for (let i = 0; i < 12; ++i) {{
                        x ^= i;
                        x = Math.max(17, x * 2);
                        x += (x >> 2) & 255;
                        x *= 15;
                        x ^= 99;
                    }}
                    return x + 12;
                }};"
            )
        };
        let source = format!("var a = {{_ab:3}}; {}", function("b", "a", "q"));
        let target = format!("var y = {init}; {}", function("z", read, "r"));
        let arena = Allocator::default();
        let l = html5_js::parse(&arena, &source, SourceType::script()).unwrap();
        let r = html5_js::parse(&arena, &target, SourceType::script()).unwrap();
        let tsv = format!(
            "{HEADER}\nclass\tbootstrap.a\t\t\t0\t\tgame/Mode\t\nclass\tbootstrap.b\t\t\t1\t\tgame/Caller\t\n"
        );
        let m = Mapping::parse(&tsv).unwrap();
        let result = init_mapping(&l, &m, &r, &tsv);
        if read != "r" {
            assert!(result.contains("game/Caller"), "{result}");
        }
        result.contains("game/Mode")
    }

    #[test]
    fn matches_table_by_resolved_reads_and_values() {
        assert!(candidate("y", "{_xy:3}"));
        assert!(!candidate("y", "{_xy:4}"));
        assert!(!candidate("w", "{_xy:3}"));
        assert!(!candidate("r", "{_xy:3}"));
    }
}
