import type { Packet } from '../../../bytepacking/Packet';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { class_50 } from '../../../unidentified/class_50';

// 780 obf: bootstrap.buo.b
// 780 obf: bootstrap.buo
export class Audio_ {
    // 780 obf: bootstrap.buo.a
    static #field_6101: unknown;

    private constructor() {}

    // 780 obf: bootstrap.buo._bi
    static method_7(arg0: unknown): void {
        Audio_.#field_6101 = arg0;
    }
}

// 780 obf: bootstrap.blh._fes._beb
class_50.field_1560.method_1526 = (arg0, arg1): void => {
    let var1 = arg0.method_69();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_69();
    const var4 = arg0.g1();
    const var5 = arg0.method_69();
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
            arg9: typeof var5
        ) => ReturnType<typeof SoundSystem.method_1390>) &
            typeof SoundSystem.method_1390
    )(SoundType.field_1179, var1, var2, var4, SubBussType.field_1268, SoundShape.field_1373, undefined, null, 0, var5);
};

// 780 obf: bootstrap.blh._fet._beb
class_50.field_1561.method_1526 = (arg0, arg1): void => {
    let var1 = arg0.method_69();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_69();
    const var4 = arg0.g1();
    const var5 = arg0.method_69();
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
            arg9: typeof var5
        ) => ReturnType<typeof SoundSystem.method_1390>) &
            typeof SoundSystem.method_1390
    )(SoundType.field_1179, var1, var2, var4, SubBussType.field_1268, SoundShape.field_1373, undefined, null, 0, var5);
};

// 780 obf: bootstrap.blh._feu._beb
class_50.field_1562.method_1526 = (arg0, arg1): void => {
    let var1 = arg0.method_69();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_69();
    const var4 = arg0.g1();
    SoundSystem.method_1390(SoundType.field_1179, var1, var2, var4, SubBussType.field_1270);
};

// 780 obf: bootstrap.blh._fev._beb
class_50.field_1563.method_1526 = (arg0, arg1): void => {
    SoundSystem.method_1392(SubBussType.field_1270);
};

// 780 obf: bootstrap.blh._fmu._beb
class_50.field_1687.method_1526 = (arg0, arg1): void => {
    SoundSystem.method_1385(arg0.method_69());
};

// 780 obf: bootstrap.blh._fmj._beb
class_50.field_1679.method_1526 = (arg0, arg1): void => {
    let var1 = arg0.method_69();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_69();
    const var4 = arg0.g1();
    const var5 = arg0.method_69();
    const var6 = arg0.method_69();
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
            arg10: typeof var5,
            arg11: typeof var6
        ) => { method_1183: () => number } | undefined) &
            typeof SoundSystem.method_1389
    )(
        SoundType.field_1179,
        var1,
        var2,
        var4,
        SubBussType.field_1268,
        SoundSystem,
        SoundShape.field_1373,
        undefined,
        undefined,
        0,
        var5,
        var6
    );
};

// 780 obf: bootstrap.blh._fml._beb
class_50.field_1680.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.method_69();
    SoundSystem.method_1364(var1);
};

// 780 obf: bootstrap.blh._fmm._beb
class_50.field_1681.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.method_69();
    SoundSystem.method_1365(var1);
};

// 780 obf: bootstrap.blh._fmw._beb
class_50.field_1688.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.method_69();
    SoundSystem.method_1366(var1);
};

// 780 obf: bootstrap.blh._fmn._beb
class_50.field_1682.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.method_69();
    const var2 = arg0.method_69();
    const var3 = arg0.method_69();

    SoundSystem.addBuss(var1, var2, var3);
};

// 780 obf: bootstrap.blh._fmo._beb
class_50.field_1683.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.method_69();
    const var2 = arg0.method_69();
    SoundSystem.method_1376(var1, var2);
};

// 780 obf: bootstrap.blh._fef._beb
class_50.field_1550.method_1526 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_342();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_331();
    SoundSystem.method_1378(var1);
};

// 780 obf: bootstrap.blh._fmh._beb
class_50.field_1678.method_1526 = (arg0, arg1): void => {
    SoundSystem.method_1383(true);
};

// 780 obf: bootstrap.blh._feh._beb
class_50.field_1551.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_332();
    const var2 = arg0.method_359();
    const var3 = arg0.g4();
    const var4 = arg0.g1();
    const var5 = arg0.method_332();
    const var6 = var2 >> 28;
    const var7 = (var2 >> 14) & 16383;
    const var8 = var2 & 16383;
    SoundSystem.method_1386(
        var3,
        false,
        var5,
        true,
        var6,
        var7 << (globalThis as typeof globalThis & { WorldScale: { field_939: number } }).WorldScale.field_939,
        var8 << (globalThis as typeof globalThis & { WorldScale: { field_939: number } }).WorldScale.field_939,
        var4 << (globalThis as typeof globalThis & { WorldScale: { field_939: number } }).WorldScale.field_939,
        var1 << (globalThis as typeof globalThis & { WorldScale: { field_939: number } }).WorldScale.field_939
    );
};

// 780 obf: bootstrap.blh._fei._beb
class_50.field_1552.method_1526 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_341();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_331();
    SoundSystem.method_1388(var1);
};

// 780 obf: bootstrap.blh._fky._beb
class_50.field_1657.method_1526 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_342();
    if (var1 === 65535) {
        var1 = -1;
    }
    SoundSystem.method_1387(var1, 255);
};
