import { JavaScriptCommand } from '../client/web/JavaScriptCommand';
import { BaseVarType } from '../game/runetek5/config/vartype/BaseVarType';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.brc.b
// 855 obf: bootstrap.brc
export class class_38 {
    // 855 obf: bootstrap.brc.a
    static #field_6569: unknown;

    private constructor() {}

    // 855 obf: bootstrap.brc._bg
    static method_1(arg0: unknown): void {
        class_38.#field_6569 = arg0;
    }
}

// 855 obf: bootstrap.cbk._tml._bbz
ClientScriptOpCode._runjavascript.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whg
        longStack: number[];
        // 855 obf: bootstrap._whf
        field_2760: number[];
    }
) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    for (const var2 in JavaScriptCommand) {
        if ((JavaScriptCommand as typeof JavaScriptCommand & Record<string, { id: number }>)[var2].id === var1) {
            const var3 = (JavaScriptCommand as typeof JavaScriptCommand & Record<string, unknown>)[var2];
            const var4: number[] = [];
            for (let var5 = (var3 as { params: { length: number } }).params.length - 1; var5 > -1; var5--) {
                const selector = (var3 as { params: { field_2169: unknown }[] }).params[var5].field_2169;
                if (selector === BaseVarType.field_2143) {
                    var4.push(arg0.field_2758[--arg0.field_2759]);
                } else if (selector === BaseVarType.field_2144) {
                    var4.push(arg0.longStack[--arg0.longStackPointer]);
                } else if (selector === BaseVarType.field_2145) {
                    var4.push(arg0.field_2760[--arg0.field_2761]);
                } else {
                    throw new Error('1340 ' + var3);
                }
            }
            var4.reverse();
            (var3 as { execute: (arg0: number[]) => void }).execute(var4);
            return;
        }
    }
    throw new Error('1341 ' + var1);
};
