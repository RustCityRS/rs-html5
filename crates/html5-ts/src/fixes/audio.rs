//! Match complete Web Audio syntax nodes after mapping the original properties.
mod commands;
mod context;
mod locations;
mod renderer;
mod sound;
mod voice;

use super::edit::{Edits, edit};
use anyhow::Result;

pub fn repair_common(label: &str, source: &str) -> Result<Option<String>> {
    let fix: fn(&mut Edits<'_>) -> Result<()> = match label {
        "VolumeOption" => |js| {
            let [max] = js.capture(r"return (\w+\.\w+) / 2;")?;
            js.anchor(&format!("{max} = 255;"))?;
            js.replace(&format!("{max} / 2"), &format!("Math.round({max} / 2)"))
        },
        "VoiceInstance" => voice::packets,
        "SoundManager" => context::manager,
        "WebAudioRenderer" => |js| {
            context::repair(js)?;
            renderer::repair(js)
        },
        _ => return Ok(None),
    };
    edit(label, source, fix).map(Some)
}

pub fn repair(label: &str, source: &str) -> Result<Option<String>> {
    let fix: fn(&mut Edits<'_>) -> Result<()> = match label {
        "Audio" if source.contains("ClientScriptOpCode._sound_synth_volume") => commands::repair,
        "WebAudioRenderer" => renderer::offsets,
        "VoiceInstance" => voice::repair,
        "SoundSystem" => sound::system,
        "Location" => locations::single,
        "CombinedLocation" => locations::combined,
        "LocationContainer" => locations::container,
        _ => return Ok(None),
    };
    edit(label, source, fix).map(Some)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn defaults_apply_only_to_real_volume_nodes() {
        let input = "/* b._bma / 2 */ function f(){return b._bma / 2;} b._bma = 255;";
        let result = repair_common("VolumeOption", input).unwrap().unwrap();
        assert_eq!(
            result,
            "/* b._bma / 2 */ function f(){return Math.round(b._bma / 2);} b._bma = 255;"
        );
        assert!(repair_common("Other", input).unwrap().is_none());
    }

    #[test]
    fn rejects_changed_or_ambiguous_input() {
        for input in [
            "const s = 'a.ENUM_SIZE / 2';",
            "function f(){return a.ENUM_SIZE / 2;} a.ENUM_SIZE = 100;",
            "function f(){return a.ENUM_SIZE / 2;} function g(){return b.A / 2;} a.ENUM_SIZE = 255;",
        ] {
            assert!(repair_common("VolumeOption", input).is_err());
        }
    }
}
