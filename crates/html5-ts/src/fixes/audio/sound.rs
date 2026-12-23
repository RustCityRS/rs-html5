use super::{Edits, Result};

pub(super) fn system(js: &mut Edits<'_>) -> Result<()> {
    super::locations::system(js)?;
    // Keep the actual instance, not just a track ID. A previous instance may
    // still be fading when the same ID is requested after a region change.
    js.replace("var T;", "let currentSong;")?;
    js.replace("if (al._bux() === SoundInstanceState._hpq || al._bux() === SoundInstanceState.STOPPED) {...al._qhm(.15)", r#"if (al._bux() === SoundInstanceState._hpq || al._bux() === SoundInstanceState.STOPPED) {
	const wasJingle = al === s;
	if (wasJingle) {
		s = undefined;
		o = false;
	} else if (al === currentSong) {
		currentSong = undefined;
		if (al._qhi() === SubBussType.MUSIC_SUB) {
			m?.(al._qgm()._bvd());
		}
	}
	al._qhq();
	k.splice(ao--, 1);
	if (wasJingle && ae >= 0) {
		ac.playSong(ae);
		ae = -1;
	}
}"#)?;
    js.replace("var M = function(aj) {...SoundManager._ehq", "")?;
    js.replace("var g = function(ak, al) {...k[aj]._qgm()", "")?;
    js.replace("if (g(ak, true)) {", r#"const buss = az === undefined || az === false ? SubBussType.MUSIC_SUB : BussType.MUSIC_LOGIN;
if (currentSong?._qgm()._bvd() === ak && currentSong._qhi() === buss && currentSong._bux() < SoundInstanceState.FADING_OUT) {
	return;
}"#)?;
    js.replace(
        "if (O != null && O._qgm()._bvd() === ak) {",
        r#"if (O != null && O._qgm()._bvd() === ak) {
	O._qhg(buss);
	O.start();
	currentSong = O;
	O = null;
	return;
}"#,
    )?;
    js.replace(
        "aB._qhg(az === undefined || az === false ? SubBussType.MUSIC_SUB : BussType.MUSIC_LOGIN);",
        "aB._qhg(buss);",
    )?;
    js.section(
        "aB.start();",
        "U(aB);",
        "aB.start();\ncurrentSong = aB;\nU(aB);",
    )?;
    js.replace("n(T);", "n(ak);")?;
    js.replace(
        "ac.stopSong = function(al) {...T = -1;",
        r#"ac.stopSong = function(al) {
	if (!S || !Q) {
		return;
	}
	for (const track of W(SoundType._iad)) {
		const id = track._qgm()._bvd();
		track._qhm(2);
		if (al) {
			m?.(id);
		}
	}
	currentSong = undefined;
	O = null;
	ae = -1;
};"#,
    )?;
    js.section(
        "ae = T;",
        "var ao = e(al, true);",
        "ae = currentSong?._qgm()._bvd() ?? -1;\nvar ao = e(al, true);",
    )?;

    // Convert the 255-based pitch once. Missing or nonpositive values mean
    // normal speed, not 1/255 speed.
    js.replace("av = Math.max(0, av);", "")?;
    js.replace("if (av === undefined || av <= 0 || isNaN(av)) {", "")?;
    js.replace(
        "ar._qhb(av / 255);",
        "ar._qhb(Number.isFinite(av) && av > 0 ? av / 255 : 1);",
    )?;
    Ok(())
}
