//! Each archive may supply its own login key and reuse it for signed JS5.
//! Never copy a key into a different revision or change the captured scripts.
use anyhow::{Context, Result, ensure};
use html5_js::Client;
use oxc_allocator::Allocator;
use oxc_ast::ast::ObjectProperty;
use oxc_ast_visit::{Visit, walk};
use oxc_span::{GetSpan, SourceType, Span};
use std::collections::BTreeMap;
use std::fs;

pub(crate) struct PublicKey {
    exponent: String,
    modulus: String,
}

impl PublicKey {
    pub(crate) fn load(client: &Client) -> Result<Option<Self>> {
        let path = client.dir.join("public-key.json");
        let json = match fs::read_to_string(&path) {
            Ok(json) => json,
            Err(err) if err.kind() == std::io::ErrorKind::NotFound => return Ok(None),
            Err(err) => return Err(err).with_context(|| format!("reading {}", path.display())),
        };
        Self::parse(&json)
            .map(Some)
            .with_context(|| format!("invalid {}", path.display()))
    }

    fn parse(json: &str) -> Result<Self> {
        let mut fields: BTreeMap<String, String> = serde_json::from_str(json)?;
        let mut read = |name: &str| -> Result<String> {
            let value = fields
                .remove(name)
                .with_context(|| format!("missing {name}"))?;
            ensure!(
                value.bytes().all(|b| b.is_ascii_hexdigit())
                    && !value.starts_with('0')
                    && value.ends_with(['1', '3', '5', '7', '9', 'b', 'd', 'f', 'B', 'D', 'F']),
                "expected odd positive hexadecimal {name}"
            );
            Ok(value)
        };
        let exponent = read("exponent")?;
        let modulus = read("modulus")?;
        ensure!(fields.is_empty(), "unexpected public key field");
        ensure!(exponent != "1" && modulus.len() >= 128, "invalid login key");
        Ok(Self { exponent, modulus })
    }

    pub(crate) fn apply(&self, source: &str, signed_index: bool) -> Result<String> {
        let arena = Allocator::default();
        let program = html5_js::parse(&arena, source, SourceType::script())?;
        let mut fields = LoginFields::default();
        fields.visit_program(&program);
        let [exponent] = fields.exponent.as_slice() else {
            anyhow::bail!("expected one LOGIN_RSAE")
        };
        let [modulus] = fields.modulus.as_slice() else {
            anyhow::bail!("expected one LOGIN_RSAM")
        };
        // Early archives have a 64-byte login modulus. Preserve those exact
        // fields only. They cannot be used for JS5 or as replacement keys.
        if self.modulus.len() == 128 {
            ensure!(
                !signed_index
                    && exponent.source_text(source)
                        == format!("BigInt.str2bigInt('{}', 16, 0)", self.exponent)
                    && modulus.source_text(source)
                        == format!("BigInt.str2bigInt('{}', 16, 0)", self.modulus),
                "short key must match the archived login key and cannot verify JS5"
            );
            return Ok(source.to_owned());
        }
        let mut changes = [(exponent, &self.exponent), (modulus, &self.modulus)];
        changes.sort_by_key(|(span, _)| span.start);
        let mut output = source.to_owned();
        for (span, value) in changes.into_iter().rev() {
            let text = span.source_text(source);
            ensure!(
                text.starts_with("BigInt.str2bigInt(") && text.ends_with(", 16, 0)"),
                "unexpected login key parser"
            );
            output.replace_range(
                span.start as usize..span.end as usize,
                &format!("BigInt.str2bigInt('{value}', 16, 0)"),
            );
        }
        Ok(output)
    }
}

#[derive(Default)]
struct LoginFields {
    exponent: Vec<Span>,
    modulus: Vec<Span>,
}

impl<'a> Visit<'a> for LoginFields {
    fn visit_object_property(&mut self, prop: &ObjectProperty<'a>) {
        match prop
            .key
            .static_name()
            .as_ref()
            .and_then(|name| name.as_str())
        {
            Some("LOGIN_RSAE") => self.exponent.push(prop.value.span()),
            Some("LOGIN_RSAM") => self.modulus.push(prop.value.span()),
            _ => {}
        }
        walk::walk_object_property(self, prop);
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_replaces_login_fields() {
        let json = serde_json::json!({"exponent": "10001", "modulus": "ab".repeat(256)});
        let key = PublicKey::parse(&json.to_string()).unwrap();
        let input = "var PublicKeys = { LOGIN_RSAE: BigInt.str2bigInt('3', 16, 0), LOGIN_RSAM: BigInt.str2bigInt('7', 16, 0), other: BigInt.str2bigInt('7', 16, 0) };";
        let output = key.apply(input, true).unwrap();
        assert!(output.contains(&key.modulus));
        assert!(output.contains(&key.exponent));
        assert!(output.contains("other: BigInt.str2bigInt('7', 16, 0)"));
        assert!(key.apply(&format!("{input} {input}"), false).is_err());
    }

    #[test]
    fn legacy_login_key_only_preserves_its_archive() {
        let modulus = "ab".repeat(64);
        let json = serde_json::json!({"exponent": "10001", "modulus": modulus});
        let key = PublicKey::parse(&json.to_string()).unwrap();
        let source = format!(
            "var PublicKeys = {{ LOGIN_RSAE: BigInt.str2bigInt('10001', 16, 0), LOGIN_RSAM: BigInt.str2bigInt('{modulus}', 16, 0) }};"
        );
        assert_eq!(key.apply(&source, false).unwrap(), source);
        assert!(key.apply(&source, true).is_err());
        assert!(key.apply(&source.replace("10001", "3"), false).is_err());
        assert!(key.apply(&source.replace("ab", "cd"), false).is_err());
    }

    #[test]
    fn rejects_invalid_config_instead_of_silently_falling_back() {
        for json in [
            r#"{}"#,
            r#"{"exponent":"3", "modulus":"xyz"}"#,
            r#"{"exponent":"2", "modulus":"ff"}"#,
            r#"{"exponent":"3","modulus":"1');f();'"}"#,
        ] {
            assert!(PublicKey::parse(json).is_err());
        }
    }
}
