import { class_149 } from '../../../unidentified/class_149';
import { class_63 } from '../../../unidentified/class_63';

// 822 obf: bootstrap.btt.r
let field_4406: unknown;
// 822 obf: bootstrap.btt.m
let field_4407: unknown;
// 822 obf: bootstrap.btt.n
const field_4408 = 65535;
// 822 obf: bootstrap.btt.o
let field_4409: typeof class_63 | null;

// 822 obf: bootstrap.btt.i
// 822 obf: bootstrap.btt
export class MaterialManager {
    // 822 obf: bootstrap.btt.k
    static #field_4410: unknown;

    // 822 obf: bootstrap.btt.h
    static #field_4411: number;

    // 822 obf: bootstrap.btt.e
    static #field_4412: class_149[] | null = null;

    private constructor() {}

    // 822 obf: bootstrap.btt._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 822 obf: bootstrap._cqn
        field_242: unknown;
        // 822 obf: bootstrap._xlc
        materialCount: unknown;
        // 822 obf: bootstrap._xld
        materialArrayLength: number;
        // 822 obf: bootstrap._xle
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4406 = arg0.js5ResourceProvider;
            field_4407 = arg0.field_242;
            field_4409 = class_63;
            (field_4409.method_1 as ((arg0: typeof field_4406, arg1: typeof field_4407) => void) & typeof field_4409.method_1)(
                field_4406,
                field_4407
            );
        } else {
            MaterialManager.#field_4410 = arg0.materialCount;
            MaterialManager.#field_4411 = arg0.materialArrayLength;
            MaterialManager.#field_4412 = arg0.materials as class_149[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_4411; var1++) {
                if (MaterialManager.#field_4412![var1] !== undefined) {
                    MaterialManager.#field_4412![var1] = new (
                        class_149 as (new (arg0: undefined, arg1: class_149) => class_149) & typeof class_149
                    )(undefined, MaterialManager.#field_4412![var1]);
                }
            }
            if (MaterialManager.#field_4412![MaterialManager.#field_4411] !== undefined) {
                MaterialManager.#field_4412![field_4408] = new (
                    class_149 as (new (arg0: undefined, arg1: class_149) => class_149) & typeof class_149
                )(undefined, MaterialManager.#field_4412![MaterialManager.#field_4411]);
            }
        }
    }

    // 822 obf: bootstrap.btt._bdd
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_4411 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_4411; var2++) {
            if (MaterialManager.#field_4412![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_4412![var2].serialize();
            }
        }
        if (MaterialManager.#field_4412![field_4408] !== undefined) {
            var1[MaterialManager.#field_4411] = MaterialManager.#field_4412![field_4408].serialize();
        }
        return {
            materialCount: MaterialManager.#field_4410,
            materialArrayLength: MaterialManager.#field_4411,
            materials: var1
        };
    }

    // 822 obf: bootstrap.btt._trd
    static method_148(): unknown {
        return MaterialManager.#field_4410;
    }

    // 822 obf: bootstrap.btt._xlf
    static method_193(): class_149[] | null {
        return MaterialManager.#field_4412;
    }

    // 822 obf: bootstrap.btt._xlh
    static method_194(): boolean {
        return MaterialManager.#field_4412 !== null;
    }

    // 822 obf: bootstrap.btt._ihn
    static method_195(arg0: number): class_149 {
        if (MaterialManager.#field_4412 === null) {
            throw new Error('1681 ');
        }
        return MaterialManager.#field_4412[arg0];
    }

    // 822 obf: bootstrap.btt._rt
    static method_196(): void {
        if (MaterialManager.#field_4412 === null) {
            const var1 = field_4409!.service();
            if (var1) {
                MaterialManager.#field_4411 = field_4409!.method_149();
                MaterialManager.#field_4410 = field_4409!.method_148();
                const var2 = field_4409!.method_151();
                MaterialManager.#field_4412 = new Array<class_149>(MaterialManager.#field_4411);
                for (let var3 = 0; var3 < MaterialManager.#field_4411; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_4412[var3] = new class_149(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_4412[field_4408] = new (class_149 as (new (arg0: unknown) => class_149) & typeof class_149)(
                    field_4409!.method_152()
                );
                field_4409!.method_150();
                field_4409 = null;
            }
        }
    }
}
