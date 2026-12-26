import { JavaScriptCommand } from '../client/web/JavaScriptCommand';
import { BaseVarType } from '../game/runetek5/config/vartype/BaseVarType';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.bpw.b
// 822 obf: bootstrap.bpw
export class class_49 {
    // 822 obf: bootstrap.bpw.a
    static #field_6515: unknown;

    private constructor() {}

    // 822 obf: bootstrap.bpw._bg
    static method_1(arg0: unknown): void {
        class_49.#field_6515 = arg0;
    }
}

// 822 obf: bootstrap.wt._tcq._bcg
ClientScriptOpCode._runjavascript.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuh
        longStack: number[];
        // 822 obf: bootstrap._vuf
        field_2681: number[];
    }
) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    for (const var2 in JavaScriptCommand) {
        if ((JavaScriptCommand as typeof JavaScriptCommand & Record<string, { id: number }>)[var2].id === var1) {
            const var3 = (JavaScriptCommand as typeof JavaScriptCommand & Record<string, unknown>)[var2];
            const var4: number[] = [];
            for (let var5 = (var3 as { params: { length: number } }).params.length - 1; var5 > -1; var5--) {
                const selector = (var3 as { params: { field_1528: unknown }[] }).params[var5].field_1528;
                if (selector === BaseVarType.field_1522) {
                    var4.push(arg0.field_2679[--arg0.field_2680]);
                } else if (selector === BaseVarType.field_1523) {
                    var4.push(arg0.longStack[--arg0.longStackPointer]);
                } else if (selector === BaseVarType.field_1524) {
                    var4.push(arg0.field_2681[--arg0.field_2682]);
                } else {
                    throw new Error('1284 ' + var3);
                }
            }
            var4.reverse();
            (var3 as { execute: (arg0: number[]) => void }).execute(var4);
            return;
        }
    }
    throw new Error('1285 ' + var1);
};
