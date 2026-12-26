import type { GameStateManager } from '../../GameStateManager';
import type { ClientWatch } from '../../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.bxr.a
let field_5833: {
    // 822 obf: bootstrap._ckr
    method_2034: () => {
        field_1049: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1034: () => void;
        field_1046: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1047: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1048: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    };
    // 822 obf: bootstrap._bi
    field_236: unknown;
    // 822 obf: bootstrap._coc
    field_1653: typeof MainLogicManager;
    // 822 obf: bootstrap._cog
    field_2876: typeof ClientWatch;
};
// 822 obf: bootstrap.bxr.b
let field_5834: {
    // 822 obf: bootstrap._eek
    field_1049: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 822 obf: bootstrap._eem
    method_1034: () => void;
    // 822 obf: bootstrap._eeg
    field_1046: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._eei
    field_1047: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._eej
    field_1048: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
};

// 822 obf: bootstrap.bxr.d
// 822 obf: bootstrap.bxr
export class Audio {
    // 822 obf: bootstrap.bxr.c
    static #field_5835: typeof GameStateManager;

    private constructor() {}

    // 822 obf: bootstrap.bxr._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap._ckr
            method_2034: () => {
                field_1049: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                method_1034: () => void;
                field_1046: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1047: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1048: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            };
            // 822 obf: bootstrap._bi
            field_236: unknown;
            // 822 obf: bootstrap._coc
            field_1653: typeof MainLogicManager;
            // 822 obf: bootstrap._cog
            field_2876: typeof ClientWatch;
        },
        arg1: typeof GameStateManager
    ): void {
        field_5833 = arg0;
        field_5834 = field_5833.method_2034();
        Audio.#field_5835 = arg1;
    }
}

// 822 obf: bootstrap.wt._shp._bcg
ClientScriptOpCode._random_sound_pitch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    if (var1 > 700 || var2 > 700) {
        arg0.field_2679[arg0.field_2680++] = 256;
    }
    const var3 = (Math.random() * (var2 + var1) - var1 + 800) / 100;
    arg0.field_2679[arg0.field_2680++] = Math.floor(Math.pow(2, var3) + 0.5);
};

// 822 obf: bootstrap.wt._rqh._bcg
ClientScriptOpCode._detail_musicvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (var1 != field_5834.field_1049.getValue()) {
        field_5834.field_1049.setValue(field_5833.field_236, field_5833.field_1653.method_2354(), var1);
        field_5834.method_1034();
        field_5833.field_2876.method_2355(false);
    }
};

// 822 obf: bootstrap.wt._rqf._bcg
ClientScriptOpCode._detail_soundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (var1 != field_5834.field_1046.getValue()) {
        field_5834.field_1046.setValue(field_5833.field_236, field_5833.field_1653.method_2354(), var1);
        field_5834.method_1034();
        field_5833.field_2876.method_2355(false);
    }
};

// 822 obf: bootstrap.wt._rqj._bcg
ClientScriptOpCode._detail_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (var1 != field_5834.field_1047.getValue()) {
        field_5834.field_1047.setValue(field_5833.field_236, field_5833.field_1653.method_2354(), var1);
        field_5834.method_1034();
        field_5833.field_2876.method_2355(false);
    }
};

// 822 obf: bootstrap.wt._rrd._bcg
ClientScriptOpCode._detail_speechvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (var1 != field_5834.field_1048.getValue()) {
        field_5834.field_1048.setValue(field_5833.field_236, field_5833.field_1653.method_2354(), var1);
        field_5834.method_1034();
        field_5833.field_2876.method_2355(false);
    }
};

// 822 obf: bootstrap.wt._rgn._bcg
ClientScriptOpCode._sound_synth.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = 255;
    SoundSystem.method_1499(
        SoundType.field_1455,
        var1,
        var2,
        var4,
        SubBussType.field_1438,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 822 obf: bootstrap.wt._rgs._bcg
ClientScriptOpCode._sound_synth_volume.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_2610.execute!(arg0);
};

// 822 obf: bootstrap.wt._rgy._bcg
ClientScriptOpCode._sound_synth_rate.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_2611.execute!(arg0);
};

// 822 obf: bootstrap.wt._rgv._bcg
ClientScriptOpCode.field_2610.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    SoundSystem.method_1499(
        SoundType.field_1455,
        var1,
        var2,
        var4,
        SubBussType.field_1438,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 822 obf: bootstrap.wt._rha._bcg
ClientScriptOpCode.field_2611.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 5;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = arg0.field_2679[arg0.field_2680 + 4];
    (
        SoundSystem.method_1499 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1499>) &
            typeof SoundSystem.method_1499
    )(SoundType.field_1455, var1, var2, var4, SubBussType.field_1438, SoundShape.field_1431, undefined, null, 0, var5, var3);
};

// 822 obf: bootstrap.wt._tcc._bcg
ClientScriptOpCode._sound_vorbis_volume_rate_group.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 6;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = arg0.field_2679[arg0.field_2680 + 4];
    const var6 = arg0.field_2679[arg0.field_2680 + 5];
    const var7 = (
        SoundSystem.method_1498 as ((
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
        ) => { method_1294: () => number } | undefined) &
            typeof SoundSystem.method_1498
    )(SoundType.field_1455, var1, var2, var4, SubBussType.field_1438, SoundSystem, SoundShape.field_1431, undefined, undefined, -1, var5);
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1472 as ((arg0: number, arg1: typeof var7, arg2: number) => ReturnType<typeof SoundSystem.method_1472>) &
                typeof SoundSystem.method_1472
        )(var6, var7, var3);
    }
};

// 822 obf: bootstrap.wt._tby._bcg
ClientScriptOpCode._sound_group_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 1;
    const var1 = arg0.field_2679[arg0.field_2680];
    SoundSystem.method_1473(var1);
};

// 822 obf: bootstrap.wt._tca._bcg
ClientScriptOpCode._sound_group_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 1;
    const var1 = arg0.field_2679[arg0.field_2680];
    SoundSystem.method_1474(var1);
};

// 822 obf: bootstrap.wt._tcd._bcg
ClientScriptOpCode._sound_mixbuss_add.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    SoundSystem.addBuss(var1, var2, var3);
};

// 822 obf: bootstrap.wt._tcf._bcg
ClientScriptOpCode._sound_mixbuss_setlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    SoundSystem.method_1485(var1, var2);
};

// 822 obf: bootstrap.wt._rgo._bcg
ClientScriptOpCode._sound_song.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 1;
    const var1 = arg0.field_2679[arg0.field_2680];
    SoundSystem.method_1487(var1);
};

// 822 obf: bootstrap.wt._rgq._bcg
ClientScriptOpCode._sound_jingle.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    SoundSystem.method_1497(var1);
};

// 822 obf: bootstrap.wt._rgt._bcg
ClientScriptOpCode._sound_song_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 2];
    (SoundSystem.method_1487 as ((arg0: number, arg1: number) => void) & typeof SoundSystem.method_1487)(var1, var2);
};

// 822 obf: bootstrap.wt._tbw._bcg
ClientScriptOpCode._sound_song_stop.execute = (arg0?: ClientScriptState): void => {
    SoundSystem.method_1492(true);
};

// 822 obf: bootstrap.wt._rgu._bcg
ClientScriptOpCode._sound_jingle_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
};

// 822 obf: bootstrap.wt._rgw._bcg
ClientScriptOpCode._sound_speech_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    SoundSystem.method_1499(
        SoundType.field_1455,
        var1,
        var2,
        var4,
        SubBussType.field_1440,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 822 obf: bootstrap.wt._tcg._bcg
ClientScriptOpCode._sound_distancefocusfilter_setparams.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 5;
    let var1: number | boolean = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    let var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    const var5 = arg0.field_2679[arg0.field_2680 + 4];
    var1 = var1 !== 0 ? true : false;
    var3 *= 0.01;
    SoundSystem.method_1471(var1, var2, var3, var4, var5);
};
