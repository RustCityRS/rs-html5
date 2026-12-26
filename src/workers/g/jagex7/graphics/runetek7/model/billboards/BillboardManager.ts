import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 783 obf: g.fkw.b
let field_9259: unknown;
// 783 obf: g.fkw.a
let field_9260: unknown;
// 783 obf: g.fkw.g
let field_9261: typeof BillboardRawLoader | null;

// 783 obf: g.fkw.d
// 783 obf: g.fkw
export class BillboardManager {
    // 783 obf: g.fkw.c
    static #field_9262: unknown;

    // 783 obf: g.fkw.h
    static #field_9263: number;

    // 783 obf: g.fkw.e
    static #field_9264: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 783 obf: g.fkw._gmv
    static method_6557(): unknown {
        return BillboardManager.#field_9262;
    }

    // 783 obf: g.fkw._bg
    static init(arg0: {
        // 783 obf: g._bk
        js5ResourceProvider: unknown;
        // 783 obf: g._bei
        configBillboardJs5: unknown;
        // 783 obf: g._fty
        field_8647: unknown;
        // 783 obf: g._umi
        billboardCount: number;
        // 783 obf: g._umk
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9259 = arg0.js5ResourceProvider;
            field_9260 = arg0.configBillboardJs5;
            field_9261 = BillboardRawLoader;
            (field_9261.init as ((arg0: typeof field_9259, arg1: typeof field_9260) => void) & typeof field_9261.init)(
                field_9259,
                field_9260
            );
        } else {
            BillboardManager.#field_9262 = arg0.field_8647;
            BillboardManager.#field_9263 = arg0.billboardCount;
            BillboardManager.#field_9264 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_9263; var1++) {
                if (BillboardManager.#field_9264![var1] !== undefined) {
                    BillboardManager.#field_9264![var1] = new (
                        BillboardType as (new (arg0: { field_8208: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        field_8208: BillboardManager.#field_9264![var1]
                    });
                }
            }
        }
    }

    // 783 obf: g.fkw._rv
    static serialize(): { field_8647: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_9263);
        for (let var2 = 0; var2 < BillboardManager.#field_9263; var2++) {
            if (BillboardManager.#field_9264![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_9264![var2]!.serialize();
            }
        }
        return {
            field_8647: BillboardManager.#field_9262,
            billboardCount: BillboardManager.#field_9263,
            billboardTypes: var1
        };
    }

    // 783 obf: g.fkw._pyv
    static method_6561(): boolean {
        return BillboardManager.#field_9264 !== null;
    }

    // 783 obf: g.fkw._bhw
    static method_6562(arg0: number): BillboardType | null {
        if (BillboardManager.#field_9264 === null) {
            throw new Error('2773 ');
        }
        return BillboardManager.#field_9264[arg0];
    }

    // 783 obf: g.fkw._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_9264 === null) {
            const var1 = field_9261!.service();
            if (var1) {
                BillboardManager.#field_9263 = field_9261!.method_6558();
                BillboardManager.#field_9262 = field_9261!.method_6557();
                const var2 = field_9261!.method_6559();
                BillboardManager.#field_9264 = new Array<BillboardType | null>(BillboardManager.#field_9263);
                for (let var3 = 0; var3 < BillboardManager.#field_9263; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_9264[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_8643: var2![var3].method_6553(),
                            field_8644: var2![var3].method_6554(),
                            blendMode: var2![var3].getBlendMode(),
                            field_8645: var2![var3].method_6555(),
                            field_8646: var2![var3].method_6556(),
                            field_8449: var2![var3].method_6551()
                        });
                    } else {
                        BillboardManager.#field_9264[var3] = null;
                    }
                }
                field_9261!.destroy();
                field_9261 = null;
            }
        }
    }
}
