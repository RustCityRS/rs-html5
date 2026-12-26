import { BaseVarType } from '../game/runetek5/config/vartype/BaseVarType';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';
import { class_170 } from './class_170';

// 789 obf: bootstrap.kb.b
// 789 obf: bootstrap.kb
export class class_143 {
    // 789 obf: bootstrap.kb.a
    static #field_6488: unknown;

    private constructor() {}

    // 789 obf: bootstrap.kb._bi
    static method_27(arg0: unknown): void {
        class_143.#field_6488 = arg0;
    }
}

// 789 obf: bootstrap.ww._stf._bbn
ClientScriptOpCode.field_2149.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vfa
        longStack: number[];
        // 789 obf: bootstrap._vey
        field_2155: number[];
    }
) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    for (const var2 in class_170) {
        if ((class_170 as typeof class_170 & Record<string, { id: number }>)[var2].id === var1) {
            const var3 = (class_170 as typeof class_170 & Record<string, unknown>)[var2];
            arg0.field_2154 -= (var3 as { field_4035: number }).field_4035;
            arg0.longStackPointer -= (var3 as { field_4036: number }).field_4036;
            arg0.field_2156 -= (var3 as { field_4037: number }).field_4037;
            const var4: number[] = [];
            for (let var5 = 0; var5 < (var3 as { params: { length: number } }).params.length; var5++) {
                const selector = (var3 as { params: unknown[] }).params[var5];
                if (selector === BaseVarType.field_1593) {
                    var4.push(arg0.field_2153[arg0.field_2154++]);
                } else if (selector === BaseVarType.field_1594) {
                    var4.push(arg0.longStack[arg0.longStackPointer++]);
                } else if (selector === (BaseVarType as typeof BaseVarType & { field_1612: unknown }).field_1612) {
                    var4.push(arg0.field_2155[arg0.field_2156++]);
                } else {
                    throw new Error('975 ' + var3);
                }
            }
            arg0.field_2154 -= (var3 as { field_4035: number }).field_4035;
            arg0.longStackPointer -= (var3 as { field_4036: number }).field_4036;
            arg0.field_2156 -= (var3 as { field_4037: number }).field_4037;
            (var3 as { execute: (arg0: number[]) => void }).execute(var4);
            return;
        }
    }
    throw new Error('976 ' + var1);
};
