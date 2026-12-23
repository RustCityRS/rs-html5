//! Renderer repairs. These run on the renamed, formatted modules
//! before type inference. All edits validate their anchors before publishing.

mod client;
mod display;
mod scene;
mod textures;

use anyhow::{Context, Result, ensure};
use regex::{Captures, Regex};
pub(super) use textures::shader_element;

fn capture<'a>(source: &'a str, pattern: &str) -> Result<Captures<'a>> {
    let re = Regex::new(pattern)?;
    let mut results = re.captures_iter(source);
    let found = results
        .next()
        .with_context(|| format!("missing renderer pattern {pattern}"))?;
    ensure!(
        results.next().is_none(),
        "ambiguous renderer pattern {pattern}"
    );
    Ok(found)
}

fn replace(source: &mut String, before: &str, after: &str) -> Result<()> {
    let pos = source
        .find(before)
        .with_context(|| format!("missing renderer anchor {before}"))?;
    let end = pos + before.len();
    ensure!(
        !source[end..].contains(before),
        "ambiguous renderer anchor {before}"
    );
    source.replace_range(pos..end, after);
    Ok(())
}

pub fn repair(label: &str, source: &str) -> Result<Option<String>> {
    let transform: fn(&mut String) -> Result<()> = match label {
        "TextureAtlas" => textures::atlas,
        "TextureAtlasLookup" => textures::lookup,
        "ColourCorrection2FS" => |s| textures::colour_correction(s, 2),
        "ColourCorrection3FS" => |s| textures::colour_correction(s, 3),
        "TextureManager" => textures::hdr,
        "Texture2D" => textures::mipmap,
        "ReflectionManager" => display::reflections,
        "RT7Core" => display::renderer,
        "World" => display::scene,
        "Client" => client::client,
        "Terrain" => scene::terrain,
        "PointLight" => scene::point_light,
        "WaterContainer" => scene::water,
        "BuildTerrainWorker" => scene::underwater,
        "SunLightShadows" => scene::shadows,
        _ => return Ok(None),
    };
    let mut output = source.to_owned();
    transform(&mut output).with_context(|| format!("repairing {label}"))?;
    Ok(Some(output))
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn repairs_only_broken_weight_bindings() {
        let shader = r"ShaderElement.uColourRemapWeightings
            uniform sampler2D a; uniform sampler2D b; uniform sampler2D c;
            uniform vec4 _bad;\n\nvec3 blend=a*_weights.x;
            blend+=b*_weights.y;blend+=c*_weights.z;";
        let output = repair("ColourCorrection2FS", shader).unwrap().unwrap();
        assert_eq!(output, shader.replace("_bad", "_weights"));
        assert!(repair("ColourCorrection2FS", &output).is_err());
        assert!(repair("ColourCorrection3FS", shader).is_err());
        assert!(repair("ColourCorrection1FS", shader).unwrap().is_none());
    }

    #[test]
    fn atlas_counts_records_not_slot_indices() {
        let src = "var total = p.serialisedAtlas.g4();
                    var refs = p.serialisedAtlas.g4();
                    for (var n = 0; n < total; total++) {
                        var n = p.serialisedAtlas.g4();
                        slots[n * stride + owner] = p.serialisedAtlas.g4s();";
        let output = repair("TextureAtlas", src).unwrap().unwrap();
        assert!(output.contains("for (let index = 0; index < total; index++)"));
        assert!(output.contains("var n = p.serialisedAtlas.g4();"));
        assert!(repair("TextureAtlas", &src.replace("total++", "n++")).is_err());
    }
}
