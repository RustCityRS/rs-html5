use super::{Edits, Result};

pub(super) fn manager(js: &mut Edits<'_>) -> Result<()> {
    let [close] = js.capture(r"b\.(\w+) = function\(\) \{\};")?;
    js.anchor("var a = undefined;")?;
    js.replace(
        &format!("b.{close} = function() {{}};"),
        &format!("b.{close} = function() {{\n\ta?.closeAudio();\n\ta = undefined;\n}};"),
    )
}

// All captures create a pool of spare contexts but send every decode to
// the playback context. Keep one clock and use the pool size as a limit on
// simultaneous requests, allowing at most one pending decode per voice.
pub(super) fn repair(js: &mut Edits<'_>) -> Result<()> {
    let [context] = js.capture(r"return (\w+)\.currentTime;")?;
    let [running] = js.capture(r"if \((\w+) === true\) \{\s+return;\s+\}")?;
    let [pool, busy, queue, packet, decoded, failed] = js.capture(concat!(
        r"(?s)if \((\w+)\.length <= 0\) \{\s+if \((\w+) && (\w+)\.length > 0\) \{",
        r"\s+\w+ = false;\s+var \w+ = \w+\[0\];\s+\w+\.decodeAudioData\(",
        r"\w+\.(\w+)\(\), \w+\.(\w+)\(\), \w+\.(\w+)\(\)\);.*\}",
    ))?;
    let [voice_id] =
        js.capture(r"if \(\w+\.(\w+)\(\) === \w+\) \{\s+\w+\.splice\(\w+, 1\);\s+--\w+;\s+\}")?;
    let [init] = js.capture(r"var (\w+) = function\(\) \{\};")?;
    let [dispose] = js.capture(&format!(
        r"(?:const|var) (\w+) = function\(\) \{{\s+if \({context} !== undefined\) \{{\}}\s+\}};",
    ))?;
    let [api, field] = js.capture(&format!(r"(\w+)\.(\w+) = {dispose};"))?;
    js.replace(
        &format!("{api}.{field} = {dispose};"),
        &format!("{api}.{field} = {dispose};\n{api}.closeAudio = {dispose};"),
    )?;
    let [limit] = js.capture(
        r"(?s)for \(var \w+ = 0; \w+ < (\w+\.\w+); \w+\+\+\) \{\s+var \w+ = undefined;\s+try \{.*new AudioContext\(\).*\}",
    )?;
    js.section(
        &format!("var {pool} = new Array();"),
        &format!("var {busy} = true;"),
        &format!(
            "const {queue} = [];\nconst active = new Map();\nconst listeners = new AbortController();\nlet decodeLimit = 1;"
        ),
    )?;
    js.replace(
        &format!("if ({context} !== undefined) {{}}"),
        &format!(
            r#"listeners.abort();
{running} = false;
{queue}.length = 0;
active.clear();
if ({context} && {context}.state !== 'closed') {{
	void {context}.close().catch(() => {{}});
}}"#,
        ),
    )?;
    js.replace(
        &format!("var {init} = function() {{}};"),
        &format!(
            r#"function resumeAudio(event) {{
	if (!{running} || document.hidden || {context}.state === 'closed' || {context}.state === 'running') {{
		return;
	}}
	const gesture = ['pointerdown', 'pointerup', 'keydown'].includes(event.type);
	if (!gesture && navigator.userActivation && !navigator.userActivation.hasBeenActive) {{
		return;
	}}
	void {context}.resume().catch(() => {{}});
}}"#,
        ),
    )?;
    js.section(
        &format!("try {{...{context}.sampleRate <= 0"),
        &format!("{init}();"),
        &format!(
            r#"const Context = window.AudioContext ?? window.webkitAudioContext;
if (!Context) {{
	return;
}}
try {{
	{context} = new Context({{ sampleRate: 44100, latencyHint: 'playback' }});
}} catch {{
	try {{
		{context} = new Context();
	}} catch {{
		return;
	}}
}}
decodeLimit = Math.max(1, {limit} || 1);
const options = {{ capture: true, signal: listeners.signal }};
for (const event of ['pointerdown', 'pointerup', 'keydown', 'pageshow', 'focus']) {{
	window.addEventListener(event, resumeAudio, options);
}}
document.addEventListener('visibilitychange', resumeAudio, options);"#,
        ),
    )?;
    js.replace(
        &format!("if ({pool}.length <= 0) {{...{context}.decodeAudioData"),
        &format!(
            r#"for (let index = 0; index < {queue}.length && active.size < decodeLimit; index++) {{
	const request = {queue}[index];
	const voice = request.{voice_id}();
	if (active.has(voice)) {{
		continue;
	}}
	{queue}.splice(index--, 1);
	active.set(voice, request);
	void {context}.decodeAudioData(request.{packet}()).then(
		buffer => {{
			if ({running}) {{
				request.{decoded}()(buffer);
			}}
		}},
		error => {{
			if ({running}) {{
				request.{failed}()?.(error);
			}}
		}}
	).finally(() => active.delete(voice));
}}"#,
        ),
    )?;
    let [inflight] = js.capture(r"return (\w+)\.length;")?;
    let [cancel, owner] = js.capture(&format!(
        r"(?s)((?:var|const) \w+ = function\((\w+)\)) \{{\s+for \(var \w+ = 0; \w+ < {queue}\.length; .*{inflight}\.length;.*\}};",
    ))?;
    js.replace(
        &format!("{cancel} {{...{queue}.splice"),
        &format!(
            r#"{cancel} {{
	for (let index = {queue}.length - 1; index >= 0; index--) {{
		if ({queue}[index].{voice_id}() === {owner}) {{
			{queue}.splice(index, 1);
		}}
	}}
	return !active.has({owner});
}};"#,
        ),
    )?;
    js.replace(&format!("return {inflight}.length;"), "return active.size;")?;
    let [voice, loop_flag] =
        js.capture(r"if \(\w+ === (\w+)\) \{\s+return \w+\.(\w+)\(\);\s+\}")?;
    js.replace(
        &format!("if ({pool}.length <= 0) {{....{loop_flag}()"),
        &format!("return active.get({voice})?.{loop_flag}();"),
    )?;
    // The promise owns its slot until both success and failure callbacks finish.
    let [release, name] = js.capture(&format!(
        r"(?s)((?:const|var) (\w+) = function\(\w+\)) \{{\s+if \({pool}\.length <= 0\) \{{\s+{busy} = true;.*{inflight}\.splice.*\}};",
    ))?;
    let [binding] = js.capture(&format!(r"(\w+\.\w+ = {name};)"))?;
    js.section(&format!("{release} {{...{inflight}.splice"), binding, "")
}
