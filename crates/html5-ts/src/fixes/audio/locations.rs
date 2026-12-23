use super::{Edits, Result};

// Static scenery can be served from a cached mesh or have no mesh at all.
// Source its audio from the original location list, not the batching worker.
pub(super) fn container(js: &mut Edits<'_>) -> Result<()> {
    js.replace(
        "this._itn = new Array(0);",
        "this._itn = new Array(0);\nthis.locationSounds = [];",
    )?;
    js.replace(
        "var z = this._ium(x, y);",
        r#"const sound = SoundSystem.locationSound(x.config, x.level);
if (sound) {
	const tileX = this.squareX * MapConstants.TILES_PER_SQUARE + x.x;
	const tileZ = this.squareZ * MapConstants.TILES_PER_SQUARE + x.z;
	sound.position = new Float32Array([
		(tileX + x.config.getLocWidth(x.angle) / 2) * MapConstants.FINE_PER_TILE,
		0,
		(tileZ + x.config.getLocLength(x.angle) / 2) * MapConstants.FINE_PER_TILE
	]);
	this.locationSounds.push(sound);
}
var z = this._ium(x, y);"#,
    )?;
    js.replace(
        "_kkk(Entity, r);",
        r#"_kkk(Entity, r);
r.prototype._jf = function() {
	if (!this.locationSounds.length) {
		return;
	}
	this._fwf();
	const now = performance.now();
	const heights = this.getWorld().getHeightMap();
	for (let index = 0; index < this.locationSounds.length; index++) {
		const sound = this.locationSounds[index];
		const position = sound.position;
		position[1] = heights._hee(sound.level, position[0], position[2], true);
		sound.update(this, index, now);
	}
};"#,
    )?;
    js.replace(
        "this._ivf(this._itt);",
        "this._ivf(this._itt);\nthis._fwd();",
    )?;
    Ok(())
}

pub(super) fn combined(js: &mut Edits<'_>) -> Result<()> {
    // The map container now owns these sounds even when the LOD changes.
    js.replace(
        "h.prototype._jf = function() {...SoundSystem.createSound(SoundType._hzr",
        "",
    )?;
    js.replace(
        "for (var v = 0; v < this._jtv.length; v++) {...--this._jtw[v]",
        "",
    )?;
    js.section("this._jtt;", "this._jtw;", "")?;
    js.section(
        "this._jtt = m;",
        "for (var D = 0; D < this._jtw.length; D++) {",
        "",
    )?;
    Ok(())
}

pub(super) fn single(js: &mut Edits<'_>) -> Result<()> {
    js.replace("this._frz = 0;", "this.locationSound = undefined;")?;
    js.replace(
        "a.prototype._jf = function() {...this.config.getBackgroundSound()",
        r#"a.prototype._jf = function() {
	if (this.locationSound && this.locationSound.config !== this.config) {
		this._fwd();
		this.locationSound = undefined;
	}
	this._fwf();
	if (!this.config) {
		return;
	}
	this.locationSound ??= SoundSystem.locationSound(this.config, this.getLevel());
	if (this.locationSound) {
		this.locationSound.position = this.getWorldPosition();
		this.locationSound.update(this, 0, performance.now());
	}
};"#,
    )?;
    Ok(())
}

pub(super) fn system(js: &mut Edits<'_>) -> Result<()> {
    js.replace("var X = new Float32Array(3);", "")?;
    js.replace("var y = function(al, ak, aj) {...vec3.subtract(al._gwe", r#"function y(listener, position, range) {
	return listener && position && Math.hypot(listener._gwe[0] - position[0], listener._gwe[2] - position[2]) <= range * MapConstants.FINE_PER_TILE;
}"#)?;
    js.replace(
        "if (ap < 0) {",
        r#"if (az < 0 || az === 65535) {
	return undefined;
}
ap = Math.max(0, ap ?? 0);"#,
    )?;
    js.replace(
        "if (!y(aa, aA, aw !== undefined ? aw.maxDistance : 0)) {",
        r#"if (!aw || aa?.level !== ap || !y(aa, aA, aw.maxDistance)) {
	return undefined;
}"#,
    )?;
    js.section(
        "var i = function(aJ, av, ay) {...ay._kau",
        "var a = function(aA, aw, ak) {...ak._kau",
        r#"function spatialGain(position, velocity, parameters, rectangle) {
	const nodes = parameters._utb;
	parameters.setPosition(nodes, position);
	parameters.setVelocity(nodes, velocity);
	let gain = 0;
	const inner = parameters._jl * MapConstants.FINE_PER_TILE;
	const outer = parameters.maxDistance * MapConstants.FINE_PER_TILE;
	if (aa && aa.level === parameters.level && outer > 0) {
		const dx = Math.abs(aa._gwe[0] - position[0]);
		const dz = Math.abs(aa._gwe[2] - position[2]);
		const distance = Math.hypot(dx, dz);
		if (rectangle) {
			const edge = (inner + outer) / 2 - Math.max(dx, dz);
			if (edge > 0) {
				gain = outer > inner ? Math.min(1, edge / (outer - inner)) : 1;
			}
		} else if (distance < outer) {
			gain = distance <= inner ? 1 : (outer - distance) / (outer - inner);
		}
		if (parameters._utc) {
			const fraction = rectangle ? 1 - gain : Math.min(1, distance / outer);
			const frequency = parameters._ute + (parameters._utd - parameters._ute) * fraction;
			parameters._kaj(nodes, frequency, parameters._utg, 0);
		}
		if (Y && !rectangle) {
			const fade = distance <= A ? 0 : ag > 0 ? Math.min(1, (distance - A) / ag) : 1;
			parameters._kai(nodes, 22000 + (E - 22000) * fade, fade > 0 ? c : 0, 0);
		}
	}
	const gains = parameters._kpq;
	for (let channel = 0; channel < parameters._jzn; channel++) {
		gains[channel] = gain;
	}
	const ambient = parameters._kpd._qgy()?.type === SoundType._hzr;
	parameters._kau(nodes, gains, parameters, ambient ? 0.25 : undefined);
}
function i(position, velocity, parameters) {
	spatialGain(position, velocity, parameters, true);
}
function a(position, velocity, parameters) {
	spatialGain(position, velocity, parameters, false);
}"#,
    )?;
    js.replace("return ac;", r#"ac.locationSound = function(config, level) {
	const loop = config.getBackgroundSound();
	const ids = config.getBackgroundSoundRandom();
	const valid = id => id >= 0 && id !== 65535;
	if (!valid(loop) && !ids?.some(valid)) {
		return undefined;
	}
	const randomIds = Array.from(ids ?? []).filter(valid);
	const bounds = { _jl: config.getBackgroundSoundSize(), maxDistance: config.getBackgroundSoundRange() + config.getBackgroundSoundSize() };
	let next = 0;
	function start(owner, position, id, slot, random) {
		let rate;
		if (random) {
			const min = config.getBackgroundSoundMinRate();
			rate = min + Math.floor(Math.random() * Math.max(0, config.getBackgroundSoundMaxRate() - min));
		}
		const sound = ac.createSound(
			random ? SoundType._hzs : SoundType._hzr, id, random ? 0 : -1, config.getBackgroundSoundVolume(),
			random ? SubBussType.LOCATION_RANDOM_SUB : SubBussType.LOCATION_GENERIC_SUB,
			owner, random ? config._xtd() : config._xsp(), bounds, position, level, rate
		);
		if (!sound) {
			return false;
		}
		if (random) {
			sound._qhr(Boolean(config._xte()), config._xtg(), config._xth(), config._xti());
		} else {
			sound._qhr(Boolean(config._xsr()), config._xst(), config._xsv(), config._xsx());
		}
		sound.start();
		owner._fwi(sound, slot);
		return true;
	}
	return {
		config, level,
		update(owner, index, now) {
			const slot = index * 2;
			if (valid(loop) && !owner._fwh(slot)) {
				start(owner, this.position, loop, slot, false);
			}
			if (randomIds.length && now >= next && !owner._fwh(slot + 1)) {
				const id = randomIds[Math.floor(Math.random() * randomIds.length)];
				if (start(owner, this.position, id, slot + 1, true)) {
					const min = config.getBackgroundSoundMinDelay();
					next = now + Math.floor(min + Math.random() * (config.getBackgroundSoundMaxDelay() - min));
				}
			}
		}
	};
};
return ac;"#)?;
    Ok(())
}
