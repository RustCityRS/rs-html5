use crate::fixes::edit::{Edits, edit};
use anyhow::{Result, ensure};

pub(super) fn repair(source: &str) -> Result<String> {
    let output = edit("InterfaceManager cursor", source, cursor)?;
    ensure!(
        !output.contains("/customcursor_"),
        "unresolved legacy cursor path"
    );
    Ok(output)
}

fn cursor(js: &mut Edits<'_>) -> Result<()> {
    let [client, canvas] = js.capture(r"(\w+)\.(\w+)\(\)\.style\.cursor = null;")?;
    let [init] = js.capture(&format!(r"{client} = (\w+);"))?;
    let [handler, id, current, enabled] = js.capture(concat!(
        r"var (\w+) = function\((\w+)\) \{\s+if \((\w+) === \w+\) \{\s+return;\s+\}\s+",
        r"if \((\w+\.\w+\(\)\.\w+\.getValue\(\) === CustomCursorsOption\.\w+)\) \{(?s:.*)\};"
    ))?;
    let anchor = format!("var {handler} = function({id}) {{...'/customcursor_'");
    let body = js.text(&anchor)?;
    ensure!(
        enabled.starts_with(&format!("{client}."))
            && body.contains(&format!("if ({current} === {id})"))
            && body.contains(&format!("{current} = {id};"))
            && body.contains(&format!("{client}.{canvas}().style.cursor = null;")),
        "unexpected cursor state"
    );
    js.anchor(&format!(
        "js5ResourceProvider: {client}.js5ResourceProvider"
    ))?;

    let config = if body.contains("Js5ConfigGroup_") {
        // Keep the archive's own cursor list and its pending-request semantics.
        let [lookup, group] = js.capture(&format!(
            r"({client}\.\w+\.\w+)\((Js5ConfigGroup_\.\w+\.\w+), {id}\)"
        ))?;
        ensure!(
            body.contains(&format!("{lookup}({group}, {id})"))
                && body.contains(".getHotspotX()")
                && body.contains(".getHotspotY()"),
            "unexpected cursor config lookup"
        );
        format!("id => {lookup}({group}, id)")
    } else {
        // The earliest clients never registered a CursorType with ConfigProvider.
        ensure!(body.contains("'.cur), auto'"), "unexpected cursor URL");
        format!(
            r#"id => {{
        const file = {client}.js5ResourceProvider.getFile(Js5Archive.JS5_CONFIG, 33, id, Js5FetchPriority.COPY, Priority.HIGH);
        return file == null ? file : GameCursor.decodeConfig(file);
    }}"#
        )
    };

    // The original ID getter is public. Keep it current, but let GameCursor
    // retry pending sprites and observe option changes even when the ID repeats.
    js.replace(
        &anchor,
        &format!(
            r#"const cursorRenderer = new GameCursor();
const {handler} = function({id}) {{
    const enabled = {enabled};
    cursorRenderer.update(
        {client}.{canvas}(),
        enabled ? {id} : -1,
        {config},
        spriteId => {{
            const file = {client}.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, spriteId, 0, Js5FetchPriority.COPY, Priority.HIGH);
            return file == null ? file : RAWDecoder.loadSprite(file);
        }}
    );
    {current} = {id};
}};"#
        ),
    )?;
    let assign = format!("{client} = {init};");
    js.replace(
        &assign,
        &format!("cursorRenderer.destroy();\n{current} = -1;\n{assign}"),
    )
}
