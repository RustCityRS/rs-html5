import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.caj.a
let field_6347: {
    // 822 obf: bootstrap._cpy
    field_3361: { method_3526: () => unknown };
};

// 822 obf: bootstrap.caj.b
// 822 obf: bootstrap.caj
export class class_87 {
    private constructor() {}

    // 822 obf: bootstrap.caj._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cpy
        field_3361: { method_3526: () => unknown };
    }): void {
        field_6347 = arg0;
    }
}

// 822 obf: bootstrap.wt._spl._bcg
ClientScriptOpCode.field_2659.execute = (arg0: ClientScriptState): void => {
    arg0.field_2681[arg0.field_2682++] = '';
};

// 822 obf: bootstrap.wt._spo._bcg
ClientScriptOpCode.field_2661.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2682;
    arg0.field_2679[arg0.field_2680++] = (globalThis as typeof globalThis & { ok: boolean }).ok ? 1 : 0;
};

// 822 obf: bootstrap.wt._spm._bcg
ClientScriptOpCode.field_2660.execute = (arg0: ClientScriptState): void => {
    const var1 = false;
    const var2 = '';
    arg0.field_2679[arg0.field_2680++] = var1 ? 1 : 0;
    arg0.field_2681[arg0.field_2682++] = var2;
};

// 822 obf: bootstrap.wt._rlf._bcg
ClientScriptOpCode.field_2613.execute = (arg0?: ClientScriptState): void => {};

// 822 obf: bootstrap.wt._tci._bcg
ClientScriptOpCode._preload_percent.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6347.field_3361.method_3526() as number;
};
