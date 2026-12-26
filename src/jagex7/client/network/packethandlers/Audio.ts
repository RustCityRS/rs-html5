import type { Packet } from '../../../bytepacking/Packet';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.hj.b
// 855 obf: bootstrap.hj
export class Audio {
    // 855 obf: bootstrap.hj.a
    static #field_6276: unknown;

    private constructor() {}

    // 855 obf: bootstrap.hj._bg
    static method_1(arg0: unknown): void {
        Audio.#field_6276 = arg0;
    }
}

// 855 obf: bootstrap.zs._fgv._bdo
ServerProt.field_2524.handler = (arg0, arg1): void => {
    let var1 = arg0.method_142();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_142();
    const var4 = arg0.g1();
    const var5 = arg0.method_142();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1685>) &
            typeof SoundSystem.method_1685
    )(SoundType.field_1684, var1, var2, var4, SubBussType.field_1711, SoundShape.field_1700, undefined, null, 0, var5, var3);
};

// 855 obf: bootstrap.zs._fgx._bdo
ServerProt.field_2525.handler = (arg0, arg1): void => {
    let var1 = arg0.method_142();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_142();
    const var4 = arg0.g1();
    const var5 = arg0.method_142();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1685>) &
            typeof SoundSystem.method_1685
    )(SoundType.field_1684, var1, var2, var4, SubBussType.field_1711, SoundShape.field_1700, undefined, null, 0, var5, var3);
};

// 855 obf: bootstrap.zs._fgz._bdo
ServerProt.field_2526.handler = (arg0, arg1): void => {
    let var1 = arg0.method_142();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_142();
    const var4 = arg0.g1();

    SoundSystem.method_1685(
        SoundType.field_1684,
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

// 855 obf: bootstrap.zs._fhb._bdo
ServerProt.field_2527.handler = (arg0, arg1): void => {
    SoundSystem.method_1687(SubBussType.field_1713);
};

// 855 obf: bootstrap.zs._fpf._bdo
ServerProt.field_2659.handler = (arg0, arg1): void => {
    SoundSystem.method_1680(arg0.method_142());
};

// 855 obf: bootstrap.zs._fos._bdo
ServerProt.field_2651.handler = (arg0, arg1): void => {
    let var1 = arg0.method_142();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_142();
    const var4 = arg0.g1();
    const var5 = arg0.method_142();
    const var6 = arg0.method_142();
    const var7 = (
        SoundSystem.method_1684 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1684>) &
            typeof SoundSystem.method_1684
    )(
        SoundType.field_1684,
        var1,
        var2,
        var4,
        SubBussType.field_1711,
        SoundSystem,
        SoundShape.field_1700,
        undefined,
        undefined,
        0,
        var5,
        var6
    );
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1658 as ((
                arg0: typeof var6,
                arg1: typeof var7,
                arg2: number
            ) => ReturnType<typeof SoundSystem.method_1658>) &
                typeof SoundSystem.method_1658
        )(var6, var7, var3);
    }
};

// 855 obf: bootstrap.zs._fou._bdo
ServerProt.field_2652.handler = (arg0, arg1): void => {
    const var1 = arg0.method_142();
    SoundSystem.method_1659(var1);
};

// 855 obf: bootstrap.zs._fow._bdo
ServerProt.field_2653.handler = (arg0, arg1): void => {
    const var1 = arg0.method_142();
    SoundSystem.method_1660(var1);
};

// 855 obf: bootstrap.zs._fpg._bdo
ServerProt.field_2660.handler = (arg0, arg1): void => {
    const var1 = arg0.method_142();
    SoundSystem.method_1661(var1);
};

// 855 obf: bootstrap.zs._foy._bdo
ServerProt.field_2654.handler = (arg0, arg1): void => {
    const var1 = arg0.method_142();
    const var2 = arg0.method_142();
    const var3 = arg0.method_142();

    SoundSystem.addBuss(var1, var2, var3);
};

// 855 obf: bootstrap.zs._fpa._bdo
ServerProt.field_2655.handler = (arg0, arg1): void => {
    const var1 = arg0.method_142();
    const var2 = arg0.method_142();
    SoundSystem.method_1671(var1, var2);
};

// 855 obf: bootstrap.zs._fgg._bdo
ServerProt.field_2515.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_687();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_678();
    SoundSystem.method_1673(var1);
};

// 855 obf: bootstrap.zs._fop._bdo
ServerProt.field_2650.handler = (arg0, arg1): void => {
    SoundSystem.method_1678(true);
};

// 855 obf: bootstrap.zs._fgi._bdo
ServerProt.field_2516.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_678();
    const var2 = arg0.method_704();
    const var3 = arg0.method_679();
    const var4 = arg0.method_706();
    const var5 = arg0.g1();
    const var6 = var4 >> 28;
    const var7 = (var4 >> 14) & 16383;
    const var8 = var4 & 16383;
    SoundSystem.method_1681(
        var2,
        false,
        var3,
        true,
        var6,
        var7 << (globalThis as typeof globalThis & { WorldScale: { field_1420: number } }).WorldScale.field_1420,
        var8 << (globalThis as typeof globalThis & { WorldScale: { field_1420: number } }).WorldScale.field_1420,
        var5 << (globalThis as typeof globalThis & { WorldScale: { field_1420: number } }).WorldScale.field_1420,
        var1 << (globalThis as typeof globalThis & { WorldScale: { field_1420: number } }).WorldScale.field_1420
    );
};

// 855 obf: bootstrap.zs._fgj._bdo
ServerProt.field_2517.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_678();
    let var2 = arg0.method_142();
    if (var2 === 65535) {
        var2 = -1;
    }
    SoundSystem.method_1683(var2, var1);
};

// 855 obf: bootstrap.zs._fnk._bdo
ServerProt.field_2631.handler = (arg0, arg1): void => {
    let var1 = arg0.method_142();
    if (var1 === 65535) {
        var1 = -1;
    }
    SoundSystem.method_1682(var1, 255);
};
