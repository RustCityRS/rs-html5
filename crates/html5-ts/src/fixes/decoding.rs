//! Config decoders. Keep the captured record layout and replace
//! only incorrect field reads. The model worker has its own AnimFrame constructor.
use crate::fixes::edit::{Edits, edit};
use anyhow::{Result, ensure};

pub(super) fn repair(label: &str, source: &str) -> Result<Option<String>> {
    let fix: fn(&mut Edits<'_>) -> Result<()> = match label {
        "SeqType" => |js| {
            // The mask lives on the optional group loaded by opcode 24.
            // postDecode already calls the right getter on that group.
            let [group] = js.capture(r"this\.(\w+) = this\.\w+\.\w+\(\)\.list\(\w+\);")?;
            let [getter] = js.capture(&format!(
                r"(?s)\w+\.prototype\.postDecode = function\(\) \{{\s+if \(this\.\w+ === -1\) \{{\s+if \(this\.{group} !== undefined && this\.{group}\.(\w+)\(\) !== undefined\) .*\}};"
            ))?;
            let [field] = js.capture(&format!(
                r"\w+\.prototype\.{getter} = function\(\) \{{\s+return this\.(\w+);\s+\}};"
            ))?;
            js.replace(
                &format!("return this.{field};"),
                &format!("return this.{group}?.{getter}();"),
            )
        },
        "PlayerSkillXPTable" => |js| {
            js.replace("return _gec(m);", "return d._gec(m);")?;
            js.replace("return _gea(k) * 10;", "return d._gea(k) * 10;")
        },
        "VarBitTypeEncodingKey" => |js| {
            js.replace(
                "for (var c in a) {...return type;",
                r#"for (const key of [a.BASEVAR, a.BITS]) {
    if (key.serialID === d) {
        return key;
    }
}"#,
            )
        },
        "QuickChatCatType" => |js| {
            // Only the postDecode method used globals here. The decoder and
            // lookup methods correctly access the instance's two ID arrays.
            let ids = js.capture::<2>(
                r"(?s)if \(this\.myID > \w+\) \{\s+if \((\w+) !== undefined\) \{.*?\}\s+if \((\w+) !== undefined\) \{.*\}",
            )?;
            for name in ids {
                ensure!(
                    js.source()
                        .contains(&format!("this.{name} = new Uint16Array(")),
                    "unrecognized quick-chat IDs"
                );
                js.replace_count(name, &format!("this.{name}"), 3)?;
            }
            Ok(())
        },
        "AnimFrame" => |js| {
            // Bind both flags using the same property names as serialize().
            for flag in ["Alpha", "Colour"] {
                js.anchor(&format!("frameModifies{flag}: this.modifies{flag}"))?;
                js.replace(
                    &format!("this.modifies{flag} = c.modifies{flag};"),
                    &format!("this.modifies{flag} = c.frameModifies{flag};"),
                )?;
            }
            Ok(())
        },
        _ => return Ok(None),
    };
    edit(label, source, fix).map(Some)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn wires_animation_flags_only_when_the_serializer_matches() {
        let body = r#"function frame(c) {
    this.modifiesAlpha = c.modifiesAlpha;
    this.modifiesColour = c.modifiesColour;
    this.modifiesBillboard = c.modifiesBillboard;
    return { frameModifiesAlpha: this.modifiesAlpha, frameModifiesColour: this.modifiesColour };
}"#;
        let output = repair("AnimFrame", body).unwrap().unwrap();
        assert!(output.contains("this.modifiesAlpha = c.frameModifiesAlpha;"));
        assert!(output.contains("this.modifiesColour = c.frameModifiesColour;"));
        assert!(output.contains("this.modifiesBillboard = c.modifiesBillboard;"));
        assert!(repair("AnimFrame", &body.replace("frameModifiesAlpha", "other")).is_err());
        assert!(repair("Other", body).unwrap().is_none());
    }

    #[test]
    fn does_not_patch_string_data_or_silently_accept_changed_methods() {
        let body = "function value(k){ return _gec(m); return _gea(k) * 10; }";
        assert!(repair("PlayerSkillXPTable", body).is_ok());
        assert!(repair("PlayerSkillXPTable", &format!("'{body}'")).is_err());
        assert!(repair("PlayerSkillXPTable", &body.replace("_gea", "d._gea")).is_err());
    }
}
