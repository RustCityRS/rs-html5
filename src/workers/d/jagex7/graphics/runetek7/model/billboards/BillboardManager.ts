import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 831 obf: d.eim.b
let field_8370: unknown;
// 831 obf: d.eim.a
let field_8371: unknown;
// 831 obf: d.eim.g
let field_8372: typeof BillboardRawLoader | null;

// 831 obf: d.eim.d
// 831 obf: d.eim
export class BillboardManager {
    // 831 obf: d.eim.c
    static #field_8373: unknown;

    // 831 obf: d.eim.h
    static #field_8374: number;

    // 831 obf: d.eim.e
    static #field_8375: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 831 obf: d.eim._gmv
    static method_5810(): unknown {
        return BillboardManager.#field_8373;
    }

    // 831 obf: d.eim._bg
    static init(arg0: {
        // 831 obf: d._bk
        js5ResourceProvider: unknown;
        // 831 obf: d._bei
        configBillboardJs5: unknown;
        // 831 obf: d._gax
        field_7683: unknown;
        // 831 obf: d._vxy
        billboardCount: number;
        // 831 obf: d._vxz
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8370 = arg0.js5ResourceProvider;
            field_8371 = arg0.configBillboardJs5;
            field_8372 = BillboardRawLoader;
            (field_8372.init as ((arg0: typeof field_8370, arg1: typeof field_8371) => void) & typeof field_8372.init)(
                field_8370,
                field_8371
            );
        } else {
            BillboardManager.#field_8373 = arg0.field_7683;
            BillboardManager.#field_8374 = arg0.billboardCount;
            BillboardManager.#field_8375 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_8374; var1++) {
                if (BillboardManager.#field_8375![var1] !== undefined) {
                    BillboardManager.#field_8375![var1] = new (
                        BillboardType as (new (arg0: { serializedModel: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        serializedModel: BillboardManager.#field_8375![var1]
                    });
                }
            }
        }
    }

    // 831 obf: d.eim._rv
    static serialize(): { field_7683: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_8374);
        for (let var2 = 0; var2 < BillboardManager.#field_8374; var2++) {
            if (BillboardManager.#field_8375![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_8375![var2]!.serialize();
            }
        }
        return {
            field_7683: BillboardManager.#field_8373,
            billboardCount: BillboardManager.#field_8374,
            billboardTypes: var1
        };
    }

    // 831 obf: d.eim._pyv
    static method_5896(): boolean {
        return BillboardManager.#field_8375 !== null;
    }

    // 831 obf: d.eim._bhw
    static method_5811(arg0: number): BillboardType | null {
        if (BillboardManager.#field_8375 === null) {
            throw new Error('2049 ');
        }
        return BillboardManager.#field_8375[arg0];
    }

    // 831 obf: d.eim._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_8375 === null) {
            const var1 = field_8372!.service();
            if (var1) {
                BillboardManager.#field_8374 = field_8372!.method_5893();
                BillboardManager.#field_8373 = field_8372!.method_5810();
                const var2 = field_8372!.method_5894();
                BillboardManager.#field_8375 = new Array<BillboardType | null>(BillboardManager.#field_8374);
                for (let var3 = 0; var3 < BillboardManager.#field_8374; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_8375[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_7679: var2![var3].method_5807(),
                            field_7680: var2![var3].method_5808(),
                            blendMode: var2![var3].getBlendMode(),
                            field_7681: var2![var3].method_5809(),
                            field_7682: var2![var3].method_5892(),
                            field_7523: var2![var3].method_5857()
                        });
                    } else {
                        BillboardManager.#field_8375[var3] = null;
                    }
                }
                field_8372!.destroy();
                field_8372 = null;
            }
        }
    }
}
