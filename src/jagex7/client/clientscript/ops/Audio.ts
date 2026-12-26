import type { GameStateManager } from '../../GameStateManager';
import type { ClientWatch } from '../../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bvv.b
let field_5855: {
    // 780 obf: bootstrap._cjx
    method_2625: () => {
        field_1326: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1323: () => void;
        field_1323: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1324: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1325: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    };
    // 780 obf: bootstrap._bk
    field_266: unknown;
    // 780 obf: bootstrap._cnh
    field_1689: typeof MainLogicManager;
    // 780 obf: bootstrap._cmj
    field_3514: typeof ClientWatch;
};
// 780 obf: bootstrap.bvv.c
let field_5856: {
    // 780 obf: bootstrap._dzu
    field_1326: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 780 obf: bootstrap._dzy
    method_1323: () => void;
    // 780 obf: bootstrap._dzo
    field_1323: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dzq
    field_1324: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dzs
    field_1325: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
};

// 780 obf: bootstrap.bvv.d
// 780 obf: bootstrap.bvv
export class Audio {
    // 780 obf: bootstrap.bvv.a
    static #field_5857: typeof GameStateManager;

    private constructor() {}

    // 780 obf: bootstrap.bvv._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._cjx
            method_2625: () => {
                field_1326: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                method_1323: () => void;
                field_1323: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1324: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1325: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            };
            // 780 obf: bootstrap._bk
            field_266: unknown;
            // 780 obf: bootstrap._cnh
            field_1689: typeof MainLogicManager;
            // 780 obf: bootstrap._cmj
            field_3514: typeof ClientWatch;
        },
        arg1: typeof GameStateManager
    ): void {
        field_5855 = arg0;
        field_5856 = field_5855.method_2625();
        Audio.#field_5857 = arg1;
    }
}

// 780 obf: bootstrap.bfm._ron._bce
ClientScriptOpCode._random_sound_pitch.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    if (var1 > 700 || var2 > 700) {
        arg0.field_1998[arg0.field_1999++] = 256;
    }
    const var3 = (Math.random() * (var2 + var1) - var1 + 800) / 100;
    arg0.field_1998[arg0.field_1999++] = Math.floor(Math.pow(2, var3) + 0.5);
};

// 780 obf: bootstrap.bfm._qwy._bce
ClientScriptOpCode._detail_musicvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (var1 != field_5856.field_1326.getValue()) {
        field_5856.field_1326.setValue(field_5855.field_266, field_5855.field_1689.method_2637(), var1);
        field_5856.method_1323();
        field_5855.field_3514.method_3176(false);
    }
};

// 780 obf: bootstrap.bfm._qwx._bce
ClientScriptOpCode._detail_soundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (var1 != field_5856.field_1323.getValue()) {
        field_5856.field_1323.setValue(field_5855.field_266, field_5855.field_1689.method_2637(), var1);
        field_5856.method_1323();
        field_5855.field_3514.method_3176(false);
    }
};

// 780 obf: bootstrap.bfm._qwz._bce
ClientScriptOpCode._detail_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (var1 != field_5856.field_1324.getValue()) {
        field_5856.field_1324.setValue(field_5855.field_266, field_5855.field_1689.method_2637(), var1);
        field_5856.method_1323();
        field_5855.field_3514.method_3176(false);
    }
};

// 780 obf: bootstrap.bfm._qxu._bce
ClientScriptOpCode._detail_speechvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (var1 != field_5856.field_1325.getValue()) {
        field_5856.field_1325.setValue(field_5855.field_266, field_5855.field_1689.method_2637(), var1);
        field_5856.method_1323();
        field_5855.field_3514.method_3176(false);
    }
};

// 780 obf: bootstrap.bfm._qoe._bce
ClientScriptOpCode.field_1884.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = 255;
    SoundSystem.method_1390(SoundType.field_1178, var1, var2, var3, SubBussType.field_1268);
};

// 780 obf: bootstrap.bfm._qoi._bce
ClientScriptOpCode._sound_synth_volume.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_1885.execute!(arg0);
};

// 780 obf: bootstrap.bfm._qoo._bce
ClientScriptOpCode._sound_synth_rate.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_1887.execute!(arg0);
};

// 780 obf: bootstrap.bfm._qom._bce
ClientScriptOpCode.field_1885.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 3];
    SoundSystem.method_1390(SoundType.field_1178, var1, var2, var3, SubBussType.field_1268);
};

// 780 obf: bootstrap.bfm._qoq._bce
ClientScriptOpCode.field_1887.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 5;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 3];
    const var4 = arg0.field_1998[arg0.field_1999 + 4];
    (
        SoundSystem.method_1390 as ((
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: undefined,
            arg7: null,
            arg8: number,
            arg9: number
        ) => ReturnType<typeof SoundSystem.method_1390>) &
            typeof SoundSystem.method_1390
    )(SoundType.field_1178, var1, var2, var3, SubBussType.field_1268, SoundShape.field_1373, undefined, null, 0, var4);
};

// 780 obf: bootstrap.bfm._sip._bce
ClientScriptOpCode.field_1993.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 6;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 3];
    const var4 = arg0.field_1998[arg0.field_1999 + 4];
    const var5 = arg0.field_1998[arg0.field_1999 + 5];
    (
        SoundSystem.method_1389 as ((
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
        ) => { method_1183: () => number } | undefined) &
            typeof SoundSystem.method_1389
    )(
        SoundType.field_1178,
        var1,
        var2,
        var3,
        SubBussType.field_1268,
        SoundSystem,
        SoundShape.field_1373,
        undefined,
        undefined,
        -1,
        var4,
        var5
    );
};

// 780 obf: bootstrap.bfm._sik._bce
ClientScriptOpCode._sound_group_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 1;
    const var1 = arg0.field_1998[arg0.field_1999];
    SoundSystem.method_1364(var1);
};

// 780 obf: bootstrap.bfm._sim._bce
ClientScriptOpCode._sound_group_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 1;
    const var1 = arg0.field_1998[arg0.field_1999];
    SoundSystem.method_1365(var1);
};

// 780 obf: bootstrap.bfm._sir._bce
ClientScriptOpCode._sound_mixbuss_add.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    SoundSystem.addBuss(var1, var2, var3);
};

// 780 obf: bootstrap.bfm._sis._bce
ClientScriptOpCode._sound_mixbuss_setlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    SoundSystem.method_1376(var1, var2);
};

// 780 obf: bootstrap.bfm._qof._bce
ClientScriptOpCode._sound_song.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 1;
    const var1 = arg0.field_1998[arg0.field_1999];
    SoundSystem.method_1378(var1);
};

// 780 obf: bootstrap.bfm._qog._bce
ClientScriptOpCode._sound_jingle.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    SoundSystem.method_1388(var1);
};

// 780 obf: bootstrap.bfm._qoj._bce
ClientScriptOpCode._sound_song_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 2];
    (SoundSystem.method_1378 as ((arg0: number, arg1: number) => void) & typeof SoundSystem.method_1378)(var1, var2);
};

// 780 obf: bootstrap.bfm._sii._bce
ClientScriptOpCode._sound_song_stop.execute = (arg0?: ClientScriptState): void => {
    SoundSystem.method_1383(true);
};

// 780 obf: bootstrap.bfm._qok._bce
ClientScriptOpCode._sound_jingle_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 3;
};

// 780 obf: bootstrap.bfm._qon._bce
ClientScriptOpCode.field_1886.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    SoundSystem.method_1390(SoundType.field_1178, var1, var2, var4, SubBussType.field_1270);
};

// 780 obf: bootstrap.bfm._siu._bce
ClientScriptOpCode._sound_distancefocusfilter_setparams.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 5;
    let var1: number | boolean = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    let var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3];
    const var5 = arg0.field_1998[arg0.field_1999 + 4];
    var1 = var1 !== 0 ? true : false;
    var3 *= 0.01;
    SoundSystem.method_1362(var1, var2, var3, var4, var5);
};
