use crate::fixes::edit::edit;
use anyhow::Result;

pub(super) fn repair(src: &mut String) -> Result<()> {
    *src = edit("EntityOverlay", src, |js| {
        // Empty delayed hitmarks reserve a slot without a primary graphic.
        // The primary definition is the one supplying the display duration.
        let [mark, definition] = js.capture(r"(\w+)\.duration = \w+\.(\w+)\.[\w$]+\(\);")?;
        js.anchor(&format!("{mark}.{definition} = null;"))?;
        let [pending] = js.capture(&format!(r"(\w+\.\w+\(\) - {mark}\.duration > \w+)"))?;
        js.replace(
            pending,
            &format!("{mark}.{definition} === null || {pending}"),
        )?;

        // The final multiplier must call the same step getter as the divisor.
        let [elapsed, step] = js.capture(r"Math\.floor\((\w+) / (\w+\.\w+)\(\)\) \* \w+\.\w+")?;
        let quantized = format!("Math.floor({elapsed} / {step}()) * {step}");
        js.replace(&quantized, &format!("{quantized}()"))?;

        // Both health values are getters. The target value is also used to
        // preserve the two-pixel minimum when the remaining health is positive.
        let [sprite, bar, target] = js.capture(r"(\w+)\.getWidth\(\) \* (\w+)\.(\w+)\(\) / 255")?;
        let [start] = js.capture(&format!(r"{sprite}\.getWidth\(\) \* {bar}\.(\w+) / 255"))?;
        js.replace(
            &format!("{sprite}.getWidth() * {bar}.{start} / 255"),
            &format!("{sprite}.getWidth() * {bar}.{start}() / 255"),
        )?;
        let [width] = js.capture(&format!(r"{bar}\.{target} > 0 && (\w+) < 2"))?;
        js.replace(
            &format!("{bar}.{target} > 0 && {width} < 2"),
            &format!("{bar}.{target}() > 0 && {width} < 2"),
        )
    })?;
    Ok(())
}
