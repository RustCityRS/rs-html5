import type { GameStateManager } from '../../GameStateManager';
import type { ClientWatch } from '../../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.brb.b
let field_6375: {
    // 855 obf: bootstrap._ckn
    method_1315: () => {
        field_1925: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1644: () => void;
        field_1922: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1923: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1924: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    };
    // 855 obf: bootstrap._bi
    field_129: unknown;
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;
    // 855 obf: bootstrap._cnv
    field_3616: typeof ClientWatch;
};
// 855 obf: bootstrap.brb.c
let field_6376: {
    // 855 obf: bootstrap._ebe
    field_1925: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 855 obf: bootstrap._ebi
    method_1644: () => void;
    // 855 obf: bootstrap._eba
    field_1922: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._ebb
    field_1923: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._ebd
    field_1924: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
};

// 855 obf: bootstrap.brb.d
// 855 obf: bootstrap.brb
export class Audio_ {
    // 855 obf: bootstrap.brb.a
    static #field_6377: typeof GameStateManager;

    private constructor() {}

    // 855 obf: bootstrap.brb._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap._ckn
            method_1315: () => {
                field_1925: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                method_1644: () => void;
                field_1922: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1923: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1924: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            };
            // 855 obf: bootstrap._bi
            field_129: unknown;
            // 855 obf: bootstrap._cnr
            field_2774: typeof MainLogicManager;
            // 855 obf: bootstrap._cnv
            field_3616: typeof ClientWatch;
        },
        arg1: typeof GameStateManager
    ): void {
        field_6375 = arg0;
        field_6376 = field_6375.method_1315();
        Audio_.#field_6377 = arg1;
    }
}

// 855 obf: bootstrap.cbk._srs._bbz
ClientScriptOpCode._random_sound_pitch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    if (var1 > 700 || var2 > 700) {
        arg0.field_2758[arg0.field_2759++] = 256;
    }
    const var3 = (Math.random() * (var2 + var1) - var1 + 800) / 100;
    arg0.field_2758[arg0.field_2759++] = Math.floor(Math.pow(2, var3) + 0.5);
};

// 855 obf: bootstrap.cbk._rzv._bbz
ClientScriptOpCode._detail_musicvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (var1 != field_6376.field_1925.getValue()) {
        field_6376.field_1925.setValue(field_6375.field_129, field_6375.field_2774.method_2387(), var1);
        field_6376.method_1644();
        field_6375.field_3616.method_3493(false);
    }
};

// 855 obf: bootstrap.cbk._rzt._bbz
ClientScriptOpCode._detail_soundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (var1 != field_6376.field_1922.getValue()) {
        field_6376.field_1922.setValue(field_6375.field_129, field_6375.field_2774.method_2387(), var1);
        field_6376.method_1644();
        field_6375.field_3616.method_3493(false);
    }
};

// 855 obf: bootstrap.cbk._rzw._bbz
ClientScriptOpCode._detail_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (var1 != field_6376.field_1923.getValue()) {
        field_6376.field_1923.setValue(field_6375.field_129, field_6375.field_2774.method_2387(), var1);
        field_6376.method_1644();
        field_6375.field_3616.method_3493(false);
    }
};

// 855 obf: bootstrap.cbk._sav._bbz
ClientScriptOpCode._detail_speechvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (var1 != field_6376.field_1924.getValue()) {
        field_6376.field_1924.setValue(field_6375.field_129, field_6375.field_2774.method_2387(), var1);
        field_6376.method_1644();
        field_6375.field_3616.method_3493(false);
    }
};

// 855 obf: bootstrap.cbk._rqe._bbz
ClientScriptOpCode._sound_synth.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = 255;
    SoundSystem.method_1685(
        SoundType.field_1683,
        var1,
        var2,
        var4,
        SubBussType.field_1711,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 855 obf: bootstrap.cbk._rqj._bbz
ClientScriptOpCode._sound_synth_volume.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_2755.execute!(arg0);
};

// 855 obf: bootstrap.cbk._rqq._bbz
ClientScriptOpCode._sound_synth_rate.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_2756.execute!(arg0);
};

// 855 obf: bootstrap.cbk._rqo._bbz
ClientScriptOpCode.field_2755.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    SoundSystem.method_1685(
        SoundType.field_1683,
        var1,
        var2,
        var4,
        SubBussType.field_1711,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 855 obf: bootstrap.cbk._rqr._bbz
ClientScriptOpCode.field_2756.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 5;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = arg0.field_2758[arg0.field_2759 + 4];
    (
        SoundSystem.method_1685 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1685>) &
            typeof SoundSystem.method_1685
    )(SoundType.field_1683, var1, var2, var4, SubBussType.field_1711, SoundShape.field_1700, undefined, null, 0, var5, var3);
};

// 855 obf: bootstrap.cbk._tlw._bbz
ClientScriptOpCode._sound_vorbis_volume_rate_group.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 6;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = arg0.field_2758[arg0.field_2759 + 4];
    const var6 = arg0.field_2758[arg0.field_2759 + 5];
    const var7 = (
        SoundSystem.method_1684 as ((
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
        ) => { method_1471: () => number } | undefined) &
            typeof SoundSystem.method_1684
    )(SoundType.field_1683, var1, var2, var4, SubBussType.field_1711, SoundSystem, SoundShape.field_1700, undefined, undefined, -1, var5);
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1658 as ((arg0: number, arg1: typeof var7, arg2: number) => ReturnType<typeof SoundSystem.method_1658>) &
                typeof SoundSystem.method_1658
        )(var6, var7, var3);
    }
};

// 855 obf: bootstrap.cbk._tlt._bbz
ClientScriptOpCode._sound_group_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 1;
    const var1 = arg0.field_2758[arg0.field_2759];
    SoundSystem.method_1659(var1);
};

// 855 obf: bootstrap.cbk._tlu._bbz
ClientScriptOpCode._sound_group_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 1;
    const var1 = arg0.field_2758[arg0.field_2759];
    SoundSystem.method_1660(var1);
};

// 855 obf: bootstrap.cbk._tly._bbz
ClientScriptOpCode._sound_mixbuss_add.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    SoundSystem.addBuss(var1, var2, var3);
};

// 855 obf: bootstrap.cbk._tlz._bbz
ClientScriptOpCode._sound_mixbuss_setlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    SoundSystem.method_1671(var1, var2);
};

// 855 obf: bootstrap.cbk._rqg._bbz
ClientScriptOpCode._sound_song.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 1;
    const var1 = arg0.field_2758[arg0.field_2759];
    SoundSystem.method_1673(var1);
};

// 855 obf: bootstrap.cbk._rqi._bbz
ClientScriptOpCode._sound_jingle.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    SoundSystem.method_1683(var1);
};

// 855 obf: bootstrap.cbk._rql._bbz
ClientScriptOpCode._sound_song_volume.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: boolean[];
    }
): void => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 2];
    SoundSystem.method_1673(var1, var2);
};

// 855 obf: bootstrap.cbk._tls._bbz
ClientScriptOpCode._sound_song_stop.execute = (arg0?: ClientScriptState): void => {
    SoundSystem.method_1678(true);
};

// 855 obf: bootstrap.cbk._rqm._bbz
ClientScriptOpCode._sound_jingle_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
};

// 855 obf: bootstrap.cbk._rqp._bbz
ClientScriptOpCode._sound_speech_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    SoundSystem.method_1685(
        SoundType.field_1683,
        var1,
        var2,
        var4,
        SubBussType.field_1713,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 855 obf: bootstrap.cbk._tmb._bbz
ClientScriptOpCode._sound_distancefocusfilter_setparams.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 5;
    let var1: number | boolean = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    let var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    const var5 = arg0.field_2758[arg0.field_2759 + 4];
    var1 = var1 !== 0 ? true : false;
    var3 *= 0.01;
    SoundSystem.method_1657(var1, var2, var3, var4, var5);
};
