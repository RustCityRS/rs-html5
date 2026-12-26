import { class_145 } from '../../../unidentified/class_145';
import { class_11 } from '../../../unidentified/class_11';

// 789 obf: bootstrap.yl.o
let field_4351: unknown;
// 789 obf: bootstrap.yl.h
let field_4352: unknown;
// 789 obf: bootstrap.yl.k
const field_4353 = 65535;
// 789 obf: bootstrap.yl.n
let field_4354: typeof class_11 | null;

// 789 obf: bootstrap.yl.d
// 789 obf: bootstrap.yl
export class MaterialManager {
    // 789 obf: bootstrap.yl.j
    static #field_4355: unknown;

    // 789 obf: bootstrap.yl.i
    static #field_4356: number;

    // 789 obf: bootstrap.yl.f
    static #field_4357: class_145[] | null = null;

    private constructor() {}

    // 789 obf: bootstrap.yl._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: unknown;
        // 789 obf: bootstrap._cpw
        field_212: unknown;
        // 789 obf: bootstrap._wsy
        materialCount: unknown;
        // 789 obf: bootstrap._wsz
        materialArrayLength: number;
        // 789 obf: bootstrap._wtb
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4351 = arg0.js5ResourceProvider;
            field_4352 = arg0.field_212;
            field_4354 = class_11;
            (field_4354.method_27 as ((arg0: typeof field_4351, arg1: typeof field_4352) => void) & typeof field_4354.method_27)(
                field_4351,
                field_4352
            );
        } else {
            MaterialManager.#field_4355 = arg0.materialCount;
            MaterialManager.#field_4356 = arg0.materialArrayLength;
            MaterialManager.#field_4357 = arg0.materials as class_145[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_4356; var1++) {
                if (MaterialManager.#field_4357![var1] !== undefined) {
                    MaterialManager.#field_4357![var1] = new (
                        class_145 as (new (arg0: undefined, arg1: class_145) => class_145) & typeof class_145
                    )(undefined, MaterialManager.#field_4357![var1]);
                }
            }
            if (MaterialManager.#field_4357![MaterialManager.#field_4356] !== undefined) {
                MaterialManager.#field_4357![field_4353] = new (
                    class_145 as (new (arg0: undefined, arg1: class_145) => class_145) & typeof class_145
                )(undefined, MaterialManager.#field_4357![MaterialManager.#field_4356]);
            }
        }
    }

    // 789 obf: bootstrap.yl._bch
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_4356 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_4356; var2++) {
            if (MaterialManager.#field_4357![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_4357![var2].serialize();
            }
        }
        if (MaterialManager.#field_4357![field_4353] !== undefined) {
            var1[MaterialManager.#field_4356] = MaterialManager.#field_4357![field_4353].serialize();
        }
        return {
            materialCount: MaterialManager.#field_4355,
            materialArrayLength: MaterialManager.#field_4356,
            materials: var1
        };
    }

    // 789 obf: bootstrap.yl._tda
    static method_133(): unknown {
        return MaterialManager.#field_4355;
    }

    // 789 obf: bootstrap.yl._wtd
    static method_139(): class_145[] | null {
        return MaterialManager.#field_4357;
    }

    // 789 obf: bootstrap.yl._wtf
    static method_140(): boolean {
        return MaterialManager.#field_4357 !== null;
    }

    // 789 obf: bootstrap.yl._icm
    static method_141(arg0: number): class_145 {
        if (MaterialManager.#field_4357 === null) {
            throw new Error('1363 ');
        }
        return MaterialManager.#field_4357[arg0];
    }

    // 789 obf: bootstrap.yl._rm
    static method_142(): void {
        if (MaterialManager.#field_4357 === null) {
            const var1 = field_4354!.method_138();
            if (var1) {
                MaterialManager.#field_4356 = field_4354!.method_134();
                MaterialManager.#field_4355 = field_4354!.method_133();
                const var2 = field_4354!.method_136();
                MaterialManager.#field_4357 = new Array<class_145>(MaterialManager.#field_4356);
                for (let var3 = 0; var3 < MaterialManager.#field_4356; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_4357[var3] = new class_145(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_4357[field_4353] = new (class_145 as (new (arg0: unknown) => class_145) & typeof class_145)(
                    field_4354!.method_137()
                );
                field_4354!.method_135();
                field_4354 = null;
            }
        }
    }
}
