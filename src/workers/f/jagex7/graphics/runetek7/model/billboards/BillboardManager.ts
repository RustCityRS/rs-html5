import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 858 obf: f.eim.b
let field_6582: unknown;
// 858 obf: f.eim.a
let field_6583: unknown;
// 858 obf: f.eim.g
let field_6584: typeof BillboardRawLoader | null;

// 858 obf: f.eim.d
// 858 obf: f.eim
export class BillboardManager {
    // 858 obf: f.eim.c
    static #field_6585: unknown;

    // 858 obf: f.eim.h
    static #field_6586: number;

    // 858 obf: f.eim.e
    static #field_6587: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 858 obf: f.eim._gmv
    static method_4634(): unknown {
        return BillboardManager.#field_6585;
    }

    // 858 obf: f.eim._bg
    static init(arg0: {
        // 858 obf: f._bk
        js5ResourceProvider: unknown;
        // 858 obf: f._bei
        configBillboardJs5: unknown;
        // 858 obf: f._hvd
        field_5895: unknown;
        // 858 obf: f._pys
        billboardCount: number;
        // 858 obf: f._pyu
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_6582 = arg0.js5ResourceProvider;
            field_6583 = arg0.configBillboardJs5;
            field_6584 = BillboardRawLoader;
            (field_6584.init as ((arg0: typeof field_6582, arg1: typeof field_6583) => void) & typeof field_6584.init)(
                field_6582,
                field_6583
            );
        } else {
            BillboardManager.#field_6585 = arg0.field_5895;
            BillboardManager.#field_6586 = arg0.billboardCount;
            BillboardManager.#field_6587 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_6586; var1++) {
                if (BillboardManager.#field_6587![var1] !== undefined) {
                    BillboardManager.#field_6587![var1] = new (
                        BillboardType as (new (arg0: { serializedModel: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        serializedModel: BillboardManager.#field_6587![var1]
                    });
                }
            }
        }
    }

    // 858 obf: f.eim._rv
    static serialize(): { field_5895: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_6586);
        for (let var2 = 0; var2 < BillboardManager.#field_6586; var2++) {
            if (BillboardManager.#field_6587![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_6587![var2]!.serialize();
            }
        }
        return {
            field_5895: BillboardManager.#field_6585,
            billboardCount: BillboardManager.#field_6586,
            billboardTypes: var1
        };
    }

    // 858 obf: f.eim._pyv
    static method_4720(): boolean {
        return BillboardManager.#field_6587 !== null;
    }

    // 858 obf: f.eim._bhw
    static method_4635(arg0: number): BillboardType | null {
        if (BillboardManager.#field_6587 === null) {
            throw new Error('2049 ');
        }
        return BillboardManager.#field_6587[arg0];
    }

    // 858 obf: f.eim._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_6587 === null) {
            const var1 = field_6584!.service();
            if (var1) {
                BillboardManager.#field_6586 = field_6584!.method_4717();
                BillboardManager.#field_6585 = field_6584!.method_4634();
                const var2 = field_6584!.method_4718();
                BillboardManager.#field_6587 = new Array<BillboardType | null>(BillboardManager.#field_6586);
                for (let var3 = 0; var3 < BillboardManager.#field_6586; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_6587[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_5891: var2![var3].method_4631(),
                            field_5892: var2![var3].method_4632(),
                            blendMode: var2![var3].getBlendMode(),
                            field_5893: var2![var3].method_4633(),
                            field_5894: var2![var3].method_4716(),
                            field_5730: var2![var3].method_4681()
                        });
                    } else {
                        BillboardManager.#field_6587[var3] = null;
                    }
                }
                field_6584!.destroy();
                field_6584 = null;
            }
        }
    }
}
