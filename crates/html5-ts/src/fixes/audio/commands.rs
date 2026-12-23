use super::Edits;
use anyhow::{Result, ensure};

pub(super) fn repair(js: &mut Edits<'_>) -> Result<()> {
    // SOUND_SYNTH has three operands. Even the earliest script, which lacks
    // a mnemonic for this command, reads a stale fourth operand as volume.
    let [synth, state, pointer, stack, volume, play, bus] = js.capture(concat!(
        r"(ClientScriptOpCode\.\w+\.execute = function\((\w+)\) \{\s+\w+\.(\w+) -= 3;",
        r"\s+var \w+ = \w+\.(\w+)\[\w+\.\w+\];(?:\s+var \w+ = [^;]+;){1,2}",
        r"\s+var (\w+) = \w+\.\w+\[\w+\.\w+ \+ 3\];",
        r"\s+SoundSystem\.(\w+)\(SoundType\.\w+, \w+, \w+, \w+, SubBussType\.(\w+)[^;]*;\s+\};)"
    ))?;
    let past_stack = format!("var {volume} = {state}.{stack}[{state}.{pointer} + 3];");
    ensure!(synth.contains(&past_stack), "unexpected synth stack");
    js.replace(
        synth,
        &synth.replace(&past_stack, &format!("const {volume} = 255;")),
    )?;

    // The original delegates call missing globals. Match the registered
    // Vorbis handlers by argument count and sound bus, preserving their IDs.
    for (suffix, size) in [("volume", 4), ("rate", 5)] {
        let [arg, call] = js.capture(&format!(
            r"ClientScriptOpCode\._sound_synth_{suffix}\.execute = function\((\w+)\) \{{\s+(\w+)\(\w+\);\s+\}};"
        ))?;
        let [target] = js.capture(&format!(
            r"ClientScriptOpCode\.(\w+)\.execute = function\(\w+\) \{{\s+\w+\.{pointer} -= {size};[^{{}}]+SoundSystem\.{play}\(SoundType\.\w+, \w+, \w+, \w+, SubBussType\.{bus}[^;]*;\s+\}};"
        ))?;
        ensure!(
            target == call || target == format!("_sound_vorbis_{suffix}"),
            "unexpected Vorbis delegate"
        );
        js.replace(
            &format!("{call}({arg});"),
            &format!("ClientScriptOpCode.{target}.execute({arg});"),
        )?;
    }

    // The original ten-argument mixer groups sounds directly at creation.
    // Later mixers enqueue a sound with a delay from the third stack slot.
    let [group, arg] = js.capture(&format!(
        r"(?s)(ClientScriptOpCode\.\w+\.execute = function\((\w+)\) \{{\s+\w+\.{pointer} -= 6;.*\}};)"
    ))?;
    if !synth.contains(&format!("{state}.{pointer} + 2")) {
        ensure!(
            group.contains("SoundShape.") && !group.contains(".pos"),
            "unexpected direct sound group"
        );
        return Ok(());
    }
    let delay = format!("{arg}.{stack}[{arg}.pos + 2]");
    ensure!(group.contains(&delay), "unexpected grouped sound delay");
    js.replace(&delay, &format!("{arg}.{stack}[{arg}.{pointer} + 2]"))?;
    let [condition, guard, sound] = js.capture(concat!(
        r"if \((\w+ !== undefined && (\w+) !== null && \w+ !== undefined)\) \{\s+",
        r"SoundSystem\.\w+\(\w+, (\w+), \w+\);\s+\}"
    ))?;
    ensure!(
        group.contains(&format!("var {sound} = SoundSystem.")),
        "unexpected grouped sound"
    );
    if guard != sound {
        ensure!(
            condition.ends_with(&format!("{guard} !== null && {guard} !== undefined")),
            "unexpected grouped sound guard"
        );
        js.replace(condition, &condition.replace(guard, sound))?;
    }
    Ok(())
}
