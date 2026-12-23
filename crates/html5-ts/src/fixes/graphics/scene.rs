use super::*;

pub(super) fn underwater(src: &mut String) -> Result<()> {
    // Cache 1240 contains a second smart for submerged tiles, including those
    // without an overlay. Consume it before the optional shape and rotation.
    ensure!(
        src.contains("ae.hasUnderwater = (af >> 4 & 1) === 1;")
            && src.contains("ae.underwaterUnderlayId = ac.gSmart1or2() - 1;"),
        "unexpected submerged tile encoding"
    );
    replace(
        src,
        "ae.overlayId = ac.gSmart1or2() - 1;\n                            if (ae.overlayId !== -1) {",
        "ae.overlayId = ac.gSmart1or2() - 1;
                            if (ae.hasUnderwater) {
                                ac.gSmart1or2();
                            }
                            if (ae.overlayId !== -1) {",
    )
}

pub(super) fn terrain(src: &mut String) -> Result<()> {
    // Only the direct tile lookup calls a missing method. The interpolated
    // height lookup already uses the correct location-offset function.
    let (_, [offset, args]) = capture(
        src,
        r"return \w+ \+ this\.(\w+)\((\w+, \w+ - 1, \w+ - 1)\);",
    )?
    .extract();
    ensure!(
        src.contains(&format!(".prototype.{offset} = function("))
            && src.contains(&format!("+= this.{offset}({args});"))
            && !src.contains(".prototype.getLocationOffset ="),
        "unexpected terrain height lookup"
    );
    let replacement = format!("this.{offset}(");
    ensure!(
        src.matches("this.getLocationOffset(").count() == 2,
        "unexpected direct height lookups"
    );
    *src = src.replace("this.getLocationOffset(", &replacement);
    Ok(())
}

pub(super) fn water(src: &mut String) -> Result<()> {
    ensure!(
        src.contains("quat4.multiplyVec3(j.rotation, a, c);")
            && src.contains("h[1] - j.patchOrigin[1]"),
        "unexpected water plane"
    );
    replace(src, "Math.abs(c[1] > .95)", "Math.abs(c[1]) > .95")
}

pub(super) fn point_light(src: &mut String) -> Result<()> {
    let field = capture(src, r"d !== -1 \? d : (\w+);")?[1].to_owned();
    ensure!(
        src.contains(&format!("this.{field} = c;")) && src.contains(&format!("this.{field} = b;")),
        "missing point light colour"
    );
    replace(
        src,
        &format!("d !== -1 ? d : {field};"),
        &format!("d !== -1 ? d : this.{field};"),
    )
}

pub(super) fn shadows(src: &mut String) -> Result<()> {
    // This private filter is called only for a full-screen pass. The copied
    // clipping path used undeclared buffers and a missing projection matrix.
    let draw = capture(
        src,
        concat!(
            r"var (\w+) = function\((\w+), \w+, \w+, (\w+), (\w+), (\w+), \w+, \w+, (\w+)\) \{\s+",
            r"\w+\.bindOnscreenFramebuffer\(\w+\);\s+var (\w+) = \w+\.getCanvasWidth\(\);\s+",
            r"var (\w+) = \w+\.getCanvasHeight\(\);"
        ),
    )?;
    let (helper, renderer, shader, target, projection, clip, width, height) = (
        &draw[1], &draw[2], &draw[3], &draw[4], &draw[5], &draw[6], &draw[7], &draw[8],
    );
    let call = capture(
        src,
        r"(\w+)\((\w+), this\.fullScreenVertexBufferID, this\.fullScreenIndexBufferID, (\w+), (\w+), fullscreenQuadProjMat, false\);",
    )?;
    ensure!(
        &call[1] == helper
            && Regex::new(&format!(r"\b{helper}\("))?
                .find_iter(src)
                .count()
                == 1,
        "unexpected shadow filter call"
    );
    let (matrix, release) = if src.contains("mat4_.ortho(") {
        ("mat4_", "_ljv")
    } else {
        ("mat4", "releaseResources")
    };
    let start = src
        .find(&format!(
            "if ({clip} !== undefined) {{\n                if (clippedQuadBuffer"
        ))
        .context("missing shadow viewport")?;
    let end = src
        .find(&format!("{renderer}.setBlendState(false);"))
        .context("missing shadow draw")?;
    ensure!(
        end > start
            && src[start..end].contains("baseQuadBuffer.bind();")
            && src[start..end].contains(&format!(
                "{projection} = {matrix}.ortho(0, {width}, 0, {height},"
            )),
        "unexpected shadow projection"
    );
    let quad = format!(
        "baseQuadBuffer ??= ScreenQuad({renderer});
            baseQuadBuffer.set(0, 0, {width}, {height}, 0, 0, 1, 1);
            baseQuadBuffer.bind();
            const {projection} = {matrix}.ortho(0, {width}, 0, {height}, .1, 5e3, filterProjection);
            "
    );
    let header = draw[0].split_once(" {").unwrap().0.to_owned();
    let new_header = format!("var {helper} = function({renderer}, {shader}, {target})");
    let invocation = format!("{helper}({}, {}, {});", &call[2], &call[3], &call[4]);
    let previous = call[0].to_owned();
    let clear = capture(src, r"\w+\.clearInner = function\(\) \{")?[0].to_owned();
    src.replace_range(start..end, &quad);
    replace(src, &header, &new_header)?;
    replace(src, &previous, &invocation)?;
    replace(
        src,
        &clear,
        &format!(
            "let baseQuadBuffer;
        const filterProjection = {matrix}.create();
        {clear}
            baseQuadBuffer?.{release}();
            baseQuadBuffer = undefined;"
        ),
    )
}
