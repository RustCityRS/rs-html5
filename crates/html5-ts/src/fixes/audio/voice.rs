use super::{Edits, Result};

pub(super) fn packets(js: &mut Edits<'_>) -> Result<()> {
    // Chrome detaches decodeAudioData input. Keep the JS5 buffers reusable,
    // including the non-header groups that previously went straight to Chrome.
    let [group, packet, offsets, sizes] = js.capture(
        r"if \((\w+) === 0\) \{\s+\w+ = (\w+)\.slice\((\w+)\[0\], (\w+)\[0\] \+ \w+\[0\]\);\s+\}",
    )?;
    js.anchor(&format!(
        "{packet} = {packet}.slice({offsets}[0], {sizes}[0] + {sizes}[0]);"
    ))?;
    js.replace(
        &format!("if ({group} === 0) {{...{packet}.slice"),
        &format!("if ({group} === 0) {{\n\t{packet} = {packet}.slice({offsets}[0], {offsets}[0] + {sizes}[0]);\n}} else {{\n\t{packet} = {packet}.slice(0, {sizes}[{group}]);\n}}"),
    )?;

    // The JAGA header stores the sample rate and packet count before the
    // size/ID pairs. Streamed tracks only allocate one entry in offsets.
    let [count, read] = js.capture(&format!(
        r"for \(var \w+ = 0; \w+ < (\w+); \w+\+\+\) \{{\s+{sizes}\[\w+\] = (\w+\.\w+)\(\);\s+\w+\[\w+\] = \w+\.\w+\(\);\s+\}}",
    ))?;
    let [rate] = js.capture(r"(\w+) = 22050;")?;
    let [ignored] = js.capture(&format!(r"var (\w+) = {read}\(\);"))?;
    js.replace(
        &format!("var {ignored} = {read}();"),
        &format!("{rate} = {read}() || 22050;"),
    )?;
    let [cursor] = js.capture(&format!(r"(\w+) >= {offsets}\.length"))?;
    js.replace(
        &format!("{cursor} >= {offsets}.length"),
        &format!("{cursor} >= {count}"),
    )?;

    // Distances are (reference, maximum, rolloff). Spatial mixing already
    // computes the attenuation for voices that use the custom panner.
    let [set_distance, nodes] = js.capture(r"(\w+\.\w+)\((\w+), 1e4, 1, 1\);")?;
    js.replace(
        &format!("{set_distance}({nodes}, 1e4, 1, 1);"),
        &format!("{set_distance}({nodes}, 1, 1e4, 0);"),
    )?;

    // The preload handler refers to two undeclared globals. Its start method
    // already compares the decoded packet count with the real target.
    let [decoded, target] = js.capture(r"if \((\w+) >= (\w+)\) \{\s+\w+\(\);\s+\}")?;
    let [counter, decode] = js.capture(
        r"for \(var (\w+) = numPacketsDecoded; \w+ < numPacketsDecodedOptimal; \w+\+\+\) \{\s+(\w+)\(\);\s+\}",
    )?;
    js.replace(
        &format!("for (var {counter} = numPacketsDecoded; {counter} < numPacketsDecodedOptimal; {counter}++) {{"),
        &format!("for (let count = {decoded}; count < {target}; count++) {{\n\t{decode}();\n}}"),
    )?;

    // The renderer releases the slot even if a paused voice returns early.
    let [callback, release] =
        js.capture(r"((?:var|const) \w+) = function\(\w+, \w+\) \{\s+(\w+\.\w+\(\w+\);)\s+\};")?;
    let [flag, success] = js.capture(r"if \((\w+)\) \{\s+(\w+\.\w+\(\w+\);)\s+\}")?;
    anyhow::ensure!(success == release, "mismatched decode slot cleanup");
    let [stop] = js.capture(
        r"(?s)(?:var|const) (\w+) = function\(\) \{\s+if \(\w+ (?:===|>=) \w+\.\w+ \|\| \w+ < \w+\.\w+\) \{.*\};",
    )?;
    js.replace(&format!("if ({flag}) {{...{release}"), "")?;
    let [failure] = js.capture(&format!(
        r"({callback} = function\(\w+, \w+\) \{{\s+\w+\.\w+\(\w+\);\s+\}};)"
    ))?;
    js.replace(
        failure,
        &format!("{callback} = function() {{\n\t{stop}();\n}};"),
    )
}

pub(super) fn repair(js: &mut Edits<'_>) -> Result<()> {
    // Recover locals from the update and initial playback functions. Each
    // capture must match exactly one complete declaration in this voice.
    let [update, priority, state, released, release, decoded, goal, decode, start, advance] = js.capture(concat!(
        r"(?s)const (\w+) = function\(\) \{\s+(\w+)\(\);\s+if \((\w+) >= VoiceState.LOADING\) \{",
        r"\s+if \(\w+ == VoiceState.RELEASING\) \{\s+if \((\w+\.\w+\(\w+\)) === true\) \{\s+(\w+)\(\);",
        r".*?if \(\w+ != VoiceState\.\w+ && (\w+) < (\w+)\) \{\s+(\w+)\(\);",
        r"\s+\} else \{\s+if \(\w+ < VoiceState.PLAYING\) \{\s+(\w+)\(\);.*\s+(\w+)\(\);\s+\};",
    ))?;
    let [ready, stream, channels, manual, positions, process, callback, bus, volume, clock, count, looping, buffers, scale, from, frequency, to, loops, play, rate, starts, durations, next] = js.capture(&format!(
        concat!(
            r"(?s)var {} = function\(\) \{{\s+if \((\w+)\(\) === false\) \{{\s+return;\s+\}}",
            r"\s+if \((\w+) == true\) \{{\s+\w+ = VoiceState.PLAYING;\s+var \w+ = (\w+);",
            r"\s+if \((\w+) === true\) \{{.*?\s+(\w+)\[\w+\] = 0;\s+\}}\s+(\w+)\(1, \w+, (\w+), (\w+), (\w+)\);",
            r".*?var \w+ = (\w+\.\w+\(\));\s+var \w+ = (\w+) <= 1 && (\w+) === true;",
            r".*?\w+ < (\w+)\.length;.*?var \w+ = (\w+)\((\w+), (\w+), \w+\.sampleRate\);",
            r"\s+var \w+ = \w+\((\w+), \w+, \w+\.sampleRate\);.*?if \((\w+) >= 0\)",
            r".*?(\w+)\(\w+, \w+, \w+, \w+, \w+, 0, \w+, \w+, (\w+)\)\)?;",
            r"\s+(\w+)\[\w+\] = \w+;\s+(\w+)\[\w+\] = \w+\.duration;\s+\w+ \+= \w+\.duration;\s+\}}\s+(\w+) = \w+;.*\}};",
        ), start
    ))?;
    let [nodes] = js.capture(&format!(
        r"if \({state} === VoiceState.STOPPED\) \{{\s+if \((\w+)\.length > 0\) \{{(?s:.*)\}}"
    ))?;
    let pause = if js.source().contains(".endTime +") {
        let [pause, paused, time, stop] = js.capture(
            r"(?s)const (\w+) = function\(\) \{\s+(\w+) = true;\s+(\w+) = \w+\.\w+\(\);\s+for \(var .*?(\w+\.\w+)\(\w+\[\w+\], 0\);\s+\}\s+\};"
        )?;
        let [resume, delay, node, original_start] = js.capture(
            r"(?s)const (\w+) = function\(\) \{\s+\w+ = false;\s+var \w+ = \w+\.\w+\(\) - \w+;\s+(\w+) \+= \w+;.*?var \w+ = \w+\[\w+\]\.(\w+\(AudioNodeType\.\w+\)\.\w+\(\));\s+\w+ = \w+\.(\w+) \+ \w+;.*\};"
        )?;
        js.replace(&format!("var {delay} = 0;"), "const pausedPackets = [];")?;
        js.replace(
            &format!("{next} = 0;"),
            &format!("{next} = 0;\n{paused} = false;\n{time} = 0;\npausedPackets.length = 0;"),
        )?;
        js.replace(
            &format!("const {pause} = function() {{"),
            &format!(
                r#"const {pause} = function() {{
    if ({paused}) {{
        return;
    }}
    {paused} = true;
    {time} = {clock};
    for (const nodes of {nodes}) {{
        {stop}(nodes, 0);
    }}
}};"#
            ),
        )?;
        // Shift the queued packet clock by the pause duration. Only sources
        // already audible at pause consume any additional buffer samples.
        js.replace(
            &format!("const {resume} = function() {{"),
            &format!(
                r#"const {resume} = function() {{
    if (!{paused}) {{
        return;
    }}
    {paused} = false;
    const elapsed = {clock} - {time};
    {next} += elapsed;
    for (let slot = 0; slot < {starts}.length; slot++) {{
        if ({starts}[slot] !== undefined) {{
            {starts}[slot] += elapsed;
        }}
    }}
    for (let index = 0; index < {nodes}.length; index++) {{
        const node = {nodes}[index].{node};
        if (!node.buffer) {{
            continue;
        }}
        if (node.endTime >= 0 && node.endTime <= {time}) {{
            {nodes}.splice(index--, 1);
            continue;
        }}
        const scheduled = node.scheduledStart ?? node.{original_start};
        const offset = (node.bufferOffset ?? 0) + Math.max(0, {time} - scheduled) * {rate};
        const end = node.endTime < 0 ? -1 : node.endTime + elapsed;
        {nodes}[index] = {play}(node.buffer, Math.max({time}, scheduled) + elapsed, end, node.loopStart, node.loopEnd, offset, {bus}, {volume}, {rate});
    }}
    for (const decode of pausedPackets.splice(0)) {{
        decode();
    }}
}};"#
            ),
        )?;
        let [flag, done, data, slot] = js.capture(r"\w+\.decodeAudioData\(\w+, (\w+), \w+, function\(\w+\) \{\s+(\w+)\((\w+), (\w+), true\);\s+\}, .*\);")?;
        let call = format!("{done}({data}, {slot}, true);");
        js.replace(
            &call,
            &format!("if ({paused}) {{\n    pausedPackets.push(() => {done}({data}, {slot}, false, {flag}));\n}} else {{\n    {call}\n}}"))?;
        format!("{paused} || ")
    } else {
        // The first client has no pause methods and its factory appends the
        // handle directly instead of returning it to its caller.
        let [handle] = js.capture(&format!(
            r"if \((\w+) !== undefined\) \{{\s+{nodes}\.push\(\w+\);\s+\}}"
        ))?;
        js.replace(
            &format!("{nodes}.push({handle});"),
            &format!("return {handle};"),
        )?;
        String::new()
    };
    js.replace(
        &format!("var {start} = function() {{"),
        &format!(
            r#"var {start} = function() {{
    if (!{ready}()) {{
        return;
    }}
    {state} = VoiceState.PLAYING;
    for (let channel = 0; channel < {channels}; channel++) {{
        {positions}[channel] = 0;
    }}
    if ({stream} && {manual}) {{
        {process}(1, {channels}, {callback}, {bus}, {volume});
        return;
    }}
    const singleLoop = {count} === 1 && {looping};
    {next} = {clock};
    for (let slot = 0; slot < {buffers}.length; slot++) {{
        const buffer = {buffers}[slot];
        const loopStart = {scale}({from}, {frequency}, buffer.sampleRate) / buffer.sampleRate;
        const loopEnd = {scale}({to}, {frequency}, buffer.sampleRate) / buffer.sampleRate;
        const duration = buffer.duration / {rate};
        const end = {loops} < 0 ? -1 : {next} + duration * (singleLoop ? {loops} : 1);
        {nodes}.push({play}(buffer, {next}, end, loopStart, loopEnd, 0, {bus}, {volume}, {rate}));
        {starts}[slot] = {next};
        {durations}[slot] = duration;
        {next} += duration;
    }}
}};"#
        ),
    )?;
    // Clear a slot when it expires so a late packet cannot free it twice.
    let [slot, stamp, now, length, active] = js.capture(r"(?s)for \(var (\w+) = 0; \w+ < \w+\.length; \w+\+\+\) \{\s+var (\w+) = \w+\[\w+\];\s+var \w+ = \w+\[\w+\];.*?if \(\w+ < (\w+) && \w+ \+ (\w+) < \w+\) \{.*?if \((\w+) > 0\) \{\s+--\w+;.*\}")?;
    js.replace(
        &format!("if ({stamp} < {now} && {stamp} + {length} < {now}) {{"),
        &format!(
            r#"if ({stamp} !== undefined && {stamp} + {length} <= {now} && !({looping} && {count} === 1)) {{
    {starts}[{slot}] = undefined;
    if ({decoded} > 0) {{
        {decoded}--;
    }}
    if ({active} > 0) {{
        {active}--;
    }}
}}"#
        ),
    )?;
    let [received, last, len] = js.capture(r"if \((\w+) < \w+ && (\w+) \+ (\w+) < \w+\) \{\}")?;
    js.replace(
        &format!("if ({received} < {count} && {last} + {len} < {now}) {{}}"),
        "",
    )?;
    let [finished] = js.capture(
        r"(\(\w+ === false \|\| \w+ >= \w+ && \w+ >= 0\) && \w+ >= \w+) && \w+ \+ \w+ < \w+",
    )?;
    js.replace(
        &format!("{finished} && {last} + {len} < {now}"),
        &format!("{finished} && {next} <= {now}"),
    )?;
    // A late decode starts at the current audio clock. Keep both the
    // scheduled end and the slot duration in playback seconds.
    let [index, buffer, end, ending, loop_end, loop_start] = js.capture(concat!(
        r"(?s)if \(\w+ === true && \w+ == VoiceState.PLAYING && \w+ === false\) \{\s+\w+\[(\w+)\] = (\w+)\.duration;",
        r"\s+\w+\[\w+\] = \w+;\s+(\w+) = (\w+) \? \w+ \+ (\w+) : \w+ \+ \w+\.duration;",
        r"\s+var \w+ = [^;]+;\s+var \w+ = [^;]+;\s+var \w+ = (\w+);.*\}"
    ))?;
    js.replace(
        &format!("if ({stream} === true && {state} == VoiceState.PLAYING && {manual} === false) {{"),
        &format!(
            r#"if ({stream} && {state} === VoiceState.PLAYING && !{manual}) {{
    {next} = Math.max({next}, {clock});
    const duration = ({buffer}.duration - {loop_start}) / {rate};
    {durations}[{index}] = duration;
    {starts}[{index}] = {next};
    {end} = {next} + ({ending} ? ({loop_end} - {loop_start}) / {rate} : duration);
    {nodes}.push({play}({buffer}, {next}, {end}, {loop_start}, {loop_end}, {loop_start}, {bus}, {volume}, {rate}));
    {next} += duration;
}}"#
        ),
    )?;
    let [playing, score] =
        js.capture(r"if \(!(\w+)\(\) && \w+ == VoiceState.PLAYING\) \{\s+(\w+) = -1;\s+\}")?;
    js.replace(
        &format!("if (!{playing}() && {state} == VoiceState.PLAYING) {{"),
        &format!("if (!{playing}() && {state} === VoiceState.PLAYING && !({stream} && {received} < {count})) {{\n    {score} = -1;\n}}"))?;
    js.replace(
        &format!("const {update} = function() {{"),
        &format!(
            r#"const {update} = function() {{
    if ({state} === VoiceState.RELEASING) {{
        if ({released}) {{
            {release}();
        }}
        return;
    }}
    if ({pause}{state} >= VoiceState.STOPPED) {{
        return;
    }}
    {priority}();
    if ({state} >= VoiceState.LOADING) {{
        if ({decoded} < ({stream} ? {goal} : {count})) {{
            {decode}();
        }} else if ({state} < VoiceState.PLAYING) {{
            {start}();
        }}
    }}
    {advance}();
}};"#
        ),
    )?;
    if js.source().contains(".srcElement.") {
        let [event, status] =
            js.capture(r"(\w+)\.srcElement\.(\w+) = PlaybackState.FINISHED_STATE;")?;
        js.replace(
            &format!("{event}.srcElement.{status} = PlaybackState.FINISHED_STATE;"),
            &format!("{event}.target.{status} = PlaybackState.FINISHED_STATE;"),
        )?;
        let [owner, source, handler] = js.capture(r"(?s)if \((\w+) !== undefined\) \{\s+\w+\.(\w+\(AudioNodeType\.\w+\)\.\w+\(\))\.\w+ = (\w+);\s+\w+\.\w+\(AudioNodeType\.\w+\)\.\w+\(\)\.\w+ = PlaybackState\.\w+;.*\}")?;
        let [assignment] = js.capture(&format!(
            r"({owner}\.{}\.\w+ = {handler};)",
            regex::escape(source)
        ))?;
        js.replace(
            assignment,
            &format!("{owner}.{source}.onended = {handler};"),
        )?;
    }
    js.replace(
        &format!("if ({state} === VoiceState.RELEASING) {{"),
        &format!("if ({state} >= VoiceState.STOPPED) {{\n    return;\n}}"),
    )
}
