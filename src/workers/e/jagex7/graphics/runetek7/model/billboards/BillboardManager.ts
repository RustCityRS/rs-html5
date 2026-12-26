import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 783 obf: e.eim.b
let field_7990: unknown;
// 783 obf: e.eim.a
let field_7991: unknown;
// 783 obf: e.eim.g
let field_7992: typeof BillboardRawLoader | null;

// 783 obf: e.eim.d
// 783 obf: e.eim
export class BillboardManager {
    // 783 obf: e.eim.c
    static #field_7993: unknown;

    // 783 obf: e.eim.h
    static #field_7994: number;

    // 783 obf: e.eim.e
    static #field_7995: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 783 obf: e.eim._gmv
    static method_5600(): unknown {
        return BillboardManager.#field_7993;
    }

    // 783 obf: e.eim._bg
    static init(arg0: {
        // 783 obf: e._bk
        js5ResourceProvider: unknown;
        // 783 obf: e._bei
        configBillboardJs5: unknown;
        // 783 obf: e._fty
        field_7308: unknown;
        // 783 obf: e._umi
        billboardCount: number;
        // 783 obf: e._umk
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_7990 = arg0.js5ResourceProvider;
            field_7991 = arg0.configBillboardJs5;
            field_7992 = BillboardRawLoader;
            (field_7992.init as ((arg0: typeof field_7990, arg1: typeof field_7991) => void) & typeof field_7992.init)(
                field_7990,
                field_7991
            );
        } else {
            BillboardManager.#field_7993 = arg0.field_7308;
            BillboardManager.#field_7994 = arg0.billboardCount;
            BillboardManager.#field_7995 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_7994; var1++) {
                if (BillboardManager.#field_7995![var1] !== undefined) {
                    BillboardManager.#field_7995![var1] = new (
                        BillboardType as (new (arg0: { serializedModel: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        serializedModel: BillboardManager.#field_7995![var1]
                    });
                }
            }
        }
    }

    // 783 obf: e.eim._rv
    static serialize(): { field_7308: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_7994);
        for (let var2 = 0; var2 < BillboardManager.#field_7994; var2++) {
            if (BillboardManager.#field_7995![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_7995![var2]!.serialize();
            }
        }
        return {
            field_7308: BillboardManager.#field_7993,
            billboardCount: BillboardManager.#field_7994,
            billboardTypes: var1
        };
    }

    // 783 obf: e.eim._pyv
    static method_5686(): boolean {
        return BillboardManager.#field_7995 !== null;
    }

    // 783 obf: e.eim._bhw
    static method_5601(arg0: number): BillboardType | null {
        if (BillboardManager.#field_7995 === null) {
            throw new Error('2049 ');
        }
        return BillboardManager.#field_7995[arg0];
    }

    // 783 obf: e.eim._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_7995 === null) {
            const var1 = field_7992!.service();
            if (var1) {
                BillboardManager.#field_7994 = field_7992!.method_5683();
                BillboardManager.#field_7993 = field_7992!.method_5600();
                const var2 = field_7992!.method_5684();
                BillboardManager.#field_7995 = new Array<BillboardType | null>(BillboardManager.#field_7994);
                for (let var3 = 0; var3 < BillboardManager.#field_7994; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_7995[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_7304: var2![var3].method_5597(),
                            field_7305: var2![var3].method_5598(),
                            blendMode: var2![var3].getBlendMode(),
                            field_7306: var2![var3].method_5599(),
                            field_7307: var2![var3].method_5682(),
                            field_7143: var2![var3].method_5647()
                        });
                    } else {
                        BillboardManager.#field_7995[var3] = null;
                    }
                }
                field_7992!.destroy();
                field_7992 = null;
            }
        }
    }
}
