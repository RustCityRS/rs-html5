//! Apply the browser integrations to the mapped interface of each client.
mod cursor;
mod login;

pub fn repair(source: &str) -> anyhow::Result<String> {
    login::repair(&cursor::repair(source)?)
}
