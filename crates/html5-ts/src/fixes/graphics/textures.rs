use super::*;

// Reconstructing the asset workers also renamed two GLSL strings that happened
// to be message keys. Restore the bindings in ShaderElement only. The matching
// declarations inside the GLSL sources still use their archived names.
pub(crate) fn shader_element(source: &str) -> Result<String> {
    let remapped =
        r"(?:id: 127|id: 131),\s+name: '(_[a-z]{3})',\s+type: GLType\.(?:VEC4|SAMPLER2D)";
    if !Regex::new(remapped)?.is_match(source) {
        ensure!(
            !source.contains("name: '_internal_"),
            "unrecognized shader bindings"
        );
        return Ok(source.to_owned());
    }
    let message = capture(source, remapped)?;
    ensure!(!source.contains("name: '_cr'"), "duplicate shader uniform");
    let mut output = source.to_owned();
    replace(
        &mut output,
        &format!("name: '{}'", &message[1]),
        "name: '_cr'",
    )?;

    // In the second worker _hw became another shader's symbol. Undo that
    // substitution before restoring the original owner of the symbol.
    if message[0].starts_with("id: 131,") {
        let attribute = capture(
            source,
            r"id: 16,\s+name: '(_[a-z]{2})',\s+isAttribute: true",
        )?;
        ensure!(
            source.contains(&format!("name: '_internal{}'", &attribute[1])),
            "missing renamed shader attribute"
        );
        replace(
            &mut output,
            &format!("name: '{}'", &attribute[1]),
            "name: '_hw'",
        )?;
    }
    if output.contains("name: '_internal_") {
        replace(&mut output, "name: '_internal_", "name: '_")?;
    }
    Ok(output)
}

pub(super) fn atlas(src: &mut String) -> Result<()> {
    // The old loop increments the record count and overwrites its own index
    // with the packet's sparse slot number. Keep the two indices separate.
    let records = capture(
        src,
        concat!(
            r"var (\w+) = (\w+)\.serialisedAtlas\.g4\(\);\s+",
            r"var \w+ = \w+\.serialisedAtlas\.g4\(\);\s+",
            r"(for \(var (\w+) = 0; (\w+) < (\w+); (\w+)\+\+\)) \{\s+",
            r"var (\w+) = (\w+)\.serialisedAtlas\.g4\(\);\s+",
            r"\w+\[(\w+) \* \w+ \+ \w+\] = \w+\.serialisedAtlas\.g4s\(\);"
        ),
    )?;
    ensure!(
        records[1] == records[6]
            && records[6] == records[7]
            && records[2] == records[9]
            && [5, 8, 10].iter().all(|&i| records[4] == records[i]),
        "unexpected atlas slot decoder"
    );
    let header = format!("for (let index = 0; index < {}; index++)", &records[1]);
    src.replace_range(records.get(3).unwrap().range(), &header);
    Ok(())
}

// The workers and client use different GLSL names. In the two broken variants
// the uniform declaration disagrees with all reads of the weight vector.
pub(super) fn colour_correction(src: &mut String, count: usize) -> Result<()> {
    let uniform = capture(src, r"uniform vec4 (\w+);\\n\\nvec3 ")?[1].to_owned();
    let read = capture(src, r"vec3 \w+=\w+\*(\w+)\.x;")?[1].to_owned();
    ensure!(
        src.contains("ShaderElement.uColourRemapWeightings")
            && src.matches("uniform sampler2D ").count() == count + 1
            && src.matches(&format!("*{read}.")).count() == count + 1
            && "xyzw"
                .chars()
                .take(count + 1)
                .all(|c| src.contains(&format!("*{read}.{c};"))),
        "unexpected colour correction inputs"
    );
    ensure!(uniform != read, "colour correction weights already bound");
    replace(
        src,
        &format!("uniform vec4 {uniform};"),
        &format!("uniform vec4 {read};"),
    )
}

pub(super) fn lookup(src: &mut String) -> Result<()> {
    // Interpolation can move an integer atlas ID across the original .99
    // threshold. Round it before calculating either cell coordinate.
    let round = capture(
        src,
        r"if \(fract\((\w+)\)>0\.99\) (\w+)=ceil\((\w+)\);\\n';\s+\w+ \+= '[ \t]*else (\w+)=floor\((\w+)\);",
    )?;
    let slot = &round[1];
    ensure!(
        (2..=5).all(|i| &round[i] == slot)
            && src.contains(&format!("=mod({slot},"))
            && src.contains(&format!("=floor({slot}/")),
        "atlas coordinate mismatch"
    );
    let edit = round.get(0).unwrap().range();
    src.replace_range(edit, &format!("{slot}=floor({slot}+0.5);"));

    // The padding is one cell wide. Cap the sample level before the mip
    // footprint can cross into the neighbouring tile.
    let level = capture(
        src,
        r"float (\w+)\(vec2 \w+\) \{\\n';\s+\w+ \+= '[ \t]*vec2 \w+ = dFdx",
    )?;
    let wrap = capture(
        src,
        r"vec3 (\w+)=\w+\(\w+\.s,\w+\.t,\w+,\w+,(\w+),(\w+),\w+\);",
    )?;
    let (uv, size, padding) = (&wrap[1], &wrap[2], &wrap[3]);
    let offset = wrap.get(0).unwrap().end();
    let sample = Regex::new(r"return texture2D\(\w+,(\w+)\.xy,(-(\w+)\.z\*(\w+))\);")?;
    let reads = sample.captures_iter(src).collect::<Vec<_>>();
    ensure!(
        reads.len() == 3
            && reads.iter().all(|r| &r[1] == uv
                && &r[3] == uv
                && r[2] == reads[0][2]
                && r.get(0).unwrap().start() > offset),
        "unexpected atlas sample expressions"
    );
    let bias = format!(
        r"\n\tfloat mipBias=min({},log2({padding})-{}({uv}.xy*{size}));",
        &reads[0][2], &level[1]
    );
    let ranges: Vec<_> = reads.iter().map(|r| r.get(2).unwrap().range()).collect();
    for range in ranges.into_iter().rev() {
        src.replace_range(range, "mipBias");
    }
    src.insert_str(offset, &bias);
    Ok(())
}

pub(super) fn hdr(src: &mut String) -> Result<()> {
    // The mask is the low byte of ARGB. The PNG loader supplies RGBA, so
    // read the blue byte independently of host endianness.
    let view = capture(src, r"(\w+) = new Uint32Array\((\w+)\.getData\(\)\);")?;
    let mask = capture(src, r"(\w+) = (\w+)\[(\w+)\] & 4095;")?;
    let factor = capture(src, r"1 \+ 31 \* (\w+) / 4096")?;
    ensure!(
        view[1] == mask[2]
            && mask[1] == factor[1]
            && src.contains(&format!("[{} * 4 + 3]", &mask[3])),
        "unexpected HDR texel layout"
    );
    let edits = [
        (
            view[0].to_owned(),
            format!("{} = new Uint8Array({}.getData());", &view[1], &view[2]),
        ),
        (
            mask[0].to_owned(),
            format!("{} = {}[{} * 4 + 2];", &mask[1], &mask[2], &mask[3]),
        ),
        (
            factor[0].to_owned(),
            format!("1 + 31 * {} / 255", &factor[1]),
        ),
    ];
    for (before, after) in edits {
        replace(src, &before, &after)?;
    }
    Ok(())
}

pub(super) fn mipmap(src: &mut String) -> Result<()> {
    // Some clients already select trilinear sampling here, but still ignore
    // the nearest-neighbour setting whenever mipmaps are enabled.
    let filter = capture(
        src,
        r"if \(this\.mipmap\) \{\s+(\w+)\.texParameteri\(\w+\.TEXTURE_2D, \w+\.TEXTURE_MIN_FILTER, (\w+\.LINEAR(?:_MIPMAP_LINEAR)?)\);\s+\w+\.hint\(",
    )?;
    let gl = &filter[1];
    ensure!(
        src.contains("if (this.filter)")
            && filter[2]
                .split_once('.')
                .is_some_and(|(owner, _)| owner == gl)
            && src.contains(&format!("{gl}.generateMipmap({gl}.TEXTURE_2D);")),
        "unexpected mipmap setup"
    );
    let range = filter.get(2).unwrap().range();
    src.replace_range(
        range,
        &format!("this.filter ? {gl}.LINEAR_MIPMAP_LINEAR : {gl}.NEAREST_MIPMAP_NEAREST"),
    );
    Ok(())
}
