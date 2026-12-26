import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.ij.a
let field_6316: {
    // 780 obf: bootstrap._cor
    field_3876: { method_3630: () => unknown };
};

// 780 obf: bootstrap.ij.b
// 780 obf: bootstrap.ij
export class class_127 {
    private constructor() {}

    // 780 obf: bootstrap.ij._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cor
        field_3876: { method_3630: () => unknown };
    }): void {
        field_6316 = arg0;
    }
}

// 780 obf: bootstrap.bfm._rvv._bce
ClientScriptOpCode.field_1978.execute = (arg0: ClientScriptState): void => {
    arg0.field_2000[arg0.field_2001++] = '';
};

// 780 obf: bootstrap.bfm._rvx._bce
ClientScriptOpCode.field_1980.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2001;
    arg0.field_1998[arg0.field_1999++] = (globalThis as typeof globalThis & { ok: boolean }).ok ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rvw._bce
ClientScriptOpCode.field_1979.execute = (arg0: ClientScriptState): void => {
    const var1 = false;
    const var2 = '';
    arg0.field_1998[arg0.field_1999++] = var1 ? 1 : 0;
    arg0.field_2000[arg0.field_2001++] = var2;
};

// 780 obf: bootstrap.bfm._qsn._bce
ClientScriptOpCode.field_1903.execute = (arg0?: ClientScriptState): void => {};

// 780 obf: bootstrap.bfm._siw._bce
ClientScriptOpCode._preload_percent.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6316.field_3876.method_3630() as number;
};
