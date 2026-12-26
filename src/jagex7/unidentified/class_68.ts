import { JavascriptFunction } from '../client/web/JavascriptFunction';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.boa.b
// 789 obf: bootstrap.boa
export class class_68 {
    // 789 obf: bootstrap.boa.a
    static #field_6518: unknown;

    private constructor() {}

    // 789 obf: bootstrap.boa._bi
    static method_27(arg0: unknown): void {
        class_68.#field_6518 = arg0;
    }
}

// 789 obf: bootstrap.ww._snl._bbn
ClientScriptOpCode.field_2140.execute = (arg0: ClientScriptState): void => {
    let var1 = true;
    const var2 = arg0.field_2155[--arg0.field_2156];
    try {
        const var3 = JavascriptFunction.method_2212(JavascriptFunction.field_2471, [var2]);
        if (var3 !== undefined) {
            var1 = var3 as boolean;
        }
    } catch ($ex) {}
    arg0.field_2153[arg0.field_2154++] = var1 ? 1 : 0;
};

// 789 obf: bootstrap.ww._rja._bbn
ClientScriptOpCode.field_2089.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    try {
        JavascriptFunction.method_2212(JavascriptFunction.field_2473, [var1]);
    } catch ($ex) {}
};

// 789 obf: bootstrap.ww._snm._bbn
ClientScriptOpCode.field_2141.execute = (arg0: ClientScriptState): void => {
    let var1 = false;
    const var2 = arg0.field_2155[--arg0.field_2156];
    try {
        const var3 = JavascriptFunction.method_2212(JavascriptFunction.field_2472, [var2]);
        if (var3 !== undefined) {
            var1 = var3 as boolean;
        }
    } catch ($ex) {}
    arg0.field_2153[arg0.field_2154++] = var1 ? 1 : 0;
};
