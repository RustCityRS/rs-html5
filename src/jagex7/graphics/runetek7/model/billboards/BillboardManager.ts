import type { class_55 } from '../../../../unidentified/class_55';
import { class_147 } from '../../../../unidentified/class_147';
import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';

// Candidate method: _bi = init
// Candidate method: _rn = mainLogic

// 780 obf: bootstrap.bmp.b
let field_4747: unknown;
// 780 obf: bootstrap.bmp.h
let field_4748: unknown;
// 780 obf: bootstrap.bmp.g
let field_4749: typeof BillboardRawLoader | null;

// 780 obf: bootstrap.bmp.f
// 780 obf: bootstrap.bmp
export class BillboardManager {
    // 780 obf: bootstrap.bmp.e
    static #field_4750: unknown;

    // 780 obf: bootstrap.bmp.c
    static #field_4751: number;

    // 780 obf: bootstrap.bmp.a
    static #field_4752: (class_147 | null)[] | null = null;

    private constructor() {}

    // 780 obf: bootstrap.bmp._fvf
    static method_885(): unknown {
        return BillboardManager.#field_4750;
    }

    // 780 obf: bootstrap.bmp._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: unknown;
        // 780 obf: bootstrap._cpj
        field_1041: unknown;
        // 780 obf: bootstrap._fuj
        field_1042: unknown;
        // 780 obf: bootstrap._ulm
        billboardCount: number;
        // 780 obf: bootstrap._ulo
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4747 = arg0.js5ResourceProvider;
            field_4748 = arg0.field_1041;
            field_4749 = BillboardRawLoader;
            (field_4749.method_7 as ((arg0: typeof field_4747, arg1: typeof field_4748) => void) & typeof field_4749.method_7)(
                field_4747,
                field_4748
            );
        } else {
            BillboardManager.#field_4750 = arg0.field_1042;
            BillboardManager.#field_4751 = arg0.billboardCount;
            BillboardManager.#field_4752 = arg0.billboardTypes as (class_147 | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_4751; var1++) {
                if (BillboardManager.#field_4752![var1] !== undefined) {
                    BillboardManager.#field_4752![var1] = new (
                        class_147 as (new (arg0: { serializedModel: class_147 | null }) => class_147) & typeof class_147
                    )({
                        serializedModel: BillboardManager.#field_4752![var1]
                    });
                }
            }
        }
    }

    // 780 obf: bootstrap.bmp._bcy
    static serialize(): { field_1042: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_4751);
        for (let var2 = 0; var2 < BillboardManager.#field_4751; var2++) {
            if (BillboardManager.#field_4752![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_4752![var2]!.serialize();
            }
        }
        return {
            field_1042: BillboardManager.#field_4750,
            billboardCount: BillboardManager.#field_4751,
            billboardTypes: var1
        };
    }

    // 780 obf: bootstrap.bmp._ulq
    static method_898(): boolean {
        return BillboardManager.#field_4752 !== null;
    }

    // 780 obf: bootstrap.bmp._bcg
    static method_899(arg0: number): class_147 | null {
        if (BillboardManager.#field_4752 === null) {
            throw new Error('1456 ');
        }
        return BillboardManager.#field_4752[arg0];
    }

    // 780 obf: bootstrap.bmp._rn
    static method_567(): void {
        if (BillboardManager.#field_4752 === null) {
            const var1 = field_4749!.method_452();
            if (var1) {
                BillboardManager.#field_4751 = field_4749!.method_895();
                BillboardManager.#field_4750 = field_4749!.method_885();
                const var2 = field_4749!.method_896();
                BillboardManager.#field_4752 = new Array<class_147 | null>(BillboardManager.#field_4751);
                for (let var3 = 0; var3 < BillboardManager.#field_4751; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_4752[var3] = new class_147({
                            myID: var3,
                            textureID: var2![var3].method_199(),
                            field_1037: var2![var3].method_891(),
                            field_1038: var2![var3].method_892(),
                            blendMode: var2![var3].method_113(),
                            field_1039: var2![var3].method_893(),
                            field_1040: var2![var3].method_894(),
                            field_432: var2![var3].method_814()
                        });
                    } else {
                        BillboardManager.#field_4752[var3] = null;
                    }
                }
                field_4749!.method_607();
                field_4749 = null;
            }
        }
    }
}
