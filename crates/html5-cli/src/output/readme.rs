use anyhow::{Result, ensure};
use html5_js::Client;
use serde_json::Value;
use std::collections::BTreeMap;
use std::fmt::Write;
use std::time::{SystemTime, UNIX_EPOCH};

pub(super) fn render(client: &Client, config: &str) -> Result<String> {
    let manifest = &client.manifest;
    let mut cache = String::new();
    if client.dir.join("cache.txt").try_exists()? {
        let contents = client.read("cache.txt")?;
        if let Some(url) = contents
            .lines()
            .map(str::trim)
            .find(|s| !s.is_empty() && !s.starts_with('#'))
        {
            ensure!(
                (url.starts_with("https://") || url.starts_with("http://"))
                    && !url.contains(['<', '>', '(', ')'])
                    && !url.contains(char::is_whitespace),
                "invalid cache URL in {}/cache.txt",
                client.dir.display()
            );
            cache = format!("\n- [Download the cache]({url})");
        }
    }

    let workers = manifest
        .scripts
        .keys()
        .filter(|name| *name != "bootstrap.js")
        .map(|name| format!("`{name}`"))
        .collect::<Vec<_>>()
        .join(", ");
    let worker_note = if manifest.worker_sources.is_empty() {
        ""
    } else {
        "- Only the bootstrap survived in the archive. The workers were reconstructed from related scripts listed in `client.json`.\n"
    };

    // Match the launcher's last-value-wins behavior and preserve '=' inside values.
    let params: BTreeMap<_, _> = config
        .lines()
        .filter_map(|line| line.strip_prefix("param=")?.split_once('='))
        .collect();
    let mut parameters = String::new();
    for (&key, &value) in &params {
        let description = explain(key, &manifest.browser_parameters);
        writeln!(
            parameters,
            "| {} | {} | {description} |",
            cell(key),
            cell(value)
        )?;
    }
    let splash = params
        .get("image")
        .map(|name| format!(" and {}", cell(name)))
        .unwrap_or_default();

    Ok(format!(
        include_str!("client.md"),
        repository = env!("CARGO_PKG_REPOSITORY"),
        revision = manifest.revision,
        minor = manifest.minor,
        source = manifest.source,
        date = utc_date(SystemTime::now().duration_since(UNIX_EPOCH)?.as_secs() / 86_400),
        cache = cache,
        workers = workers,
        worker_note = worker_note,
        parameters = parameters,
        splash = splash,
    ))
}

fn explain(key: &str, keys: &Value) -> &'static str {
    if key == "image" {
        return "Splash image copied into `dist/` and embedded in the client.";
    }
    let Ok(id) = key.parse::<i64>() else {
        return "";
    };
    let includes = |field: &str| {
        keys[field]
            .as_array()
            .is_some_and(|items| items.iter().any(|item| item == id))
    };
    if includes("hosts") {
        "Replaced with the page's hostname."
    } else if includes("ports") {
        "Replaced with the page's port, using 443 for HTTPS or 80 for HTTP by default."
    } else if keys["codebase"] == id {
        "Set to the page's origin."
    } else if keys["stats"] == id {
        "Set to a local data URL for the browser capability report."
    } else if keys["path"] == id {
        "Set to `/` on the serving host."
    } else if keys["version"] == id {
        "Client version parameter. Defaults to an empty string."
    } else {
        ""
    }
}

fn cell(text: &str) -> String {
    if text.is_empty() {
        return "(empty)".into();
    }
    let text = text.replace('|', r"\|");
    if text.contains('`') {
        let width = text.split(|c| c != '`').map(str::len).max().unwrap_or(0) + 1;
        let fence = "`".repeat(width);
        format!("{fence} {text} {fence}")
    } else {
        format!("`{text}`")
    }
}

// Gregorian date from days since the Unix epoch (Howard Hinnant's civil_from_days).
fn utc_date(days: u64) -> String {
    let shifted = days + 719_468;
    let era = shifted / 146_097;
    let day_in_era = shifted % 146_097;
    let year_in_era =
        (day_in_era - day_in_era / 1_460 + day_in_era / 36_524 - day_in_era / 146_096) / 365;
    let day_in_year = day_in_era - (365 * year_in_era + year_in_era / 4 - year_in_era / 100);
    let march_month = (5 * day_in_year + 2) / 153;
    let day = day_in_year - (153 * march_month + 2) / 5 + 1;
    let month = (march_month + 2) % 12 + 1;
    let year = era * 400 + year_in_era + u64::from(month <= 2);
    format!("{year:04}-{month:02}-{day:02}")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn dates_and_launcher_values() {
        assert_eq!(utc_date(0), "1970-01-01");
        assert_eq!(utc_date(19_782), "2024-02-29");
        assert_eq!(cell(""), "(empty)");
        assert_eq!(cell("x=a|b"), r"`x=a\|b`");
        assert_eq!(cell("a`b"), "`` a`b ``");
        let keys = serde_json::json!({"hosts":[7,18], "path":28});
        assert!(explain("18", &keys).contains("hostname"));
        assert!(explain("28", &keys).contains("`/`"));
        assert_eq!(explain("29", &keys), "");
    }
}
