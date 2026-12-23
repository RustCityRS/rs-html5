use std::fs;
use std::path::{Path, PathBuf};

use anyhow::{Context, Result, ensure};
use clap::{Args, Parser, Subcommand};
use html5_js::{Client, Manifest, inspect};
use html5_mapping::{Mapping, commands, init_mapping};
use html5_ts::{cs2, project};
use oxc_allocator::Allocator;

mod output;

#[derive(Parser)]
#[command(
    name = "html5",
    version,
    about = "Reconstruct RuneScape HTML5 projects from archived JavaScript"
)]
struct Cli {
    #[command(subcommand)]
    task: Task,
}

#[derive(Subcommand)]
enum Task {
    /// Deobfuscate, emit TypeScript and bundle the client with Bun.
    Decompile(Options),
    /// Match the archive marked as the mapping source and enumerate CS2 slots.
    InitMapping {
        input: PathBuf,
        #[arg(short, long)]
        out: PathBuf,
    },
    /// Check source digests, parse scripts and list required workers.
    Audit { input: PathBuf },
}

#[derive(Args)]
struct Options {
    /// Revision, client directory, or obf/bootstrap.js
    #[arg(required_unless_present = "all")]
    input: Option<PathBuf>,
    /// Generate all archived revisions using each one's mapping.
    #[arg(long,conflicts_with_all=["input","out","rev","mapping","cs2"])]
    all: bool,
    #[arg(short, long)]
    out: Option<PathBuf>,
    #[arg(short, long)]
    mapping: Option<PathBuf>,
    /// Check the expected revision against the game shell.
    #[arg(long)]
    rev: Option<u16>,
    /// Remap CS2 IDs with an HTML5 or Lazarus mapping, or a mnemonic,id CSV.
    #[arg(long, conflicts_with = "original_cs2")]
    cs2: Option<PathBuf>,
    /// Keep the numeric IDs in the original JS.
    #[arg(long)]
    original_cs2: bool,
    /// Emit source only. The project can be built independently.
    #[arg(long)]
    no_bundle: bool,
}

fn load(root: &Path, input: &Path) -> Result<Client> {
    if let Ok(n) = input.to_string_lossy().parse::<u16>() {
        Client::load(&root.join("clients/rs3").join(n.to_string()))
    } else {
        Client::load(input)
    }
}

fn archives(root: &Path) -> Result<Vec<PathBuf>> {
    let mut folders = Vec::new();
    for item in fs::read_dir(root.join("clients/rs3"))? {
        let path = item?.path();
        if path.join("client.json").is_file() {
            folders.push(path);
        }
    }
    ensure!(!folders.is_empty(), "no archived clients");
    folders.sort();
    Ok(folders)
}

fn generate_mapping(root: &Path, input: &Path, out: &Path) -> Result<()> {
    let client = load(root, input)?;
    let mut source = None;
    for dir in archives(root)? {
        let manifest: Manifest = serde_json::from_slice(&fs::read(dir.join("client.json"))?)?;
        if manifest.mapping_source {
            ensure!(source.is_none(), "multiple archives marked mappingSource");
            source = Some(dir);
        }
    }
    let reference = Client::load(&source.context("no archive marked mappingSource")?)?;
    let known = reference.read("mapping.tsv")?;
    let names = Mapping::parse(&known)?;
    let allocator = Allocator::default();
    let current = client.parse(&allocator)?;
    let programs = reference.parse(&allocator)?;
    let target = &current["bootstrap"];
    let mut result = init_mapping(&programs["bootstrap"], &names, target, &known);
    let ids = Mapping::parse(&result)?;
    if client.sources != reference.sources
        && let Some(layout) = cs2::discover(target)?
    {
        let archive =
            cs2::discover(&programs["bootstrap"])?.context("missing reference CS2 table")?;
        let commands = commands::transfer(
            &programs["bootstrap"],
            commands::Table {
                class: &archive.class,
                entries: &archive.entries,
                fields: [&archive.slot_field, &archive.width_field],
            },
            &known,
            target,
            commands::Table {
                class: &layout.class,
                entries: &layout.entries,
                fields: [&layout.slot_field, &layout.width_field],
            },
            &ids,
        )?;
        let resolved = commands.mnemonics.iter().flatten().count();
        println!(
            "{resolved} CS2 names, {} unresolved",
            layout.entries.len() - resolved
        );
        result.push_str(&commands.properties);
        let owner = format!("bootstrap.{}", layout.class);
        let id = ids.aliases.get(&owner).context("unmapped CS2 owner")?;
        // The shuffled numeric IDs prevent a whole-function shape match.
        // Both owners were independently identified by the CS2 table decoder.
        let path = &names
            .get("bootstrap", &archive.class)
            .context("unmapped reference CS2 owner")?
            .path;
        let placeholder = format!("jagex7/unidentified/Class{id}");
        if ids.modules[id].path == placeholder {
            result = result.replacen(
                &format!("\t{placeholder}\t\n"),
                &format!("\t{path}\treference CS2 table\n"),
                1,
            );
        }
        let desc = format!(
            "{}:{id}:{}:{}",
            client.manifest.revision, layout.slot_field, layout.width_field
        );
        for ((member, slot, _), name) in layout.entries.into_iter().zip(commands.mnemonics) {
            let name = name.unwrap_or_default();
            result.push_str(&format!(
                "cs2\t{owner}\t{member}\t{desc}\t{slot}\t\t{slot}\t{name}\n"
            ));
        }
    }
    if client.sources == reference.sources {
        result = known;
    } else {
        let mut id = ids.modules.len();
        for (&script, worker) in &current {
            if script == "bootstrap" {
                continue;
            }
            for (name, _) in html5_js::ordered(worker).filter(|(n, _)| html5_mapping::is_module(n))
            {
                result.push_str(&format!(
                    "class\t{script}.{name}\t\t\t{id}\t\tjagex7/unidentified/Class{id}\t\n"
                ));
                id += 1;
            }
        }
    }
    Mapping::parse(&result)?.validate(&current)?;
    use std::io::Write;
    fs::File::create_new(out)
        .with_context(|| {
            format!(
                "creating {}, choose a new file to preserve existing mappings",
                out.display()
            )
        })?
        .write_all(result.as_bytes())?;
    println!(
        "{} modules written to {}",
        Mapping::parse(&result)?.modules.len(),
        out.display()
    );
    Ok(())
}

fn decompile(root: &Path, input: &Path, opts: &Options) -> Result<()> {
    let client = load(root, input)?;
    let rev = client.manifest.revision;
    if let Some(expected) = opts.rev {
        ensure!(expected == rev, "expected {expected}, got {rev}")
    }
    let output = opts
        .out
        .clone()
        .unwrap_or_else(|| root.join("out/rs3").join(rev.to_string()));
    let allocator = Allocator::default();
    let mut programs = client.parse(&allocator)?;
    let file = opts
        .mapping
        .clone()
        .unwrap_or_else(|| client.dir.join("mapping.tsv"));
    let text = fs::read_to_string(&file).with_context(|| format!("reading {}", file.display()))?;
    let mapping = Mapping::parse(&text)?;
    mapping.validate(&programs)?;
    let alternate = opts.cs2.as_ref().map(fs::read_to_string).transpose()?;
    let details = inspect(&programs["bootstrap"])?;
    let missing: Vec<_> = details
        .workers
        .iter()
        .filter(|url| !client.sources.contains_key(url.split('.').next().unwrap()))
        .cloned()
        .collect();
    ensure!(
        missing.is_empty(),
        "missing workers for revision {rev}: {}",
        missing.join(", ")
    );
    let stage = output::Stage::new(&output, rev, root, &client.dir)?;
    let dest = stage.dir();
    output::scaffold(root, &client, dest)?;
    let program = programs.get_mut("bootstrap").unwrap();
    if !opts.original_cs2 {
        let table = cs2::discover(program)?.context("no CS2 table found")?;
        let remapped;
        let ids = if let Some(data) = alternate.as_deref() {
            remapped = cs2::resolve_ids(&text, data)?;
            &remapped
        } else {
            &text
        };
        ensure!(
            ids.lines().any(|line| line.starts_with("cs2\t")),
            "this revision requires CS2 rows in mapping.tsv"
        );
        table.remap(program, ids)?;
    }
    let lifted = project::emit(
        &allocator,
        &mut programs,
        &mapping,
        dest,
        &client,
        &root.join("std"),
    )?;
    println!(
        "{rev}.{} | {} mapped modules, {lifted} modules typed before inference, {} worker scripts",
        client.manifest.minor,
        mapping.modules.len(),
        programs.len() - 1
    );
    output::build(root, dest, &file, !opts.no_bundle)?;
    stage.publish(&output)?;
    println!("Wrote {}", output.display());
    Ok(())
}

fn main() -> Result<()> {
    let root = std::env::current_dir()?
        .ancestors()
        .find(|p| p.join("crates/html5-cli").is_dir() && p.join("clients/rs3").is_dir())
        .context("run inside the HTML5 generator checkout")?
        .to_owned();
    match Cli::parse().task {
        Task::Audit { input } => {
            let client = load(&root, &input)?;
            let allocator = Allocator::default();
            let programs = client.parse(&allocator)?;
            let d = inspect(&programs["bootstrap"])?;
            println!(
                "{}.{} | {} verified scripts | {}",
                d.version.0,
                d.version.1,
                programs.len(),
                client.manifest.source
            );
            for url in d.workers {
                let name = url.split('.').next().unwrap();
                println!(
                    "{url}  {}",
                    if programs.contains_key(name) {
                        "available"
                    } else {
                        "missing"
                    }
                );
            }
            Ok(())
        }
        Task::InitMapping { input, out } => generate_mapping(&root, &input, &out),
        Task::Decompile(opts) => {
            if opts.all {
                for path in archives(&root)? {
                    decompile(&root, &path, &opts)?;
                }
                Ok(())
            } else {
                decompile(
                    &root,
                    opts.input.as_deref().context("missing input")?,
                    &opts,
                )
            }
        }
    }
}
