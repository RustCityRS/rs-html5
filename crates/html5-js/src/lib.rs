//! Parse classic scripts separately. Workers never share a JavaScript global scope.
pub mod simplify;
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};

use anyhow::{Context, Result, bail, ensure};
use oxc_allocator::Allocator;
use oxc_ast::ast::{Argument, CallExpression, Expression, Program, Statement};
use oxc_ast_visit::{Visit, walk};
use oxc_parser::Parser;
use oxc_span::SourceType;
use serde::Deserialize;
use sha2::{Digest, Sha256};

#[derive(Deserialize)]
pub struct Manifest {
    pub revision: u16,
    pub minor: u16,
    pub scripts: BTreeMap<String, String>,
    #[serde(default, rename = "workerSources")]
    pub worker_sources: BTreeMap<String, String>,
    #[serde(rename = "browserParameters")]
    pub browser_parameters: serde_json::Value,
    #[serde(default, rename = "mappingSource")]
    pub mapping_source: bool,
    pub source: String,
}

pub struct Client {
    pub dir: PathBuf,
    pub manifest: Manifest,
    pub sources: BTreeMap<String, String>,
}

pub fn digest(data: &[u8]) -> String {
    Sha256::digest(data)
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect()
}

impl Client {
    pub fn load(path: &Path) -> Result<Self> {
        let dir = if path.ends_with("obf/bootstrap.js") {
            path.parent().unwrap().parent().unwrap()
        } else {
            path
        };
        let dir = if dir.as_os_str().is_empty() {
            Path::new(".")
        } else {
            dir
        };
        let manifest: Manifest = serde_json::from_slice(
            &fs::read(dir.join("client.json"))
                .with_context(|| format!("reading {}/client.json", dir.display()))?,
        )?;
        let mut sources = BTreeMap::new();
        for (file, expected) in &manifest.scripts {
            let name = file.strip_suffix(".js").context("expected a .js file")?;
            ensure!(
                !name.is_empty() && name.bytes().all(|c| c.is_ascii_alphanumeric()),
                "invalid script {file}"
            );
            let path = dir.join("obf").join(file);
            let bytes = fs::read(&path).with_context(|| format!("reading {}", path.display()))?;
            ensure!(
                digest(&bytes) == *expected,
                "SHA-256 mismatch for {}. Check input bytes and line endings.",
                path.display()
            );
            sources.insert(name.to_owned(), String::from_utf8(bytes)?);
        }
        ensure!(sources.contains_key("bootstrap"), "missing bootstrap.js");
        Ok(Self {
            dir: dir.to_owned(),
            manifest,
            sources,
        })
    }

    pub fn read(&self, file: &str) -> Result<String> {
        fs::read_to_string(self.dir.join(file))
            .with_context(|| format!("reading {}/{file}", self.dir.display()))
    }

    pub fn parse<'a>(&'a self, allocator: &'a Allocator) -> Result<BTreeMap<&'a str, Program<'a>>> {
        let mut result = BTreeMap::new();
        for (script, text) in &self.sources {
            let program = parse(allocator, text, SourceType::script())
                .with_context(|| format!("parsing {script}.js"))?;
            if script == "bootstrap" {
                let details = inspect(&program)?;
                ensure!(
                    details.version == (self.manifest.revision, self.manifest.minor),
                    "bootstrap version {:?} differs from client.json",
                    details.version
                );
            }
            result.insert(script.as_str(), program);
        }
        Ok(result)
    }
}

pub fn parse<'a>(
    allocator: &'a Allocator,
    source: &'a str,
    kind: SourceType,
) -> Result<Program<'a>> {
    let parsed = Parser::new(allocator, source, kind).parse();
    if let Some(error) = parsed.diagnostics.first() {
        bail!("syntax error: {error}");
    }
    Ok(parsed.program)
}

/// Preserve registration order when materializing bootstrap and worker entry points.
pub fn ordered<'p, 'a>(
    program: &'p Program<'a>,
) -> impl Iterator<Item = (&'a str, &'p Expression<'a>)> {
    program
        .body
        .iter()
        .filter_map(|s| match s {
            Statement::VariableDeclaration(vars) => Some(&vars.declarations),
            _ => None,
        })
        .flatten()
        .filter_map(|decl| {
            Some((
                decl.id.get_binding_identifier()?.name.as_str(),
                decl.init.as_ref()?,
            ))
        })
}

pub fn declarations<'p, 'a>(program: &'p Program<'a>) -> BTreeMap<&'a str, &'p Expression<'a>> {
    ordered(program).collect()
}

#[derive(Default)]
pub struct Details {
    pub version: (u16, u16),
    pub workers: Vec<String>,
}

impl<'a> Visit<'a> for Details {
    fn visit_call_expression(&mut self, expr: &CallExpression<'a>) {
        if let [
            Argument::NumericLiteral(major),
            Argument::NumericLiteral(minor),
            ..,
        ] = expr.arguments.as_slice()
            && expr
                .arguments
                .iter()
                .any(|v| matches!(v,Argument::StringLiteral(lit) if lit.value=="canvasContainer"))
        {
            self.version = (major.value as u16, minor.value as u16);
        }
        walk::walk_call_expression(self, expr);
    }

    fn visit_new_expression(&mut self, expr: &oxc_ast::ast::NewExpression<'a>) {
        if expr.callee.is_specific_id("Worker")
            && let Some(Argument::BinaryExpression(url)) = expr.arguments.first()
            && let Expression::StringLiteral(name) = &url.right
            && let Some(value) = name.value.as_str()
        {
            self.workers.push(value.to_owned());
        }
        walk::walk_new_expression(self, expr);
    }
}

pub fn inspect(program: &Program<'_>) -> Result<Details> {
    let mut details = Details::default();
    details.visit_program(program);
    ensure!(details.version.0 != 0, "missing game shell initializer");
    Ok(details)
}
