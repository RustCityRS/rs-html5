pub mod cs2;
mod fixes;
pub mod project;
mod properties;
mod records;
mod runtime;
mod script_table;
mod tables;

#[cfg(test)]
fn archives() -> impl Iterator<Item = std::path::PathBuf> {
    let mut paths: Vec<_> = std::fs::read_dir("../../clients/rs3")
        .unwrap()
        .map(|entry| entry.unwrap().path())
        .filter(|path| path.join("client.json").is_file())
        .collect();
    assert!(!paths.is_empty(), "no client archives found");
    paths.sort();
    paths.into_iter()
}
