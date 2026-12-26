import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 780 obf: g.fkw.b
let field_9230: unknown;
// 780 obf: g.fkw.a
let field_9231: unknown;
// 780 obf: g.fkw.g
let field_9232: typeof BillboardRawLoader | null;

// 780 obf: g.fkw.d
// 780 obf: g.fkw
export class BillboardManager {
    // 780 obf: g.fkw.c
    static #field_9233: unknown;

    // 780 obf: g.fkw.h
    static #field_9234: number;

    // 780 obf: g.fkw.e
    static #field_9235: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 780 obf: g.fkw._gmv
    static method_6530(): unknown {
        return BillboardManager.#field_9233;
    }

    // 780 obf: g.fkw._bg
    static init(arg0: {
        // 780 obf: g._bk
        js5ResourceProvider: unknown;
        // 780 obf: g._bei
        configBillboardJs5: unknown;
        // 780 obf: g._fuj
        field_8618: unknown;
        // 780 obf: g._ulm
        billboardCount: number;
        // 780 obf: g._ulo
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9230 = arg0.js5ResourceProvider;
            field_9231 = arg0.configBillboardJs5;
            field_9232 = BillboardRawLoader;
            (field_9232.init as ((arg0: typeof field_9230, arg1: typeof field_9231) => void) & typeof field_9232.init)(
                field_9230,
                field_9231
            );
        } else {
            BillboardManager.#field_9233 = arg0.field_8618;
            BillboardManager.#field_9234 = arg0.billboardCount;
            BillboardManager.#field_9235 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_9234; var1++) {
                if (BillboardManager.#field_9235![var1] !== undefined) {
                    BillboardManager.#field_9235![var1] = new (
                        BillboardType as (new (arg0: { field_8180: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        field_8180: BillboardManager.#field_9235![var1]
                    });
                }
            }
        }
    }

    // 780 obf: g.fkw._rv
    static serialize(): { field_8618: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_9234);
        for (let var2 = 0; var2 < BillboardManager.#field_9234; var2++) {
            if (BillboardManager.#field_9235![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_9235![var2]!.serialize();
            }
        }
        return {
            field_8618: BillboardManager.#field_9233,
            billboardCount: BillboardManager.#field_9234,
            billboardTypes: var1
        };
    }

    // 780 obf: g.fkw._pyv
    static method_6534(): boolean {
        return BillboardManager.#field_9235 !== null;
    }

    // 780 obf: g.fkw._bhw
    static method_6535(arg0: number): BillboardType | null {
        if (BillboardManager.#field_9235 === null) {
            throw new Error('2773 ');
        }
        return BillboardManager.#field_9235[arg0];
    }

    // 780 obf: g.fkw._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_9235 === null) {
            const var1 = field_9232!.service();
            if (var1) {
                BillboardManager.#field_9234 = field_9232!.method_6531();
                BillboardManager.#field_9233 = field_9232!.method_6530();
                const var2 = field_9232!.method_6532();
                BillboardManager.#field_9235 = new Array<BillboardType | null>(BillboardManager.#field_9234);
                for (let var3 = 0; var3 < BillboardManager.#field_9234; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_9235[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_8614: var2![var3].method_6526(),
                            field_8615: var2![var3].method_6527(),
                            blendMode: var2![var3].getBlendMode(),
                            field_8616: var2![var3].method_6528(),
                            field_8617: var2![var3].method_6529(),
                            field_8421: var2![var3].method_6524()
                        });
                    } else {
                        BillboardManager.#field_9235[var3] = null;
                    }
                }
                field_9232!.destroy();
                field_9232 = null;
            }
        }
    }
}
