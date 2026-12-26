import { JavascriptFunction } from '../client/web/JavascriptFunction';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bhv.b
// 783 obf: bootstrap.bhv
export class class_29 {
    // 783 obf: bootstrap.bhv.a
    static #field_5704: unknown;

    private constructor() {}

    // 783 obf: bootstrap.bhv._bg
    static method_1(arg0: unknown): void {
        class_29.#field_5704 = arg0;
    }
}

// 783 obf: bootstrap.bfl._seb._bbq
ClientScriptOpCode.field_810.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    const var2 = arg0.field_824[--arg0.field_825];
    try {
        const var3 = JavascriptFunction.method_1749(JavascriptFunction.field_1725, [var2]);
        if (var3 !== undefined) {
            var1 = var3 as boolean;
        }
    } catch ($ex) {}
    arg0.field_822[arg0.field_823++] = var1 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rbb._bbq
ClientScriptOpCode.field_748.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    try {
        JavascriptFunction.method_1749(JavascriptFunction.field_1727, [var1]);
    } catch ($ex) {}
};

// 783 obf: bootstrap.bfl._sec._bbq
ClientScriptOpCode.field_811.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    const var2 = arg0.field_824[--arg0.field_825];
    try {
        const var3 = JavascriptFunction.method_1749(JavascriptFunction.field_1726, [var2]);
        if (var3 !== undefined) {
            var1 = var3 as boolean;
        }
    } catch ($ex) {}
    arg0.field_822[arg0.field_823++] = var1 ? 1 : 0;
};
