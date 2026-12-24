//! Repairs for the captured clients. These execute after mapping,
//! independently of the passes that infer types from the original code.
mod audio;
mod decoding;
mod edit;
mod gamepad;
mod gameplay;
mod graphics;
mod interface;
mod js5;
mod preferences;

use anyhow::Result;
pub(crate) use js5::PublicKey;

pub(crate) fn apply_common(script: &str, label: &str, source: String) -> Result<String> {
    if script != "bootstrap" && label == "ShaderElement" {
        return graphics::shader_element(&source);
    }
    if label == "WaterVS" {
        return graphics::water_vertex(source);
    }
    if label == "GamepadInput" {
        return gamepad::repair(source);
    }
    if label == "Js5Compression" {
        return js5::compression(&source);
    }
    if script == "bootstrap" {
        if label == "ShaderPreloadList" {
            return edit::edit(label, &source, graphics::water_preloads);
        }
        for repair in [preferences::repair_common, audio::repair_common] {
            if let Some(output) = repair(label, &source)? {
                return Ok(output);
            }
        }
    }
    Ok(source)
}

pub(crate) fn apply_mapped(
    script: &str,
    label: &str,
    mut source: String,
    signed_index: bool,
) -> Result<String> {
    let mut applied = false;
    if label == "InterfaceManager" {
        source = interface::repair(&source)?;
        applied = true;
    }
    for repair in [
        gameplay::repair,
        audio::repair,
        graphics::repair,
        js5::repair,
        decoding::repair,
    ] {
        if let Some(output) = repair(label, &source)? {
            source = output;
            applied = true;
        }
    }
    if script == "bootstrap"
        && let Some(output) = preferences::repair(label, &source)?
    {
        source = output;
        applied = true;
    }
    anyhow::ensure!(applied, "no repair for mapped {script}.{label}");
    if signed_index && label == "Client" {
        source = js5::signed_master_index(&source)?;
    }
    Ok(source)
}
