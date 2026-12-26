import type { GameStateManager } from '../../GameStateManager';
import type { ClientWatch } from '../../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.byr.c
let field_6478: {
    // 789 obf: bootstrap._cki
    method_2233: () => {
        field_1133: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1054: () => void;
        field_1130: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1131: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1132: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    };
    // 789 obf: bootstrap._bj
    field_259: unknown;
    // 789 obf: bootstrap._cnp
    field_1706: typeof MainLogicManager;
    // 789 obf: bootstrap._cns
    field_2512: typeof ClientWatch;
};
// 789 obf: bootstrap.byr.b
let field_6479: {
    // 789 obf: bootstrap._ebt
    field_1133: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 789 obf: bootstrap._ebw
    method_1054: () => void;
    // 789 obf: bootstrap._ebo
    field_1130: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._ebq
    field_1131: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._ebs
    field_1132: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
};

// 789 obf: bootstrap.byr.d
// 789 obf: bootstrap.byr
export class Audio {
    // 789 obf: bootstrap.byr.a
    static #field_6480: typeof GameStateManager;

    private constructor() {}

    // 789 obf: bootstrap.byr._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap._cki
            method_2233: () => {
                field_1133: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                method_1054: () => void;
                field_1130: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1131: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1132: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            };
            // 789 obf: bootstrap._bj
            field_259: unknown;
            // 789 obf: bootstrap._cnp
            field_1706: typeof MainLogicManager;
            // 789 obf: bootstrap._cns
            field_2512: typeof ClientWatch;
        },
        arg1: typeof GameStateManager
    ): void {
        field_6478 = arg0;
        field_6479 = field_6478.method_2233();
        Audio.#field_6480 = arg1;
    }
}

// 789 obf: bootstrap.ww._rxp._bbn
ClientScriptOpCode._random_sound_pitch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    if (var1 > 700 || var2 > 700) {
        arg0.field_2153[arg0.field_2154++] = 256;
    }
    const var3 = (Math.random() * (var2 + var1) - var1 + 800) / 100;
    arg0.field_2153[arg0.field_2154++] = Math.floor(Math.pow(2, var3) + 0.5);
};

// 789 obf: bootstrap.ww._rfy._bbn
ClientScriptOpCode._detail_musicvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (var1 != field_6479.field_1133.getValue()) {
        field_6479.field_1133.setValue(field_6478.field_259, field_6478.field_1706.method_1998(), var1);
        field_6479.method_1054();
        field_6478.field_2512.method_2232(false);
    }
};

// 789 obf: bootstrap.ww._rfx._bbn
ClientScriptOpCode._detail_soundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (var1 != field_6479.field_1130.getValue()) {
        field_6479.field_1130.setValue(field_6478.field_259, field_6478.field_1706.method_1998(), var1);
        field_6479.method_1054();
        field_6478.field_2512.method_2232(false);
    }
};

// 789 obf: bootstrap.ww._rfz._bbn
ClientScriptOpCode._detail_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (var1 != field_6479.field_1131.getValue()) {
        field_6479.field_1131.setValue(field_6478.field_259, field_6478.field_1706.method_1998(), var1);
        field_6479.method_1054();
        field_6478.field_2512.method_2232(false);
    }
};

// 789 obf: bootstrap.ww._rgt._bbn
ClientScriptOpCode._detail_speechvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (var1 != field_6479.field_1132.getValue()) {
        field_6479.field_1132.setValue(field_6478.field_259, field_6478.field_1706.method_1998(), var1);
        field_6479.method_1054();
        field_6478.field_2512.method_2232(false);
    }
};

// 789 obf: bootstrap.ww._qwk._bbn
ClientScriptOpCode._sound_synth.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = 255;
    SoundSystem.method_1385(
        SoundType.field_1370,
        var1,
        var2,
        var4,
        SubBussType.field_1329,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 789 obf: bootstrap.ww._qwp._bbn
ClientScriptOpCode._sound_synth_volume.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_2057.execute!(arg0);
};

// 789 obf: bootstrap.ww._qwz._bbn
ClientScriptOpCode._sound_synth_rate.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_2058.execute!(arg0);
};

// 789 obf: bootstrap.ww._qwv._bbn
ClientScriptOpCode.field_2057.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    SoundSystem.method_1385(
        SoundType.field_1370,
        var1,
        var2,
        var4,
        SubBussType.field_1329,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 789 obf: bootstrap.ww._qxa._bbn
ClientScriptOpCode.field_2058.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 5;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = arg0.field_2153[arg0.field_2154 + 4];
    (
        SoundSystem.method_1385 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1385>) &
            typeof SoundSystem.method_1385
    )(SoundType.field_1370, var1, var2, var4, SubBussType.field_1329, SoundShape.field_1166, undefined, null, 0, var5, var3);
};

// 789 obf: bootstrap.ww._sso._bbn
ClientScriptOpCode.field_2145.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 6;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = arg0.field_2153[arg0.field_2154 + 4];
    const var6 = arg0.field_2153[arg0.field_2154 + 5];
    const var7 = (
        SoundSystem.method_1384 as ((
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
        ) => { method_1206: () => number } | undefined) &
            typeof SoundSystem.method_1384
    )(SoundType.field_1370, var1, var2, var4, SubBussType.field_1329, SoundSystem, SoundShape.field_1166, undefined, undefined, -1, var5);
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1358 as ((arg0: number, arg1: typeof var7, arg2: number) => ReturnType<typeof SoundSystem.method_1358>) &
                typeof SoundSystem.method_1358
        )(var6, var7, var3);
    }
};

// 789 obf: bootstrap.ww._ssj._bbn
ClientScriptOpCode._sound_group_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 1;
    const var1 = arg0.field_2153[arg0.field_2154];
    SoundSystem.method_1359(var1);
};

// 789 obf: bootstrap.ww._ssn._bbn
ClientScriptOpCode._sound_group_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 1;
    const var1 = arg0.field_2153[arg0.field_2154];
    SoundSystem.method_1360(var1);
};

// 789 obf: bootstrap.ww._ssq._bbn
ClientScriptOpCode._sound_mixbuss_add.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    SoundSystem.addBuss(var1, var2, var3);
};

// 789 obf: bootstrap.ww._sss._bbn
ClientScriptOpCode._sound_mixbuss_setlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    SoundSystem.method_1371(var1, var2);
};

// 789 obf: bootstrap.ww._qwl._bbn
ClientScriptOpCode._sound_song.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 1;
    const var1 = arg0.field_2153[arg0.field_2154];
    SoundSystem.method_1373(var1);
};

// 789 obf: bootstrap.ww._qwn._bbn
ClientScriptOpCode._sound_jingle.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    SoundSystem.method_1383(var1);
};

// 789 obf: bootstrap.ww._qwr._bbn
ClientScriptOpCode._sound_song_volume.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: boolean[];
    }
): void => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 2];
    SoundSystem.method_1373(var1, var2);
};

// 789 obf: bootstrap.ww._ssi._bbn
ClientScriptOpCode._sound_song_stop.execute = (arg0?: ClientScriptState): void => {
    SoundSystem.method_1378(true);
};

// 789 obf: bootstrap.ww._qwt._bbn
ClientScriptOpCode._sound_jingle_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 3;
};

// 789 obf: bootstrap.ww._qwx._bbn
ClientScriptOpCode._sound_speech_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    SoundSystem.method_1385(
        SoundType.field_1370,
        var1,
        var2,
        var4,
        SubBussType.field_1331,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 789 obf: bootstrap.ww._ssu._bbn
ClientScriptOpCode._sound_distancefocusfilter_setparams.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 5;
    let var1: number | boolean = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    let var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3];
    const var5 = arg0.field_2153[arg0.field_2154 + 4];
    var1 = var1 !== 0 ? true : false;
    var3 *= 0.01;
    SoundSystem.method_1357(var1, var2, var3, var4, var5);
};
