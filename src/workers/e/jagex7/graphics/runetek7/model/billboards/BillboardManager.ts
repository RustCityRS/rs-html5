import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 789 obf: e.eim.b
let field_8099: unknown;
// 789 obf: e.eim.a
let field_8100: unknown;
// 789 obf: e.eim.g
let field_8101: typeof BillboardRawLoader | null;

// 789 obf: e.eim.d
// 789 obf: e.eim
export class BillboardManager {
    // 789 obf: e.eim.c
    static #field_8102: unknown;

    // 789 obf: e.eim.h
    static #field_8103: number;

    // 789 obf: e.eim.e
    static #field_8104: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 789 obf: e.eim._gmv
    static method_5684(): unknown {
        return BillboardManager.#field_8102;
    }

    // 789 obf: e.eim._bg
    static init(arg0: {
        // 789 obf: e._bk
        js5ResourceProvider: unknown;
        // 789 obf: e._bei
        configBillboardJs5: unknown;
        // 789 obf: e._fwz
        field_7416: unknown;
        // 789 obf: e._uym
        billboardCount: number;
        // 789 obf: e._uyn
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8099 = arg0.js5ResourceProvider;
            field_8100 = arg0.configBillboardJs5;
            field_8101 = BillboardRawLoader;
            (field_8101.init as ((arg0: typeof field_8099, arg1: typeof field_8100) => void) & typeof field_8101.init)(
                field_8099,
                field_8100
            );
        } else {
            BillboardManager.#field_8102 = arg0.field_7416;
            BillboardManager.#field_8103 = arg0.billboardCount;
            BillboardManager.#field_8104 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_8103; var1++) {
                if (BillboardManager.#field_8104![var1] !== undefined) {
                    BillboardManager.#field_8104![var1] = new (
                        BillboardType as (new (arg0: { serializedModel: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        serializedModel: BillboardManager.#field_8104![var1]
                    });
                }
            }
        }
    }

    // 789 obf: e.eim._rv
    static serialize(): { field_7416: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_8103);
        for (let var2 = 0; var2 < BillboardManager.#field_8103; var2++) {
            if (BillboardManager.#field_8104![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_8104![var2]!.serialize();
            }
        }
        return {
            field_7416: BillboardManager.#field_8102,
            billboardCount: BillboardManager.#field_8103,
            billboardTypes: var1
        };
    }

    // 789 obf: e.eim._pyv
    static method_5770(): boolean {
        return BillboardManager.#field_8104 !== null;
    }

    // 789 obf: e.eim._bhw
    static method_5685(arg0: number): BillboardType | null {
        if (BillboardManager.#field_8104 === null) {
            throw new Error('2049 ');
        }
        return BillboardManager.#field_8104[arg0];
    }

    // 789 obf: e.eim._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_8104 === null) {
            const var1 = field_8101!.service();
            if (var1) {
                BillboardManager.#field_8103 = field_8101!.method_5767();
                BillboardManager.#field_8102 = field_8101!.method_5684();
                const var2 = field_8101!.method_5768();
                BillboardManager.#field_8104 = new Array<BillboardType | null>(BillboardManager.#field_8103);
                for (let var3 = 0; var3 < BillboardManager.#field_8103; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_8104[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_7412: var2![var3].method_5681(),
                            field_7413: var2![var3].method_5682(),
                            blendMode: var2![var3].getBlendMode(),
                            field_7414: var2![var3].method_5683(),
                            field_7415: var2![var3].method_5766(),
                            field_7258: var2![var3].method_5731()
                        });
                    } else {
                        BillboardManager.#field_8104[var3] = null;
                    }
                }
                field_8101!.destroy();
                field_8101 = null;
            }
        }
    }
}
