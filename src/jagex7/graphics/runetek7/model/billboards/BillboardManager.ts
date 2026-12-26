import type { class_62 } from '../../../../unidentified/class_62';
import { class_45 } from '../../../../unidentified/class_45';
import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';

// Candidate method: _bi = init
// Candidate method: _rm = mainLogic

// 789 obf: bootstrap.bpy.d
let field_4771: unknown;
// 789 obf: bootstrap.bpy.c
let field_4772: unknown;
// 789 obf: bootstrap.bpy.g
let field_4773: typeof BillboardRawLoader | null;

// 789 obf: bootstrap.bpy.f
// 789 obf: bootstrap.bpy
export class BillboardManager {
    // 789 obf: bootstrap.bpy.b
    static #field_4774: unknown;

    // 789 obf: bootstrap.bpy.e
    static #field_4775: number;

    // 789 obf: bootstrap.bpy.a
    static #field_4776: (class_45 | null)[] | null = null;

    private constructor() {}

    // 789 obf: bootstrap.bpy._fxt
    static method_409(): unknown {
        return BillboardManager.#field_4774;
    }

    // 789 obf: bootstrap.bpy._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: unknown;
        // 789 obf: bootstrap._cpx
        field_935: unknown;
        // 789 obf: bootstrap._fwz
        field_874: unknown;
        // 789 obf: bootstrap._uym
        billboardCount: number;
        // 789 obf: bootstrap._uyn
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4771 = arg0.js5ResourceProvider;
            field_4772 = arg0.field_935;
            field_4773 = BillboardRawLoader;
            (field_4773.method_27 as ((arg0: typeof field_4771, arg1: typeof field_4772) => void) & typeof field_4773.method_27)(
                field_4771,
                field_4772
            );
        } else {
            BillboardManager.#field_4774 = arg0.field_874;
            BillboardManager.#field_4775 = arg0.billboardCount;
            BillboardManager.#field_4776 = arg0.billboardTypes as (class_45 | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_4775; var1++) {
                if (BillboardManager.#field_4776![var1] !== undefined) {
                    BillboardManager.#field_4776![var1] = new (
                        class_45 as (new (arg0: { serializedModel: class_45 | null }) => class_45) & typeof class_45
                    )({
                        serializedModel: BillboardManager.#field_4776![var1]
                    });
                }
            }
        }
    }

    // 789 obf: bootstrap.bpy._bch
    static serialize(): { field_874: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_4775);
        for (let var2 = 0; var2 < BillboardManager.#field_4775; var2++) {
            if (BillboardManager.#field_4776![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_4776![var2]!.serialize();
            }
        }
        return {
            field_874: BillboardManager.#field_4774,
            billboardCount: BillboardManager.#field_4775,
            billboardTypes: var1
        };
    }

    // 789 obf: bootstrap.bpy._uyp
    static method_935(): boolean {
        return BillboardManager.#field_4776 !== null;
    }

    // 789 obf: bootstrap.bpy._bbp
    static method_861(arg0: number): class_45 | null {
        if (BillboardManager.#field_4776 === null) {
            throw new Error('1282 ');
        }
        return BillboardManager.#field_4776[arg0];
    }

    // 789 obf: bootstrap.bpy._rm
    static method_142(): void {
        if (BillboardManager.#field_4776 === null) {
            const var1 = field_4773!.method_138();
            if (var1) {
                BillboardManager.#field_4775 = field_4773!.method_852();
                BillboardManager.#field_4774 = field_4773!.method_409();
                const var2 = field_4773!.method_853();
                BillboardManager.#field_4776 = new Array<class_45 | null>(BillboardManager.#field_4775);
                for (let var3 = 0; var3 < BillboardManager.#field_4775; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_4776[var3] = new class_45({
                            myID: var3,
                            textureID: var2![var3].method_735(),
                            field_783: var2![var3].method_736(),
                            field_784: var2![var3].method_737(),
                            blendMode: var2![var3].method_91(),
                            field_785: var2![var3].method_738(),
                            field_786: var2![var3].method_739(),
                            field_787: var2![var3].method_740()
                        });
                    } else {
                        BillboardManager.#field_4776[var3] = null;
                    }
                }
                field_4773!.method_135();
                field_4773 = null;
            }
        }
    }
}
