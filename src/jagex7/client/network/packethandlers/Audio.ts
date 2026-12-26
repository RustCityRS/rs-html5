import type { Packet } from '../../../bytepacking/Packet';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { class_137 } from '../../../unidentified/class_137';

// 822 obf: bootstrap.bk.b
// 822 obf: bootstrap.bk
export class Audio_ {
    // 822 obf: bootstrap.bk.a
    static #field_6274: unknown;

    private constructor() {}

    // 822 obf: bootstrap.bk._bg
    static method_1(arg0: unknown): void {
        Audio_.#field_6274 = arg0;
    }
}

// 822 obf: bootstrap.tk._fkc._bdy
class_137.field_2205.method_2159 = (arg0, arg1): void => {
    let var1 = arg0.method_116();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_116();
    const var4 = arg0.g1();
    const var5 = arg0.method_116();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1499>) &
            typeof SoundSystem.method_1499
    )(SoundType.field_1456, var1, var2, var4, SubBussType.field_1438, SoundShape.field_1431, undefined, null, 0, var5, var3);
};

// 822 obf: bootstrap.tk._fke._bdy
class_137.field_2206.method_2159 = (arg0, arg1): void => {
    let var1 = arg0.method_116();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_116();
    const var4 = arg0.g1();
    const var5 = arg0.method_116();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1499>) &
            typeof SoundSystem.method_1499
    )(SoundType.field_1456, var1, var2, var4, SubBussType.field_1438, SoundShape.field_1431, undefined, null, 0, var5, var3);
};

// 822 obf: bootstrap.tk._fkf._bdy
class_137.field_2207.method_2159 = (arg0, arg1): void => {
    let var1 = arg0.method_116();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_116();
    const var4 = arg0.g1();

    SoundSystem.method_1499(
        SoundType.field_1456,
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

// 822 obf: bootstrap.tk._fkh._bdy
class_137.field_2208.method_2159 = (arg0, arg1): void => {
    SoundSystem.method_1501(SubBussType.field_1440);
};

// 822 obf: bootstrap.tk._fsk._bdy
class_137.field_2341.method_2159 = (arg0, arg1): void => {
    SoundSystem.method_1494(arg0.method_116());
};

// 822 obf: bootstrap.tk._fry._bdy
class_137.field_2333.method_2159 = (arg0, arg1): void => {
    let var1 = arg0.method_116();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_116();
    const var4 = arg0.g1();
    const var5 = arg0.method_116();
    const var6 = arg0.method_116();
    const var7 = (
        SoundSystem.method_1498 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1498>) &
            typeof SoundSystem.method_1498
    )(
        SoundType.field_1456,
        var1,
        var2,
        var4,
        SubBussType.field_1438,
        SoundSystem,
        SoundShape.field_1431,
        undefined,
        undefined,
        0,
        var5,
        var6
    );
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1472 as ((
                arg0: typeof var6,
                arg1: typeof var7,
                arg2: number
            ) => ReturnType<typeof SoundSystem.method_1472>) &
                typeof SoundSystem.method_1472
        )(var6, var7, var3);
    }
};

// 822 obf: bootstrap.tk._fsa._bdy
class_137.field_2334.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_116();
    SoundSystem.method_1473(var1);
};

// 822 obf: bootstrap.tk._fsc._bdy
class_137.field_2335.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_116();
    SoundSystem.method_1474(var1);
};

// 822 obf: bootstrap.tk._fsm._bdy
class_137.field_2342.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_116();
    SoundSystem.method_1475(var1);
};

// 822 obf: bootstrap.tk._fsd._bdy
class_137.field_2336.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_116();
    const var2 = arg0.method_116();
    const var3 = arg0.method_116();

    SoundSystem.addBuss(var1, var2, var3);
};

// 822 obf: bootstrap.tk._fse._bdy
class_137.field_2337.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_116();
    const var2 = arg0.method_116();
    SoundSystem.method_1485(var1, var2);
};

// 822 obf: bootstrap.tk._fjm._bdy
class_137.field_2196.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_857();
    let var2 = arg0.method_866();
    if (var2 === 65535) {
        var2 = -1;
    }
    SoundSystem.method_1487(var2);
};

// 822 obf: bootstrap.tk._frw._bdy
class_137.field_2332.method_2159 = (arg0, arg1): void => {
    SoundSystem.method_1492(true);
};

// 822 obf: bootstrap.tk._fjo._bdy
class_137.field_2197.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_856();
    const var2 = arg0.method_884();
    const var3 = arg0.g1();
    const var4 = arg0.method_856();
    const var5 = arg0.method_883();
    const var6 = var5 >> 28;
    const var7 = (var5 >> 14) & 16383;
    const var8 = var5 & 16383;
    SoundSystem.method_1495(
        var2,
        false,
        var3,
        true,
        var6,
        var7 << (globalThis as typeof globalThis & { WorldScale: { field_1135: number } }).WorldScale.field_1135,
        var8 << (globalThis as typeof globalThis & { WorldScale: { field_1135: number } }).WorldScale.field_1135,
        var1 << (globalThis as typeof globalThis & { WorldScale: { field_1135: number } }).WorldScale.field_1135,
        var4 << (globalThis as typeof globalThis & { WorldScale: { field_1135: number } }).WorldScale.field_1135
    );
};

// 822 obf: bootstrap.tk._fjq._bdy
class_137.field_2198.method_2159 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_865();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    SoundSystem.method_1497(var1, var2);
};

// 822 obf: bootstrap.tk._fqm._bdy
class_137.field_2312.method_2159 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_865();
    if (var1 === 65535) {
        var1 = -1;
    }
    SoundSystem.method_1496(var1, 255);
};
