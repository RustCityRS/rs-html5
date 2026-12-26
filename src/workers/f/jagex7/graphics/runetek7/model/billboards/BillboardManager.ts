import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 831 obf: f.fkw.b
let field_9642: unknown;
// 831 obf: f.fkw.a
let field_9643: unknown;
// 831 obf: f.fkw.g
let field_9644: typeof BillboardRawLoader | null;

// 831 obf: f.fkw.d
// 831 obf: f.fkw
export class BillboardManager {
    // 831 obf: f.fkw.c
    static #field_9645: unknown;

    // 831 obf: f.fkw.h
    static #field_9646: number;

    // 831 obf: f.fkw.e
    static #field_9647: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 831 obf: f.fkw._gmv
    static method_6772(): unknown {
        return BillboardManager.#field_9645;
    }

    // 831 obf: f.fkw._bg
    static init(arg0: {
        // 831 obf: f._bk
        js5ResourceProvider: unknown;
        // 831 obf: f._bei
        configBillboardJs5: unknown;
        // 831 obf: f._gax
        field_9025: unknown;
        // 831 obf: f._vxy
        billboardCount: number;
        // 831 obf: f._vxz
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9642 = arg0.js5ResourceProvider;
            field_9643 = arg0.configBillboardJs5;
            field_9644 = BillboardRawLoader;
            (field_9644.init as ((arg0: typeof field_9642, arg1: typeof field_9643) => void) & typeof field_9644.init)(
                field_9642,
                field_9643
            );
        } else {
            BillboardManager.#field_9645 = arg0.field_9025;
            BillboardManager.#field_9646 = arg0.billboardCount;
            BillboardManager.#field_9647 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_9646; var1++) {
                if (BillboardManager.#field_9647![var1] !== undefined) {
                    BillboardManager.#field_9647![var1] = new (
                        BillboardType as (new (arg0: { field_8588: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        field_8588: BillboardManager.#field_9647![var1]
                    });
                }
            }
        }
    }

    // 831 obf: f.fkw._rv
    static serialize(): { field_9025: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_9646);
        for (let var2 = 0; var2 < BillboardManager.#field_9646; var2++) {
            if (BillboardManager.#field_9647![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_9647![var2]!.serialize();
            }
        }
        return {
            field_9025: BillboardManager.#field_9645,
            billboardCount: BillboardManager.#field_9646,
            billboardTypes: var1
        };
    }

    // 831 obf: f.fkw._pyv
    static method_6776(): boolean {
        return BillboardManager.#field_9647 !== null;
    }

    // 831 obf: f.fkw._bhw
    static method_6777(arg0: number): BillboardType | null {
        if (BillboardManager.#field_9647 === null) {
            throw new Error('2773 ');
        }
        return BillboardManager.#field_9647[arg0];
    }

    // 831 obf: f.fkw._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_9647 === null) {
            const var1 = field_9644!.service();
            if (var1) {
                BillboardManager.#field_9646 = field_9644!.method_6773();
                BillboardManager.#field_9645 = field_9644!.method_6772();
                const var2 = field_9644!.method_6774();
                BillboardManager.#field_9647 = new Array<BillboardType | null>(BillboardManager.#field_9646);
                for (let var3 = 0; var3 < BillboardManager.#field_9646; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_9647[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_9021: var2![var3].method_6768(),
                            field_9022: var2![var3].method_6769(),
                            blendMode: var2![var3].getBlendMode(),
                            field_9023: var2![var3].method_6770(),
                            field_9024: var2![var3].method_6771(),
                            field_8827: var2![var3].method_6766()
                        });
                    } else {
                        BillboardManager.#field_9647[var3] = null;
                    }
                }
                field_9644!.destroy();
                field_9644 = null;
            }
        }
    }
}
