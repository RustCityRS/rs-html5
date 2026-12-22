// 858 bootstrap.bzg (module 542)
import { MapConstants } from '../../../constants/MapConstants';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
export const Audio = {} as { init: typeof init };
let a;
const init = function (d) {
    a = d;
};
Audio.init = init;
ServerProt.SYNTH_SOUND.handler = function (packet, size) {
    let i = packet.g2();
    if (i === 65535) {
        i = -1;
    }
    const d = packet.g1();
    const h = packet.g2();
    const g = packet.g1();
    const e = packet.g2();
    SoundSystem.playSound(SoundType.member3760, i, d, g, SubBussType.SFX_SUB, SoundShape.member3893, undefined, null, 0, e, h);
};
ServerProt.VORBIS_SOUND.handler = function (packet, size) {
    let i = packet.g2();
    if (i === 65535) {
        i = -1;
    }
    const d = packet.g1();
    const h = packet.g2();
    const g = packet.g1();
    const e = packet.g2();
    SoundSystem.playSound(SoundType.member3760, i, d, g, SubBussType.SFX_SUB, SoundShape.member3893, undefined, null, 0, e, h);
};
ServerProt.VORBIS_SPEECH_SOUND.handler = function (packet, size) {
    let h = packet.g2();
    if (h === 65535) {
        h = -1;
    }
    const d = packet.g1();
    const g = packet.g2();
    const e = packet.g1();
    SoundSystem.playSound(SoundType.member3760, h, d, e, SubBussType.DIALOG_SUB, undefined, undefined, undefined, undefined, undefined, g);
};
ServerProt.VORBIS_SPEECH_STOP.handler = function (packet, size) {
    SoundSystem.member4038(SubBussType.DIALOG_SUB);
};
ServerProt.VORBIS_PRELOAD_SOUNDS.handler = function (packet, size) {
    SoundSystem.member4019(packet.g2());
};
ServerProt.VORBIS_SOUND_GROUP.handler = function (packet, size) {
    let i = packet.g2();
    if (i === 65535) {
        i = -1;
    }
    const n = packet.g1();
    const k = packet.g2();
    const g = packet.g1();
    const m = packet.g2();
    const h = packet.g2();
    const d = SoundSystem.createSound(
        SoundType.member3760,
        i,
        n,
        g,
        SubBussType.SFX_SUB,
        SoundSystem,
        SoundShape.member3893,
        undefined,
        undefined,
        0,
        m,
        h
    );
    if (h !== undefined && d !== null && d !== undefined) {
        SoundSystem.member3994(h, d, k);
    }
};
ServerProt.VORBIS_SOUND_GROUP_START.handler = function (packet, size) {
    const d = packet.g2();
    SoundSystem.startGroup(d);
};
ServerProt.VORBIS_SOUND_GROUP_STOP.handler = function (packet, size) {
    const d = packet.g2();
    SoundSystem.stopGroup(d);
};
ServerProt.VORBIS_PRELOAD_SOUND_GROUP.handler = function (packet, size) {
    const d = packet.g2();
    SoundSystem.member3998(d);
};
ServerProt.SOUND_MIXBUSS_ADD.handler = function (packet, size) {
    const d = packet.g2();
    const g = packet.g2();
    const i = packet.g2();
    SoundSystem.addBuss(d, g, i);
};
ServerProt.SOUND_MIXBUSS_SETLEVEL.handler = function (packet, size) {
    const d = packet.g2();
    const h = packet.g2();
    SoundSystem.setMixBussLevel(d, h);
};
ServerProt.MIDI_SONG.handler = function (packet, size) {
    let g = packet.g2_alt1();
    if (g === 65535) {
        g = -1;
    }
    const d = packet.g1_alt1();
    SoundSystem.playSong(g);
};
ServerProt.MIDI_SONG_STOP.handler = function (packet, size) {
    SoundSystem.stopSong(true);
};
ServerProt.MIDI_SONG_LOCATION.handler = function (packet, size) {
    const i = packet.g1_alt1();
    const j = packet.g1_alt1();
    const o = packet.g4_alt2();
    const g = packet.g1_alt2();
    const m = packet.g4_alt1();
    const d = m >> 28;
    const n = (m >> 14) & 16383;
    const e = m & 16383;
    SoundSystem.member4020(
        o,
        false,
        i,
        true,
        d,
        n << MapConstants.TILE_BITS,
        e << MapConstants.TILE_BITS,
        g << MapConstants.TILE_BITS,
        j << MapConstants.TILE_BITS
    );
};
ServerProt.MIDI_JINGLE.handler = function (packet, size) {
    let g = packet.g2_alt2();
    const d = packet.g1_alt2();
    if (g === 65535) {
        g = -1;
    }
    SoundSystem.playJingle(g, d);
};
ServerProt.SONG_PRELOAD.handler = function (packet, size) {
    let e = packet.g2_alt3();
    if (e === 65535) {
        e = -1;
    }
    SoundSystem.preloadSong(e, 255);
};
