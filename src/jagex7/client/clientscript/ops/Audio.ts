// 858 bootstrap.mn (module 407)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
export const Audio = {} as { init: typeof e };
let client;
let c;
let b;
const e = function (g, h) {
    client = g;
    c = client.getOptions();
    b = h;
};
Audio.init = e;
ClientScriptOpCode._random_sound_pitch.execute = function (state) {
    state.intStackPointer -= 2;
    const j = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    if (j > 700 || g > 700) {
        state.intStack[state.intStackPointer++] = 256;
    }
    const h = (Math.random() * (g + j) - j + 800) / 100;
    state.intStack[state.intStackPointer++] = Math.floor(Math.pow(2, h) + 0.5);
};
ClientScriptOpCode._detail_musicvol.execute = function (state) {
    const h = state.intStack[--state.intStackPointer];
    if (h != c.musicVolume.getValue()) {
        c.musicVolume.setValue(client.rt7Core, client.mainLogicManager.member5985(), h);
        c.savePreferences();
        client.clientWatch.setDetailsTransmitted(false);
    }
};
ClientScriptOpCode._detail_soundvol.execute = function (state) {
    const h = state.intStack[--state.intStackPointer];
    if (h != c.soundVolume.getValue()) {
        c.soundVolume.setValue(client.rt7Core, client.mainLogicManager.member5985(), h);
        c.savePreferences();
        client.clientWatch.setDetailsTransmitted(false);
    }
};
ClientScriptOpCode._detail_bgsoundvol.execute = function (state) {
    const h = state.intStack[--state.intStackPointer];
    if (h != c.backgroundSoundVolume.getValue()) {
        c.backgroundSoundVolume.setValue(client.rt7Core, client.mainLogicManager.member5985(), h);
        c.savePreferences();
        client.clientWatch.setDetailsTransmitted(false);
    }
};
ClientScriptOpCode._detail_speechvol.execute = function (state) {
    const h = state.intStack[--state.intStackPointer];
    if (h != c.speechVolume.getValue()) {
        c.speechVolume.setValue(client.rt7Core, client.mainLogicManager.member5985(), h);
        c.savePreferences();
        client.clientWatch.setDetailsTransmitted(false);
    }
};
ClientScriptOpCode._sound_synth.execute = function (state) {
    state.intStackPointer -= 3;
    const j = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    const i = state.intStack[state.intStackPointer + 2];
    const h = state.intStack[state.intStackPointer + 3];
    SoundSystem.playSound(SoundType.member3759, j, g, h, SubBussType.SFX_SUB, undefined, undefined, undefined, undefined, undefined, i);
};
ClientScriptOpCode._sound_synth_volume.execute = function (state) {
    ClientScriptOpCode._sound_vorbis_volume.execute(state);
};
ClientScriptOpCode._sound_synth_rate.execute = function (state) {
    ClientScriptOpCode._sound_vorbis_rate.execute(state);
};
ClientScriptOpCode._sound_vorbis_volume.execute = function (state) {
    state.intStackPointer -= 4;
    const j = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    const i = state.intStack[state.intStackPointer + 2];
    const h = state.intStack[state.intStackPointer + 3];
    SoundSystem.playSound(SoundType.member3759, j, g, h, SubBussType.SFX_SUB, undefined, undefined, undefined, undefined, undefined, i);
};
ClientScriptOpCode._sound_vorbis_rate.execute = function (state) {
    state.intStackPointer -= 5;
    const k = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    const j = state.intStack[state.intStackPointer + 2];
    const i = state.intStack[state.intStackPointer + 3];
    const h = state.intStack[state.intStackPointer + 4];
    SoundSystem.playSound(SoundType.member3759, k, g, i, SubBussType.SFX_SUB, SoundShape.member3893, undefined, null, 0, h, j);
};
ClientScriptOpCode._sound_vorbis_volume_rate_group.execute = function (state) {
    state.intStackPointer -= 6;
    const n = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    const m = state.intStack[state.intStackPointer + 2];
    const k = state.intStack[state.intStackPointer + 3];
    const h = state.intStack[state.intStackPointer + 4];
    const j = state.intStack[state.intStackPointer + 5];
    const i = SoundSystem.createSound(
        SoundType.member3759,
        n,
        g,
        k,
        SubBussType.SFX_SUB,
        SoundSystem,
        SoundShape.member3893,
        undefined,
        undefined,
        -1,
        h
    );
    if (j !== undefined && i !== null && i !== undefined) {
        SoundSystem.member3994(j, i, m);
    }
};
ClientScriptOpCode._sound_group_start.execute = function (state) {
    state.intStackPointer -= 1;
    const g = state.intStack[state.intStackPointer];
    SoundSystem.startGroup(g);
};
ClientScriptOpCode._sound_group_stop.execute = function (state) {
    state.intStackPointer -= 1;
    const g = state.intStack[state.intStackPointer];
    SoundSystem.stopGroup(g);
};
ClientScriptOpCode._sound_mixbuss_add.execute = function (state) {
    state.intStackPointer -= 3;
    const g = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const j = state.intStack[state.intStackPointer + 2];
    SoundSystem.addBuss(g, i, j);
};
ClientScriptOpCode._sound_mixbuss_setlevel.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    SoundSystem.setMixBussLevel(g, i);
};
ClientScriptOpCode._sound_song.execute = function (state) {
    state.intStackPointer -= 1;
    const h = state.intStack[state.intStackPointer];
    SoundSystem.playSong(h);
};
ClientScriptOpCode._sound_jingle.execute = function (state) {
    state.intStackPointer -= 2;
    const h = state.intStack[state.intStackPointer];
    SoundSystem.playJingle(h);
};
ClientScriptOpCode._sound_song_volume.execute = function (state) {
    state.intStackPointer -= 3;
    const i = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 2];
    SoundSystem.playSong(i, g);
};
ClientScriptOpCode._sound_song_stop.execute = function (state) {
    SoundSystem.stopSong(true);
};
ClientScriptOpCode._sound_jingle_volume.execute = function (state) {
    state.intStackPointer -= 3;
};
ClientScriptOpCode._sound_speech_volume.execute = function (state) {
    state.intStackPointer -= 4;
    const j = state.intStack[state.intStackPointer];
    const g = state.intStack[state.intStackPointer + 1];
    const i = state.intStack[state.intStackPointer + 2];
    const h = state.intStack[state.intStackPointer + 3];
    SoundSystem.playSound(SoundType.member3759, j, g, h, SubBussType.DIALOG_SUB, undefined, undefined, undefined, undefined, undefined, i);
};
ClientScriptOpCode._sound_distancefocusfilter_setparams.execute = function (state) {
    state.intStackPointer -= 5;
    const m = state.intStack[state.intStackPointer] !== 0;
    const g = state.intStack[state.intStackPointer + 1];
    let j = state.intStack[state.intStackPointer + 2];
    const h = state.intStack[state.intStackPointer + 3];
    const k = state.intStack[state.intStackPointer + 4];
    j *= 0.01;
    SoundSystem.member3993(m, g, j, h, k);
};
