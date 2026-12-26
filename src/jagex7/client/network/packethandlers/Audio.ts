import type { Packet } from '../../../bytepacking/Packet';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.cba.b
// 831 obf: bootstrap.cba
export class Audio {
    // 831 obf: bootstrap.cba.a
    static #field_6409: unknown;

    private constructor() {}

    // 831 obf: bootstrap.cba._bg
    static method_21(arg0: unknown): void {
        Audio.#field_6409 = arg0;
    }
}

// 831 obf: bootstrap.cbl._fkp._bel
ServerProt.field_131.handler = (arg0, arg1): void => {
    let var1 = arg0.method_226();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_226();
    const var4 = arg0.g1();
    const var5 = arg0.method_226();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1479>) &
            typeof SoundSystem.method_1479
    )(SoundType.field_1701, var1, var2, var4, SubBussType.field_1909, SoundShape.field_1855, undefined, null, 0, var5, var3);
};

// 831 obf: bootstrap.cbl._fkq._bel
ServerProt.field_132.handler = (arg0, arg1): void => {
    let var1 = arg0.method_226();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_226();
    const var4 = arg0.g1();
    const var5 = arg0.method_226();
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
            arg9: typeof var5,
            arg10: typeof var3
        ) => ReturnType<typeof SoundSystem.method_1479>) &
            typeof SoundSystem.method_1479
    )(SoundType.field_1701, var1, var2, var4, SubBussType.field_1909, SoundShape.field_1855, undefined, null, 0, var5, var3);
};

// 831 obf: bootstrap.cbl._fkr._bel
ServerProt.field_133.handler = (arg0, arg1): void => {
    let var1 = arg0.method_226();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_226();
    const var4 = arg0.g1();

    SoundSystem.method_1479(
        SoundType.field_1701,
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

// 831 obf: bootstrap.cbl._fkt._bel
ServerProt.field_134.handler = (arg0, arg1): void => {
    SoundSystem.method_1481(SubBussType.field_1911);
};

// 831 obf: bootstrap.cbl._fsw._bel
ServerProt.field_272.handler = (arg0, arg1): void => {
    SoundSystem.method_1474(arg0.method_226());
};

// 831 obf: bootstrap.cbl._fsl._bel
ServerProt.field_264.handler = (arg0, arg1): void => {
    let var1 = arg0.method_226();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.method_226();
    const var4 = arg0.g1();
    const var5 = arg0.method_226();
    const var6 = arg0.method_226();
    const var7 = (
        SoundSystem.method_1478 as ((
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
        ) => ReturnType<typeof SoundSystem.method_1478>) &
            typeof SoundSystem.method_1478
    )(
        SoundType.field_1701,
        var1,
        var2,
        var4,
        SubBussType.field_1909,
        SoundSystem,
        SoundShape.field_1855,
        undefined,
        undefined,
        0,
        var5,
        var6
    );
    if (var6 !== undefined && var7 !== null && var7 !== undefined) {
        (
            SoundSystem.method_1452 as ((
                arg0: typeof var6,
                arg1: typeof var7,
                arg2: number
            ) => ReturnType<typeof SoundSystem.method_1452>) &
                typeof SoundSystem.method_1452
        )(var6, var7, var3);
    }
};

// 831 obf: bootstrap.cbl._fsm._bel
ServerProt.field_265.handler = (arg0, arg1): void => {
    const var1 = arg0.method_226();
    SoundSystem.method_1453(var1);
};

// 831 obf: bootstrap.cbl._fso._bel
ServerProt.field_266.handler = (arg0, arg1): void => {
    const var1 = arg0.method_226();
    SoundSystem.method_1454(var1);
};

// 831 obf: bootstrap.cbl._fsy._bel
ServerProt.field_273.handler = (arg0, arg1): void => {
    const var1 = arg0.method_226();
    SoundSystem.method_1455(var1);
};

// 831 obf: bootstrap.cbl._fsp._bel
ServerProt.field_267.handler = (arg0, arg1): void => {
    const var1 = arg0.method_226();
    const var2 = arg0.method_226();
    const var3 = arg0.method_226();

    SoundSystem.addBuss(var1, var2, var3);
};

// 831 obf: bootstrap.cbl._fsq._bel
ServerProt.field_268.handler = (arg0, arg1): void => {
    const var1 = arg0.method_226();
    const var2 = arg0.method_226();
    SoundSystem.method_1465(var1, var2);
};

// 831 obf: bootstrap.cbl._fka._bel
ServerProt.field_121.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    let var2 = arg0.method_266();
    if (var2 === 65535) {
        var2 = -1;
    }
    SoundSystem.method_1467(var2);
};

// 831 obf: bootstrap.cbl._fsk._bel
ServerProt.field_263.handler = (arg0, arg1): void => {
    SoundSystem.method_1472(true);
};

// 831 obf: bootstrap.cbl._fkc._bel
ServerProt.field_122.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_285();
    const var3 = arg0.g1();
    const var4 = arg0.g1();
    const var5 = arg0.method_284();
    const var6 = var2 >> 28;
    const var7 = (var2 >> 14) & 16383;
    const var8 = var2 & 16383;
    SoundSystem.method_1475(
        var5,
        false,
        var4,
        true,
        var6,
        var7 << (globalThis as typeof globalThis & { WorldScale: { field_914: number } }).WorldScale.field_914,
        var8 << (globalThis as typeof globalThis & { WorldScale: { field_914: number } }).WorldScale.field_914,
        var3 << (globalThis as typeof globalThis & { WorldScale: { field_914: number } }).WorldScale.field_914,
        var1 << (globalThis as typeof globalThis & { WorldScale: { field_914: number } }).WorldScale.field_914
    );
};

// 831 obf: bootstrap.cbl._fke._bel
ServerProt.field_123.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_257();
    let var2 = arg0.method_266();
    if (var2 === 65535) {
        var2 = -1;
    }
    SoundSystem.method_1477(var2, var1);
};

// 831 obf: bootstrap.cbl._frf._bel
ServerProt.field_241.handler = (arg0, arg1): void => {
    let var1 = arg0.method_226();
    if (var1 === 65535) {
        var1 = -1;
    }
    SoundSystem.method_1476(var1, 255);
};
