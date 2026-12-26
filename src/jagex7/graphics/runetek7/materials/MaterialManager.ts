import { class_54 } from '../../../unidentified/class_54';
import { class_55 } from '../../../unidentified/class_55';

// 831 obf: bootstrap.jd.r
let field_4838: unknown;
// 831 obf: bootstrap.jd.i
let field_4839: unknown;
// 831 obf: bootstrap.jd.j
const field_4840 = 65535;
// 831 obf: bootstrap.jd.k
let field_4841: typeof class_54 | null;

// 831 obf: bootstrap.jd.h
// 831 obf: bootstrap.jd
export class MaterialManager {
    // 831 obf: bootstrap.jd.e
    static #field_4842: unknown;

    // 831 obf: bootstrap.jd.d
    static #field_4843: number;

    // 831 obf: bootstrap.jd.b
    static #field_4844: class_55[] | null = null;

    private constructor() {}

    // 831 obf: bootstrap.jd._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bi
        js5ResourceProvider: unknown;
        // 831 obf: bootstrap._crh
        field_1250: unknown;
        // 831 obf: bootstrap._xvs
        materialCount: unknown;
        // 831 obf: bootstrap._xvu
        materialArrayLength: number;
        // 831 obf: bootstrap._xvw
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4838 = arg0.js5ResourceProvider;
            field_4839 = arg0.field_1250;
            field_4841 = class_54;
            (field_4841.method_21 as ((arg0: typeof field_4838, arg1: typeof field_4839) => void) & typeof field_4841.method_21)(
                field_4838,
                field_4839
            );
        } else {
            MaterialManager.#field_4842 = arg0.materialCount;
            MaterialManager.#field_4843 = arg0.materialArrayLength;
            MaterialManager.#field_4844 = arg0.materials as class_55[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_4843; var1++) {
                if (MaterialManager.#field_4844![var1] !== undefined) {
                    MaterialManager.#field_4844![var1] = new (
                        class_55 as (new (arg0: undefined, arg1: class_55) => class_55) & typeof class_55
                    )(undefined, MaterialManager.#field_4844![var1]);
                }
            }
            if (MaterialManager.#field_4844![MaterialManager.#field_4843] !== undefined) {
                MaterialManager.#field_4844![field_4840] = new (
                    class_55 as (new (arg0: undefined, arg1: class_55) => class_55) & typeof class_55
                )(undefined, MaterialManager.#field_4844![MaterialManager.#field_4843]);
            }
        }
    }

    // 831 obf: bootstrap.jd._bdo
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_4843 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_4843; var2++) {
            if (MaterialManager.#field_4844![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_4844![var2].serialize();
            }
        }
        if (MaterialManager.#field_4844![field_4840] !== undefined) {
            var1[MaterialManager.#field_4843] = MaterialManager.#field_4844![field_4840].serialize();
        }
        return {
            materialCount: MaterialManager.#field_4842,
            materialArrayLength: MaterialManager.#field_4843,
            materials: var1
        };
    }

    // 831 obf: bootstrap.jd._ubj
    static method_734(): unknown {
        return MaterialManager.#field_4842;
    }

    // 831 obf: bootstrap.jd._xvy
    static method_754(): class_55[] | null {
        return MaterialManager.#field_4844;
    }

    // 831 obf: bootstrap.jd._xvz
    static method_755(): boolean {
        return MaterialManager.#field_4844 !== null;
    }

    // 831 obf: bootstrap.jd._ine
    static method_756(arg0: number): class_55 {
        if (MaterialManager.#field_4844 === null) {
            throw new Error('943 ');
        }
        return MaterialManager.#field_4844[arg0];
    }

    // 831 obf: bootstrap.jd._sg
    static method_434(): void {
        if (MaterialManager.#field_4844 === null) {
            const var1 = field_4841!.service();
            if (var1) {
                MaterialManager.#field_4843 = field_4841!.method_735();
                MaterialManager.#field_4842 = field_4841!.method_734();
                const var2 = field_4841!.method_736();
                MaterialManager.#field_4844 = new Array<class_55>(MaterialManager.#field_4843);
                for (let var3 = 0; var3 < MaterialManager.#field_4843; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_4844[var3] = new class_55(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_4844[field_4840] = new (class_55 as (new (arg0: unknown) => class_55) & typeof class_55)(
                    field_4841!.method_737()
                );
                field_4841!.method_420();
                field_4841 = null;
            }
        }
    }
}
