//! Recover hints only for methods on the object exported by a bootstrap module.
//! Property names are scoped to the module and never substituted in the script.

use std::collections::{HashMap, HashSet};
use std::fmt::Write;

use html5_js::ordered;
use oxc_ast::ast::{AssignmentOperator, AssignmentTarget, Expression, Program, Statement};

use super::{Owners, analysis::FunctionMatch, is_identifier, is_module};

/// Map target owners to their reference counterparts when the evidence agrees
/// in both directions. A split or merged module has no unique counterpart.
pub(crate) fn matched_owners<'a, 'b>(
    reference: &Program<'a>,
    target: &Program<'b>,
    matches: &[FunctionMatch],
) -> HashMap<&'b str, &'a str> {
    let source = Owners::new(reference);
    let dest = Owners::new(target);
    let mut forward: HashMap<&str, HashMap<&str, usize>> = HashMap::new();
    let mut reverse: HashMap<&str, HashSet<&str>> = HashMap::new();
    for m in matches.iter().filter(|m| m.nodes >= 30) {
        let (Some(a), Some(b)) = (source.at(m.reference), dest.at(m.target)) else {
            continue;
        };
        *forward.entry(b).or_default().entry(a).or_default() += m.nodes;
        reverse.entry(a).or_default().insert(b);
    }
    forward
        .into_iter()
        .filter_map(|(b, evidence)| {
            if evidence.len() != 1 {
                return None;
            }
            let (a, score) = evidence.into_iter().next()?;
            (score >= 50 && reverse[a].len() == 1).then_some((b, a))
        })
        .collect()
}

struct Method<'a> {
    owner: &'a str,
    member: &'a str,
    prototype: bool,
}

fn returned<'p, 'a>(body: &'p [Statement<'a>]) -> Option<&'p Expression<'a>> {
    let Statement::ReturnStatement(ret) = body.last()? else {
        return None;
    };
    ret.argument.as_ref()
}

// A module may export a factory which returns a new instance of an internal
// constructor. Its prototype is distinct from any local helper prototypes.
fn constructor<'a>(body: &[Statement<'a>], export: &Expression<'a>) -> Option<&'a str> {
    let factory = if let Expression::Identifier(id) = export {
        body.iter().find_map(|s| {
            let Statement::VariableDeclaration(vars) = s else {
                return None;
            };
            vars.declarations.iter().find_map(|d| {
                (d.id.get_binding_identifier()?.name == id.name).then_some(d.init.as_ref()?)
            })
        })?
    } else {
        export
    };
    let Expression::FunctionExpression(f) = factory else {
        return None;
    };
    let Expression::NewExpression(new) = returned(&f.body.as_ref()?.statements)? else {
        return None;
    };
    Some(new.callee.get_identifier_reference()?.name.as_str())
}

fn index<'a>(program: &Program<'a>) -> HashMap<u32, Method<'a>> {
    let mut result = HashMap::new();
    let mut written = HashSet::new();
    let mut ambiguous = HashSet::new();
    for (owner, init) in ordered(program).filter(|(n, _)| is_module(n)) {
        let Expression::CallExpression(call) = init.without_parentheses() else {
            continue;
        };
        let Expression::FunctionExpression(module) = call.callee.without_parentheses() else {
            continue;
        };
        let Some(body) = &module.body else {
            continue;
        };
        let Some(export) = returned(&body.statements) else {
            continue;
        };
        let direct = export.get_identifier_reference().map(|id| id.name.as_str());
        let ctor = constructor(&body.statements, export).or(direct);
        for stmt in &body.statements {
            let Statement::ExpressionStatement(stmt) = stmt else {
                continue;
            };
            let Expression::AssignmentExpression(set) = &stmt.expression else {
                continue;
            };
            let AssignmentTarget::StaticMemberExpression(field) = &set.left else {
                continue;
            };
            let prototype = match &field.object {
                Expression::Identifier(id) if Some(id.name.as_str()) == direct => false,
                Expression::StaticMemberExpression(p)
                    if p.property.name == "prototype"
                        && ctor.is_some_and(|c| p.object.is_specific_id(c)) =>
                {
                    true
                }
                _ => continue,
            };
            let member = field.property.name.as_str();
            if !written.insert((owner, member)) {
                ambiguous.insert((owner, member));
            }
            if set.operator == AssignmentOperator::Assign
                && let Expression::FunctionExpression(f) = &set.right
                && member.strip_prefix('_').is_some_and(|name| {
                    (2..=3).contains(&name.len()) && name.bytes().all(|b| b.is_ascii_lowercase())
                })
            {
                result.insert(
                    f.span.start,
                    Method {
                        owner,
                        member,
                        prototype,
                    },
                );
            }
        }
    }
    result.retain(|_, m| !ambiguous.contains(&(m.owner, m.member)));
    result
}

/// Use the reference TSV as the sole source of names. Bind each label to its original
/// owner, member and byte offset before considering a unique structural match.
pub fn transfer(
    reference: &Program<'_>,
    target: &Program<'_>,
    mapping: &str,
    matches: &[FunctionMatch],
) -> String {
    let owners = matched_owners(reference, target, matches);
    let src = index(reference);
    let dst = index(target);
    let mut classes = HashSet::new();
    let mut names = HashMap::new();
    let mut labels = HashSet::new();
    let mut duplicate = HashSet::new();
    for line in mapping.lines() {
        let fields: Vec<_> = line.split('\t').collect();
        let [kind, key, member, _, _, offset, name, _] = fields.as_slice() else {
            continue;
        };
        let Some(owner) = key.strip_prefix("bootstrap.") else {
            continue;
        };
        if *kind == "class" {
            classes.insert(owner);
            continue;
        }
        if *kind != "method" || !is_identifier(name) {
            continue;
        }
        let Ok(start) = offset.parse::<u32>() else {
            continue;
        };
        if !src
            .get(&start)
            .is_some_and(|m| m.owner == owner && m.member == *member)
        {
            continue;
        }
        if !labels.insert((owner, *name)) {
            duplicate.insert((owner, *name));
        }
        names
            .entry(start)
            .and_modify(|v| *v = None)
            .or_insert(Some(*name));
    }
    let mut out = String::new();
    for m in matches.iter().filter(|m| m.nodes >= 30) {
        let (Some(Some(name)), Some(a), Some(b)) = (
            names.get(&m.reference),
            src.get(&m.reference),
            dst.get(&m.target),
        ) else {
            continue;
        };
        if a.prototype != b.prototype
            || owners.get(b.owner) != Some(&a.owner)
            || !classes.contains(a.owner)
            || duplicate.contains(&(a.owner, *name))
        {
            continue;
        }
        writeln!(
            out,
            "method\tbootstrap.{}\t{}\t\t\t{}\t{name}\tcandidate from reference bootstrap.{}.{}",
            b.owner, b.member, m.target, a.owner, a.member
        )
        .unwrap();
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::analysis::match_functions;
    use oxc_allocator::Allocator;
    use oxc_span::SourceType;

    const BODY: &str = "function(x){var y=0;for(var i=0;i<x.length;i++){y+=x[i]*257;y&=65535;y+=(x[i]&7)*i;}return (y+42)&255;}";

    fn compare(reference: &str, target: &str, offset: usize) -> String {
        let arena = Allocator::default();
        let a = html5_js::parse(&arena, reference, SourceType::script()).unwrap();
        let b = html5_js::parse(&arena, target, SourceType::script()).unwrap();
        let mapping = format!(
            "class\tbootstrap.a\t\t\t0\t\tgame/Hasher\t\nmethod\tbootstrap.a\t_ab\t\t\t{offset}\thash\t\n"
        );
        transfer(&a, &b, &mapping, &match_functions(&a, &b))
    }

    #[test]
    fn binds_hints_to_the_exported_method_and_byte_offset() {
        let a = format!("var a=function(){{var s={{}};s._ab={BODY};return s}}();");
        let b = format!("/*é*/var b=function(){{var t={{}};t._xyz={BODY};return t}}();");
        let offset = a.find(BODY).unwrap();
        assert_eq!(
            compare(&a, &b, offset),
            format!(
                "method\tbootstrap.b\t_xyz\t\t\t{}\thash\tcandidate from reference bootstrap.a._ab\n",
                b.find(BODY).unwrap()
            )
        );
        assert!(compare(&a, &b, offset + 1).is_empty());
        for invalid in [
            b.replace("return t", "return u"),
            b.replace("t._xyz", "t.prototype._xyz"),
            b.replace("return t", "t._xyz=null;return t"),
            b.replace("return t", &format!("t._aaa={BODY};return t")),
            b.replace("257", "258"),
        ] {
            assert!(compare(&a, &invalid, offset).is_empty());
        }
    }

    #[test]
    fn follows_the_returned_factory_to_its_constructor() {
        let a = format!(
            "var a=function(){{var s=function(){{}};s.prototype._ab={BODY};return function(){{return new s()}}}}();"
        );
        let b = format!(
            "var b=function(){{var t=function(){{}};t.prototype._xyz={BODY};var u=function(){{return new t()}};return u}}();"
        );
        let offset = a.find(BODY).unwrap();
        assert!(compare(&a, &b, offset).contains("\t_xyz\t"));
        assert!(compare(&a, &b.replace("new t()", "new v()"), offset).is_empty());
    }
}
