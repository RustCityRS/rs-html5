import type { GameStateManager } from '../../GameStateManager';
import type { ClientWatch } from '../../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.bmi.b
let field_5959: {
    // 854 obf: bootstrap._cld
    method_1704: () => {
        field_1431: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1359: () => void;
        field_1428: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1429: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1430: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    };
    // 854 obf: bootstrap._bi
    field_261: unknown;
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;
    // 854 obf: bootstrap._cou
    field_2904: typeof ClientWatch;
};
// 854 obf: bootstrap.bmi.c
let field_5960: {
    // 854 obf: bootstrap._ebw
    field_1431: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 854 obf: bootstrap._ebz
    method_1359: () => void;
    // 854 obf: bootstrap._ebt
    field_1428: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._ebu
    field_1429: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._ebv
    field_1430: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
};

// 854 obf: bootstrap.bmi.d
// 854 obf: bootstrap.bmi
export class Audio {
    // 854 obf: bootstrap.bmi.a
    static #field_5961: typeof GameStateManager;

    private constructor() {}

    // 854 obf: bootstrap.bmi._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap._cld
            method_1704: () => {
                field_1431: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                method_1359: () => void;
                field_1428: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1429: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1430: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            };
            // 854 obf: bootstrap._bi
            field_261: unknown;
            // 854 obf: bootstrap._coq
            field_2582: typeof MainLogicManager;
            // 854 obf: bootstrap._cou
            field_2904: typeof ClientWatch;
        },
        arg1: typeof GameStateManager
    ): void {
        field_5959 = arg0;
        field_5960 = field_5959.method_1704();
        Audio.#field_5961 = arg1;
    }
}

// 854 obf: bootstrap.zv._srt._bcb
ClientScriptOpCode._random_sound_pitch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    if (var1 > 700 || var2 > 700) {
        arg0.field_2643[arg0.field_2644++] = 256;
    }
    const var3 = (Math.random() * (var2 + var1) - var1 + 800) / 100;
    arg0.field_2643[arg0.field_2644++] = Math.floor(Math.pow(2, var3) + 0.5);
};

// 854 obf: bootstrap.zv._sau._bcb
ClientScriptOpCode._detail_musicvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (var1 != field_5960.field_1431.getValue()) {
        field_5960.field_1431.setValue(field_5959.field_261, field_5959.field_2582.method_2194(), var1);
        field_5960.method_1359();
        field_5959.field_2904.method_2346(false);
    }
};

// 854 obf: bootstrap.zv._sas._bcb
ClientScriptOpCode._detail_soundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (var1 != field_5960.field_1428.getValue()) {
        field_5960.field_1428.setValue(field_5959.field_261, field_5959.field_2582.method_2194(), var1);
        field_5960.method_1359();
        field_5959.field_2904.method_2346(false);
    }
};

// 854 obf: bootstrap.zv._saw._bcb
ClientScriptOpCode._detail_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (var1 != field_5960.field_1429.getValue()) {
        field_5960.field_1429.setValue(field_5959.field_261, field_5959.field_2582.method_2194(), var1);
        field_5960.method_1359();
        field_5959.field_2904.method_2346(false);
    }
};

// 854 obf: bootstrap.zv._sbp._bcb
ClientScriptOpCode._detail_speechvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (var1 != field_5960.field_1430.getValue()) {
        field_5960.field_1430.setValue(field_5959.field_261, field_5959.field_2582.method_2194(), var1);
        field_5960.method_1359();
        field_5959.field_2904.method_2346(false);
    }
};

// 854 obf: bootstrap.zv._rqw._bcb
ClientScriptOpCode._sound_synth.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = 255;
    SoundSystem.method_1439(
        SoundType.field_1457,
        var1,
        var2,
        var4,
        SubBussType.field_1133,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 854 obf: bootstrap.zv._rra._bcb
ClientScriptOpCode._sound_synth_volume.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_2640.execute!(arg0);
};

// 854 obf: bootstrap.zv._rrh._bcb
ClientScriptOpCode._sound_synth_rate.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_2641.execute!(arg0);
};

// 854 obf: bootstrap.zv._rre._bcb
ClientScriptOpCode.field_2640.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    SoundSystem.method_1439(
        SoundType.field_1457,
        var1,
        var2,
        var4,
        SubBussType.field_1133,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 854 obf: bootstrap.zv._rri._bcb
ClientScriptOpCode.field_2641.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 5;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = arg0.field_2643[arg0.field_2644 + 4];
    (
        SoundSystem.method_1439 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1439>) &
            typeof SoundSystem.method_1439
    )(SoundType.field_1457, var1, var2, var4, SubBussType.field_1133, SoundShape.field_1444, undefined, null, 0, var5, var3);
};

// 854 obf: bootstrap.zv._tmo._bcb
ClientScriptOpCode._sound_vorbis_volume_rate_group.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 6;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = arg0.field_2643[arg0.field_2644 + 4];
    const var6 = arg0.field_2643[arg0.field_2644 + 5];
    const var7 = (
        SoundSystem.method_1438 as ((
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
        ) => { method_1025: () => number } | undefined) &
            typeof SoundSystem.method_1438
    )(SoundType.field_1457, var1, var2, var4, SubBussType.field_1133, SoundSystem, SoundShape.field_1444, undefined, undefined, -1, var5);
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1412 as ((arg0: number, arg1: typeof var7, arg2: number) => ReturnType<typeof SoundSystem.method_1412>) &
                typeof SoundSystem.method_1412
        )(var6, var7, var3);
    }
};

// 854 obf: bootstrap.zv._tmm._bcb
ClientScriptOpCode._sound_group_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 1;
    const var1 = arg0.field_2643[arg0.field_2644];
    SoundSystem.method_1413(var1);
};

// 854 obf: bootstrap.zv._tmn._bcb
ClientScriptOpCode._sound_group_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 1;
    const var1 = arg0.field_2643[arg0.field_2644];
    SoundSystem.method_1414(var1);
};

// 854 obf: bootstrap.zv._tmq._bcb
ClientScriptOpCode._sound_mixbuss_add.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    SoundSystem.addBuss(var1, var2, var3);
};

// 854 obf: bootstrap.zv._tms._bcb
ClientScriptOpCode._sound_mixbuss_setlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    SoundSystem.method_1425(var1, var2);
};

// 854 obf: bootstrap.zv._rqx._bcb
ClientScriptOpCode._sound_song.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 1;
    const var1 = arg0.field_2643[arg0.field_2644];
    SoundSystem.method_1427(var1);
};

// 854 obf: bootstrap.zv._rqz._bcb
ClientScriptOpCode._sound_jingle.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    SoundSystem.method_1437(var1);
};

// 854 obf: bootstrap.zv._rrc._bcb
ClientScriptOpCode._sound_song_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 2];
    (SoundSystem.method_1427 as ((arg0: number, arg1: number) => void) & typeof SoundSystem.method_1427)(var1, var2);
};

// 854 obf: bootstrap.zv._tmk._bcb
ClientScriptOpCode._sound_song_stop.execute = (arg0?: ClientScriptState): void => {
    SoundSystem.method_1432(true);
};

// 854 obf: bootstrap.zv._rrd._bcb
ClientScriptOpCode._sound_jingle_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
};

// 854 obf: bootstrap.zv._rrg._bcb
ClientScriptOpCode._sound_speech_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    SoundSystem.method_1439(
        SoundType.field_1457,
        var1,
        var2,
        var4,
        SubBussType.field_1135,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 854 obf: bootstrap.zv._tmt._bcb
ClientScriptOpCode._sound_distancefocusfilter_setparams.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 5;
    let var1: number | boolean = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    let var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    const var5 = arg0.field_2643[arg0.field_2644 + 4];
    var1 = var1 !== 0 ? true : false;
    var3 *= 0.01;
    SoundSystem.method_1411(var1, var2, var3, var4, var5);
};
