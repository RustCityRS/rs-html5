//! Repairs for game and interface updates.
mod bars;
mod overlay;

use anyhow::{Context, Result, ensure};

pub fn repair(label: &str, source: &str) -> Result<Option<String>> {
    let transform: fn(&mut String) -> Result<()> = match label {
        "AABB" => bounds,
        "FastPool" => pool,
        "ProjectileAnimation" => projectile,
        "HitmarksAndHeadbars" => bars::repair,
        "EntityOverlay" => overlay::repair,
        "ServerKeyProperties" => key_flags,
        "KeyPressInputEvent" => press,
        "KeyHeldInputEvent" => held,
        "InterfaceHooks" => hooks,
        _ => return Ok(None),
    };
    let mut output = source.to_string();
    transform(&mut output).with_context(|| format!("repairing {label}"))?;
    Ok(Some(output))
}

fn edit(src: &mut String, from: &str, to: &str) -> Result<()> {
    let pos = src.find(from).with_context(|| format!("missing {from}"))?;
    let end = pos + from.len();
    ensure!(!src[end..].contains(from), "ambiguous {from}");
    src.replace_range(pos..end, to);
    Ok(())
}

fn pool(src: &mut String) -> Result<()> {
    // The backing array starts at capacity. Its length never measures how
    // many objects are cached. Pop from the last occupied slot before reset.
    let [item] = regex::Regex::new(r"var (\w+) = this\.pooledData\[this\.poolCursor--\];")?
        .captures(src)
        .context("missing pool pop")?
        .extract()
        .1;
    ensure!(
        src.contains("this.pooledData[this.poolCursor++] = b;")
            && src.contains(&format!("this.resetFunc.apply({item}, arguments);")),
        "unexpected FastPool layout"
    );
    let pop = format!("var {item} = this.pooledData[this.poolCursor--];");
    let updated = format!(
        "const index = --this.poolCursor;
            const {item} = this.pooledData[index];
            this.pooledData[index] = undefined;"
    );
    edit(
        src,
        "this.pooledData.length < this.cacheSize",
        "this.poolCursor < this.cacheSize",
    )?;
    edit(src, &pop, &updated)
}

fn bounds(src: &mut String) -> Result<()> {
    // A pooled box skips the constructor, so reset its diagonal in the shared initializer.
    let (_, [init, args]) =
        regex::Regex::new(r"this\.computedSize = undefined;\s+this\.(\w+)\((\w+, \w+)\);")?
            .captures(src)
            .context("missing AABB initializer")?
            .extract();
    ensure!(
        src.contains(&format!("undefined, d.prototype.{init}, 50);")),
        "unexpected AABB pool"
    );
    let call = format!("this.{init}({args});");
    let header = format!("d.prototype.{init} = function({args}) {{");
    edit(
        src,
        &format!("this.computedSize = undefined;\n        {call}"),
        &call,
    )?;
    edit(
        src,
        &header,
        &format!("{header}\n        this.computedSize = undefined;"),
    )
}

fn projectile(src: &mut String) -> Result<()> {
    *src = crate::fixes::edit::edit("ProjectileAnimation", src, |js| {
        // FastPool calls the destructor on the allocation, without arguments.
        let [reset] = js.capture(
            r"FastPool\(function\(\) \{\s+return vec3\.create\(\);\s+\}, (function\(e\) \{\s+e\.\w+\(\);\s+\}), undefined, 50\)"
        )?;
        js.replace_count(reset, "function() {\n    this.fill(0);\n}", 3)?;

        // Both paths compute the same horizontal velocity. Keep the spawn
        // angle for curved shots and use the per-tick level lookup for both.
        let [spawn, init, angle, launch] = js.capture(concat!(
            r"(?s)((?:const|var) (\w+) = function\(\) \{\s+\w+\.\w+\(\)\.\w+\(\w+\);.*",
            r"if \((\w+) !== -1\) \{\s+(\w+ = \w+ \* Math\.tan\(\w+\);)\s+\} else \{\s+",
            r"\w+ = \(targetHeight - \w+\[1\]\) / \w+;\s+\}\s+\};)"
        ))?;
        let [tick, update, branch, height] = js.capture(concat!(
            r"(?s)(var (\w+) = function\(\) \{\s+var \w+ = \w+\(\w+\);\s+var \w+ = 0;.*",
            r"(if \(\w+ !== -1\) \{\s+var (\w+ = \w+\.\w+\(\)\.\w+\(\)\.\w+\(\w+, \w+\[0\], \w+\[2\], true\) \+ \w+;))",
            r"\s+\w+ = 2 \* [^;]+;\s+\} else \{\s+\w+ = \(\w+ - \w+\[1\]\) / \w+;\s+\}\s+\};)"
        ))?;
        let condition = format!("if ({angle} !== -1) {{");
        ensure!(
            branch.starts_with(&condition),
            "different projectile angles"
        );
        let updated = tick
            .replacen("function()", "function(initial = false)", 1)
            .replace(
                branch,
                &format!(
                    "if (initial && {angle} !== -1) {{
                {launch}
                return;
            }}
            const {height}
            {condition}"
                ),
            );
        js.replace(tick, &updated)?;
        js.replace(spawn, "")?;
        js.replace(&format!("{init}();"), &format!("{update}(true);"))
    })?;
    Ok(())
}

fn key_flags(src: &mut String) -> Result<()> {
    // These booleans shadow methods with the same public names.
    for kind in ["Key", "Char"] {
        let key = format!("op{kind}Enabled");
        ensure!(
            src.contains(&format!("a.prototype.{key} = function()")),
            "unexpected key property"
        );
        for statement in ["this.{} = false;", "return this.{};", "this.{} = b;"] {
            edit(
                src,
                &statement.replace("{}", &key),
                &statement.replace("{}", &format!("is{kind}Enabled")),
            )?;
        }
    }
    Ok(())
}

fn press(src: &mut String) -> Result<()> {
    ensure!(
        src.contains("a = b.packet.g1();\n        c = b.packet.g1();"),
        "unexpected key press encoding"
    );
    *src = crate::fixes::edit::edit("KeyPressInputEvent", src, |js| {
        let [stub] = js.capture(r"(var \w+ = function\(\w+, \w+, \w+\) \{\};)")?;
        js.anchor("return d;")?;
        js.replace(
            stub,
            r#"d.eventOccurred = function(mouse, keys, count) {
    for (let index = 0; index < count && index < keys.length; index++) {
        const key = keys[index];
        if (key?.keyCode !== a) {
            continue;
        }
        const modifiers = (key.shiftKey ? 1 : 0) | (key.altKey ? 2 : 0) | (key.ctrlKey ? 4 : 0);
        if (modifiers === c) {
            return true;
        }
    }
    return false;
};"#,
        )
    })?;
    Ok(())
}

fn held(src: &mut String) -> Result<()> {
    *src = crate::fixes::edit::edit("KeyHeldInputEvent", src, |js| {
        let [keys] = js.capture(r"(\w+)\[\w+\] = \w+\.packet\.g1\(\);")?;
        let [owner] = js.capture(r"return (\w+);")?;
        let [stub] = js.capture(r"(var \w+ = function\(\w+, \w+, \w+\) \{\};)")?;
        js.replace(stub, &format!("{owner}.eventOccurred = function() {{\n    return {keys}.every(Keyboard.isKeyHeld);\n}};"))
    })?;
    Ok(())
}

fn hooks(src: &mut String) -> Result<()> {
    // A trailing Y still marks a trigger list when the count is zero.
    *src = crate::fixes::edit::edit("InterfaceHooks", src, |js| {
        let [signature] = js.capture(r"(\w+)\.substring\(0, \w+\.length - 1\)")?;
        let [trigger] = js.capture(&format!(r"const (\w+) = \w+\({signature}, \w+\);"))?;
        js.anchor(&format!(
            "{signature} = {signature}.substring(0, {signature}.length - 1);"
        ))?;
        js.capture::<0>(r"\w+\.charAt\(\w+\.length - 1\) === 'Y'")?;
        js.replace(
            &format!("if ({trigger} !== null) {{...{signature}.substring("),
            &format!(
                "if ({signature}.endsWith('Y')) {{\n    {signature} = {signature}.slice(0, -1);\n}}"
            ),
        )
    })?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_repair_held_event_stub() {
        let event =
            "function decode(b) { g[a] = b.packet.g1(); var e = function(j, h, i) {}; return d; }";
        let output = repair("KeyHeldInputEvent", event).unwrap().unwrap();
        assert!(output.contains("g.every(Keyboard.isKeyHeld)"));
        assert!(repair("KeyHeldInputEvent", &event.repeat(2)).is_err());
        assert!(repair("Other", event).unwrap().is_none());
    }
}
