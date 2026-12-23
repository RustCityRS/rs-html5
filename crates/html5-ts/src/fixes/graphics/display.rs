use super::*;
use crate::fixes::edit::{Edits, edit};

/// Match the retain and release calls for each framebuffer. Both render paths
/// use the same ownership rules, but each script has its own property names.
fn framebuffers(src: &str, count: usize, clear: bool) -> Result<(Vec<&str>, &str)> {
    let allocated =
        Regex::new(r"(\w+) = (\w+\.\w+)\(\w+, \w+, true, false, \w+\);\s+(\w+)\.(\w+)\(\);")?;
    let mut targets = Vec::new();
    let mut methods = None;
    for allocation in allocated.captures_iter(src) {
        let (_, [target, factory, retained, retain]) = allocation.extract();
        let reset = if clear {
            format!("{target} = null;")
        } else {
            String::new()
        };
        let (_, [release]) = capture(
            src,
            &format!(r"if \({target} !== null\) \{{\s+{target}\.(\w+)\(\);\s+{reset}\s*\}}"),
        )?
        .extract();
        let current = (factory, retain, release);
        ensure!(
            retained == target
                && !targets.contains(&target)
                && src.contains(&format!("var {target} = null;"))
                && release != retain
                && methods.is_none_or(|old| old == current),
            "unexpected ownership for framebuffer {target}"
        );
        methods = Some(current);
        targets.push(target);
    }
    ensure!(targets.len() == count, "expected {count} framebuffers");
    Ok((targets, methods.context("missing framebuffer methods")?.2))
}

pub(super) fn reflections(src: &mut String) -> Result<()> {
    // Both resizing and teardown already call the same VAO cleanup helper.
    // Move the original three framebuffer releases there.
    let (_, [helper]) = capture(
        src,
        r"(\w+) = function\(\) \{\s+if \(\w+ !== undefined\) \{\s+\w+\.\w+\(\)\.deleteVertexArrayOES",
    )?.extract();
    let (targets, release) = framebuffers(src, 3, true)?;
    let call = format!("{helper}();");
    ensure!(
        src.lines().filter(|line| line.trim() == call).count() == 2,
        "unexpected reflection cleanup"
    );
    let mut block = String::new();
    for target in targets {
        block.push_str(&format!(
            "\n        if ({target} !== null) {{
            {target}.{release}();
            {target} = null;
        }}"
        ));
    }
    let anchor = format!(" {helper} = function() {{");
    replace(src, &block, "")?;
    replace(src, &anchor, &format!("{anchor}{block}"))
}

pub(super) fn renderer(src: &mut String) -> Result<()> {
    *src = edit("RT7Core", src, |js| {
        let [options] = js.capture(r"document\.getElementById\((\w+)\.canvasElementID\)")?;
        let [core, gl] = js.capture(r"(\w+)\.gl = (\w+);")?;
        // Query resource limits once on context creation, never per frame.
        let init = format!("{core}.gl = {gl};");
        js.replace(&init, &format!("{init}
const viewportLimits = {gl}.getParameter({gl}.MAX_VIEWPORT_DIMS);
const targetLimit = Math.min({gl}.getParameter({gl}.MAX_TEXTURE_SIZE), {gl}.getParameter({gl}.MAX_RENDERBUFFER_SIZE), viewportLimits[0], viewportLimits[1]);
const supersampling = {options}.supersampling;
{core}.getSceneScale = function(width, height, antialiasing) {{
    if (!(supersampling ?? antialiasing) || width <= 0 || height <= 0) {{
        return 1;
    }}
    return 2 * Math.max(width, height) <= targetLimit && width * height * 4 <= 4096 * 4096 ? 2 : 1;
}};"))
    })?;
    Ok(())
}

fn release_world(src: &mut String) -> Result<()> {
    let (targets, release) = framebuffers(src, 4, false)?;
    // Reset invokes the same destructor before reinitialising the scene.
    let (_, [alias, destroy, called]) = capture(
        src,
        r"var (\w+) = (\w+\.\w+);\s+\w+\.\w+ = function\(\) \{\s+(\w+)\(\);\s+\w+\(\);\s+\};",
    )?
    .extract();
    ensure!(alias == called, "unexpected world reset");
    let anchor = format!("{destroy} = function() {{");
    let mut cleanup = String::new();
    for target in &targets {
        cleanup.push_str(&format!("\n        {target}?.{release}();"));
    }
    cleanup.push_str(&format!("\n        {} = null;", targets.join(" = ")));
    replace(src, &anchor, &format!("{anchor}{cleanup}"))
}

pub(super) fn scene(src: &mut String) -> Result<()> {
    release_world(src)?;
    *src = edit("World", src, |js| {
        // Older clients always collect post-processing passes, even in the
        // 3D world map. Its fixed depth range identifies this mode in all clients.
        let [prepare, temporal, passes, width, height] =
            js.capture(r"this\.(\w+)\((\w+), (\w+)\.length, (\w+), (\w+)\);")?;
        let [special] = js.capture(r"(\w+)\(\) \? \w+\[1\] - 50 : \w+\.\w+\(\)")?;
        let [effects, enabled] =
            js.capture(r"(\w+)\.(\w+)\(EffectId\.\w+\) && \w+\.\w+\(\w+, \w+\.\w+, \w+, 0\)")?;
        let [core, viewport] = js.capture(&format!(r"(\w+)\.(\w+)\(0, 0, {width}, {height}\);"))?;

        // Preserve projection and picking in logical pixels. Only the scene
        // and reflection attachments use the enlarged dimensions.
        js.replace(
            &format!("this.{prepare}({temporal}, {passes}.length, {width}, {height});"),
            &format!("const sceneScale = {special}() || {temporal} ? 1 : {core}.getSceneScale({width}, {height}, {effects}.{enabled}(EffectId.FXAA));
const renderWidth = {width} * sceneScale;
const renderHeight = {height} * sceneScale;
this.{prepare}({temporal}, {passes}.length, renderWidth, renderHeight);")
        )?;
        let [reflection, args] = js.capture(&format!(r"(\w+)\({width}, {height}, (\w+, \w+)\)"))?;
        js.replace(
            &format!("{reflection}({width}, {height}, {args})"),
            &format!("{reflection}(renderWidth, renderHeight, {args})"),
        )?;
        let [draw] = js.capture(&format!(r"(\w+\(\w+, \w+, \w+), {width}, {height}\);"))?;
        js.replace(
            &format!("{draw}, {width}, {height});"),
            &format!("{draw}, renderWidth, renderHeight);"),
        )?;
        js.replace(
            &format!("{core}.{viewport}(0, 0, {width}, {height});"),
            &format!("{core}.{viewport}(0, 0, renderWidth, renderHeight);"),
        )?;

        scale_light(js, core)?;
        scale_clip(js, core, temporal, width, height)
    })?;
    Ok(())
}

fn scale_light(js: &mut Edits<'_>, core: &str) -> Result<()> {
    let [setter, pos] = js.capture(r"(\w+\.\w+)\((\w+)\[0\], \w+\[1\], 100, \w+\[2\]\);")?;
    for axis in [0, 1] {
        let [projected] = js.capture(&format!(
            r"(\({pos}\[{axis}\] \+ 1\) \* {core}\.\w+\(\)) / 2"
        ))?;
        js.replace(
            &format!("{projected} / 2"),
            &format!("{projected} * sceneScale / 2"),
        )?;
    }
    js.replace(
        &format!("{setter}({pos}[0], {pos}[1], 100, {pos}[2]);"),
        &format!("{setter}({pos}[0], {pos}[1], 100 * sceneScale, {pos}[2]);"),
    )
}

fn scale_clip(
    js: &mut Edits<'_>,
    core: &str,
    temporal: &str,
    width: &str,
    height: &str,
) -> Result<()> {
    // Temporal AA already has a scale factor. Use its active value (1 when
    // disabled), then restore the original clip before drawing the interface.
    let (_, [active, factor]) = capture(
        js.source(),
        &format!(r"if \({temporal}\) \{{\s+(\w+) = (\w+);\s+var \w+ = \w+ \? -\.5 : \.5;"),
    )?
    .extract();
    let [push, clip] = js.capture(&format!(
        r"if \({temporal}\) \{{\s+{core}\.(\w+)\(\);\s+{core}\.(\w+)\(0, 0, {width} \* {factor}, {height} \* {factor}\);\s+\}}"
    ))?;
    let [pop] = js.capture(&format!(
        r"if \({temporal}\) \{{\s+{core}\.(\w+)\(\);\s+\}}"
    ))?;
    let condition = format!("if ({temporal} || sceneScale > 1) {{");
    js.replace(
        &format!("if ({temporal}) {{...{core}.{push}();"),
        &format!("{condition}\n    {core}.{push}();\n    {core}.{clip}(0, 0, renderWidth * {active}, renderHeight * {active});\n}}")
    )?;
    js.replace(
        &format!("if ({temporal}) {{...{core}.{pop}();"),
        &format!("{condition}\n    {core}.{pop}();\n}}"),
    )?;
    let [rect, w, h] = js.capture(r"\[\s+(\w+)\.left,\s+\w+\.top,\s+(\w+),\s+(\w+)\s+\]")?;
    js.replace(
        &format!("[\n            {rect}.left,\n            {rect}.top,\n            {w},\n            {h}\n        ]"),
        &format!("[{rect}.left * sceneScale, {rect}.top * sceneScale, {w} * sceneScale, {h} * sceneScale]")
    )
}
