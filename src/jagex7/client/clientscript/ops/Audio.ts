import type { GameStateManager } from '../../GameStateManager';
import type { ClientWatch } from '../../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.mn.a
let field_3801: {
    // 858 obf: bootstrap._clx
    getOptions: () => {
        field_1065: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1034: () => void;
        field_1062: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1063: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1064: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    };
    // 858 obf: bootstrap._bg
    field_33: unknown;
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
    // 858 obf: bootstrap._cpd
    clientWatch: typeof ClientWatch;
};
// 858 obf: bootstrap.mn.c
let field_3802: {
    // 858 obf: bootstrap._ecd
    field_1065: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 858 obf: bootstrap._ecg
    method_1034: () => void;
    // 858 obf: bootstrap._eby
    field_1062: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._ebz
    field_1063: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._ecb
    field_1064: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
};

// 858 obf: bootstrap.mn.d
// 858 obf: bootstrap.mn
export class Audio {
    // 858 obf: bootstrap.mn.b
    static #field_3803: typeof GameStateManager;

    private constructor() {}

    // 858 obf: bootstrap.mn._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap._clx
            getOptions: () => {
                field_1065: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                method_1034: () => void;
                field_1062: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1063: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1064: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            };
            // 858 obf: bootstrap._bg
            field_33: unknown;
            // 858 obf: bootstrap._cpb
            mainLogicManager: typeof MainLogicManager;
            // 858 obf: bootstrap._cpd
            clientWatch: typeof ClientWatch;
        },
        arg1: typeof GameStateManager
    ): void {
        field_3801 = arg0;
        field_3802 = field_3801.getOptions();
        Audio.#field_3803 = arg1;
    }
}

// 858 obf: bootstrap.bli._squ._bcc
ClientScriptOpCode._random_sound_pitch.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    if (var1 > 700 || var2 > 700) {
        arg0.intStack[arg0.intStackPointer++] = 256;
    }
    const var3 = (Math.random() * (var2 + var1) - var1 + 800) / 100;
    arg0.intStack[arg0.intStackPointer++] = Math.floor(Math.pow(2, var3) + 0.5);
};

// 858 obf: bootstrap.bli._rza._bcc
ClientScriptOpCode._detail_musicvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (var1 != field_3802.field_1065.getValue()) {
        field_3802.field_1065.setValue(field_3801.field_33, field_3801.mainLogicManager.method_1433(), var1);
        field_3802.method_1034();
        field_3801.clientWatch.setDetailsTransmitted(false);
    }
};

// 858 obf: bootstrap.bli._ryz._bcc
ClientScriptOpCode._detail_soundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (var1 != field_3802.field_1062.getValue()) {
        field_3802.field_1062.setValue(field_3801.field_33, field_3801.mainLogicManager.method_1433(), var1);
        field_3802.method_1034();
        field_3801.clientWatch.setDetailsTransmitted(false);
    }
};

// 858 obf: bootstrap.bli._rzc._bcc
ClientScriptOpCode._detail_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (var1 != field_3802.field_1063.getValue()) {
        field_3802.field_1063.setValue(field_3801.field_33, field_3801.mainLogicManager.method_1433(), var1);
        field_3802.method_1034();
        field_3801.clientWatch.setDetailsTransmitted(false);
    }
};

// 858 obf: bootstrap.bli._rzw._bcc
ClientScriptOpCode._detail_speechvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (var1 != field_3802.field_1064.getValue()) {
        field_3802.field_1064.setValue(field_3801.field_33, field_3801.mainLogicManager.method_1433(), var1);
        field_3802.method_1034();
        field_3801.clientWatch.setDetailsTransmitted(false);
    }
};

// 858 obf: bootstrap.bli._roz._bcc
ClientScriptOpCode._sound_synth.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = 255;
    SoundSystem.playSound(
        SoundType.field_968,
        var1,
        var2,
        var4,
        SubBussType.SFX_SUB,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 858 obf: bootstrap.bli._rpd._bcc
ClientScriptOpCode._sound_synth_volume.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode._sound_vorbis_volume.execute!(arg0);
};

// 858 obf: bootstrap.bli._rpk._bcc
ClientScriptOpCode._sound_synth_rate.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode._sound_vorbis_rate.execute!(arg0);
};

// 858 obf: bootstrap.bli._rpg._bcc
ClientScriptOpCode._sound_vorbis_volume.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    SoundSystem.playSound(
        SoundType.field_968,
        var1,
        var2,
        var4,
        SubBussType.SFX_SUB,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 858 obf: bootstrap.bli._rpl._bcc
ClientScriptOpCode._sound_vorbis_rate.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 5;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = arg0.intStack[arg0.intStackPointer + 4];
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
    )(SoundType.field_968, var1, var2, var4, SubBussType.SFX_SUB, SoundShape.field_1040, undefined, null, 0, var5, var3);
};

// 858 obf: bootstrap.bli._tlg._bcc
ClientScriptOpCode._sound_vorbis_volume_rate_group.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 6;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = arg0.intStack[arg0.intStackPointer + 4];
    const var6 = arg0.intStack[arg0.intStackPointer + 5];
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
            arg10: number
        ) => { method_921: () => number } | undefined) &
            typeof SoundSystem.createSound
    )(SoundType.field_968, var1, var2, var4, SubBussType.SFX_SUB, SoundSystem, SoundShape.field_1040, undefined, undefined, -1, var5);
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1061 as ((arg0: number, arg1: typeof var7, arg2: number) => ReturnType<typeof SoundSystem.method_1061>) &
                typeof SoundSystem.method_1061
        )(var6, var7, var3);
    }
};

// 858 obf: bootstrap.bli._tld._bcc
ClientScriptOpCode._sound_group_start.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 1;
    const var1 = arg0.intStack[arg0.intStackPointer];
    SoundSystem.startGroup(var1);
};

// 858 obf: bootstrap.bli._tlf._bcc
ClientScriptOpCode._sound_group_stop.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 1;
    const var1 = arg0.intStack[arg0.intStackPointer];
    SoundSystem.stopGroup(var1);
};

// 858 obf: bootstrap.bli._tlh._bcc
ClientScriptOpCode._sound_mixbuss_add.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    SoundSystem.addBuss(var1, var2, var3);
};

// 858 obf: bootstrap.bli._tlj._bcc
ClientScriptOpCode._sound_mixbuss_setlevel.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    SoundSystem.setMixBussLevel(var1, var2);
};

// 858 obf: bootstrap.bli._rpa._bcc
ClientScriptOpCode._sound_song.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 1;
    const var1 = arg0.intStack[arg0.intStackPointer];
    SoundSystem.playSong(var1);
};

// 858 obf: bootstrap.bli._rpb._bcc
ClientScriptOpCode._sound_jingle.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    SoundSystem.playJingle(var1);
};

// 858 obf: bootstrap.bli._rpe._bcc
ClientScriptOpCode._sound_song_volume.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 2];
    (SoundSystem.playSong as ((arg0: number, arg1: number) => void) & typeof SoundSystem.playSong)(var1, var2);
};

// 858 obf: bootstrap.bli._tlb._bcc
ClientScriptOpCode._sound_song_stop.execute = (arg0?: ClientScriptState): void => {
    SoundSystem.stopSong(true);
};

// 858 obf: bootstrap.bli._rpf._bcc
ClientScriptOpCode._sound_jingle_volume.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
};

// 858 obf: bootstrap.bli._rpi._bcc
ClientScriptOpCode._sound_speech_volume.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    SoundSystem.playSound(
        SoundType.field_968,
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

// 858 obf: bootstrap.bli._tll._bcc
ClientScriptOpCode._sound_distancefocusfilter_setparams.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 5;
    let var1: number | boolean = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    let var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    const var5 = arg0.intStack[arg0.intStackPointer + 4];
    var1 = var1 !== 0 ? true : false;
    var3 *= 0.01;
    SoundSystem.method_1060(var1, var2, var3, var4, var5);
};
