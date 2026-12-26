import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.bid.a
let field_6554: {
    // 831 obf: bootstrap._cqt
    field_3692: { method_3567: () => unknown };
};

// 831 obf: bootstrap.bid.b
// 831 obf: bootstrap.bid
export class class_25 {
    private constructor() {}

    // 831 obf: bootstrap.bid._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cqt
        field_3692: { method_3567: () => unknown };
    }): void {
        field_6554 = arg0;
    }
}

// 831 obf: bootstrap.re._sza._bcq
ClientScriptOpCode.field_618.execute = (arg0: ClientScriptState): void => {
    arg0.field_641[arg0.field_642++] = '';
};

// 831 obf: bootstrap.re._szd._bcq
ClientScriptOpCode.field_620.execute = (arg0: ClientScriptState): void => {
    --arg0.field_642;
    arg0.field_639[arg0.field_640++] = (globalThis as typeof globalThis & { ok: boolean }).ok ? 1 : 0;
};

// 831 obf: bootstrap.re._szb._bcq
ClientScriptOpCode.field_619.execute = (arg0: ClientScriptState): void => {
    const var1 = false;
    const var2 = '';
    arg0.field_639[arg0.field_640++] = var1 ? 1 : 0;
    arg0.field_641[arg0.field_642++] = var2;
};

// 831 obf: bootstrap.re._ruf._bcq
ClientScriptOpCode.field_580.execute = (arg0?: ClientScriptState): void => {};

// 831 obf: bootstrap.re._tlo._bcq
ClientScriptOpCode._preload_percent.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6554.field_3692.method_3567() as number;
};
