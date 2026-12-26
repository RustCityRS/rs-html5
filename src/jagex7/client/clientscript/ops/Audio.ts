import type { GameStateManager } from '../../GameStateManager';
import type { ClientWatch } from '../../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.bsh.a
let field_6543: {
    // 831 obf: bootstrap._clk
    method_2743: () => {
        field_1901: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1428: () => void;
        field_1898: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1899: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1900: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    };
    // 831 obf: bootstrap._bh
    field_936: unknown;
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;
    // 831 obf: bootstrap._cpb
    field_3196: typeof ClientWatch;
};
// 831 obf: bootstrap.bsh.b
let field_6544: {
    // 831 obf: bootstrap._eer
    field_1901: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 831 obf: bootstrap._eeu
    method_1428: () => void;
    // 831 obf: bootstrap._eem
    field_1898: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._eeo
    field_1899: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._eep
    field_1900: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
};

// 831 obf: bootstrap.bsh.c
// 831 obf: bootstrap.bsh
export class Audio_ {
    // 831 obf: bootstrap.bsh.e
    static #field_6545: typeof GameStateManager;

    private constructor() {}

    // 831 obf: bootstrap.bsh._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap._clk
            method_2743: () => {
                field_1901: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                method_1428: () => void;
                field_1898: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1899: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
                field_1900: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            };
            // 831 obf: bootstrap._bh
            field_936: unknown;
            // 831 obf: bootstrap._coy
            field_2255: typeof MainLogicManager;
            // 831 obf: bootstrap._cpb
            field_3196: typeof ClientWatch;
        },
        arg1: typeof GameStateManager
    ): void {
        field_6543 = arg0;
        field_6544 = field_6543.method_2743();
        Audio_.#field_6545 = arg1;
    }
}

// 831 obf: bootstrap.re._sqy._bcq
ClientScriptOpCode._random_sound_pitch.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    if (var1 > 700 || var2 > 700) {
        arg0.field_639[arg0.field_640++] = 256;
    }
    const var3 = (Math.random() * (var2 + var1) - var1 + 800) / 100;
    arg0.field_639[arg0.field_640++] = Math.floor(Math.pow(2, var3) + 0.5);
};

// 831 obf: bootstrap.re._rzk._bcq
ClientScriptOpCode._detail_musicvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (var1 != field_6544.field_1901.getValue()) {
        field_6544.field_1901.setValue(field_6543.field_936, field_6543.field_2255.method_2744(), var1);
        field_6544.method_1428();
        field_6543.field_3196.method_2746(false);
    }
};

// 831 obf: bootstrap.re._rzi._bcq
ClientScriptOpCode._detail_soundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (var1 != field_6544.field_1898.getValue()) {
        field_6544.field_1898.setValue(field_6543.field_936, field_6543.field_2255.method_2744(), var1);
        field_6544.method_1428();
        field_6543.field_3196.method_2746(false);
    }
};

// 831 obf: bootstrap.re._rzl._bcq
ClientScriptOpCode._detail_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (var1 != field_6544.field_1899.getValue()) {
        field_6544.field_1899.setValue(field_6543.field_936, field_6543.field_2255.method_2744(), var1);
        field_6544.method_1428();
        field_6543.field_3196.method_2746(false);
    }
};

// 831 obf: bootstrap.re._sag._bcq
ClientScriptOpCode._detail_speechvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (var1 != field_6544.field_1900.getValue()) {
        field_6544.field_1900.setValue(field_6543.field_936, field_6543.field_2255.method_2744(), var1);
        field_6544.method_1428();
        field_6543.field_3196.method_2746(false);
    }
};

// 831 obf: bootstrap.re._rpg._bcq
ClientScriptOpCode._sound_synth.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = 255;
    SoundSystem.method_1479(
        SoundType.field_1700,
        var1,
        var2,
        var4,
        SubBussType.field_1909,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 831 obf: bootstrap.re._rpm._bcq
ClientScriptOpCode._sound_synth_volume.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_577.execute!(arg0);
};

// 831 obf: bootstrap.re._rpt._bcq
ClientScriptOpCode._sound_synth_rate.execute = (arg0: ClientScriptState): void => {
    ClientScriptOpCode.field_578.execute!(arg0);
};

// 831 obf: bootstrap.re._rpr._bcq
ClientScriptOpCode.field_577.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    SoundSystem.method_1479(
        SoundType.field_1700,
        var1,
        var2,
        var4,
        SubBussType.field_1909,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 831 obf: bootstrap.re._rpu._bcq
ClientScriptOpCode.field_578.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 5;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = arg0.field_639[arg0.field_640 + 4];
    (
        SoundSystem.method_1479 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1479>) &
            typeof SoundSystem.method_1479
    )(SoundType.field_1700, var1, var2, var4, SubBussType.field_1909, SoundShape.field_1855, undefined, null, 0, var5, var3);
};

// 831 obf: bootstrap.re._tlj._bcq
ClientScriptOpCode._sound_vorbis_volume_rate_group.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 6;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = arg0.field_639[arg0.field_640 + 4];
    const var6 = arg0.field_639[arg0.field_640 + 5];
    const var7 = (
        SoundSystem.method_1478 as ((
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
        ) => { method_1210: () => number } | undefined) &
            typeof SoundSystem.method_1478
    )(SoundType.field_1700, var1, var2, var4, SubBussType.field_1909, SoundSystem, SoundShape.field_1855, undefined, undefined, -1, var5);
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1452 as ((arg0: number, arg1: typeof var7, arg2: number) => ReturnType<typeof SoundSystem.method_1452>) &
                typeof SoundSystem.method_1452
        )(var6, var7, var3);
    }
};

// 831 obf: bootstrap.re._tlg._bcq
ClientScriptOpCode._sound_group_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 1;
    const var1 = arg0.field_639[arg0.field_640];
    SoundSystem.method_1453(var1);
};

// 831 obf: bootstrap.re._tlh._bcq
ClientScriptOpCode._sound_group_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 1;
    const var1 = arg0.field_639[arg0.field_640];
    SoundSystem.method_1454(var1);
};

// 831 obf: bootstrap.re._tll._bcq
ClientScriptOpCode._sound_mixbuss_add.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    SoundSystem.addBuss(var1, var2, var3);
};

// 831 obf: bootstrap.re._tlm._bcq
ClientScriptOpCode._sound_mixbuss_setlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    SoundSystem.method_1465(var1, var2);
};

// 831 obf: bootstrap.re._rpi._bcq
ClientScriptOpCode._sound_song.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 1;
    const var1 = arg0.field_639[arg0.field_640];
    SoundSystem.method_1467(var1);
};

// 831 obf: bootstrap.re._rpk._bcq
ClientScriptOpCode._sound_jingle.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    SoundSystem.method_1477(var1);
};

// 831 obf: bootstrap.re._rpo._bcq
ClientScriptOpCode._sound_song_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 2];
    (SoundSystem.method_1467 as ((arg0: number, arg1: number) => void) & typeof SoundSystem.method_1467)(var1, var2);
};

// 831 obf: bootstrap.re._tlf._bcq
ClientScriptOpCode._sound_song_stop.execute = (arg0?: ClientScriptState): void => {
    SoundSystem.method_1472(true);
};

// 831 obf: bootstrap.re._rpq._bcq
ClientScriptOpCode._sound_jingle_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
};

// 831 obf: bootstrap.re._rps._bcq
ClientScriptOpCode._sound_speech_volume.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    SoundSystem.method_1479(
        SoundType.field_1700,
        var1,
        var2,
        var4,
        SubBussType.field_1911,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        var3
    );
};

// 831 obf: bootstrap.re._tln._bcq
ClientScriptOpCode._sound_distancefocusfilter_setparams.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 5;
    let var1: number | boolean = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    let var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    const var5 = arg0.field_639[arg0.field_640 + 4];
    var1 = var1 !== 0 ? true : false;
    var3 *= 0.01;
    SoundSystem.method_1451(var1, var2, var3, var4, var5);
};
