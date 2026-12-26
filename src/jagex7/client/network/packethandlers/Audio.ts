import type { Packet } from '../../../bytepacking/Packet';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.bse.b
// 854 obf: bootstrap.bse
export class Audio_ {
    // 854 obf: bootstrap.bse.a
    static #field_6769: unknown;

    private constructor() {}

    // 854 obf: bootstrap.bse._bg
    static method_1(arg0: unknown): void {
        Audio_.#field_6769 = arg0;
    }
}

// 854 obf: bootstrap.vu._fhn._bds
ServerProt.field_2415.handler = (arg0, arg1): void => {
    let var1 = arg0.method_112();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_112();
    const var4 = arg0.g1();
    const var5 = arg0.method_112();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1439>) &
            typeof SoundSystem.method_1439
    )(SoundType.field_1458, var1, var2, var4, SubBussType.field_1133, SoundShape.field_1444, undefined, null, 0, var5, var3);
};

// 854 obf: bootstrap.vu._fho._bds
ServerProt.field_2416.handler = (arg0, arg1): void => {
    let var1 = arg0.method_112();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_112();
    const var4 = arg0.g1();
    const var5 = arg0.method_112();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1439>) &
            typeof SoundSystem.method_1439
    )(SoundType.field_1458, var1, var2, var4, SubBussType.field_1133, SoundShape.field_1444, undefined, null, 0, var5, var3);
};

// 854 obf: bootstrap.vu._fhp._bds
ServerProt.field_2417.handler = (arg0, arg1): void => {
    let var1 = arg0.method_112();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_112();
    const var4 = arg0.g1();

    SoundSystem.method_1439(
        SoundType.field_1458,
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

// 854 obf: bootstrap.vu._fhq._bds
ServerProt.field_2418.handler = (arg0, arg1): void => {
    SoundSystem.method_1441(SubBussType.field_1135);
};

// 854 obf: bootstrap.vu._fpr._bds
ServerProt.field_2553.handler = (arg0, arg1): void => {
    SoundSystem.method_1434(arg0.method_112());
};

// 854 obf: bootstrap.vu._fpe._bds
ServerProt.field_2545.handler = (arg0, arg1): void => {
    let var1 = arg0.method_112();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_112();
    const var4 = arg0.g1();
    const var5 = arg0.method_112();
    const var6 = arg0.method_112();
    const var7 = (
        SoundSystem.method_1438 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1438>) &
            typeof SoundSystem.method_1438
    )(
        SoundType.field_1458,
        var1,
        var2,
        var4,
        SubBussType.field_1133,
        SoundSystem,
        SoundShape.field_1444,
        undefined,
        undefined,
        0,
        var5,
        var6
    );
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1412 as ((
                arg0: typeof var6,
                arg1: typeof var7,
                arg2: number
            ) => ReturnType<typeof SoundSystem.method_1412>) &
                typeof SoundSystem.method_1412
        )(var6, var7, var3);
    }
};

// 854 obf: bootstrap.vu._fpg._bds
ServerProt.field_2546.handler = (arg0, arg1): void => {
    const var1 = arg0.method_112();
    SoundSystem.method_1413(var1);
};

// 854 obf: bootstrap.vu._fpi._bds
ServerProt.field_2547.handler = (arg0, arg1): void => {
    const var1 = arg0.method_112();
    SoundSystem.method_1414(var1);
};

// 854 obf: bootstrap.vu._fpt._bds
ServerProt.field_2554.handler = (arg0, arg1): void => {
    const var1 = arg0.method_112();
    SoundSystem.method_1415(var1);
};

// 854 obf: bootstrap.vu._fpk._bds
ServerProt.field_2548.handler = (arg0, arg1): void => {
    const var1 = arg0.method_112();
    const var2 = arg0.method_112();
    const var3 = arg0.method_112();

    SoundSystem.addBuss(var1, var2, var3);
};

// 854 obf: bootstrap.vu._fpm._bds
ServerProt.field_2549.handler = (arg0, arg1): void => {
    const var1 = arg0.method_112();
    const var2 = arg0.method_112();
    SoundSystem.method_1425(var1, var2);
};

// 854 obf: bootstrap.vu._fgy._bds
ServerProt.field_2405.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_200();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    SoundSystem.method_1427(var1);
};

// 854 obf: bootstrap.vu._fpc._bds
ServerProt.field_2544.handler = (arg0, arg1): void => {
    SoundSystem.method_1432(true);
};

// 854 obf: bootstrap.vu._fha._bds
ServerProt.field_2406.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_191();
    const var2 = arg0.method_191();
    const var3 = arg0.method_217();
    const var4 = arg0.method_192();
    const var5 = arg0.g4();
    const var6 = var5 >> 28;
    const var7 = (var5 >> 14) & 16383;
    const var8 = var5 & 16383;
    SoundSystem.method_1435(
        var3,
        false,
        var1,
        true,
        var6,
        var7 << (globalThis as typeof globalThis & { WorldScale: { field_984: number } }).WorldScale.field_984,
        var8 << (globalThis as typeof globalThis & { WorldScale: { field_984: number } }).WorldScale.field_984,
        var4 << (globalThis as typeof globalThis & { WorldScale: { field_984: number } }).WorldScale.field_984,
        var2 << (globalThis as typeof globalThis & { WorldScale: { field_984: number } }).WorldScale.field_984
    );
};

// 854 obf: bootstrap.vu._fhb._bds
ServerProt.field_2407.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_199();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_191();
    SoundSystem.method_1437(var1, var2);
};

// 854 obf: bootstrap.vu._fnq._bds
ServerProt.field_2524.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_199();
    if (var1 === 65535) {
        var1 = -1;
    }
    SoundSystem.method_1436(var1, 255);
};
