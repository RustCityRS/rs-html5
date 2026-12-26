import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 854 obf: f.eim.b
let field_8306: unknown;
// 854 obf: f.eim.a
let field_8307: unknown;
// 854 obf: f.eim.g
let field_8308: typeof BillboardRawLoader | null;

// 854 obf: f.eim.d
// 854 obf: f.eim
export class BillboardManager {
    // 854 obf: f.eim.c
    static #field_8309: unknown;

    // 854 obf: f.eim.h
    static #field_8310: number;

    // 854 obf: f.eim.e
    static #field_8311: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 854 obf: f.eim._gmv
    static method_5825(): unknown {
        return BillboardManager.#field_8309;
    }

    // 854 obf: f.eim._bg
    static init(arg0: {
        // 854 obf: f._bk
        js5ResourceProvider: unknown;
        // 854 obf: f._bei
        configBillboardJs5: unknown;
        // 854 obf: f._fyf
        field_7620: unknown;
        // 854 obf: f._wax
        billboardCount: number;
        // 854 obf: f._way
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8306 = arg0.js5ResourceProvider;
            field_8307 = arg0.configBillboardJs5;
            field_8308 = BillboardRawLoader;
            (field_8308.init as ((arg0: typeof field_8306, arg1: typeof field_8307) => void) & typeof field_8308.init)(
                field_8306,
                field_8307
            );
        } else {
            BillboardManager.#field_8309 = arg0.field_7620;
            BillboardManager.#field_8310 = arg0.billboardCount;
            BillboardManager.#field_8311 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_8310; var1++) {
                if (BillboardManager.#field_8311![var1] !== undefined) {
                    BillboardManager.#field_8311![var1] = new (
                        BillboardType as (new (arg0: { serializedModel: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        serializedModel: BillboardManager.#field_8311![var1]
                    });
                }
            }
        }
    }

    // 854 obf: f.eim._rv
    static serialize(): { field_7620: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_8310);
        for (let var2 = 0; var2 < BillboardManager.#field_8310; var2++) {
            if (BillboardManager.#field_8311![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_8311![var2]!.serialize();
            }
        }
        return {
            field_7620: BillboardManager.#field_8309,
            billboardCount: BillboardManager.#field_8310,
            billboardTypes: var1
        };
    }

    // 854 obf: f.eim._pyv
    static method_5907(): boolean {
        return BillboardManager.#field_8311 !== null;
    }

    // 854 obf: f.eim._bhw
    static method_5826(arg0: number): BillboardType | null {
        if (BillboardManager.#field_8311 === null) {
            throw new Error('2049 ');
        }
        return BillboardManager.#field_8311[arg0];
    }

    // 854 obf: f.eim._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_8311 === null) {
            const var1 = field_8308!.service();
            if (var1) {
                BillboardManager.#field_8310 = field_8308!.method_5904();
                BillboardManager.#field_8309 = field_8308!.method_5825();
                const var2 = field_8308!.method_5905();
                BillboardManager.#field_8311 = new Array<BillboardType | null>(BillboardManager.#field_8310);
                for (let var3 = 0; var3 < BillboardManager.#field_8310; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_8311[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_7616: var2![var3].method_5822(),
                            field_7617: var2![var3].method_5823(),
                            blendMode: var2![var3].getBlendMode(),
                            field_7618: var2![var3].method_5824(),
                            field_7619: var2![var3].method_5903(),
                            field_7457: var2![var3].method_5868()
                        });
                    } else {
                        BillboardManager.#field_8311[var3] = null;
                    }
                }
                field_8308!.destroy();
                field_8308 = null;
            }
        }
    }
}
