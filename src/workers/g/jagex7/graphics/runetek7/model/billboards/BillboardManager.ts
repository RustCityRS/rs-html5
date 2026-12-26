import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 858 obf: g.fkw.b
let field_7856: unknown;
// 858 obf: g.fkw.a
let field_7857: unknown;
// 858 obf: g.fkw.g
let field_7858: typeof BillboardRawLoader | null;

// 858 obf: g.fkw.d
// 858 obf: g.fkw
export class BillboardManager {
    // 858 obf: g.fkw.c
    static #field_7859: unknown;

    // 858 obf: g.fkw.h
    static #field_7860: number;

    // 858 obf: g.fkw.e
    static #field_7861: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 858 obf: g.fkw._gmv
    static method_5597(): unknown {
        return BillboardManager.#field_7859;
    }

    // 858 obf: g.fkw._bg
    static init(arg0: {
        // 858 obf: g._bk
        js5ResourceProvider: unknown;
        // 858 obf: g._bei
        configBillboardJs5: unknown;
        // 858 obf: g._hvd
        field_7239: unknown;
        // 858 obf: g._pys
        billboardCount: number;
        // 858 obf: g._pyu
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_7856 = arg0.js5ResourceProvider;
            field_7857 = arg0.configBillboardJs5;
            field_7858 = BillboardRawLoader;
            (field_7858.init as ((arg0: typeof field_7856, arg1: typeof field_7857) => void) & typeof field_7858.init)(
                field_7856,
                field_7857
            );
        } else {
            BillboardManager.#field_7859 = arg0.field_7239;
            BillboardManager.#field_7860 = arg0.billboardCount;
            BillboardManager.#field_7861 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_7860; var1++) {
                if (BillboardManager.#field_7861![var1] !== undefined) {
                    BillboardManager.#field_7861![var1] = new (
                        BillboardType as (new (arg0: { field_6800: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        field_6800: BillboardManager.#field_7861![var1]
                    });
                }
            }
        }
    }

    // 858 obf: g.fkw._rv
    static serialize(): { field_7239: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_7860);
        for (let var2 = 0; var2 < BillboardManager.#field_7860; var2++) {
            if (BillboardManager.#field_7861![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_7861![var2]!.serialize();
            }
        }
        return {
            field_7239: BillboardManager.#field_7859,
            billboardCount: BillboardManager.#field_7860,
            billboardTypes: var1
        };
    }

    // 858 obf: g.fkw._pyv
    static method_5601(): boolean {
        return BillboardManager.#field_7861 !== null;
    }

    // 858 obf: g.fkw._bhw
    static method_5602(arg0: number): BillboardType | null {
        if (BillboardManager.#field_7861 === null) {
            throw new Error('2773 ');
        }
        return BillboardManager.#field_7861[arg0];
    }

    // 858 obf: g.fkw._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_7861 === null) {
            const var1 = field_7858!.service();
            if (var1) {
                BillboardManager.#field_7860 = field_7858!.method_5598();
                BillboardManager.#field_7859 = field_7858!.method_5597();
                const var2 = field_7858!.method_5599();
                BillboardManager.#field_7861 = new Array<BillboardType | null>(BillboardManager.#field_7860);
                for (let var3 = 0; var3 < BillboardManager.#field_7860; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_7861[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_7235: var2![var3].method_5593(),
                            field_7236: var2![var3].method_5594(),
                            blendMode: var2![var3].getBlendMode(),
                            field_7237: var2![var3].method_5595(),
                            field_7238: var2![var3].method_5596(),
                            field_7041: var2![var3].method_5591()
                        });
                    } else {
                        BillboardManager.#field_7861[var3] = null;
                    }
                }
                field_7858!.destroy();
                field_7858 = null;
            }
        }
    }
}
