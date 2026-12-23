//! A group is discoverable after a reload only once its archive index has
//! reached storage. Batch updates from the first dirty group, then send only
//! the modified indexes and retry any failed write on the next deadline.
use crate::fixes::edit::Edits;
use anyhow::Result;

pub(super) fn cache(js: &mut Edits<'_>) -> Result<()> {
    js.replace("var c = 3e4;", "const indexFlushDelay = 1500;")?;
    js.replace("var af;", "const dirtyIndexes = new Set();")?;
    js.replace("var am = 0;", "let flushAt = Infinity;")?;
    js.section(
        "af = new Array(ai.length);",
        "for (var ap = 0; ap < af.length; ap++) {...af[ap] = false;",
        "dirtyIndexes.clear();\nflushAt = Infinity;",
    )?;
    js.replace(
        "af[ap.getID()] = true;",
        r#"if (!dirtyIndexes.size) {
    flushAt = Date.now() + indexFlushDelay;
}
dirtyIndexes.add(ap.getID());"#,
    )?;
    js.replace(
        "T.writeFile(ah(ap), ai[aq].serialize(), false);",
        r#"const index = ai[aq];
T.writeFile(ah(ap), index.serialize(), false, undefined, () => {
    if (ai[aq] === index) {
        ao(ap);
    }
});"#,
    )?;
    js.replace(
        "var Y = function() {...if (af === undefined)",
        r#"function flushIndexes() {
    const pending = Array.from(dirtyIndexes);
    dirtyIndexes.clear();
    flushAt = Infinity;
    for (const id of pending) {
        if (ai[id]) {
            Q(C.getByID(id));
        }
    }
}"#,
    )?;
    js.replace(
        "if (ar - am > c) {",
        "if (ar >= flushAt) {\n    flushIndexes();\n}",
    )?;
    js.replace(
        "ae.resetPool = function() {",
        "ae.resetPool = flushIndexes;",
    )?;
    Ok(())
}

pub(super) fn provider(js: &mut Edits<'_>) -> Result<()> {
    let at = "D = Js5DiskCache({";
    let original = js
        .text(at)?
        .lines()
        .map(str::trim)
        .collect::<Vec<_>>()
        .join("\n");
    js.replace(at,&format!("{original}\nif (typeof window !== 'undefined') {{\n    window.addEventListener('pagehide', () => D?.resetPool());\n}}"))
}
