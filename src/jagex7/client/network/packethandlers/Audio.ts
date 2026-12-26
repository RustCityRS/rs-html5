import type { Packet } from '../../../bytepacking/Packet';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { class_139 } from '../../../unidentified/class_139';

// 789 obf: bootstrap.wq.b
// 789 obf: bootstrap.wq
export class Audio_ {
    // 789 obf: bootstrap.wq.a
    static #field_6727: unknown;

    private constructor() {}

    // 789 obf: bootstrap.wq._bi
    static method_27(arg0: unknown): void {
        Audio_.#field_6727 = arg0;
    }
}

// 789 obf: bootstrap.ia._fgr._bdk
class_139.field_2561.method_2309 = (arg0, arg1): void => {
    let var1 = arg0.method_46();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_46();
    const var4 = arg0.g1();
    const var5 = arg0.method_46();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1385>) &
            typeof SoundSystem.method_1385
    )(SoundType.field_1371, var1, var2, var4, SubBussType.field_1329, SoundShape.field_1166, undefined, null, 0, var5, var3);
};

// 789 obf: bootstrap.ia._fgt._bdk
class_139.field_2562.method_2309 = (arg0, arg1): void => {
    let var1 = arg0.method_46();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_46();
    const var4 = arg0.g1();
    const var5 = arg0.method_46();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1385>) &
            typeof SoundSystem.method_1385
    )(SoundType.field_1371, var1, var2, var4, SubBussType.field_1329, SoundShape.field_1166, undefined, null, 0, var5, var3);
};

// 789 obf: bootstrap.ia._fgu._bdk
class_139.field_2563.method_2309 = (arg0, arg1): void => {
    let var1 = arg0.method_46();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_46();
    const var4 = arg0.g1();

    SoundSystem.method_1385(
        SoundType.field_1371,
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

// 789 obf: bootstrap.ia._fgw._bdk
class_139.field_2564.method_2309 = (arg0, arg1): void => {
    SoundSystem.method_1387(SubBussType.field_1331);
};

// 789 obf: bootstrap.ia._fph._bdk
class_139.field_2685.method_2309 = (arg0, arg1): void => {
    SoundSystem.method_1380(arg0.method_46());
};

// 789 obf: bootstrap.ia._fox._bdk
class_139.field_2677.method_2309 = (arg0, arg1): void => {
    let var1 = arg0.method_46();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_46();
    const var4 = arg0.g1();
    const var5 = arg0.method_46();
    const var6 = arg0.method_46();
    const var7 = (
        SoundSystem.method_1384 as ((
            arg0: number,
            arg1: typeof var1,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: typeof SoundSystem,
            arg6: number,
            arg7: undefined,
            arg8: undefined,
            arg9: number,
            arg10: typeof var5,
            arg11: typeof var6
        ) => ReturnType<typeof SoundSystem.method_1384>) &
            typeof SoundSystem.method_1384
    )(
        SoundType.field_1371,
        var1,
        var2,
        var4,
        SubBussType.field_1329,
        SoundSystem,
        SoundShape.field_1166,
        undefined,
        undefined,
        0,
        var5,
        var6
    );
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1358 as ((
                arg0: typeof var6,
                arg1: typeof var7,
                arg2: number
            ) => ReturnType<typeof SoundSystem.method_1358>) &
                typeof SoundSystem.method_1358
        )(var6, var7, var3);
    }
};

// 789 obf: bootstrap.ia._foz._bdk
class_139.field_2678.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.method_46();
    SoundSystem.method_1359(var1);
};

// 789 obf: bootstrap.ia._fpa._bdk
class_139.field_2679.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.method_46();
    SoundSystem.method_1360(var1);
};

// 789 obf: bootstrap.ia._fpi._bdk
class_139.field_2686.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.method_46();
    SoundSystem.method_1361(var1);
};

// 789 obf: bootstrap.ia._fpb._bdk
class_139.field_2680.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.method_46();
    const var2 = arg0.method_46();
    const var3 = arg0.method_46();

    SoundSystem.addBuss(var1, var2, var3);
};

// 789 obf: bootstrap.ia._fpc._bdk
class_139.field_2681.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.method_46();
    const var2 = arg0.method_46();
    SoundSystem.method_1371(var1, var2);
};

// 789 obf: bootstrap.ia._fgc._bdk
class_139.field_2552.method_2309 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_331();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_321();
    SoundSystem.method_1373(var1);
};

// 789 obf: bootstrap.ia._fow._bdk
class_139.field_2676.method_2309 = (arg0, arg1): void => {
    SoundSystem.method_1378(true);
};

// 789 obf: bootstrap.ia._fgd._bdk
class_139.field_2553.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_350();
    const var2 = arg0.method_322();
    const var3 = arg0.method_321();
    const var4 = arg0.method_323();
    const var5 = arg0.method_349();
    const var6 = var5 >> 28;
    const var7 = (var5 >> 14) & 16383;
    const var8 = var5 & 16383;
    SoundSystem.method_1381(
        var1,
        false,
        var2,
        true,
        var6,
        var7 << (globalThis as typeof globalThis & { WorldScale: { field_103: number } }).WorldScale.field_103,
        var8 << (globalThis as typeof globalThis & { WorldScale: { field_103: number } }).WorldScale.field_103,
        var3 << (globalThis as typeof globalThis & { WorldScale: { field_103: number } }).WorldScale.field_103,
        var4 << (globalThis as typeof globalThis & { WorldScale: { field_103: number } }).WorldScale.field_103
    );
};

// 789 obf: bootstrap.ia._fgf._bdk
class_139.field_2554.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_323();
    let var2 = arg0.method_331();
    if (var2 === 65535) {
        var2 = -1;
    }
    SoundSystem.method_1383(var2);
};

// 789 obf: bootstrap.ia._fni._bdk
class_139.field_2657.method_2309 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_330();
    if (var1 === 65535) {
        var1 = -1;
    }
    SoundSystem.method_1382(var1, 255);
};
