import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 822 obf: g.fkw.b
let field_9599: unknown;
// 822 obf: g.fkw.a
let field_9600: unknown;
// 822 obf: g.fkw.g
let field_9601: typeof BillboardRawLoader | null;

// 822 obf: g.fkw.d
// 822 obf: g.fkw
export class BillboardManager {
    // 822 obf: g.fkw.c
    static #field_9602: unknown;

    // 822 obf: g.fkw.h
    static #field_9603: number;

    // 822 obf: g.fkw.e
    static #field_9604: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 822 obf: g.fkw._gmv
    static method_6796(): unknown {
        return BillboardManager.#field_9602;
    }

    // 822 obf: g.fkw._bg
    static init(arg0: {
        // 822 obf: g._bk
        js5ResourceProvider: unknown;
        // 822 obf: g._bei
        configBillboardJs5: unknown;
        // 822 obf: g._fzu
        field_8982: unknown;
        // 822 obf: g._vny
        billboardCount: number;
        // 822 obf: g._voa
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9599 = arg0.js5ResourceProvider;
            field_9600 = arg0.configBillboardJs5;
            field_9601 = BillboardRawLoader;
            (field_9601.init as ((arg0: typeof field_9599, arg1: typeof field_9600) => void) & typeof field_9601.init)(
                field_9599,
                field_9600
            );
        } else {
            BillboardManager.#field_9602 = arg0.field_8982;
            BillboardManager.#field_9603 = arg0.billboardCount;
            BillboardManager.#field_9604 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_9603; var1++) {
                if (BillboardManager.#field_9604![var1] !== undefined) {
                    BillboardManager.#field_9604![var1] = new (
                        BillboardType as (new (arg0: { field_8544: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        field_8544: BillboardManager.#field_9604![var1]
                    });
                }
            }
        }
    }

    // 822 obf: g.fkw._rv
    static serialize(): { field_8982: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_9603);
        for (let var2 = 0; var2 < BillboardManager.#field_9603; var2++) {
            if (BillboardManager.#field_9604![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_9604![var2]!.serialize();
            }
        }
        return {
            field_8982: BillboardManager.#field_9602,
            billboardCount: BillboardManager.#field_9603,
            billboardTypes: var1
        };
    }

    // 822 obf: g.fkw._pyv
    static method_6800(): boolean {
        return BillboardManager.#field_9604 !== null;
    }

    // 822 obf: g.fkw._bhw
    static method_6801(arg0: number): BillboardType | null {
        if (BillboardManager.#field_9604 === null) {
            throw new Error('2773 ');
        }
        return BillboardManager.#field_9604[arg0];
    }

    // 822 obf: g.fkw._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_9604 === null) {
            const var1 = field_9601!.service();
            if (var1) {
                BillboardManager.#field_9603 = field_9601!.method_6797();
                BillboardManager.#field_9602 = field_9601!.method_6796();
                const var2 = field_9601!.method_6798();
                BillboardManager.#field_9604 = new Array<BillboardType | null>(BillboardManager.#field_9603);
                for (let var3 = 0; var3 < BillboardManager.#field_9603; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_9604[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_8978: var2![var3].method_6792(),
                            field_8979: var2![var3].method_6793(),
                            blendMode: var2![var3].getBlendMode(),
                            field_8980: var2![var3].method_6794(),
                            field_8981: var2![var3].method_6795(),
                            field_8784: var2![var3].method_6790()
                        });
                    } else {
                        BillboardManager.#field_9604[var3] = null;
                    }
                }
                field_9601!.destroy();
                field_9601 = null;
            }
        }
    }
}
