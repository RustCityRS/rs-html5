import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 855 obf: h.fkw.b
let field_9572: unknown;
// 855 obf: h.fkw.a
let field_9573: unknown;
// 855 obf: h.fkw.g
let field_9574: typeof BillboardRawLoader | null;

// 855 obf: h.fkw.d
// 855 obf: h.fkw
export class BillboardManager {
    // 855 obf: h.fkw.c
    static #field_9575: unknown;

    // 855 obf: h.fkw.h
    static #field_9576: number;

    // 855 obf: h.fkw.e
    static #field_9577: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 855 obf: h.fkw._gmv
    static method_6785(): unknown {
        return BillboardManager.#field_9575;
    }

    // 855 obf: h.fkw._bg
    static init(arg0: {
        // 855 obf: h._bk
        js5ResourceProvider: unknown;
        // 855 obf: h._bei
        configBillboardJs5: unknown;
        // 855 obf: h._fyk
        field_8955: unknown;
        // 855 obf: h._wac
        billboardCount: number;
        // 855 obf: h._wae
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9572 = arg0.js5ResourceProvider;
            field_9573 = arg0.configBillboardJs5;
            field_9574 = BillboardRawLoader;
            (field_9574.init as ((arg0: typeof field_9572, arg1: typeof field_9573) => void) & typeof field_9574.init)(
                field_9572,
                field_9573
            );
        } else {
            BillboardManager.#field_9575 = arg0.field_8955;
            BillboardManager.#field_9576 = arg0.billboardCount;
            BillboardManager.#field_9577 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_9576; var1++) {
                if (BillboardManager.#field_9577![var1] !== undefined) {
                    BillboardManager.#field_9577![var1] = new (
                        BillboardType as (new (arg0: { field_8516: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        field_8516: BillboardManager.#field_9577![var1]
                    });
                }
            }
        }
    }

    // 855 obf: h.fkw._rv
    static serialize(): { field_8955: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_9576);
        for (let var2 = 0; var2 < BillboardManager.#field_9576; var2++) {
            if (BillboardManager.#field_9577![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_9577![var2]!.serialize();
            }
        }
        return {
            field_8955: BillboardManager.#field_9575,
            billboardCount: BillboardManager.#field_9576,
            billboardTypes: var1
        };
    }

    // 855 obf: h.fkw._pyv
    static method_6789(): boolean {
        return BillboardManager.#field_9577 !== null;
    }

    // 855 obf: h.fkw._bhw
    static method_6790(arg0: number): BillboardType | null {
        if (BillboardManager.#field_9577 === null) {
            throw new Error('2773 ');
        }
        return BillboardManager.#field_9577[arg0];
    }

    // 855 obf: h.fkw._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_9577 === null) {
            const var1 = field_9574!.service();
            if (var1) {
                BillboardManager.#field_9576 = field_9574!.method_6786();
                BillboardManager.#field_9575 = field_9574!.method_6785();
                const var2 = field_9574!.method_6787();
                BillboardManager.#field_9577 = new Array<BillboardType | null>(BillboardManager.#field_9576);
                for (let var3 = 0; var3 < BillboardManager.#field_9576; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_9577[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_8951: var2![var3].method_6781(),
                            field_8952: var2![var3].method_6782(),
                            blendMode: var2![var3].getBlendMode(),
                            field_8953: var2![var3].method_6783(),
                            field_8954: var2![var3].method_6784(),
                            field_8757: var2![var3].method_6779()
                        });
                    } else {
                        BillboardManager.#field_9577[var3] = null;
                    }
                }
                field_9574!.destroy();
                field_9574 = null;
            }
        }
    }
}
