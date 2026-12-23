use super::{Edits, Result};

pub(super) fn compression(js: &mut Edits<'_>) -> Result<()> {
    let [lzma] = js.capture(r"\w+\.COMPRESSION_LZMA = (\w+);")?;
    let [gzip] = js.capture(r"\w+\.COMPRESSION_GZIP = (\w+);")?;
    let [kind, packet] = js.capture(r"var (\w+) = (\w+)\.g1\(\);")?;
    let [output, size] = js.capture(r"var (\w+) = new ArrayBuffer\((\w+)\);")?;
    let [length] = js.capture(&format!(
        r"Bz2Decoder\.decompress\({output}, {size}, {packet}\.getData\(\), (\w+), 9\);"
    ))?;
    for value in [length, size] {
        js.anchor(&format!("var {value} = {packet}.g4s();"))?;
    }
    js.anchor(&format!("if ({kind} === {lzma}) {{...throw new Error("))?;
    // The LZMA decoder owns the output allocation and enforces its size limit.
    // Pass only the advertised payload, excluding the local group version.
    let allocation = format!("var {output} = new ArrayBuffer({size});");
    js.replace(
        &allocation,
        &format!(
            r#"if ({kind} === {lzma}) {{
    if ({length} < 0 || {length} > {packet}.getRemaining()) {{
        throw new Error('Invalid LZMA container length');
    }}
    const payload = new Uint8Array({packet}.getData(), {packet}.getPos(), {length});
    return Packet(undefined, decompressLzma(payload, {size}));
}}
{allocation}"#
        ),
    )?;
    js.replace(
        &format!("if ({kind} === {gzip}) {{...throw new Error("),
        &format!(
            r#"if ({kind} === {gzip}) {{
    Inflater.inflate({output}, {packet}.getData(), 9);
}}"#
        ),
    )
}

pub(super) fn thread(js: &mut Edits<'_>) -> Result<()> {
    // The two scripts use different local names, but the same wire format.
    let main = js
        .anchor("i(aa.data.archiveId, aa.data.archiveChecksum);")
        .is_ok();
    let [
        message,
        archive_request,
        archive_complete,
        ready,
        reconnect,
        net,
        id,
    ] = if main {
        ["aa", "i", "X", "d", "q", "H", "aa"]
    } else {
        ["Y", "j", "S", "e", "o", "F", "X"]
    };
    // The archive hash belongs to the request, not the currently loaded
    // master index. Capture it until the queue delivers the compressed bytes.
    js.replace(
        &format!("{archive_request}({message}.data.archiveId, {message}.data.archiveChecksum);"),
        &format!("{archive_request}({message}.data.archiveId, {message}.data.expectedDigest);"),
    )?;
    js.replace(
        &format!("var {archive_request} = function({id}) {{..."),
        &format!(
            r#"const {archive_request} = function(archiveId, expectedDigest) {{
    if (!{ready}()) {{
        {reconnect} = true;
    }} else if ({net}.requestGroup(255, archiveId, m, true, (archive, group, packet) => {{
        const valid = packet !== null && verifyJs5Digest(packet.getArray(), expectedDigest);
        {archive_complete}(archive, group, valid ? packet : null);
    }})) {{
        return;
    }}
    {archive_complete}(255, archiveId, null);
}};"#
        ),
    )?;

    let (request, signature, http, options, complete, args, packet, len, checksum) = if main {
        (
            "a",
            "ac, aj, af, ae, ad, ab, ag, ah, ai",
            "ad",
            "ap",
            "A",
            "ab, ac, null, at, ap",
            "ak",
            "ao",
            "ag",
        )
    } else {
        (
            "b",
            "ae, ag, ab, aa, Y, ac, af, ad, Z",
            "Y",
            "aa",
            "x",
            "ah, aj, null, ad, aa",
            "ai",
            "al",
            "ac",
        )
    };
    let args_list = [
        "archiveId",
        "groupId",
        "fileCount",
        "encodeType",
        "useHttp",
        "isUrgent",
        "priority",
        "groupCrc",
        "groupVersion",
    ]
    .map(|field| format!("{message}.data.{field}"))
    .join(", ");
    js.replace(
        &format!("{request}({args_list});"),
        &format!("{request}({args_list}, {message}.data.expectedDigest);"),
    )?;
    js.replace(
        &format!("({signature})"),
        &format!("({signature}, expectedDigest)"),
    )?;
    js.replace(
        &format!("useHttp: {http}"),
        &format!("useHttp: {http},\nexpectedDigest"),
    )?;
    // HTTP returns an exact container. The socket reserves two extra bytes
    // at the end for a local version. Use precisely the range passed to CRC32.
    let crc = format!("var {checksum} = CRC32.crc32({packet}, 0, {len});");
    js.replace(&crc,&format!(r#"if (!verifyJs5Digest({packet}.getArray().subarray(0, {len}), {options}.expectedDigest)) {{
    return {complete}({args});
}}
{crc}"#))
}
