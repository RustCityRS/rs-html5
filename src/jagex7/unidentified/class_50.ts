import { JavaScriptCommand } from '../client/web/JavaScriptCommand';
import { BaseVarType } from '../game/runetek5/config/vartype/BaseVarType';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.bqk.b
// 831 obf: bootstrap.bqk
export class class_50 {
    // 831 obf: bootstrap.bqk.a
    static #field_7112: unknown;

    private constructor() {}

    // 831 obf: bootstrap.bqk._bg
    static method_21(arg0: unknown): void {
        class_50.#field_7112 = arg0;
    }
}

// 831 obf: bootstrap.re._tlz._bcq
ClientScriptOpCode._runjavascript.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wek
        longStack: number[];
        // 831 obf: bootstrap._wei
        field_641: number[];
    }
) => {
    const var1 = arg0.field_639[--arg0.field_640];
    for (const var2 in JavaScriptCommand) {
        if ((JavaScriptCommand as typeof JavaScriptCommand & Record<string, { id: number }>)[var2].id === var1) {
            const var3 = (JavaScriptCommand as typeof JavaScriptCommand & Record<string, unknown>)[var2];
            const var4: number[] = [];
            for (let var5 = (var3 as { params: { length: number } }).params.length - 1; var5 > -1; var5--) {
                const selector = (var3 as { params: { field_1998: unknown }[] }).params[var5].field_1998;
                if (selector === BaseVarType.field_1992) {
                    var4.push(arg0.field_639[--arg0.field_640]);
                } else if (selector === BaseVarType.field_1993) {
                    var4.push(arg0.longStack[--arg0.longStackPointer]);
                } else if (selector === BaseVarType.field_1994) {
                    var4.push(arg0.field_641[--arg0.field_642]);
                } else {
                    throw new Error('547 ' + var3);
                }
            }
            var4.reverse();
            (var3 as { execute: (arg0: number[]) => void }).execute(var4);
            return;
        }
    }
    throw new Error('548 ' + var1);
};
