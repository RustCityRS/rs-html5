import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 858 obf: bootstrap.bzg.b
// 858 obf: bootstrap.bzg
export class Audio_ {
    // 858 obf: bootstrap.bzg.a
    static #field_4242: unknown;

    private constructor() {}

    // 858 obf: bootstrap.bzg._bf
    static method_7(arg0: unknown): void {
        Audio_.#field_4242 = arg0;
    }
}

// 858 obf: bootstrap.bih._fgs._bec
ServerProt.SYNTH_SOUND.handler = (arg0, arg1): void => {
    let var1 = arg0.g2();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.g2();
    const var4 = arg0.g1();
    const var5 = arg0.g2();
    (
        SoundSystem.playSound as ((
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: undefined,
            arg7: null,
            arg8: number,
            arg9: number,
            arg10: number
        ) => ReturnType<typeof SoundSystem.playSound>) &
            typeof SoundSystem.playSound
    )(SoundType.field_969, var1, var2, var4, SubBussType.SFX_SUB, SoundShape.field_1040, undefined, null, 0, var5, var3);
};

// 858 obf: bootstrap.bih._fgt._bec
ServerProt.VORBIS_SOUND.handler = (arg0, arg1): void => {
    let var1 = arg0.g2();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.g2();
    const var4 = arg0.g1();
    const var5 = arg0.g2();
    (
        SoundSystem.playSound as ((
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: undefined,
            arg7: null,
            arg8: number,
            arg9: number,
            arg10: number
        ) => ReturnType<typeof SoundSystem.playSound>) &
            typeof SoundSystem.playSound
    )(SoundType.field_969, var1, var2, var4, SubBussType.SFX_SUB, SoundShape.field_1040, undefined, null, 0, var5, var3);
};

// 858 obf: bootstrap.bih._fgu._bec
ServerProt.VORBIS_SPEECH_SOUND.handler = (arg0, arg1): void => {
    let var1 = arg0.g2();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.g2();
    const var4 = arg0.g1();
    SoundSystem.playSound(
        SoundType.field_969,
        var1,
        var2,
        var4,
        SubBussType.DIALOG_SUB,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 858 obf: bootstrap.bih._fgv._bec
ServerProt.VORBIS_SPEECH_STOP.handler = (arg0, arg1): void => {
    SoundSystem.method_1081(SubBussType.DIALOG_SUB);
};

// 858 obf: bootstrap.bih._fpc._bec
ServerProt.VORBIS_PRELOAD_SOUNDS.handler = (arg0, arg1): void => {
    SoundSystem.method_1078(arg0.g2());
};

// 858 obf: bootstrap.bih._fos._bec
ServerProt.VORBIS_SOUND_GROUP.handler = (arg0, arg1): void => {
    let var1 = arg0.g2();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.g2();
    const var4 = arg0.g1();
    const var5 = arg0.g2();
    const var6 = arg0.g2();
    const var7 = (
        SoundSystem.createSound as ((
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: typeof SoundSystem,
            arg6: number,
            arg7: undefined,
            arg8: undefined,
            arg9: number,
            arg10: number,
            arg11: number
        ) => ReturnType<typeof SoundSystem.createSound>) &
            typeof SoundSystem.createSound
    )(SoundType.field_969, var1, var2, var4, SubBussType.SFX_SUB, SoundSystem, SoundShape.field_1040, undefined, undefined, 0, var5, var6);
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1061 as ((arg0: number, arg1: typeof var7, arg2: number) => ReturnType<typeof SoundSystem.method_1061>) &
                typeof SoundSystem.method_1061
        )(var6, var7, var3);
    }
};

// 858 obf: bootstrap.bih._fot._bec
ServerProt.VORBIS_SOUND_GROUP_START.handler = (arg0, arg1): void => {
    const var1 = arg0.g2();
    SoundSystem.startGroup(var1);
};

// 858 obf: bootstrap.bih._fou._bec
ServerProt.VORBIS_SOUND_GROUP_STOP.handler = (arg0, arg1): void => {
    const var1 = arg0.g2();
    SoundSystem.stopGroup(var1);
};

// 858 obf: bootstrap.bih._fpd._bec
ServerProt.VORBIS_PRELOAD_SOUND_GROUP.handler = (arg0, arg1): void => {
    const var1 = arg0.g2();
    SoundSystem.method_1062(var1);
};

// 858 obf: bootstrap.bih._fov._bec
ServerProt.SOUND_MIXBUSS_ADD.handler = (arg0, arg1): void => {
    const var1 = arg0.g2();
    const var2 = arg0.g2();
    const var3 = arg0.g2();
    SoundSystem.addBuss(var1, var2, var3);
};

// 858 obf: bootstrap.bih._fow._bec
ServerProt.SOUND_MIXBUSS_SETLEVEL.handler = (arg0, arg1): void => {
    const var1 = arg0.g2();
    const var2 = arg0.g2();
    SoundSystem.setMixBussLevel(var1, var2);
};

// 858 obf: bootstrap.bih._fgc._bec
ServerProt.MIDI_SONG.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.g2_alt1();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1_alt1();
    SoundSystem.playSong(var1);
};

// 858 obf: bootstrap.bih._fop._bec
ServerProt.MIDI_SONG_STOP.handler = (arg0, arg1): void => {
    SoundSystem.stopSong(true);
};

// 858 obf: bootstrap.bih._fgd._bec
ServerProt.MIDI_SONG_LOCATION.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1_alt1();
    const var2 = arg0.g1_alt1();
    const var3 = arg0.g4_alt2();
    const var4 = arg0.g1_alt2();
    const var5 = arg0.g4_alt1();
    const var6 = var5 >> 28;
    const var7 = (var5 >> 14) & 16383;
    const var8 = var5 & 16383;
    SoundSystem.method_1079(
        var3,
        false,
        var1,
        true,
        var6,
        var7 << MapConstants.TILE_BITS,
        var8 << MapConstants.TILE_BITS,
        var4 << MapConstants.TILE_BITS,
        var2 << MapConstants.TILE_BITS
    );
};

// 858 obf: bootstrap.bih._fge._bec
ServerProt.MIDI_JINGLE.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    let var2 = arg0.g2();
    if (var2 === 65535) {
        var2 = -1;
    }
    SoundSystem.playJingle(var2, var1);
};

// 858 obf: bootstrap.bih._fna._bec
ServerProt.SONG_PRELOAD.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.g2_alt3();
    if (var1 === 65535) {
        var1 = -1;
    }
    SoundSystem.preloadSong(var1, 255);
};
