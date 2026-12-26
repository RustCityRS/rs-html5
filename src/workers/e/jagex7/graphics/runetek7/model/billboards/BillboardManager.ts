import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 780 obf: e.eim.b
let field_7962: unknown;
// 780 obf: e.eim.a
let field_7963: unknown;
// 780 obf: e.eim.g
let field_7964: typeof BillboardRawLoader | null;

// 780 obf: e.eim.d
// 780 obf: e.eim
export class BillboardManager {
    // 780 obf: e.eim.c
    static #field_7965: unknown;

    // 780 obf: e.eim.h
    static #field_7966: number;

    // 780 obf: e.eim.e
    static #field_7967: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 780 obf: e.eim._gmv
    static method_5572(): unknown {
        return BillboardManager.#field_7965;
    }

    // 780 obf: e.eim._bg
    static init(arg0: {
        // 780 obf: e._bk
        js5ResourceProvider: unknown;
        // 780 obf: e._bei
        configBillboardJs5: unknown;
        // 780 obf: e._fuj
        field_7277: unknown;
        // 780 obf: e._ulm
        billboardCount: number;
        // 780 obf: e._ulo
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_7962 = arg0.js5ResourceProvider;
            field_7963 = arg0.configBillboardJs5;
            field_7964 = BillboardRawLoader;
            (field_7964.init as ((arg0: typeof field_7962, arg1: typeof field_7963) => void) & typeof field_7964.init)(
                field_7962,
                field_7963
            );
        } else {
            BillboardManager.#field_7965 = arg0.field_7277;
            BillboardManager.#field_7966 = arg0.billboardCount;
            BillboardManager.#field_7967 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_7966; var1++) {
                if (BillboardManager.#field_7967![var1] !== undefined) {
                    BillboardManager.#field_7967![var1] = new (
                        BillboardType as (new (arg0: { serializedModel: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        serializedModel: BillboardManager.#field_7967![var1]
                    });
                }
            }
        }
    }

    // 780 obf: e.eim._rv
    static serialize(): { field_7277: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_7966);
        for (let var2 = 0; var2 < BillboardManager.#field_7966; var2++) {
            if (BillboardManager.#field_7967![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_7967![var2]!.serialize();
            }
        }
        return {
            field_7277: BillboardManager.#field_7965,
            billboardCount: BillboardManager.#field_7966,
            billboardTypes: var1
        };
    }

    // 780 obf: e.eim._pyv
    static method_5658(): boolean {
        return BillboardManager.#field_7967 !== null;
    }

    // 780 obf: e.eim._bhw
    static method_5573(arg0: number): BillboardType | null {
        if (BillboardManager.#field_7967 === null) {
            throw new Error('2049 ');
        }
        return BillboardManager.#field_7967[arg0];
    }

    // 780 obf: e.eim._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_7967 === null) {
            const var1 = field_7964!.service();
            if (var1) {
                BillboardManager.#field_7966 = field_7964!.method_5655();
                BillboardManager.#field_7965 = field_7964!.method_5572();
                const var2 = field_7964!.method_5656();
                BillboardManager.#field_7967 = new Array<BillboardType | null>(BillboardManager.#field_7966);
                for (let var3 = 0; var3 < BillboardManager.#field_7966; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_7967[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_7273: var2![var3].method_5569(),
                            field_7274: var2![var3].method_5570(),
                            blendMode: var2![var3].getBlendMode(),
                            field_7275: var2![var3].method_5571(),
                            field_7276: var2![var3].method_5654(),
                            field_7114: var2![var3].method_5619()
                        });
                    } else {
                        BillboardManager.#field_7967[var3] = null;
                    }
                }
                field_7964!.destroy();
                field_7964 = null;
            }
        }
    }
}
