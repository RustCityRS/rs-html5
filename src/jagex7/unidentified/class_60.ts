import { JavaScriptCommand } from '../client/web/JavaScriptCommand';
import { BaseVarType } from '../game/runetek5/config/vartype/BaseVarType';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.bun.b
// 854 obf: bootstrap.bun
export class class_60 {
    // 854 obf: bootstrap.bun.a
    static #field_6490: unknown;

    private constructor() {}

    // 854 obf: bootstrap.bun._bg
    static method_1(arg0: unknown): void {
        class_60.#field_6490 = arg0;
    }
}

// 854 obf: bootstrap.zv._tnc._bcb
ClientScriptOpCode._runjavascript.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whu
        longStack: number[];
        // 854 obf: bootstrap._whs
        field_2645: number[];
    }
) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    for (const var2 in JavaScriptCommand) {
        if ((JavaScriptCommand as typeof JavaScriptCommand & Record<string, { id: number }>)[var2].id === var1) {
            const var3 = (JavaScriptCommand as typeof JavaScriptCommand & Record<string, unknown>)[var2];
            const var4: number[] = [];
            for (let var5 = (var3 as { params: { length: number } }).params.length - 1; var5 > -1; var5--) {
                const selector = (var3 as { params: { field_1921: unknown }[] }).params[var5].field_1921;
                if (selector === BaseVarType.field_1915) {
                    var4.push(arg0.field_2643[--arg0.field_2644]);
                } else if (selector === BaseVarType.field_1916) {
                    var4.push(arg0.longStack[--arg0.longStackPointer]);
                } else if (selector === BaseVarType.field_1917) {
                    var4.push(arg0.field_2645[--arg0.field_2646]);
                } else {
                    throw new Error('1549 ' + var3);
                }
            }
            var4.reverse();
            (var3 as { execute: (arg0: number[]) => void }).execute(var4);
            return;
        }
    }
    throw new Error('1550 ' + var1);
};
