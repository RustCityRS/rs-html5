import type { GameStateManager } from '../../GameStateManager';
import type { ClientWatch } from '../../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.lj.b
let field_5808: {
    // 783 obf: bootstrap._cjm
    method_2116: () => {
        field_1626: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1587: () => void;
        field_1623: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1624: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1625: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    };
    // 783 obf: bootstrap._bh
    field_159: unknown;
    // 783 obf: bootstrap._cmu
    field_1691: typeof MainLogicManager;
    // 783 obf: bootstrap._clv
    field_3073: typeof ClientWatch;
};
// 783 obf: bootstrap.lj.a
let field_5809: {
    // 783 obf: bootstrap._dyz
    field_1626: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 783 obf: bootstrap._dzb
    method_1587: () => void;
    // 783 obf: bootstrap._dyw
    field_1623: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dyx
    field_1624: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dyy
    field_1625: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
};

// 783 obf: bootstrap.lj.c
// 783 obf: bootstrap.lj
export class Audio {
    // 783 obf: bootstrap.lj.e
    static #field_5810: typeof GameStateManager;

    private constructor() {}

    // 783 obf: bootstrap.lj._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._cjm
            method_2116: () => {
                field_1626: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                method_1587: () => void;
                field_1623: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1624: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1625: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            };
            // 783 obf: bootstrap._bh
            field_159: unknown;
            // 783 obf: bootstrap._cmu
            field_1691: typeof MainLogicManager;
            // 783 obf: bootstrap._clv
            field_3073: typeof ClientWatch;
        },
        arg1: typeof GameStateManager
    ): void {
        field_5808 = arg0;
        field_5809 = field_5808.method_2116();
        Audio.#field_5810 = arg1;
    }
}

// 783 obf: bootstrap.bfl._rpe._bbq
ClientScriptOpCode._random_sound_pitch.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    if (var1 > 700 || var2 > 700) {
        arg0.field_822[arg0.field_823++] = 256;
    }
    const var3 = (Math.random() * (var2 + var1) - var1 + 800) / 100;
    arg0.field_822[arg0.field_823++] = Math.floor(Math.pow(2, var3) + 0.5);
};

// 783 obf: bootstrap.bfl._qxx._bbq
ClientScriptOpCode._detail_musicvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (var1 != field_5809.field_1626.getValue()) {
        field_5809.field_1626.setValue(field_5808.field_159, field_5808.field_1691.method_2665(), var1);
        field_5809.method_1587();
        field_5808.field_3073.method_2664(false);
    }
};

// 783 obf: bootstrap.bfl._qxw._bbq
ClientScriptOpCode._detail_soundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (var1 != field_5809.field_1623.getValue()) {
        field_5809.field_1623.setValue(field_5808.field_159, field_5808.field_1691.method_2665(), var1);
        field_5809.method_1587();
        field_5808.field_3073.method_2664(false);
    }
};

// 783 obf: bootstrap.bfl._qxz._bbq
ClientScriptOpCode._detail_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (var1 != field_5809.field_1624.getValue()) {
        field_5809.field_1624.setValue(field_5808.field_159, field_5808.field_1691.method_2665(), var1);
        field_5809.method_1587();
        field_5808.field_3073.method_2664(false);
    }
};

// 783 obf: bootstrap.bfl._qyt._bbq
ClientScriptOpCode._detail_speechvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (var1 != field_5809.field_1625.getValue()) {
        field_5809.field_1625.setValue(field_5808.field_159, field_5808.field_1691.method_2665(), var1);
        field_5809.method_1587();
        field_5808.field_3073.method_2664(false);
    }
};

// 783 obf: bootstrap.bfl._qnx._bbq
ClientScriptOpCode._sound_synth.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = 255;
    SoundSystem.method_1625(
        SoundType.field_1482,
        var1,
        var2,
        var4,
        SubBussType.field_1454,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 783 obf: bootstrap.bfl._qod._bbq
ClientScriptOpCode._sound_synth_volume.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_708.execute!(arg0);
};

// 783 obf: bootstrap.bfl._qol._bbq
ClientScriptOpCode._sound_synth_rate.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_709.execute!(arg0);
};

// 783 obf: bootstrap.bfl._qoi._bbq
ClientScriptOpCode.field_708.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    SoundSystem.method_1625(
        SoundType.field_1482,
        var1,
        var2,
        var4,
        SubBussType.field_1454,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 783 obf: bootstrap.bfl._qon._bbq
ClientScriptOpCode.field_709.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 5;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = arg0.field_822[arg0.field_823 + 4];
    (
        SoundSystem.method_1625 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1625>) &
            typeof SoundSystem.method_1625
    )(SoundType.field_1482, var1, var2, var4, SubBussType.field_1454, SoundShape.field_1564, undefined, null, 0, var5, var3);
};

// 783 obf: bootstrap.bfl._siy._bbq
ClientScriptOpCode.field_815.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 6;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = arg0.field_822[arg0.field_823 + 4];
    const var6 = arg0.field_822[arg0.field_823 + 5];
    const var7 = (
        SoundSystem.method_1624 as ((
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
        ) => { method_1396: () => number } | undefined) &
            typeof SoundSystem.method_1624
    )(SoundType.field_1482, var1, var2, var4, SubBussType.field_1454, SoundSystem, SoundShape.field_1564, undefined, undefined, -1, var5);
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1598 as ((arg0: number, arg1: typeof var7, arg2: number) => ReturnType<typeof SoundSystem.method_1598>) &
                typeof SoundSystem.method_1598
        )(var6, var7, var3);
    }
};

// 783 obf: bootstrap.bfl._siv._bbq
ClientScriptOpCode._sound_group_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 1;
    const var1 = arg0.field_822[arg0.field_823];
    SoundSystem.method_1599(var1);
};

// 783 obf: bootstrap.bfl._six._bbq
ClientScriptOpCode._sound_group_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 1;
    const var1 = arg0.field_822[arg0.field_823];
    SoundSystem.method_1600(var1);
};

// 783 obf: bootstrap.bfl._siz._bbq
ClientScriptOpCode._sound_mixbuss_add.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    SoundSystem.addBuss(var1, var2, var3);
};

// 783 obf: bootstrap.bfl._sja._bbq
ClientScriptOpCode._sound_mixbuss_setlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    SoundSystem.method_1611(var1, var2);
};

// 783 obf: bootstrap.bfl._qnz._bbq
ClientScriptOpCode._sound_song.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 1;
    const var1 = arg0.field_822[arg0.field_823];
    SoundSystem.method_1613(var1);
};

// 783 obf: bootstrap.bfl._qob._bbq
ClientScriptOpCode._sound_jingle.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    SoundSystem.method_1623(var1);
};

// 783 obf: bootstrap.bfl._qof._bbq
ClientScriptOpCode._sound_song_volume.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: boolean[];
    }
): void => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 2];
    SoundSystem.method_1613(var1, var2);
};

// 783 obf: bootstrap.bfl._siu._bbq
ClientScriptOpCode._sound_song_stop.execute = (arg0?: ClientScriptState): void => {
    SoundSystem.method_1618(true);
};

// 783 obf: bootstrap.bfl._qog._bbq
ClientScriptOpCode._sound_jingle_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 3;
};

// 783 obf: bootstrap.bfl._qok._bbq
ClientScriptOpCode._sound_speech_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    SoundSystem.method_1625(
        SoundType.field_1482,
        var1,
        var2,
        var4,
        SubBussType.field_1456,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 783 obf: bootstrap.bfl._sjb._bbq
ClientScriptOpCode._sound_distancefocusfilter_setparams.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 5;
    let var1: number | boolean = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    let var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3];
    const var5 = arg0.field_822[arg0.field_823 + 4];
    var1 = var1 !== 0 ? true : false;
    var3 *= 0.01;
    SoundSystem.method_1597(var1, var2, var3, var4, var5);
};
