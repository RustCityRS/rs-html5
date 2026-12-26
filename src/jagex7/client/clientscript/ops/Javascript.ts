import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { JavaScriptCommand } from '../../web/JavaScriptCommand';

// 858 obf: bootstrap.jr.b
// 858 obf: bootstrap.jr
export class Javascript {
    // 858 obf: bootstrap.jr.a
    static #field_4587: unknown;

    private constructor() {}

    // 858 obf: bootstrap.jr._bf
    static method_7(arg0: unknown): void {
        Javascript.#field_4587 = arg0;
    }
}

// 858 obf: bootstrap.bli._tlw._bcc
ClientScriptOpCode._runjavascript.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgw
        longStack: number[];
        // 858 obf: bootstrap._wgu
        objectStack: number[];
    }
) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    for (const var2 in JavaScriptCommand) {
        if ((JavaScriptCommand as typeof JavaScriptCommand & Record<string, { id: number }>)[var2].id === var1) {
            const var3 = (JavaScriptCommand as typeof JavaScriptCommand & Record<string, unknown>)[var2];
            const var4: number[] = [];
            for (let var5 = (var3 as { params: { length: number } }).params.length - 1; var5 > -1; var5--) {
                const selector = (var3 as { params: { baseVarType: unknown }[] }).params[var5].baseVarType;
                if (selector === BaseVarType.INTEGER) {
                    var4.push(arg0.intStack[--arg0.intStackPointer]);
                } else if (selector === BaseVarType.LONG) {
                    var4.push(arg0.longStack[--arg0.longStackPointer]);
                } else if (selector === BaseVarType.STRING) {
                    var4.push(arg0.objectStack[--arg0.objectStackPointer]);
                } else {
                    throw new Error('1413 ' + var3);
                }
            }
            var4.reverse();
            (var3 as { execute: (arg0: number[]) => void }).execute(var4);
            return;
        }
    }
    throw new Error('1414 ' + var1);
};
