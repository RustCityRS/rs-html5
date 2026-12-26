import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 822 obf: e.eim.b
let field_8326: unknown;
// 822 obf: e.eim.a
let field_8327: unknown;
// 822 obf: e.eim.g
let field_8328: typeof BillboardRawLoader | null;

// 822 obf: e.eim.d
// 822 obf: e.eim
export class BillboardManager {
    // 822 obf: e.eim.c
    static #field_8329: unknown;

    // 822 obf: e.eim.h
    static #field_8330: number;

    // 822 obf: e.eim.e
    static #field_8331: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 822 obf: e.eim._gmv
    static method_5835(): unknown {
        return BillboardManager.#field_8329;
    }

    // 822 obf: e.eim._bg
    static init(arg0: {
        // 822 obf: e._bk
        js5ResourceProvider: unknown;
        // 822 obf: e._bei
        configBillboardJs5: unknown;
        // 822 obf: e._fzu
        field_7639: unknown;
        // 822 obf: e._vny
        billboardCount: number;
        // 822 obf: e._voa
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8326 = arg0.js5ResourceProvider;
            field_8327 = arg0.configBillboardJs5;
            field_8328 = BillboardRawLoader;
            (field_8328.init as ((arg0: typeof field_8326, arg1: typeof field_8327) => void) & typeof field_8328.init)(
                field_8326,
                field_8327
            );
        } else {
            BillboardManager.#field_8329 = arg0.field_7639;
            BillboardManager.#field_8330 = arg0.billboardCount;
            BillboardManager.#field_8331 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_8330; var1++) {
                if (BillboardManager.#field_8331![var1] !== undefined) {
                    BillboardManager.#field_8331![var1] = new (
                        BillboardType as (new (arg0: { serializedModel: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        serializedModel: BillboardManager.#field_8331![var1]
                    });
                }
            }
        }
    }

    // 822 obf: e.eim._rv
    static serialize(): { field_7639: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_8330);
        for (let var2 = 0; var2 < BillboardManager.#field_8330; var2++) {
            if (BillboardManager.#field_8331![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_8331![var2]!.serialize();
            }
        }
        return {
            field_7639: BillboardManager.#field_8329,
            billboardCount: BillboardManager.#field_8330,
            billboardTypes: var1
        };
    }

    // 822 obf: e.eim._pyv
    static method_5921(): boolean {
        return BillboardManager.#field_8331 !== null;
    }

    // 822 obf: e.eim._bhw
    static method_5836(arg0: number): BillboardType | null {
        if (BillboardManager.#field_8331 === null) {
            throw new Error('2049 ');
        }
        return BillboardManager.#field_8331[arg0];
    }

    // 822 obf: e.eim._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_8331 === null) {
            const var1 = field_8328!.service();
            if (var1) {
                BillboardManager.#field_8330 = field_8328!.method_5918();
                BillboardManager.#field_8329 = field_8328!.method_5835();
                const var2 = field_8328!.method_5919();
                BillboardManager.#field_8331 = new Array<BillboardType | null>(BillboardManager.#field_8330);
                for (let var3 = 0; var3 < BillboardManager.#field_8330; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_8331[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_7635: var2![var3].method_5832(),
                            field_7636: var2![var3].method_5833(),
                            blendMode: var2![var3].getBlendMode(),
                            field_7637: var2![var3].method_5834(),
                            field_7638: var2![var3].method_5917(),
                            field_7478: var2![var3].method_5882()
                        });
                    } else {
                        BillboardManager.#field_8331[var3] = null;
                    }
                }
                field_8328!.destroy();
                field_8328 = null;
            }
        }
    }
}
