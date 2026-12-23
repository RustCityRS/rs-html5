//! Source-only reconstruction. Each classic script has a distinct global scope
//! and its own ordered list of statements, even when modules share a mapping.
use anyhow::{Context, Result, ensure};
use html5_js::{parse, simplify::simplify};
use html5_mapping::{Mapping, is_module};
use oxc_allocator::Allocator;
use oxc_ast::ast::{Program, Statement};
use oxc_codegen::{Codegen, CodegenOptions, IndentChar};
use oxc_semantic::SemanticBuilder;
use oxc_span::{GetSpan, SourceType};
use std::collections::{BTreeMap, HashMap, HashSet};
use std::fs;
use std::path::Path;

use crate::tables::literal_table;

pub fn write(root: &Path, name: &str, source: impl AsRef<[u8]>) -> Result<()> {
    let path = root.join(name);
    fs::create_dir_all(path.parent().unwrap())?;
    fs::write(&path, source).with_context(|| format!("writing {}", path.display()))
}

pub fn emit<'a>(
    allocator: &'a Allocator,
    programs: &mut BTreeMap<&str, Program<'a>>,
    mapping: &Mapping,
    out: &Path,
    client: &html5_js::Client,
    std: &Path,
) -> Result<usize> {
    ensure!(programs.contains_key("bootstrap"), "missing bootstrap.js");
    let public_key = crate::fixes::PublicKey::load(client)?;
    let mut configured_login = false;
    let mut orders = BTreeMap::new();
    let mut origins = BTreeMap::new();
    let mut outputs = HashSet::new();
    let mut lifted = 0;
    for (&script, program) in programs {
        ensure!(
            !script.is_empty() && script.bytes().all(|ch| ch.is_ascii_alphanumeric()),
            "invalid script name {script}"
        );
        let filename = if script == "bootstrap" {
            String::from("client.js")
        } else {
            format!("{script}.js")
        };
        ensure!(
            outputs.insert(filename.to_ascii_lowercase()),
            "repeated output {filename}"
        );
        let files = script_files(allocator, program, script, mapping, &mut origins)
            .with_context(|| format!("reconstructing {script}.js"))?;
        let root = if script == "bootstrap" {
            "src/".to_owned()
        } else {
            format!("src/workers/{script}/")
        };
        let mut fixes = mapping.fixes.get(script).cloned().unwrap_or_default();
        let enabled = |name: &str| fixes.values().any(|fix| fix == name);
        let signed_index = public_key.is_some() && enabled("Js5MasterIndex");
        let mut helpers = Vec::new();
        if enabled("InterfaceManager") {
            helpers.extend([
                "host/CanvasCursor",
                "host/GameCursor",
                "jagex7/client/interface/LoginBackground",
            ]);
        }
        if enabled("Client") {
            helpers.push("host/SharpUpscaler");
        }
        if files.iter().any(|(name, _)| {
            name.rsplit_once('.')
                .is_some_and(|(p, _)| p.ends_with("/Js5Compression"))
        }) {
            helpers.push("jagex7/js5/compression/LzmaDecoder");
        }
        if enabled("Js5MasterIndex") || enabled("Js5WorkerThread") {
            helpers.push("jagex7/js5/index/Whirlpool");
        }

        // Keep directives first. Shared helpers are copied once, then included
        // in the order of every classic script that needs them.
        let mut order = Vec::with_capacity(files.len() + helpers.len());
        for (path, mut source) in files {
            if order.len() == 1 {
                for helper in &helpers {
                    let file = format!("src/{helper}.ts");
                    if !out.join(&file).exists() {
                        write(out, &file, fs::read(std.join(&file))?)?;
                    }
                    order.push(file);
                }
            }
            let label = Path::new(&path).file_stem().unwrap().to_str().unwrap();
            source = crate::fixes::apply_common(script, label, source)?;
            if script == "bootstrap"
                && label == "PublicKeys"
                && let Some(key) = &public_key
            {
                ensure!(!configured_login, "duplicate PublicKeys module");
                source = key.apply(&source, signed_index)?;
                configured_login = true;
            }
            let module = path
                .strip_prefix(&root)
                .and_then(|p| p.rsplit_once('.'))
                .context("invalid source path")?
                .0;
            if let Some(name) = fixes.remove(module) {
                source = crate::fixes::apply_mapped(script, &name, source, signed_index)?;
            }
            ensure!(!out.join(&path).exists(), "repeated module {path}");
            write(out, &path, &source)?;
            lifted += usize::from(path.ends_with(".ts"));
            order.push(path);
        }
        ensure!(fixes.is_empty(), "unapplied fixes in {filename}: {fixes:?}");
        orders.insert(filename, order);
    }
    ensure!(
        public_key.is_none() || configured_login,
        "public-key.json needs a mapped PublicKeys module"
    );
    // Keep the original array format for captures with just the main script.
    let manifest = if orders.len() == 1 {
        serde_json::to_string_pretty(&orders["client.js"])?
    } else {
        serde_json::to_string_pretty(&orders)?
    };
    write(out, "tools/order.json", manifest)?;
    // Consumed and removed by the TypeScript pass after it lifts declarations.
    let provenance =
        serde_json::json!({ "revision": client.manifest.revision, "modules": origins });
    write(out, "tools/origins.json", serde_json::to_vec(&provenance)?)?;
    Ok(lifted)
}

/// Only export bindings with no hoisted reads or later writes. A mapped module
/// name must not capture a local or an unresolved browser API.
fn script_files<'a>(
    allocator: &'a Allocator,
    program: &mut Program<'a>,
    script: &str,
    mapping: &Mapping,
    origins: &mut BTreeMap<String, serde_json::Value>,
) -> Result<Vec<(String, String)>> {
    let (root, fallback) = if script == "bootstrap" {
        (String::from("src"), "bootstrap/")
    } else {
        (format!("src/workers/{script}"), "")
    };
    let empty = BTreeMap::new();
    let originals = crate::properties::rename(
        allocator,
        program,
        mapping.properties.get(script).unwrap_or(&empty),
    )?;
    simplify(allocator, program);
    let analysis = SemanticBuilder::new().with_build_nodes(true).build(program);
    ensure!(
        analysis.diagnostics.is_empty(),
        "invalid JavaScript bindings: {:?}",
        analysis.diagnostics.first()
    );
    let sem = analysis.semantic;
    let sc = sem.scoping();
    let mut taken: HashSet<String> = sc.symbol_names().map(str::to_owned).collect();
    taken.extend(
        sc.root_unresolved_references()
            .keys()
            .map(|s| s.to_string()),
    );
    let mut renames = Vec::new();
    let mut paths = HashMap::new();
    let mut symbols = HashMap::new();
    let mut hints = HashMap::new();
    let mut eligible = HashSet::new();
    for stmt in &program.body {
        let Statement::VariableDeclaration(vars) = stmt else {
            continue;
        };
        let [decl] = vars.declarations.as_slice() else {
            continue;
        };
        let Some(id) = decl.id.get_binding_identifier() else {
            continue;
        };
        if !is_module(id.name.as_str()) {
            continue;
        }
        let Some(module) = mapping.get(script, id.name.as_str()) else {
            continue;
        };
        let symbol = id.symbol_id();
        let mut label = module.path.rsplit('/').next().unwrap().to_string();
        while !taken.insert(label.clone()) {
            label.push('_')
        }
        paths.insert(label.clone(), module.path.clone());
        symbols.insert(label.clone(), id.name.to_string());
        if let Some(methods) = mapping.methods.get(&format!("{script}.{}", id.name)) {
            let pending: Vec<_> = methods
                .iter()
                .filter(|(key, _)| {
                    !mapping
                        .properties
                        .get(script)
                        .is_some_and(|fields| fields.contains_key(*key))
                })
                .collect();
            hints.insert(label.clone(), pending);
        }
        if !sc.symbol_is_mutated(symbol)
            && sc.symbol_declarations(symbol).count() == 1
            && sem
                .symbol_references(symbol)
                .all(|r| sem.reference_span(r).start >= stmt.span().end)
        {
            eligible.insert(label.clone());
        }
        renames.push((symbol, label));
    }
    let mut scoping = sem.into_scoping();
    for (symbol, label) in renames {
        scoping.set_symbol_name(symbol, label.as_str().into());
    }
    let lowered = Codegen::new()
        .with_options(CodegenOptions {
            indent_char: IndentChar::Space,
            indent_width: 4,
            single_quote: true,
            ..CodegenOptions::default()
        })
        .with_scoping(Some(scoping))
        .build(program)
        .code;
    let arena = Allocator::default();
    let js = parse(&arena, &lowered, SourceType::script())?;
    let folded = crate::runtime::fold(&js)?;
    let lowered = folded.as_deref().unwrap_or(&lowered);
    let js = if folded.is_some() {
        parse(&arena, lowered, SourceType::script())?
    } else {
        js
    };
    let mut ts = HashMap::new();
    let script_state = crate::script_table::ScriptState::discover(&js);
    // Resolve inter-module references after renaming their lexical bindings.
    for (label, init) in html5_js::ordered(&js) {
        if eligible.contains(label)
            && let Some(data) = literal_table(init, label)
                .or_else(|| crate::script_table::typed_table(init, label, script_state.as_ref()))
                .or_else(|| crate::records::typed_records(init, label))
                .or_else(|| script_state.as_ref()?.typed_handlers(init, label))
        {
            let data = if data.starts_with("const ") {
                format!("export {data}")
            } else {
                data
            };
            ts.insert(label, data);
        }
    }
    link_types(&mut ts, &paths)?;
    let mut files = Vec::new();
    let mut cursor = 0;
    for (i, stmt) in js.body.iter().enumerate() {
        let span = stmt.span();
        let end = span.end as usize;
        let name = if let Statement::VariableDeclaration(vars) = stmt
            && let [decl] = vars.declarations.as_slice()
            && let Some(id) = decl.id.get_binding_identifier()
        {
            id.name.as_str()
        } else {
            ""
        };
        let stem = paths
            .get(name)
            .cloned()
            .unwrap_or_else(|| format!("{fallback}statement{i}"));
        let symbol = symbols.get(name).map_or(name, String::as_str);
        if let Some(original) = originals.get(symbol) {
            origins.insert(
                format!("{root}/{stem}.ts"),
                serde_json::json!({
                    "owner": format!("{script}.{symbol}"),
                    "name": name,
                    "members": original.members,
                    "locals": original.locals,
                }),
            );
        }
        let (path, body) = if let Some(value) = ts.get(name) {
            let prefix = lowered[cursor..span.start as usize].trim();
            (
                format!("{root}/{stem}.ts"),
                if prefix.is_empty() {
                    value.clone()
                } else {
                    format!("{prefix}\n{value}")
                },
            )
        } else {
            (
                format!("{root}/{stem}.js"),
                format!("{}\n", lowered[cursor..end].trim()),
            )
        };
        let mut source = String::new();
        if let Some(methods) = hints.get(name) {
            for (from, to) in methods {
                source.push_str(&format!("// Candidate method: {from} = {to}\n"));
            }
        }
        source.push_str(&body);
        files.push((path, source));
        cursor = end;
    }
    // A directive-only script has no body statements. Also keep any trailing
    // comments outside the last statement's span.
    let tail = lowered[cursor..].trim();
    if !tail.is_empty() {
        files.push((
            format!("{root}/{fallback}statement{}.js", files.len()),
            format!("{tail}\n"),
        ));
    }
    Ok(files)
}

fn relative(from: &str, to: &str) -> String {
    let mut old: Vec<_> = from.split('/').collect();
    old.pop();
    let new: Vec<_> = to.split('/').collect();
    let common = old.iter().zip(&new).take_while(|(l, r)| l == r).count();
    let up = old.len() - common;
    let prefix = if up == 0 {
        String::from("./")
    } else {
        "../".repeat(up)
    };
    format!("{prefix}{}", new[common..].join("/"))
}

fn link_types(modules: &mut HashMap<&str, String>, paths: &HashMap<String, String>) -> Result<()> {
    let mut imports = HashMap::new();
    for (&name, source) in modules.iter() {
        let arena = Allocator::default();
        let parsed = parse(&arena, source, SourceType::ts())
            .with_context(|| format!("parsing typed {name}"))?;
        let mut links = Vec::new();
        for stmt in &parsed.body {
            if let Statement::ImportDeclaration(import) = stmt {
                let dep = import
                    .source
                    .value
                    .as_str()
                    .context("invalid import")?
                    .strip_prefix("./")
                    .context("expected a recovered binding")?;
                links.push((import.source.span, dep.to_owned()));
            }
        }
        imports.insert(name, links);
    }
    loop {
        let unavailable: Vec<_> = imports
            .iter()
            .filter(|(id, deps)| {
                modules.contains_key(**id)
                    && deps.iter().any(|(_, d)| !modules.contains_key(d.as_str()))
            })
            .map(|(id, _)| *id)
            .collect();
        if unavailable.is_empty() {
            break;
        }
        for name in unavailable {
            modules.remove(name);
        }
    }
    for (&name, source) in modules.iter_mut() {
        for (span, dep) in imports[name].iter().rev() {
            let path = relative(&paths[name], &paths[dep]);
            source.replace_range(span.start as usize..span.end as usize, &format!("'{path}'"));
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn split(script: &str, source: &str) -> Vec<(String, String)> {
        let arena = Allocator::default();
        let mut program = parse(&arena, source, SourceType::script()).unwrap();
        let mapping = Mapping::parse(&format!(
            "{}\nclass\tbootstrap.a\t\t\t0\t\tgame/Options\t\n\
            class\tf.b\t\t\t0\t\tgame/Options\t\n\
            method\tbootstrap.a\t_abc\t\t\t0\tapply\t\n",
            html5_mapping::HEADER
        ))
        .unwrap();
        script_files(&arena, &mut program, script, &mapping, &mut BTreeMap::new()).unwrap()
    }

    #[test]
    fn shared_classes_keep_separate_values_and_entry_order() {
        let main = split("bootstrap", "var a = {id: 1}; new Worker('f.js?42');");
        let worker = split(
            "f",
            "'use strict'; var b = {id: 2}; var console = {}; var run = function(){self.onmessage = function(){postMessage(b.id)}}();",
        );
        assert_eq!(main[0].0, "src/game/Options.ts");
        assert!(main[0].1.contains("id: 1"));
        assert!(main[0].1.contains("_abc = apply"));
        assert_eq!(main[1].0, "src/bootstrap/statement1.js");
        assert!(main[1].1.contains("f.js?42"));

        assert_eq!(worker[0].0, "src/workers/f/game/Options.ts");
        assert!(worker[0].1.contains("use strict"));
        assert!(worker[0].1.contains("id: 2"));
        assert!(!worker[0].1.contains("_abc"));
        assert_eq!(worker[1].0, "src/workers/f/statement1.js");
        assert!(worker[1].1.contains("var console"));
        assert!(worker[2].1.contains("var run"));
        assert!(worker[2].1.contains("self.onmessage"));
        assert!(worker[2].1.contains("postMessage(Options.id)"));
    }

    #[test]
    fn hoisted_worker_reads_and_reassignments_reach_the_inference_pass() {
        let files = split("f", "self.before = b; var b = {id: 1}; b = {id: 2};");
        assert_eq!(files[1].0, "src/workers/f/game/Options.js");
        assert!(files[0].1.contains("self.before = Options"));
        assert!(files[1].1.contains("var Options"));
        assert!(files[2].1.contains("Options ="));
    }

    #[test]
    fn every_archive_provides_its_login_key_and_shared_client_repairs() {
        for path in crate::archives() {
            let client = html5_js::Client::load(&path).unwrap();
            let revision = client.manifest.revision;
            assert!(
                crate::fixes::PublicKey::load(&client).unwrap().is_some(),
                "{revision}"
            );
            assert_eq!(
                path.join("cache.txt").is_file(),
                revision == 858,
                "{revision}"
            );
            let mapping = Mapping::parse(&client.read("mapping.tsv").unwrap()).unwrap();
            for label in [
                "AABB",
                "AnimFrame",
                "Audio",
                "Client",
                "ColourCorrection2FS",
                "ColourCorrection3FS",
                "EntityOverlay",
                "FastPool",
                "GameActivityOverlay",
                "HitmarksAndHeadbars",
                "InterfaceHooks",
                "InterfaceManager",
                "KeyHeldInputEvent",
                "KeyPressInputEvent",
                "ProjectileAnimation",
                "QuickChatCatType",
                "RT7Core",
                "ReflectionManager",
                "SeqType",
                "ServerKeyProperties",
                "ShaderManager",
                "SunLightShadows",
                "Texture2D",
                "TextureAtlas",
                "TextureAtlasLookup",
                "TextureManager",
                "VarBitTypeEncodingKey",
                "VoiceInstance",
                "WebAudioRenderer",
                "World",
            ] {
                assert!(
                    mapping.fixes["bootstrap"].values().any(|fix| fix == label),
                    "revision {revision} is missing the {label} repair"
                );
            }
        }
    }

    #[test]
    fn archived_workers_preserve_every_statement_and_install_their_own_handler() {
        let index = fs::read_to_string("../../clients/README.md").unwrap();
        for path in crate::archives() {
            let client = html5_js::Client::load(&path).unwrap();
            let revision = client.manifest.revision;
            let command = format!(
                "```sh\n../../../target/release/html5 decompile obf/bootstrap.js -o ../../../out/rs3/{revision} --rev {revision} -m mapping.tsv\n```"
            );
            let readme = client.read("README.md").unwrap().replace("\r\n", "\n");
            let branch = format!("](https://github.com/RustCityRS/rs-lazarus/tree/rs3/{revision})");
            let archive = format!("](rs3/{revision}/)");
            assert!(
                readme.contains(&command),
                "missing build command for {revision}"
            );
            assert!(
                readme.contains(&branch),
                "missing rs-lazarus link for {revision}"
            );
            assert!(
                index
                    .lines()
                    .any(|row| row.contains(&archive) && row.contains(&branch)),
                "missing archive and rs-lazarus links for {revision}"
            );
            let arena = Allocator::default();
            let bootstrap =
                parse(&arena, &client.sources["bootstrap"], SourceType::script()).unwrap();
            let details = html5_js::inspect(&bootstrap).unwrap();
            let requested = details
                .workers
                .iter()
                .map(|url| url.split('?').next().unwrap())
                .collect::<HashSet<_>>();
            let available = client
                .manifest
                .scripts
                .keys()
                .map(String::as_str)
                .filter(|script| *script != "bootstrap.js")
                .collect::<HashSet<_>>();
            assert_eq!(requested.len(), 4, "revision {revision}");
            assert_eq!(requested, available, "revision {revision}");
            let mapping = Mapping::parse(&client.read("mapping.tsv").unwrap()).unwrap();
            for (name, js) in &client.sources {
                if name == "bootstrap" {
                    continue;
                }
                let arena = Allocator::default();
                let mut program = parse(&arena, js, SourceType::script()).unwrap();
                let statements = program.body.len();
                let files =
                    script_files(&arena, &mut program, name, &mapping, &mut BTreeMap::new())
                        .unwrap();
                let prefix = format!("src/workers/{name}/");
                assert_eq!(files.len(), statements, "{name}");
                assert!(files.iter().all(|(path, _)| path.starts_with(&prefix)));
                let entry = &files.last().unwrap().1;
                assert!(
                    entry.contains("var run =") && entry.contains("self.onmessage ="),
                    "{name}"
                );
            }
        }
    }
}
