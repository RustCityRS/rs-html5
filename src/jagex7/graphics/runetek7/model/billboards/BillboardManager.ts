import type { class_92 } from '../../../../unidentified/class_92';
import { class_23 } from '../../../../unidentified/class_23';
import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';

// Candidate method: _bg = init
// Candidate method: _rz = mainLogic

// 854 obf: bootstrap.blk.c
let field_4780: unknown;
// 854 obf: bootstrap.blk.h
let field_4781: unknown;
// 854 obf: bootstrap.blk.g
let field_4782: typeof BillboardRawLoader | null;

// 854 obf: bootstrap.blk.d
// 854 obf: bootstrap.blk
export class BillboardManager {
    // 854 obf: bootstrap.blk.e
    static #field_4783: unknown;

    // 854 obf: bootstrap.blk.b
    static #field_4784: number;

    // 854 obf: bootstrap.blk.a
    static #field_4785: (class_23 | null)[] | null = null;

    private constructor() {}

    // 854 obf: bootstrap.blk._fza
    static method_871(): unknown {
        return BillboardManager.#field_4783;
    }

    // 854 obf: bootstrap.blk._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 854 obf: bootstrap._cqw
        field_898: unknown;
        // 854 obf: bootstrap._fyf
        field_899: unknown;
        // 854 obf: bootstrap._wax
        billboardCount: number;
        // 854 obf: bootstrap._way
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4780 = arg0.js5ResourceProvider;
            field_4781 = arg0.field_898;
            field_4782 = BillboardRawLoader;
            (field_4782.method_1 as ((arg0: typeof field_4780, arg1: typeof field_4781) => void) & typeof field_4782.method_1)(
                field_4780,
                field_4781
            );
        } else {
            BillboardManager.#field_4783 = arg0.field_899;
            BillboardManager.#field_4784 = arg0.billboardCount;
            BillboardManager.#field_4785 = arg0.billboardTypes as (class_23 | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_4784; var1++) {
                if (BillboardManager.#field_4785![var1] !== undefined) {
                    BillboardManager.#field_4785![var1] = new (
                        class_23 as (new (arg0: { serializedModel: class_23 | null }) => class_23) & typeof class_23
                    )({
                        serializedModel: BillboardManager.#field_4785![var1]
                    });
                }
            }
        }
    }

    // 854 obf: bootstrap.blk._bcw
    static serialize(): { field_899: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_4784);
        for (let var2 = 0; var2 < BillboardManager.#field_4784; var2++) {
            if (BillboardManager.#field_4785![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_4785![var2]!.serialize();
            }
        }
        return {
            field_899: BillboardManager.#field_4783,
            billboardCount: BillboardManager.#field_4784,
            billboardTypes: var1
        };
    }

    // 854 obf: bootstrap.blk._wba
    static method_883(): boolean {
        return BillboardManager.#field_4785 !== null;
    }

    // 854 obf: bootstrap.blk._bcd
    static method_884(arg0: number): class_23 | null {
        if (BillboardManager.#field_4785 === null) {
            throw new Error('1878 ');
        }
        return BillboardManager.#field_4785[arg0];
    }

    // 854 obf: bootstrap.blk._rz
    static method_291(): void {
        if (BillboardManager.#field_4785 === null) {
            const var1 = field_4782!.service();
            if (var1) {
                BillboardManager.#field_4784 = field_4782!.method_880();
                BillboardManager.#field_4783 = field_4782!.method_871();
                const var2 = field_4782!.method_881();
                BillboardManager.#field_4785 = new Array<class_23 | null>(BillboardManager.#field_4784);
                for (let var3 = 0; var3 < BillboardManager.#field_4784; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_4785[var3] = new class_23({
                            myID: var3,
                            textureID: var2![var3].method_810(),
                            field_894: var2![var3].method_876(),
                            field_895: var2![var3].method_877(),
                            blendMode: var2![var3].method_378(),
                            field_896: var2![var3].method_878(),
                            field_897: var2![var3].method_879(),
                            field_566: var2![var3].method_500()
                        });
                    } else {
                        BillboardManager.#field_4785[var3] = null;
                    }
                }
                field_4782!.method_302();
                field_4782 = null;
            }
        }
    }
}
