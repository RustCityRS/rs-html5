//! Lazarus TSV schema. HTML5 class keys are qualified by the script global.
pub mod analysis;
pub mod commands;
pub mod methods;
mod modules;
mod properties;

use analysis::match_functions;
use anyhow::{Context, Result, ensure};
use html5_js::{declarations, ordered};
use oxc_ast::ast::Program;
use oxc_span::{GetSpan, Span};
use std::collections::{BTreeMap, HashMap, HashSet};

pub const HEADER: &str = "kind\tclass\tmember\tdesc\tslot\tstart\tname\tcomment";

#[derive(Debug, Default)]
pub struct Mapping {
    pub modules: BTreeMap<usize, Module>,
    pub aliases: HashMap<String, usize>,
    pub methods: BTreeMap<String, BTreeMap<String, String>>,
    pub properties: BTreeMap<String, BTreeMap<String, String>>,
    /// Script -> module path -> repair. Two modules may have the same basename.
    pub fixes: BTreeMap<String, BTreeMap<String, String>>,
}

#[derive(Debug)]
pub struct Module {
    pub path: String,
    pub aliases: Vec<String>,
}

impl Mapping {
    pub fn parse(text: &str) -> Result<Self> {
        let mut result = Self::default();
        let mut paths = HashSet::new();
        let mut fixes = Vec::new();
        let mut lines = text.trim_start_matches('\u{feff}').lines();
        ensure!(lines.next() == Some(HEADER), "invalid mapping.tsv header");
        for (line, row) in lines.enumerate() {
            if row.is_empty() || row.starts_with('#') {
                continue;
            }
            let columns: Vec<_> = row.split('\t').collect();
            ensure!(
                columns.len() == 8,
                "mapping line {} needs eight columns",
                line + 2
            );
            let key = columns[1];
            if columns[0] == "fix" {
                fixes.push((key, columns[6]));
                continue;
            }
            if matches!(columns[0], "wire" | "property") {
                let from = columns[2];
                let to = columns[6];
                ensure!(
                    is_identifier(key)
                        && from.starts_with('_')
                        && is_identifier(from)
                        && is_identifier(to)
                        && !to.as_bytes()[0].is_ascii_digit()
                        && !matches!(to, "__proto__" | "constructor" | "prototype"),
                    "invalid property name on mapping line {}",
                    line + 2
                );
                let fields = result.properties.entry(key.to_owned()).or_default();
                ensure!(
                    fields.insert(from.to_owned(), to.to_owned()).is_none(),
                    "duplicate property {key}.{from}"
                );
                continue;
            }
            if columns[0] == "method" {
                ensure!(
                    is_identifier(columns[2]) && is_identifier(columns[6]),
                    "invalid method mapping for {key}"
                );
                let methods = result.methods.entry(key.to_owned()).or_default();
                ensure!(
                    methods
                        .insert(columns[2].into(), columns[6].into())
                        .is_none(),
                    "duplicate method {}.{}",
                    key,
                    columns[2]
                );
                continue;
            }
            if matches!(columns[0], "cs2" | "field" | "local" | "table") {
                continue;
            }
            ensure!(
                columns[0] == "class",
                "unrecognized mapping kind on line {}",
                line + 2
            );
            let (script, symbol) = key.split_once('.').context("expected script.identifier")?;
            let id: usize = columns[4]
                .parse()
                .with_context(|| format!("invalid module slot for {key}"))?;
            let path = columns[6];
            ensure!(
                path.split('/').chain([script, symbol]).all(is_identifier),
                "invalid class mapping for {key}: {path}"
            );
            ensure!(
                result.aliases.insert(key.to_owned(), id).is_none(),
                "duplicate mapping for {key}"
            );
            if let Some(module) = result.modules.get_mut(&id) {
                ensure!(module.path == path, "conflicting module {id} paths");
                module.aliases.push(key.to_owned());
            } else {
                ensure!(
                    paths.insert(path.to_ascii_lowercase()),
                    "duplicate module path {path}"
                );
                result.modules.insert(
                    id,
                    Module {
                        path: path.to_owned(),
                        aliases: vec![key.to_owned()],
                    },
                );
            }
        }
        for (key, label) in fixes {
            let (script, symbol) = key.split_once('.').context("missing fix owner")?;
            let module = result
                .get(script, symbol)
                .with_context(|| format!("unknown fix owner {key}"))?;
            ensure!(
                module.path.rsplit('/').next() == Some(label),
                "fix {label} does not match {key}"
            );
            let path = module.path.clone();
            let group = result.fixes.entry(script.into()).or_default();
            ensure!(
                group.insert(path, label.into()).is_none(),
                "duplicate fix for {key}"
            );
        }
        Ok(result)
    }

    pub fn get(&self, script: &str, name: &str) -> Option<&Module> {
        self.modules
            .get(self.aliases.get(&format!("{script}.{name}"))?)
    }

    pub fn validate(&self, scripts: &BTreeMap<&str, Program<'_>>) -> Result<()> {
        for script in self.properties.keys() {
            ensure!(
                scripts.contains_key(script.as_str()),
                "unknown script {script} in property mapping"
            );
        }
        let defs: BTreeMap<_, _> = scripts.iter().map(|(s, p)| (*s, declarations(p))).collect();
        for alias in self.aliases.keys() {
            let (script, symbol) = alias.split_once('.').unwrap();
            ensure!(
                defs.get(script).is_some_and(|m| m.contains_key(symbol)),
                "mapped declaration {alias} is missing from the input"
            );
        }
        for (script, program) in scripts {
            for (name, _) in ordered(program) {
                if is_module(name) {
                    ensure!(
                        self.get(script, name).is_some(),
                        "missing mapping for {script}.{name}"
                    );
                }
            }
        }
        Ok(())
    }
}

fn is_identifier(name: &str) -> bool {
    !name.is_empty()
        && name
            .bytes()
            .all(|ch| ch.is_ascii_alphanumeric() || matches!(ch, b'_' | b'$'))
}

pub fn is_module(name: &str) -> bool {
    name.len() <= 3 && name != "run"
}

struct Owners<'a>(Vec<(Span, &'a str)>);
impl<'a> Owners<'a> {
    fn new(program: &Program<'a>) -> Self {
        Self(
            ordered(program)
                .filter(|(n, _)| is_module(n))
                .map(|(n, e)| (e.span(), n))
                .collect(),
        )
    }
    fn at(&self, offset: u32) -> Option<&'a str> {
        let idx = self.0.partition_point(|(span, _)| span.end <= offset);
        self.0
            .get(idx)
            .filter(|(span, _)| span.start <= offset)
            .map(|(_, name)| *name)
    }
}

/// Cross-version matches only suggest names. Never copy reference code or packet IDs.
/// Accept a pair only if both owners have unambiguous support from the same functions.
pub fn init_mapping(
    reference: &Program<'_>,
    names: &Mapping,
    target: &Program<'_>,
    reference_tsv: &str,
) -> String {
    let dest = Owners::new(target);
    let matches = match_functions(reference, target);
    let mut owners = methods::matched_owners(reference, target, &matches);
    modules::extend(reference, target, &matches, &mut owners);
    let mut out = String::from(HEADER);
    out.push('\n');
    for (id, (span, b)) in dest.0.iter().enumerate() {
        let pair = owners
            .get(b)
            .and_then(|a| names.get("bootstrap", a).map(|m| (a, m)))
            .filter(|(_, m)| !m.path.starts_with("jagex7/unidentified/"));
        let (path, note) = match pair {
            Some((a, m)) => (
                m.path.clone(),
                format!("candidate from reference bootstrap.{a}"),
            ),
            None => (format!("jagex7/unidentified/Class{id}"), String::new()),
        };
        out.push_str(&format!(
            "class\tbootstrap.{b}\t\t\t{id}\t{}\t{path}\t{note}\n",
            span.start
        ));
    }
    out.push_str(&methods::transfer(
        reference,
        target,
        reference_tsv,
        &matches,
    ));
    out.push_str(&properties::transfer(
        reference,
        target,
        names,
        reference_tsv,
        &matches,
        &owners,
    ));
    out
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn rejects_alias_collisions_and_escaping_paths() {
        let line = "class\tbootstrap.x\t\t\t0\t\tconfig/ObjType\t\n";
        assert!(Mapping::parse(&format!("{HEADER}\n{line}{line}")).is_err());
        assert!(Mapping::parse(&format!("{HEADER}\n{}", line.replace("config", ".."))).is_err());
    }

    #[test]
    fn fixes_are_bound_to_exact_script_and_module() {
        let rows = format!("{HEADER}\nclass\tbootstrap.a\t\t\t0\t\tgame/TextureManager\t\n");
        let fix = "fix\tbootstrap.a\t\t\t\t\tTextureManager\t\n";
        let parsed = Mapping::parse(&format!("{rows}{fix}")).unwrap();
        assert_eq!(
            parsed.fixes["bootstrap"]["game/TextureManager"],
            "TextureManager"
        );
        for invalid in [
            fix.replace("bootstrap.", "f."),
            fix.replace("TextureManager", "FastPool"),
            fix.repeat(2),
        ] {
            assert!(Mapping::parse(&format!("{rows}{invalid}")).is_err());
        }
    }
}
