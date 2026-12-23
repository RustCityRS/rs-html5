use anyhow::{Context, Result, ensure};
use html5_js::{Client, digest};
use html5_ts::project::write;
use std::{
    collections::BTreeMap,
    fs,
    io::ErrorKind,
    path::{self, Path, PathBuf},
    process::Command,
};
use tempfile::{NamedTempFile, TempDir};
use walkdir::WalkDir;

mod readme;

fn copy_tree(from: &Path, to: &Path) -> Result<()> {
    for item in WalkDir::new(from)
        .follow_root_links(false)
        .into_iter()
        .filter_entry(|e| {
            e.depth() == 0
                || !matches!(
                    e.file_name().to_str(),
                    Some("node_modules" | "dist" | "build" | "target" | ".git" | MARKER)
                )
        })
    {
        let item = item?;
        ensure!(
            !item.path_is_symlink(),
            "unexpected link in scaffold: {}",
            item.path().display()
        );
        if item.file_type().is_file() {
            let path = to.join(item.path().strip_prefix(from)?);
            fs::create_dir_all(path.parent().unwrap())?;
            fs::copy(item.path(), path)?;
        }
    }
    Ok(())
}

// Each archived script carries its own leading /*! ... */ acknowledgements.
// Preserve their order and include worker-only notices exactly once.
fn notices(client: &Client) -> Result<String> {
    let mut blocks = Vec::new();
    for (file, source) in &client.sources {
        let mut text = source.trim_start_matches('\u{feff}').trim_start();
        while text.starts_with("/*!") {
            let end = text
                .find("*/")
                .with_context(|| format!("unterminated notice in {file}"))?
                + 2;
            let block = text[..end].replace("\r\n", "\n");
            if !blocks.contains(&block) {
                blocks.push(block);
            }
            text = text[end..].trim_start();
        }
    }
    ensure!(
        !blocks.is_empty(),
        "no third-party notices in client scripts"
    );
    Ok(blocks.join("\n"))
}

pub fn scaffold(root: &Path, client: &Client, out: &Path) -> Result<()> {
    let std = root.join("std");
    let dir = &client.dir;
    let mut package: serde_json::Value =
        serde_json::from_str(&fs::read_to_string(std.join("package.json"))?)?;
    package["description"] =
        format!("RuneScape HTML5 {} mapped client", client.manifest.revision).into();
    package["clientRevision"] = client.manifest.revision.into();
    package["browserParameters"] = client.manifest.browser_parameters.clone();
    write(out, "package.json", serde_json::to_string_pretty(&package)?)?;
    copy_tree(&std.join("tools"), &out.join("tools"))?;
    for path in ["bun.lock", "client.html", "tsconfig.json"] {
        fs::copy(std.join(path), out.join(path))?;
    }
    let license = fs::read_to_string(root.join("LICENSE.md"))?.replace("\r\n", "\n");
    write(
        out,
        "LICENSE.md",
        format!(
            "{}\n\n## Archived client notices\n\n```text\n{}\n```\n",
            license.trim_end(),
            notices(client)?
        ),
    )?;
    let mut config = String::new();
    if dir.join("jav_config.ws").is_file() {
        config = client.read("jav_config.ws")?;
        // The archived configuration points at the historical website.
        // Use the same local filename in the project root and in dist/.
        if let Some(url) = config.lines().find_map(|s| s.strip_prefix("param=image="))
            && let Some(name) = url.rsplit('/').next()
            && let Some(number) = name
                .strip_prefix("splash")
                .and_then(|s| s.strip_suffix(".gif"))
            && !number.is_empty()
            && number.bytes().all(|c| c.is_ascii_digit())
        {
            fs::copy(dir.join(name), out.join(name))
                .with_context(|| format!("copying {name} for jav_config.ws"))?;
            config = config.replacen(
                &format!("param=image={url}"),
                &format!("param=image={name}"),
                1,
            );
        }
        write(out, "jav_config.ws", &config)?;
    }
    write(out, "README.md", readme::render(client, &config)?)
}

pub fn build(root: &Path, dir: &Path, mapping: &Path, bundle: bool) -> Result<()> {
    let bun = |args: [&str; 2]| -> Result<()> {
        let status = Command::new("bun")
            .current_dir(dir)
            .env("HTML5_TEST_SCRIPTS", "1")
            .args(args)
            .status()
            .context("starting Bun")?;
        ensure!(status.success(), "bun {} failed", args.join(" "));
        Ok(())
    };
    bun(["install", "--frozen-lockfile"])?;
    let result = Command::new("node")
        .current_dir(dir)
        .arg("--max-old-space-size=6144")
        .arg(root.join("crates/html5-ts/inference/project.mjs"))
        .arg(mapping.canonicalize()?)
        .status()
        .context("running the TypeScript type inference pass")?;
    ensure!(result.success(), "type recovery failed");
    bun(["run", "typecheck"])?;
    if bundle {
        bun(["run", "build"])?;
    }
    Ok(())
}

const MARKER: &str = ".html5-output.json";
type Files = BTreeMap<String, String>;

// Ignore only the top-level build products. A link in their place, or in
// place of the marker, must never get followed or authorize a replacement.
fn files(dir: &Path) -> Result<Files> {
    let mut hashes = Files::new();
    for item in WalkDir::new(dir)
        .follow_root_links(false)
        .into_iter()
        .filter_entry(|e| {
            e.depth() != 1
                || !e.file_type().is_dir()
                || !matches!(e.file_name().to_str(), Some("node_modules" | "dist"))
        })
    {
        let item = item?;
        ensure!(
            item.file_type().is_file() || item.file_type().is_dir(),
            "unexpected link or special file at {}",
            item.path().display()
        );
        if item.file_type().is_file() {
            let relative = item
                .path()
                .strip_prefix(dir)?
                .to_str()
                .context("non-UTF-8 output path")?
                .replace(path::MAIN_SEPARATOR, "/");
            hashes.insert(relative, digest(&fs::read(item.path())?));
        }
    }
    Ok(hashes)
}

/// Resolve the existing prefix before creating any missing directories. A
/// path through a link to an input must fail without writing into that input.
fn destination(out: &Path) -> Result<PathBuf> {
    ensure!(
        out.file_name().is_some(),
        "expected an output directory name"
    );
    let out = path::absolute(out)?;
    let mut base = out.as_path();
    loop {
        match fs::symlink_metadata(base) {
            Ok(metadata) => {
                if base == out {
                    ensure!(
                        metadata.is_dir() && !metadata.is_symlink(),
                        "expected a real directory at {}",
                        out.display()
                    );
                    return Ok(base.canonicalize()?);
                }
                return Ok(base.canonicalize()?.join(out.strip_prefix(base)?));
            }
            Err(e) if e.kind() == ErrorKind::NotFound => {
                ensure!(
                    base.file_name().is_some(),
                    "cannot resolve {}",
                    out.display()
                );
                base = base.parent().context("missing output parent")?;
            }
            Err(e) => return Err(e.into()),
        }
    }
}

/// Publish only a fully generated tree, preserving the last successful build
/// on errors. Protect hand-edited sources and unrelated output directories.
pub struct Stage {
    temp: TempDir,
    revision: u16,
    output: PathBuf,
    manifest: PathBuf,
}
impl Stage {
    pub fn new(out: &Path, revision: u16, root: &Path, client: &Path) -> Result<Self> {
        let output = destination(out)?;
        let state = root.canonicalize()?.join("target/html5-outputs");
        ensure!(
            !output.starts_with(&state) && !state.starts_with(&output),
            "output overlaps the generator's manifest directory"
        );
        let key = digest(output.as_os_str().as_encoded_bytes());
        for input in [
            root.join("std").as_path(),
            root.join("clients").as_path(),
            client,
        ]
        .into_iter()
        {
            let input = input.canonicalize()?;
            ensure!(
                !output.starts_with(&input) && !input.starts_with(&output),
                "output {} overlaps input {}",
                out.display(),
                input.display()
            );
        }
        let parent = output.parent().context("missing output parent")?;
        fs::create_dir_all(parent)?;
        Ok(Self {
            temp: tempfile::Builder::new()
                .prefix(".html5-")
                .tempdir_in(parent)?,
            revision,
            output,
            manifest: state.join(format!("{key}.json")),
        })
    }
    pub fn dir(&self) -> &Path {
        self.temp.path()
    }
    pub fn publish(self, out: &Path) -> Result<()> {
        ensure!(
            self.output == destination(out)?,
            "output path changed during generation"
        );
        let out = &self.output;
        let revision = self.revision;
        let state = self.manifest.parent().unwrap();
        ensure!(
            destination(state)? == state && !self.manifest.is_symlink(),
            "unexpected link in the output manifest path"
        );
        let mut previous = None;
        if out.try_exists()? {
            let legacy = !self.manifest.try_exists()?;
            if !legacy || fs::read_dir(out)?.next().transpose()?.is_some() {
                // Only the first rebuild can migrate an in-tree manifest.
                let marker = if legacy {
                    out.join(MARKER)
                } else {
                    self.manifest.clone()
                };
                ensure!(
                    marker.symlink_metadata().is_ok_and(|m| m.is_file()),
                    "refusing to replace unrelated {}",
                    out.display()
                );
                let (old, hashes): (u16, Files) = serde_json::from_slice(&fs::read(marker)?)?;
                let mut actual = files(out)?;
                if legacy {
                    actual.remove(MARKER);
                }
                ensure!(
                    old == revision && hashes == actual,
                    "{} contains a different revision or edited source. Use a separate -o directory.",
                    out.display()
                );
            }
            previous = Some(tempfile::tempdir_in(self.dir().parent().unwrap())?);
        }
        fs::create_dir_all(state)?;
        let mut manifest = NamedTempFile::new_in(state)?;
        serde_json::to_writer(&mut manifest, &(revision, files(self.dir())?))?;
        if let Some(prev) = &previous {
            fs::rename(out, prev.path().join("before"))?;
        }
        // Replace the manifest atomically after the tree is in place. On
        // failure, move the new tree back to staging before restoring the old one.
        let publish = fs::rename(self.dir(), out).and_then(|()| {
            if let Err(error) = manifest.persist(&self.manifest) {
                fs::rename(out, self.dir())?;
                return Err(error.error);
            }
            Ok(())
        });
        if let Err(error) = publish {
            if let Some(prev) = previous {
                let path = prev.keep().join("before");
                fs::rename(&path, out)
                    .with_context(|| format!("previous tree preserved at {}", path.display()))?;
            }
            return Err(error.into());
        }
        Ok(())
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use html5_js::Manifest;

    struct Fixture {
        root: TempDir,
        client: PathBuf,
        out: PathBuf,
    }

    impl Fixture {
        fn new() -> Result<Self> {
            let root = tempfile::tempdir()?;
            let out = root.path().join("out/rs3/858");
            // Also test archived inputs supplied from outside clients/.
            let client = root.path().join("external/858");
            fs::create_dir(root.path().join("clients"))?;
            fs::create_dir(root.path().join("std"))?;
            fs::create_dir_all(&client)?;
            Ok(Self { root, client, out })
        }

        fn stage(&self, rev: u16) -> Result<Stage> {
            Stage::new(&self.out, rev, self.root.path(), &self.client)
        }

        fn publish(&self, source: &str) -> Result<()> {
            let stage = self.stage(858)?;
            write(stage.dir(), "src/main.ts", source)?;
            stage.publish(&self.out)
        }
    }

    #[test]
    fn replaces_matching_output_with_an_external_manifest() -> Result<()> {
        let fixture = Fixture::new()?;
        fs::create_dir_all(&fixture.out)?;
        fixture.publish("first")?;
        let path = fixture.out.canonicalize()?;
        let key = digest(path.as_os_str().as_encoded_bytes());
        let marker = fs::read(
            fixture
                .root
                .path()
                .join(format!("target/html5-outputs/{key}.json")),
        )?;
        assert!(!fixture.out.join(MARKER).exists());
        assert_eq!(
            serde_json::from_slice::<serde_json::Value>(&marker)?,
            serde_json::json!([858, {"src/main.ts": digest(b"first")}])
        );
        write(&fixture.out, "node_modules/tool/index.js", "")?;
        write(&fixture.out, "dist/client.js", "")?;
        fixture.publish("second")?;
        assert_eq!(fs::read(fixture.out.join("src/main.ts"))?, b"second");
        assert!(!fixture.out.join("dist").exists());
        assert!(!fixture.out.join("node_modules").exists());
        Ok(())
    }

    #[test]
    fn migrates_a_verified_legacy_manifest_only_once() -> Result<()> {
        let fixture = Fixture::new()?;
        write(&fixture.out, "src/main.ts", "edited")?;
        let marker = serde_json::json!([858, {"src/main.ts": digest(b"old")}]).to_string();
        write(&fixture.out, MARKER, &marker)?;
        assert!(fixture.publish("new").is_err());
        write(&fixture.out, "src/main.ts", "old")?;
        fixture.publish("new")?;
        assert!(!fixture.out.join(MARKER).exists());
        write(&fixture.out, "src/main.ts", "old")?;
        write(&fixture.out, MARKER, marker)?;
        assert!(fixture.publish("replacement").is_err());
        assert_eq!(fs::read(fixture.out.join("src/main.ts"))?, b"old");
        Ok(())
    }

    #[test]
    fn failed_generation_and_wrong_revision_leave_prior_tree_intact() -> Result<()> {
        let fixture = Fixture::new()?;
        fixture.publish("original")?;
        let stage = fixture.stage(858)?;
        let temporary = stage.dir().to_owned();
        write(stage.dir(), "src/main.ts", "unfinished")?;
        drop(stage);
        assert!(!temporary.exists());
        assert!(fixture.stage(859)?.publish(&fixture.out).is_err());
        assert_eq!(fs::read(fixture.out.join("src/main.ts"))?, b"original");
        Ok(())
    }

    #[test]
    fn checks_for_user_edits_at_publish_time() -> Result<()> {
        let fixture = Fixture::new()?;
        fixture.publish("original")?;
        let stage = fixture.stage(858)?;
        let source = fixture.out.join("src/main.ts");
        fs::write(&source, "work in progress")?;
        assert!(stage.publish(&fixture.out).is_err());
        assert_eq!(fs::read(&source)?, b"work in progress");
        fs::remove_file(&source)?;
        assert!(fixture.publish("replacement").is_err());
        assert!(!source.exists());
        fs::write(source, "original")?;
        write(&fixture.out, "src/dist/extra.ts", "user file")?;
        assert!(fixture.publish("replacement").is_err());
        assert_eq!(
            fs::read(fixture.out.join("src/dist/extra.ts"))?,
            b"user file"
        );
        Ok(())
    }

    #[test]
    fn rejects_unrelated_output_and_destination_changes() -> Result<()> {
        let fixture = Fixture::new()?;
        write(&fixture.out, "notes.txt", "user file")?;
        assert!(fixture.publish("replacement").is_err());
        write(&fixture.out, MARKER, "invalid")?;
        assert!(fixture.publish("replacement").is_err());
        assert_eq!(fs::read(fixture.out.join("notes.txt"))?, b"user file");
        let other = fixture.root.path().join("other");
        assert!(fixture.stage(858)?.publish(&other).is_err());
        assert!(!other.exists());
        Ok(())
    }

    #[test]
    fn refuses_overlaps_before_creating_missing_directories() -> Result<()> {
        let fixture = Fixture::new()?;
        let root = fixture.root.path();
        for input in [
            root.to_owned(),
            root.join("clients"),
            root.join("std"),
            root.join("target"),
            root.join("target/html5-outputs/858"),
            fixture.client.clone(),
        ] {
            assert!(Stage::new(&input, 858, root, &fixture.client).is_err());
        }
        for input in [
            root.join("clients"),
            root.join("std"),
            fixture.client.clone(),
        ] {
            let out = input.join("new/child/output");
            assert!(Stage::new(&out, 858, root, &fixture.client).is_err());
            assert!(!input.join("new").exists());
        }
        Ok(())
    }

    #[cfg(any(unix, windows))]
    #[test]
    fn refuses_linked_inputs_outputs_and_build_directories() -> Result<()> {
        #[cfg(unix)]
        use std::os::unix::fs::{symlink as symlink_dir, symlink as symlink_file};
        #[cfg(windows)]
        use std::os::windows::fs::{symlink_dir, symlink_file};

        let fixture = Fixture::new()?;
        let root = fixture.root.path();
        let alias = root.join("alias");
        if let Err(e) = symlink_dir(root.join("std"), &alias) {
            #[cfg(windows)]
            if e.raw_os_error() == Some(1314) {
                // Windows without Developer Mode may require elevated privileges.
                eprintln!("Skipping symlink checks, Windows denied symlink creation.");
                return Ok(());
            }
            return Err(e.into());
        }
        assert!(Stage::new(&alias.join("missing/out"), 858, root, &fixture.client).is_err());
        assert!(!root.join("std/missing").exists());
        let stage = fixture.stage(858)?;
        symlink_dir(root.join("std"), &fixture.out)?;
        assert!(stage.publish(&fixture.out).is_err());
        assert!(fixture.out.is_symlink());
        let other = root.join("other");
        let stage = Stage::new(&other, 858, root, &fixture.client)?;
        symlink_dir(root.join("std"), stage.dir().join("dist"))?;
        assert!(stage.publish(&other).is_err());
        assert!(!other.exists());
        // The marker, even with otherwise valid contents, must be a real file.
        fs::create_dir(&other)?;
        write(root, "external-marker", "[858,{}]")?;
        symlink_file(root.join("external-marker"), other.join(MARKER))?;
        let stage = Stage::new(&other, 858, root, &fixture.client)?;
        assert!(stage.publish(&other).is_err());
        assert!(other.join(MARKER).is_symlink());
        let third = root.join("third");
        let stage = Stage::new(&third, 858, root, &fixture.client)?;
        fs::create_dir_all(stage.manifest.parent().unwrap())?;
        symlink_file(root.join("external-marker"), &stage.manifest)?;
        assert!(stage.publish(&third).is_err());
        assert!(!third.exists());
        assert_eq!(fs::read(root.join("external-marker"))?, b"[858,{}]");
        Ok(())
    }

    #[test]
    fn scaffold_excludes_build_products() -> Result<()> {
        let fixture = Fixture::new()?;
        let root = fixture.root.path();
        let std = root.join("std");
        let mut client = Client {
            dir: fixture.client.clone(),
            manifest: Manifest {
                revision: 858,
                minor: 1,
                scripts: BTreeMap::new(),
                worker_sources: BTreeMap::new(),
                browser_parameters: serde_json::json!({}),
                mapping_source: false,
                source: String::new(),
            },
            sources: BTreeMap::from([(
                "bootstrap".to_owned(),
                "/*! original */\r\ncaptured".to_owned(),
            )]),
        };
        write(root, "LICENSE.md", "")?;
        write(&client.dir, "README.md", "archive")?;
        let config = "param=image=http://www.runescape.com/img/game/splash6.gif\nparam=1=443\n";
        write(&client.dir, "jav_config.ws", config)?;
        write(&client.dir, "splash6.gif", "GIF89a")?;
        write(&std, "package.json", "{}")?;
        for path in ["bun.lock", "client.html", "tsconfig.json"] {
            write(&std, path, "")?;
        }
        write(&std, "tools/bundle.ts", "bundle")?;
        for path in ["build", "dist", "target", "tools/node_modules", ".git"] {
            write(&std, &format!("{path}/private"), "")?;
        }
        {
            let stage = fixture.stage(858)?;
            let dir = stage.dir();
            scaffold(root, &client, dir)?;
            assert_eq!(fs::read_to_string(dir.join("tools/bundle.ts"))?, "bundle");
            assert!(fs::read_to_string(dir.join("LICENSE.md"))?.contains("/*! original */"));
            assert!(!dir.join("LICENSE.txt").exists());
            assert!(dir.join("client.html").is_file());
            assert_eq!(fs::read(dir.join("splash6.gif"))?, b"GIF89a");
            assert_eq!(
                fs::read_to_string(dir.join("jav_config.ws"))?,
                "param=image=splash6.gif\nparam=1=443\n"
            );
            assert_eq!(
                fs::read_to_string(client.dir.join("jav_config.ws"))?,
                config
            );
            assert!(!dir.join("obf").exists());
            let readme = fs::read_to_string(dir.join("README.md"))?;
            assert!(readme.contains("bun run check"));
            for path in ["build", "dist", "target", "tools/node_modules", ".git"] {
                assert!(!dir.join(path).exists(), "copied {path}");
            }
        }
        client.sources.insert(
            "f".to_owned(),
            "/*! original */\n/*! worker */\nworker".to_owned(),
        );
        let stage = fixture.stage(858)?;
        scaffold(root, &client, stage.dir())?;
        let readme = fs::read_to_string(stage.dir().join("README.md"))?;
        let package = fs::read_to_string(stage.dir().join("package.json"))?;
        let license = fs::read_to_string(stage.dir().join("LICENSE.md"))?;
        assert!(license.contains("/*! original */\n/*! worker */"));
        assert_eq!(license.matches("/*! original */").count(), 1);
        assert!(readme.contains("bun run check"));
        assert!(package.contains("mapped client"));
        assert!(!stage.dir().join("tests").exists());
        assert!(!package.contains("test:"));
        assert!(!readme.contains("missing"));
        assert!(!stage.dir().join("obf").exists());
        Ok(())
    }
}
