import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 854 obf: g.fkw.b
let field_9578: unknown;
// 854 obf: g.fkw.a
let field_9579: unknown;
// 854 obf: g.fkw.g
let field_9580: typeof BillboardRawLoader | null;

// 854 obf: g.fkw.d
// 854 obf: g.fkw
export class BillboardManager {
    // 854 obf: g.fkw.c
    static #field_9581: unknown;

    // 854 obf: g.fkw.h
    static #field_9582: number;

    // 854 obf: g.fkw.e
    static #field_9583: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 854 obf: g.fkw._gmv
    static method_6780(): unknown {
        return BillboardManager.#field_9581;
    }

    // 854 obf: g.fkw._bg
    static init(arg0: {
        // 854 obf: g._bk
        js5ResourceProvider: unknown;
        // 854 obf: g._bei
        configBillboardJs5: unknown;
        // 854 obf: g._fyf
        field_8961: unknown;
        // 854 obf: g._wax
        billboardCount: number;
        // 854 obf: g._way
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9578 = arg0.js5ResourceProvider;
            field_9579 = arg0.configBillboardJs5;
            field_9580 = BillboardRawLoader;
            (field_9580.init as ((arg0: typeof field_9578, arg1: typeof field_9579) => void) & typeof field_9580.init)(
                field_9578,
                field_9579
            );
        } else {
            BillboardManager.#field_9581 = arg0.field_8961;
            BillboardManager.#field_9582 = arg0.billboardCount;
            BillboardManager.#field_9583 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_9582; var1++) {
                if (BillboardManager.#field_9583![var1] !== undefined) {
                    BillboardManager.#field_9583![var1] = new (
                        BillboardType as (new (arg0: { field_8524: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        field_8524: BillboardManager.#field_9583![var1]
                    });
                }
            }
        }
    }

    // 854 obf: g.fkw._rv
    static serialize(): { field_8961: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_9582);
        for (let var2 = 0; var2 < BillboardManager.#field_9582; var2++) {
            if (BillboardManager.#field_9583![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_9583![var2]!.serialize();
            }
        }
        return {
            field_8961: BillboardManager.#field_9581,
            billboardCount: BillboardManager.#field_9582,
            billboardTypes: var1
        };
    }

    // 854 obf: g.fkw._pyv
    static method_6784(): boolean {
        return BillboardManager.#field_9583 !== null;
    }

    // 854 obf: g.fkw._bhw
    static method_6785(arg0: number): BillboardType | null {
        if (BillboardManager.#field_9583 === null) {
            throw new Error('2773 ');
        }
        return BillboardManager.#field_9583[arg0];
    }

    // 854 obf: g.fkw._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_9583 === null) {
            const var1 = field_9580!.service();
            if (var1) {
                BillboardManager.#field_9582 = field_9580!.method_6781();
                BillboardManager.#field_9581 = field_9580!.method_6780();
                const var2 = field_9580!.method_6782();
                BillboardManager.#field_9583 = new Array<BillboardType | null>(BillboardManager.#field_9582);
                for (let var3 = 0; var3 < BillboardManager.#field_9582; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_9583[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_8957: var2![var3].method_6776(),
                            field_8958: var2![var3].method_6777(),
                            blendMode: var2![var3].getBlendMode(),
                            field_8959: var2![var3].method_6778(),
                            field_8960: var2![var3].method_6779(),
                            field_8763: var2![var3].method_6774()
                        });
                    } else {
                        BillboardManager.#field_9583[var3] = null;
                    }
                }
                field_9580!.destroy();
                field_9580 = null;
            }
        }
    }
}
