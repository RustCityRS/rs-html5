use super::{Edits, Result};

pub(super) fn repair(js: &mut Edits<'_>) -> Result<()> {
    let [handle, node, target, clock, duration] = js.capture(
        r"(\w+)\.(\w+)\(\)\.gain\.linearRampToValueAtTime\((\w+), (\w+)\(\) \+ (\w+)\);",
    )?;
    let [channel, value, seconds] = js.capture(
        r"(\w+\[\w+\])\.\w+\(\)\.gain\.linearRampToValueAtTime\((\w+\[\w+\]), \w+\(\) \+ (\w+)\);",
    )?;
    let [velocity, vector] =
        js.capture(r"(\w+\.\w+\(\))\.setVelocity\((\w+)\[0\], \w+\[1\], \w+\[2\]\);")?;
    js.replace(
        &format!("{velocity}.setVelocity({vector}[0], {vector}[1], {vector}[2]);"),
        &format!("{velocity}.setVelocity?.({vector}[0], {vector}[1], {vector}[2]);"),
    )?;

    // Keep the real clock in scope. A change during a ramp starts at the
    // already audible value, including a final five millisecond stop fade.
    let [now] = js.capture(r"return (\w+)\.currentTime;")?;
    let [decl] = js.capture(&format!(
        r"((?:var|const) {clock} = function\(\) \{{\s+return {now}\.currentTime;\s+\}};)"
    ))?;
    js.replace(
        decl,
        &format!(
            r#"const gainRampSeconds = 0.005;
function rampGain(gain, target, seconds = gainRampSeconds) {{
	const time = {clock}();
	const current = gain.value;
	gain.cancelScheduledValues(time);
	gain.setValueAtTime(current, time);
	gain.linearRampToValueAtTime(target, time + Math.max(gainRampSeconds, seconds));
}}
{decl}"#
        ),
    )?;
    for (owner, level, interval) in [(handle, target, duration), (channel, value, seconds)] {
        js.replace(
            &format!("if ({interval} !== undefined && {interval} > 0) {{...{owner}.{node}().gain.linearRampToValueAtTime"),
            &format!("rampGain({owner}.{node}().gain, {level}, {interval});"),
        )?;
    }
    let [direct, bus, level] = js.capture(r"(if \((\w+) !== undefined\) \{\s+\w+\.\w+\(\)\.gain\.setValueAtTime\((\w+), \w+\(\)\);\s+\})")?;
    js.replace(
        direct,
        &format!("if ({bus} !== undefined) {{\n\trampGain({bus}.{node}().gain, {level});\n}}"),
    )?;

    let [gain] = js.capture(
        r"if \(\w+\[\w+\]\.\w+\(\) === (\w+\.\w+)\) \{\s+\w+ = \w+\[\w+\];\s+break;\s+\}",
    )?;
    let [nodes, when, source, lookup] = js.capture(concat!(
        r"(?s)(?:const|var) \w+ = function\((\w+), (\w+)\) \{\s+if \(!\w+\) \{\s+return;\s+\}",
        r"\s+if \(\w+ === undefined\) \{\s+return;\s+\}\s+var (\w+) = \w+\.(\w+)\(\w+\.\w+\)\.\w+\(\);.*\.stop\(\w+\);.*\};",
    ))?;
    js.replace(
        &format!("if ({source} !== undefined) {{...{source}.stop({when})"),
        &format!(
            r#"if ({source} !== undefined) {{
	const gain = {nodes}.{lookup}({gain});
	const time = {clock}();
	if (gain && {when} <= time && ({source}.scheduledStart ?? 0) <= time) {{
		rampGain(gain.{node}().gain, 0);
		{when} = time + gainRampSeconds;
	}}
	if ({source}.stop !== undefined) {{
		{source}.stop({when});
	}} else {{
		{source}.noteOff({when});
	}}
}}"#
        ),
    )?;
    // The simple and multi-channel source factories take 11 and 15 arguments.
    // Cancelling a future source must not let the start of its packet leak out.
    for rest in [10, 14] {
        let [start, buffer, time] = js.capture(&format!(
            r"(?s)(?:var|const) \w+ = function\(\w+(?:, \w+){{{rest}}}\) \{{.*\.createBufferSource\(\);.*?((\w+)\.start\((\w+), \w+\);).*\}};",
        ))?;
        js.replace(
            start,
            &format!("{buffer}.scheduledStart = {time};\n{start}"),
        )?;
    }
    Ok(())
}

pub(super) fn offsets(js: &mut Edits<'_>) -> Result<()> {
    let [set_value] = js.capture(
        r"if \(\w+ !== \w+\) \{\s+rampGain\(\w+\.\w+\(\)\.gain, \w+, \w+\);\s+\w+\.(\w+)\(\w+\);\s+\}",
    )?;
    // The simple and split-channel factories take the same first nine
    // arguments. Keep the offset and end time with the scheduled source.
    for rest in [2, 6] {
        let [start, end, offset, level, gain, source] = js.capture(&format!(
            r"(?s)(?:var|const) \w+ = function\(\w+, (\w+), (\w+), (\w+), \w+, \w+, \w+, \w+, (\w+)(?:, \w+){{{rest}}}\) \{{.*?(\w+)\.gain\.setValueAtTime\(\w+, \w+\(\)\);.*?var (\w+) = \w+\.createBufferSource\(\);.*\}};"
        ))?;
        js.anchor(&format!("{source}.start({start}, {offset});"))?;
        let [set_rate] = js.capture(&format!(r"({source}\.playbackRate\.value = \w+;)"))?;
        let mut metadata = format!("{set_rate}\n{source}.bufferOffset = {offset};");
        if !js.source().contains(&format!("{source}.endTime = {end};")) {
            metadata.push_str(&format!("\n{source}.endTime = {end};"));
        }
        js.replace(set_rate, &metadata)?;
        let [handle, list] = js.capture(&format!(
            r"(?s)(?:var|const) \w+ = function\(\w+(?:, \w+){{{}}}\) \{{.*?const (\w+) = AudioNodeHandle\(AudioNodeType\.\w+, {gain}\);.*return AudioNodeList\((\w+)\);\s+\}};", rest + 8
        ))?;
        let push = format!("{list}.push({handle});");
        js.replace(&push, &format!("{handle}.{set_value}({level});\n{push}"))?;
    }
    let [channel] =
        js.capture(r"var (\w+) = AudioNodeHandle\(AudioNodeType\.\w+, \w+\[\w+\]\);")?;
    let [push] = js.capture(&format!(r"(\w+\.push\({channel}\);)"))?;
    js.replace(push, &format!("{channel}.{set_value}(0);\n{push}"))
}
