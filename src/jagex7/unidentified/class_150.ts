import { JavascriptFunction } from '../client/web/JavascriptFunction';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.rd.b
// 780 obf: bootstrap.rd
export class class_150 {
    // 780 obf: bootstrap.rd.a
    static #field_6446: unknown;

    private constructor() {}

    // 780 obf: bootstrap.rd._bi
    static method_7(arg0: unknown): void {
        class_150.#field_6446 = arg0;
    }
}

// 780 obf: bootstrap.bfm._sdg._bce
ClientScriptOpCode.field_1988.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    const var2 = arg0.field_2000[--arg0.field_2001];
    try {
        const var3 = JavascriptFunction.method_1550(JavascriptFunction.field_1726, [var2]);
        if (var3 !== undefined) {
            var1 = var3 as boolean;
        }
    } catch ($ex) {}
    arg0.field_1998[arg0.field_1999++] = var1 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._qzy._bce
ClientScriptOpCode.field_1926.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    try {
        JavascriptFunction.method_1550(JavascriptFunction.field_1728, [var1]);
    } catch ($ex) {}
};

// 780 obf: bootstrap.bfm._sdh._bce
ClientScriptOpCode.field_1989.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    const var2 = arg0.field_2000[--arg0.field_2001];
    try {
        const var3 = JavascriptFunction.method_1550(JavascriptFunction.field_1727, [var2]);
        if (var3 !== undefined) {
            var1 = var3 as boolean;
        }
    } catch ($ex) {}
    arg0.field_1998[arg0.field_1999++] = var1 ? 1 : 0;
};
