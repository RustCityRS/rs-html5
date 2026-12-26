import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bfp.a
let field_6224: {
    // 783 obf: bootstrap._cod
    field_3072: { method_3679: () => unknown };
};

// 783 obf: bootstrap.bfp.b
// 783 obf: bootstrap.bfp
export class class_18 {
    private constructor() {}

    // 783 obf: bootstrap.bfp._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cod
        field_3072: { method_3679: () => unknown };
    }): void {
        field_6224 = arg0;
    }
}

// 783 obf: bootstrap.bfl._rwr._bbq
ClientScriptOpCode.field_800.execute = (arg0: ClientScriptState): void => {
    arg0.field_824[arg0.field_825++] = '';
};

// 783 obf: bootstrap.bfl._rwu._bbq
ClientScriptOpCode.field_802.execute = (arg0: ClientScriptState): void => {
    --arg0.field_825;
    arg0.field_822[arg0.field_823++] = (globalThis as typeof globalThis & { ok: boolean }).ok ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rwt._bbq
ClientScriptOpCode.field_801.execute = (arg0: ClientScriptState): void => {
    const var1 = false;
    const var2 = '';
    arg0.field_822[arg0.field_823++] = var1 ? 1 : 0;
    arg0.field_824[arg0.field_825++] = var2;
};

// 783 obf: bootstrap.bfl._qta._bbq
ClientScriptOpCode.field_725.execute = (arg0?: ClientScriptState): void => {};

// 783 obf: bootstrap.bfl._sjd._bbq
ClientScriptOpCode._preload_percent.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6224.field_3072.method_3679() as number;
};
