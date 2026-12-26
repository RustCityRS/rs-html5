import { class_157 } from '../../../unidentified/class_157';
import { class_103 } from '../../../unidentified/class_103';

// 780 obf: bootstrap.pz.k
let field_4696: unknown;
// 780 obf: bootstrap.pz.d
let field_4697: unknown;
// 780 obf: bootstrap.pz.n
const field_4698 = 65535;
// 780 obf: bootstrap.pz.o
let field_4699: typeof class_157 | null;

// 780 obf: bootstrap.pz.g
// 780 obf: bootstrap.pz
export class MaterialManager {
    // 780 obf: bootstrap.pz.j
    static #field_4700: unknown;

    // 780 obf: bootstrap.pz.i
    static #field_4701: number;

    // 780 obf: bootstrap.pz.f
    static #field_4702: class_103[] | null = null;

    private constructor() {}

    // 780 obf: bootstrap.pz._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: unknown;
        // 780 obf: bootstrap._cph
        field_1006: unknown;
        // 780 obf: bootstrap._wex
        materialCount: unknown;
        // 780 obf: bootstrap._wey
        materialArrayLength: number;
        // 780 obf: bootstrap._wfa
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4696 = arg0.js5ResourceProvider;
            field_4697 = arg0.field_1006;
            field_4699 = class_157;
            (field_4699.method_7 as ((arg0: typeof field_4696, arg1: typeof field_4697) => void) & typeof field_4699.method_7)(
                field_4696,
                field_4697
            );
        } else {
            MaterialManager.#field_4700 = arg0.materialCount;
            MaterialManager.#field_4701 = arg0.materialArrayLength;
            MaterialManager.#field_4702 = arg0.materials as class_103[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_4701; var1++) {
                if (MaterialManager.#field_4702![var1] !== undefined) {
                    MaterialManager.#field_4702![var1] = new (
                        class_103 as (new (arg0: undefined, arg1: class_103) => class_103) & typeof class_103
                    )(undefined, MaterialManager.#field_4702![var1]);
                }
            }
            if (MaterialManager.#field_4702![MaterialManager.#field_4701] !== undefined) {
                MaterialManager.#field_4702![field_4698] = new (
                    class_103 as (new (arg0: undefined, arg1: class_103) => class_103) & typeof class_103
                )(undefined, MaterialManager.#field_4702![MaterialManager.#field_4701]);
            }
        }
    }

    // 780 obf: bootstrap.pz._bcy
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_4701 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_4701; var2++) {
            if (MaterialManager.#field_4702![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_4702![var2].serialize();
            }
        }
        if (MaterialManager.#field_4702![field_4698] !== undefined) {
            var1[MaterialManager.#field_4701] = MaterialManager.#field_4702![field_4698].serialize();
        }
        return {
            materialCount: MaterialManager.#field_4700,
            materialArrayLength: MaterialManager.#field_4701,
            materials: var1
        };
    }

    // 780 obf: bootstrap.pz._sru
    static method_782(): unknown {
        return MaterialManager.#field_4700;
    }

    // 780 obf: bootstrap.pz._wfc
    static method_830(): class_103[] | null {
        return MaterialManager.#field_4702;
    }

    // 780 obf: bootstrap.pz._wfd
    static method_831(): boolean {
        return MaterialManager.#field_4702 !== null;
    }

    // 780 obf: bootstrap.pz._iat
    static method_801(arg0: number): class_103 {
        if (MaterialManager.#field_4702 === null) {
            throw new Error('1537 ');
        }
        return MaterialManager.#field_4702[arg0];
    }

    // 780 obf: bootstrap.pz._rn
    static method_567(): void {
        if (MaterialManager.#field_4702 === null) {
            const var1 = field_4699!.method_452();
            if (var1) {
                MaterialManager.#field_4701 = field_4699!.method_783();
                MaterialManager.#field_4700 = field_4699!.method_782();
                const var2 = field_4699!.method_784();
                MaterialManager.#field_4702 = new Array<class_103>(MaterialManager.#field_4701);
                for (let var3 = 0; var3 < MaterialManager.#field_4701; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_4702[var3] = new class_103(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_4702[field_4698] = new (class_103 as (new (arg0: unknown) => class_103) & typeof class_103)(
                    field_4699!.method_785()
                );
                field_4699!.method_607();
                field_4699 = null;
            }
        }
    }
}
