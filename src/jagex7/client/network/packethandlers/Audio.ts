import type { Packet } from '../../../bytepacking/Packet';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { class_110 } from '../../../unidentified/class_110';

// 783 obf: bootstrap.bdi.b
// 783 obf: bootstrap.bdi
export class Audio_ {
    // 783 obf: bootstrap.bdi.a
    static #field_6479: unknown;

    private constructor() {}

    // 783 obf: bootstrap.bdi._bg
    static method_1(arg0: unknown): void {
        Audio_.#field_6479 = arg0;
    }
}

// 783 obf: bootstrap.gn._fey._bdr
class_110.field_2092.method_1925 = (arg0, arg1): void => {
    let var1 = arg0.method_171();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_171();
    const var4 = arg0.g1();
    const var5 = arg0.method_171();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1625>) &
            typeof SoundSystem.method_1625
    )(SoundType.field_1483, var1, var2, var4, SubBussType.field_1454, SoundShape.field_1564, undefined, null, 0, var5, var3);
};

// 783 obf: bootstrap.gn._fez._bdr
class_110.field_2093.method_1925 = (arg0, arg1): void => {
    let var1 = arg0.method_171();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_171();
    const var4 = arg0.g1();
    const var5 = arg0.method_171();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1625>) &
            typeof SoundSystem.method_1625
    )(SoundType.field_1483, var1, var2, var4, SubBussType.field_1454, SoundShape.field_1564, undefined, null, 0, var5, var3);
};

// 783 obf: bootstrap.gn._ffb._bdr
class_110.field_2094.method_1925 = (arg0, arg1): void => {
    let var1 = arg0.method_171();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_171();
    const var4 = arg0.g1();

    SoundSystem.method_1625(
        SoundType.field_1483,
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

// 783 obf: bootstrap.gn._ffc._bdr
class_110.field_2095.method_1925 = (arg0, arg1): void => {
    SoundSystem.method_1627(SubBussType.field_1456);
};

// 783 obf: bootstrap.gn._fmq._bdr
class_110.field_2233.method_1925 = (arg0, arg1): void => {
    SoundSystem.method_1620(arg0.method_171());
};

// 783 obf: bootstrap.gn._fmf._bdr
class_110.field_2225.method_1925 = (arg0, arg1): void => {
    let var1 = arg0.method_171();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_171();
    const var4 = arg0.g1();
    const var5 = arg0.method_171();
    const var6 = arg0.method_171();
    const var7 = (
        SoundSystem.method_1624 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1624>) &
            typeof SoundSystem.method_1624
    )(
        SoundType.field_1483,
        var1,
        var2,
        var4,
        SubBussType.field_1454,
        SoundSystem,
        SoundShape.field_1564,
        undefined,
        undefined,
        0,
        var5,
        var6
    );
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1598 as ((
                arg0: typeof var6,
                arg1: typeof var7,
                arg2: number
            ) => ReturnType<typeof SoundSystem.method_1598>) &
                typeof SoundSystem.method_1598
        )(var6, var7, var3);
    }
};

// 783 obf: bootstrap.gn._fmh._bdr
class_110.field_2226.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.method_171();
    SoundSystem.method_1599(var1);
};

// 783 obf: bootstrap.gn._fmj._bdr
class_110.field_2227.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.method_171();
    SoundSystem.method_1600(var1);
};

// 783 obf: bootstrap.gn._fms._bdr
class_110.field_2234.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.method_171();
    SoundSystem.method_1601(var1);
};

// 783 obf: bootstrap.gn._fmk._bdr
class_110.field_2228.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.method_171();
    const var2 = arg0.method_171();
    const var3 = arg0.method_171();

    SoundSystem.addBuss(var1, var2, var3);
};

// 783 obf: bootstrap.gn._fml._bdr
class_110.field_2229.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.method_171();
    const var2 = arg0.method_171();
    SoundSystem.method_1611(var1, var2);
};

// 783 obf: bootstrap.gn._fej._bdr
class_110.field_2082.method_1925 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_508();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_498();
    SoundSystem.method_1613(var1);
};

// 783 obf: bootstrap.gn._fme._bdr
class_110.field_2224.method_1925 = (arg0, arg1): void => {
    SoundSystem.method_1618(true);
};

// 783 obf: bootstrap.gn._fek._bdr
class_110.field_2083.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_527();
    const var2 = arg0.g1();
    const var3 = arg0.method_500();
    const var4 = arg0.g1();
    const var5 = arg0.g4();
    const var6 = var5 >> 28;
    const var7 = (var5 >> 14) & 16383;
    const var8 = var5 & 16383;
    SoundSystem.method_1621(
        var1,
        false,
        var2,
        true,
        var6,
        var7 << (globalThis as typeof globalThis & { WorldScale: { field_1588: number } }).WorldScale.field_1588,
        var8 << (globalThis as typeof globalThis & { WorldScale: { field_1588: number } }).WorldScale.field_1588,
        var4 << (globalThis as typeof globalThis & { WorldScale: { field_1588: number } }).WorldScale.field_1588,
        var3 << (globalThis as typeof globalThis & { WorldScale: { field_1588: number } }).WorldScale.field_1588
    );
};

// 783 obf: bootstrap.gn._fem._bdr
class_110.field_2084.method_1925 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_509();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_500();
    SoundSystem.method_1623(var1);
};

// 783 obf: bootstrap.gn._fkz._bdr
class_110.field_2204.method_1925 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_507();
    if (var1 === 65535) {
        var1 = -1;
    }
    SoundSystem.method_1622(var1, 255);
};
