import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 855 obf: f.eim.b
let field_8298: unknown;
// 855 obf: f.eim.a
let field_8299: unknown;
// 855 obf: f.eim.g
let field_8300: typeof BillboardRawLoader | null;

// 855 obf: f.eim.d
// 855 obf: f.eim
export class BillboardManager {
    // 855 obf: f.eim.c
    static #field_8301: unknown;

    // 855 obf: f.eim.h
    static #field_8302: number;

    // 855 obf: f.eim.e
    static #field_8303: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 855 obf: f.eim._gmv
    static method_5832(): unknown {
        return BillboardManager.#field_8301;
    }

    // 855 obf: f.eim._bg
    static init(arg0: {
        // 855 obf: f._bk
        js5ResourceProvider: unknown;
        // 855 obf: f._bei
        configBillboardJs5: unknown;
        // 855 obf: f._fyk
        field_7612: unknown;
        // 855 obf: f._wac
        billboardCount: number;
        // 855 obf: f._wae
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8298 = arg0.js5ResourceProvider;
            field_8299 = arg0.configBillboardJs5;
            field_8300 = BillboardRawLoader;
            (field_8300.init as ((arg0: typeof field_8298, arg1: typeof field_8299) => void) & typeof field_8300.init)(
                field_8298,
                field_8299
            );
        } else {
            BillboardManager.#field_8301 = arg0.field_7612;
            BillboardManager.#field_8302 = arg0.billboardCount;
            BillboardManager.#field_8303 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_8302; var1++) {
                if (BillboardManager.#field_8303![var1] !== undefined) {
                    BillboardManager.#field_8303![var1] = new (
                        BillboardType as (new (arg0: { serializedModel: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        serializedModel: BillboardManager.#field_8303![var1]
                    });
                }
            }
        }
    }

    // 855 obf: f.eim._rv
    static serialize(): { field_7612: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_8302);
        for (let var2 = 0; var2 < BillboardManager.#field_8302; var2++) {
            if (BillboardManager.#field_8303![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_8303![var2]!.serialize();
            }
        }
        return {
            field_7612: BillboardManager.#field_8301,
            billboardCount: BillboardManager.#field_8302,
            billboardTypes: var1
        };
    }

    // 855 obf: f.eim._pyv
    static method_5913(): boolean {
        return BillboardManager.#field_8303 !== null;
    }

    // 855 obf: f.eim._bhw
    static method_5833(arg0: number): BillboardType | null {
        if (BillboardManager.#field_8303 === null) {
            throw new Error('2049 ');
        }
        return BillboardManager.#field_8303[arg0];
    }

    // 855 obf: f.eim._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_8303 === null) {
            const var1 = field_8300!.service();
            if (var1) {
                BillboardManager.#field_8302 = field_8300!.method_5910();
                BillboardManager.#field_8301 = field_8300!.method_5832();
                const var2 = field_8300!.method_5911();
                BillboardManager.#field_8303 = new Array<BillboardType | null>(BillboardManager.#field_8302);
                for (let var3 = 0; var3 < BillboardManager.#field_8302; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_8303[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_7608: var2![var3].method_5829(),
                            field_7609: var2![var3].method_5830(),
                            blendMode: var2![var3].getBlendMode(),
                            field_7610: var2![var3].method_5831(),
                            field_7611: var2![var3].method_5909(),
                            field_7448: var2![var3].method_5876()
                        });
                    } else {
                        BillboardManager.#field_8303[var3] = null;
                    }
                }
                field_8300!.destroy();
                field_8300 = null;
            }
        }
    }
}
