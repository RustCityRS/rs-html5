//! Locate each archive's CS2 commands and remap only the literal opcode fields.

use std::collections::{HashMap, HashSet};

use anyhow::{Context, Result, bail, ensure};
use html5_js::ordered;
use oxc_ast::ast::{
    Expression, NumericLiteral, ObjectExpression, ObjectPropertyKind, Program, PropertyKey,
    Statement,
};
use oxc_ast_visit::VisitMut;
use oxc_span::Span;

/// Join cache IDs to the archive's member names by mnemonic. A Lazarus row
/// describes a JVM array slot, which has no relation to the HTML5 slot.
/// Missing overrides keep their original opcode. The AST remapper validates
/// every resulting row against the actual bootstrap before changing any IDs.
pub fn resolve_ids(mapping: &str, custom: &str) -> Result<String> {
    use std::fmt::Write;
    let mut rows = Vec::new();
    let mut by_name = HashMap::new();
    let mut by_member = HashMap::new();
    let mut original = HashSet::new();
    let mut default_ids = HashSet::new();
    for line in mapping
        .trim_start_matches('\u{feff}')
        .lines()
        .filter(|s| s.starts_with("cs2\t"))
    {
        let fields: Vec<_> = line.split('\t').collect();
        let ["cs2", owner, member, desc, slot, "", id, name] = fields[..] else {
            bail!("invalid CS2 row {line}")
        };
        let slot = slot.parse::<u16>()?;
        ensure!(
            name.is_empty() || by_name.insert(name, rows.len()).is_none(),
            "duplicate CS2 mnemonic {name}"
        );
        ensure!(
            by_member.insert(member, rows.len()).is_none(),
            "duplicate CS2 member {member}"
        );
        ensure!(
            original.insert(slot) && default_ids.insert(id.parse::<u16>()?),
            "duplicate CS2 ID for {member}"
        );
        rows.push((owner, member, desc, slot, name));
    }
    ensure!(
        !rows.is_empty()
            && original
                .iter()
                .chain(&default_ids)
                .all(|&id| usize::from(id) < rows.len()),
        "invalid CS2 mapping"
    );
    let mut ids = HashMap::new();
    for (line_no, line) in custom.trim_start_matches('\u{feff}').lines().enumerate() {
        if line.is_empty()
            || line.starts_with('#')
            || matches!(line, "mnemonic,id" | "mnemonic\tid")
        {
            continue;
        }
        let parts: Vec<_> = if line.contains('\t') {
            line.split('\t').collect()
        } else {
            line.split(',').collect()
        };
        let (name, id) = match parts[..] {
            ["cs2", owner, member, desc, slot, "", id, name] => {
                if owner.starts_with("bootstrap.") {
                    let &index = by_member
                        .get(member)
                        .with_context(|| format!("unknown CS2 command {member}"))?;
                    let (module, key, shape, original, command) = rows[index];
                    ensure!(
                        (module, key, shape, original) == (owner, member, desc, slot.parse()?)
                            && (name.is_empty() || command.is_empty() || name == command),
                        "CS2 source mismatch for {member}"
                    );
                    ensure!(
                        ids.insert(index, id.parse::<u16>()?).is_none(),
                        "duplicate CS2 command {member}"
                    );
                    continue;
                }
                (name, id)
            }
            [name, id] => (name, id),
            [kind, ..] if parts.len() == 8 && kind != "cs2" => continue,
            _ => bail!("invalid CS2 cache row {}", line_no + 1),
        };
        let &index = by_name
            .get(name)
            .with_context(|| format!("unknown CS2 mnemonic {name}"))?;
        ensure!(
            ids.insert(index, id.parse::<u16>()?).is_none(),
            "duplicate CS2 mnemonic {name}"
        );
    }
    ensure!(!ids.is_empty(), "no CS2 commands in cache mapping");
    let mut result = String::new();
    let mut used = HashSet::new();
    let count = rows.len();
    for (index, (owner, member, desc, slot, name)) in rows.into_iter().enumerate() {
        let id = ids.get(&index).copied().unwrap_or(slot);
        ensure!(
            usize::from(id) < count && used.insert(id),
            "invalid or duplicate CS2 destination {id}"
        );
        writeln!(
            result,
            "cs2\t{owner}\t{member}\t{desc}\t{slot}\t\t{id}\t{name}"
        )?;
    }
    Ok(result)
}

#[derive(Debug, PartialEq)]
pub struct Layout {
    pub class: String,
    pub slot_field: String,
    pub width_field: String,
    /// Member, original command ID and operand width flag, in declaration order.
    pub entries: Vec<(String, u16, bool)>,
    literals: Vec<Span>,
}

// In every archived build the module enumerates its command object twice:
// once to size the arrays, then to populate the two lookups before returning it.
fn candidate<'p, 'a>(init: &'p Expression<'a>) -> Option<&'p ObjectExpression<'a>> {
    let Expression::CallExpression(call) = init.without_parentheses() else {
        return None;
    };
    let Expression::FunctionExpression(factory) = call.callee.without_parentheses() else {
        return None;
    };
    let body = &factory.body.as_ref()?.statements;
    let [
        Statement::VariableDeclaration(vars),
        steps @ ..,
        Statement::ReturnStatement(ret),
    ] = body.as_slice()
    else {
        return None;
    };
    let [var] = vars.declarations.as_slice() else {
        return None;
    };
    let name = var.id.get_binding_identifier()?.name.as_str();
    let Expression::ObjectExpression(table) = var.init.as_ref()?.without_parentheses() else {
        return None;
    };
    if table.properties.is_empty() || !ret.argument.as_ref()?.is_specific_id(name) {
        return None;
    }
    let passes = steps.iter().filter(
        |stmt| matches!(stmt, Statement::ForInStatement(s) if s.right.is_specific_id(name)),
    );
    (passes.count() == 2).then_some(table)
}

fn property<'p, 'a>(entry: &'p ObjectPropertyKind<'a>) -> Result<(&'a str, &'p Expression<'a>)> {
    if let ObjectPropertyKind::ObjectProperty(p) = entry
        && let PropertyKey::StaticIdentifier(key) = &p.key
        && key.name != "__proto__"
    {
        return Ok((key.name.as_str(), &p.value));
    }
    bail!("expected a static CS2 field")
}

pub fn discover(bootstrap: &Program<'_>) -> Result<Option<Layout>> {
    let mut candidates =
        ordered(bootstrap).filter_map(|(name, init)| Some((name, candidate(init)?)));
    let Some((class, table)) = candidates.next() else {
        return Ok(None);
    };
    ensure!(candidates.next().is_none(), "ambiguous CS2 command table");
    read_table(class, table).map(Some)
}

pub(crate) fn read_table(class: &str, table: &ObjectExpression<'_>) -> Result<Layout> {
    let mut members = HashSet::new();
    let mut slots = HashSet::new();
    let mut fields = None;
    let mut entries = Vec::with_capacity(table.properties.len());
    let mut literals = Vec::with_capacity(table.properties.len());
    for command in &table.properties {
        let (member, Expression::ObjectExpression(value)) = property(command)? else {
            bail!("expected a CS2 command object in {class}");
        };
        let [id, large] = value.properties.as_slice() else {
            bail!("invalid CS2 command shape for {member}");
        };
        let (id_key, Expression::NumericLiteral(id)) = property(id)? else {
            bail!("expected a numeric CS2 command ID for {member}");
        };
        let (flag_key, Expression::BooleanLiteral(large)) = property(large)? else {
            bail!("expected a CS2 operand flag for {member}");
        };
        let keys = (id_key, flag_key);
        ensure!(
            id_key != flag_key && *fields.get_or_insert(keys) == keys,
            "inconsistent CS2 fields for {member}"
        );
        let slot = id.value as u16;
        ensure!(
            f64::from(slot) == id.value && usize::from(slot) < table.properties.len(),
            "invalid CS2 slot for {member}"
        );
        ensure!(
            slots.insert(slot) && members.insert(member),
            "duplicate CS2 command {member} or slot {slot}"
        );
        entries.push((member.to_owned(), slot, large.value));
        literals.push(id.span);
    }
    let (slot_field, width_field) = fields.context("empty CS2 command table")?;
    Ok(Layout {
        class: class.to_owned(),
        slot_field: slot_field.to_owned(),
        width_field: width_field.to_owned(),
        entries,
        literals,
    })
}

impl Layout {
    /// A supplied mapping must be a complete permutation. An empty one is a no-op.
    /// Partial overrides are expanded by resolve_ids before this point.
    pub fn remap(&self, bootstrap: &mut Program<'_>, mapping: &str) -> Result<()> {
        let mut commands: HashMap<_, _> = self
            .entries
            .iter()
            .zip(&self.literals)
            .map(|((name, slot, _), &span)| (name.as_str(), (*slot, span)))
            .collect();
        let owner = format!("bootstrap.{}", self.class);
        let mut descriptor = None;
        let mut names = HashSet::new();
        let mut ids = HashSet::new();
        let mut changes = HashMap::new();
        for line in mapping
            .trim_start_matches('\u{feff}')
            .lines()
            .filter(|line| line.starts_with("cs2\t"))
        {
            let ["cs2", class, member, desc, slot, "", id, name] =
                line.split('\t').collect::<Vec<_>>()[..]
            else {
                bail!("invalid CS2 row: {line}");
            };
            ensure!(
                class == owner && *descriptor.get_or_insert(desc) == desc,
                "inconsistent CS2 owner or descriptor for {member}"
            );
            ensure!(
                name.is_empty() || names.insert(name),
                "duplicate CS2 mnemonic {name}"
            );
            if !desc.is_empty() {
                let [_, _, slot_key, flag_key] = desc.split(':').collect::<Vec<_>>()[..] else {
                    bail!("invalid CS2 descriptor {desc}");
                };
                ensure!(
                    slot_key == self.slot_field && flag_key == self.width_field,
                    "CS2 fields do not match {owner}"
                );
            }
            let (original, span) = commands
                .remove(member)
                .with_context(|| format!("unknown or repeated CS2 command {member}"))?;
            ensure!(
                slot.parse::<u16>()? == original,
                "CS2 source slot mismatch for {member}"
            );
            let dest = id.parse::<u16>()?;
            ensure!(
                usize::from(dest) < self.entries.len() && ids.insert(dest),
                "invalid or duplicate CS2 ID {dest}"
            );
            if original != dest {
                changes.insert(span, dest);
            }
        }
        ensure!(
            ids.is_empty() || commands.is_empty(),
            "incomplete CS2 mapping"
        );
        if !changes.is_empty() {
            ensure!(
                discover(bootstrap)?.as_ref() == Some(self),
                "CS2 layout no longer matches the bootstrap"
            );
            Replace(changes).visit_program(bootstrap);
        }
        Ok(())
    }
}

// Only rewrite literal positions proven to belong to the command ID fields.
struct Replace(HashMap<Span, u16>);

impl<'a> VisitMut<'a> for Replace {
    fn visit_numeric_literal(&mut self, literal: &mut NumericLiteral<'a>) {
        if let Some(id) = self.0.get(&literal.span) {
            literal.value = f64::from(*id);
            literal.raw = None;
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use oxc_allocator::Allocator;
    use oxc_codegen::Codegen;
    use oxc_span::SourceType;

    const SCRIPT: &str = r#"
        var packet = { id: 1, large: false };
        var api = function() {
            var t = { a: {id: 1, large: true}, b: {id: 0, large: false} };
            var max = -1;
            for (var key in t) { if (t[key].id > max) max = t[key].id }
            var lookup = new Array(max);
            for (var key in t) { lookup[t[key].id] = t[key] }
            t.byId = lookup;
            return t;
        }();
    "#;
    const SWAP: &str = "kind\tclass\tmember\tdesc\tslot\tstart\tname\tcomment\n\
        class\tbootstrap.api\t\t\t7\t\tScriptOpCode\t\n\
        cs2\tbootstrap.api\tb\t780:7:id:large\t0\t\t1\t\n\
        cs2\tbootstrap.api\ta\t780:7:id:large\t1\t\t0\t\n";

    #[test]
    fn accepts_cache_csv_and_lazarus_mnemonics() {
        let names = SWAP
            .replace("\t1\t\n", "\t1\tpush_var\n")
            .replace("\t0\t\n", "\t0\treturn\n");
        let csv = "mnemonic,id\r\nreturn,0\r\npush_var,1\r\n";
        let lazarus = "kind\tclass\tmember\tdesc\tslot\tstart\tname\tcomment\ncs2\twc\tn\t(I)[Lrc;\t316\t\t0\treturn\ncs2\twc\tn\t(I)[Lrc;\t809\t\t1\tpush_var";
        let result = resolve_ids(&names, csv).unwrap();
        assert_eq!(result, resolve_ids(&names, lazarus).unwrap());
        assert_eq!(result, resolve_ids(&names, &names).unwrap());
        for bad in [
            "fake,0",
            "return,0\nreturn,0",
            "return,-1",
            "return,0",
            "return,2",
            "",
        ] {
            assert!(resolve_ids(&names, bad).is_err());
        }
    }

    #[test]
    fn an_unnamed_command_can_be_mapped_by_member_only() {
        let table = SWAP.replace("\t1\t\n", "\t1\tpush_var\n");
        let resolved = resolve_ids(&table, &table).unwrap();
        assert!(resolved.contains("\ta\t780:7:id:large\t1\t\t0\t\n"));
        assert!(
            resolve_ids(&table, "push_var,0")
                .unwrap()
                .contains("\t1\t\t1\t\n")
        );
        assert!(resolve_ids(&table, "unknown,0").is_err());
        assert!(resolve_ids(&table, &table.replace("780:7", "783:7")).is_err());
    }

    #[test]
    fn matches_all_archived_commands_to_the_captured_slots() {
        for path in crate::archives() {
            let mapping = std::fs::read_to_string(path.join("mapping.tsv")).unwrap();
            let output = resolve_ids(&mapping, &mapping).unwrap();
            assert!(!output.is_empty(), "no CS2 commands in {}", path.display());
            assert!(
                mapping
                    .lines()
                    .filter(|line| line.starts_with("cs2\t"))
                    .eq(output.lines()),
                "CS2 slot mismatch in {}",
                path.display()
            );
        }
    }

    fn parse<'a>(arena: &'a Allocator, script: &'a str) -> Program<'a> {
        html5_js::parse(arena, script, SourceType::script()).unwrap()
    }

    #[test]
    fn remaps_original_slots_by_member_without_touching_other_numbers() {
        let arena = Allocator::default();
        let mut program = parse(&arena, SCRIPT);
        let layout = discover(&program).unwrap().unwrap();
        assert_eq!(layout.class, "api");
        assert_eq!(
            layout.entries,
            [("a".into(), 1, true), ("b".into(), 0, false)]
        );
        layout.remap(&mut program, SWAP).unwrap();
        let result = Codegen::new().build(&program).code;
        let expected = SCRIPT
            .replace("a: {id: 1", "a: {id: 0")
            .replace("b: {id: 0", "b: {id: 1");
        assert_eq!(result, Codegen::new().build(&parse(&arena, &expected)).code);
        assert!(layout.remap(&mut program, SWAP).is_err());
    }

    #[test]
    fn validates_entire_mapping_before_writing() {
        let arena = Allocator::default();
        let mut program = parse(&arena, SCRIPT);
        let original = discover(&program).unwrap().unwrap();
        original.remap(&mut program, "").unwrap();
        for invalid in [
            SWAP.replace("bootstrap.api", "bootstrap.other"),
            SWAP.replace(":large", ":width"),
            SWAP.replace("\t1\t\n", "\t1\tpush_var\n")
                .replace("\t0\t\n", "\t0\tpush_var\n"),
            SWAP.replace("\t1\t\t0", "\t0\t\t0"),
            SWAP.replace("\t1\t\t0", "\t1\t\t1"),
            SWAP.replace("\t1\t\t0", "\t1\t\t2"),
            SWAP.replace("\ta\t", "\tb\t"),
            SWAP.lines().take(3).collect::<Vec<_>>().join("\n"),
        ] {
            assert!(original.remap(&mut program, &invalid).is_err());
            assert_eq!(discover(&program).unwrap().unwrap(), original);
        }
    }

    #[test]
    fn rejects_ambiguous_or_malformed_tables() {
        let arena = Allocator::default();
        let unrelated = "var packet = {a: {id: 0, large: false}};";
        assert!(discover(&parse(&arena, unrelated)).unwrap().is_none());
        for invalid in [
            SCRIPT.replace("large: true", "wide: true"),
            SCRIPT.replace("id: 0", "id: 1"),
            SCRIPT.replace("id: 0", "id: 0.5"),
            SCRIPT.replace("large: true", "large: 1"),
            format!("{SCRIPT}{}", SCRIPT.replace("api", "other")),
        ] {
            assert!(discover(&parse(&arena, &invalid)).is_err());
        }
    }
}
