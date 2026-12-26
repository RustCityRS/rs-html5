import type { class_30 } from '../../../../unidentified/class_30';
import { class_110 } from '../../../../unidentified/class_110';
import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';

// Candidate method: _bg = init
// Candidate method: _rt = mainLogic

// 822 obf: bootstrap.btm.e
let field_4716: unknown;
// 822 obf: bootstrap.btm.b
let field_4717: unknown;
// 822 obf: bootstrap.btm.h
let field_4718: typeof BillboardRawLoader | null;

// 822 obf: bootstrap.btm.g
// 822 obf: bootstrap.btm
export class BillboardManager {
    // 822 obf: bootstrap.btm.d
    static #field_4719: unknown;

    // 822 obf: bootstrap.btm.a
    static #field_4720: number;

    // 822 obf: bootstrap.btm.c
    static #field_4721: (class_110 | null)[] | null = null;

    private constructor() {}

    // 822 obf: bootstrap.btm._gap
    static method_585(): unknown {
        return BillboardManager.#field_4719;
    }

    // 822 obf: bootstrap.btm._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 822 obf: bootstrap._cqp
        field_872: unknown;
        // 822 obf: bootstrap._fzu
        field_685: unknown;
        // 822 obf: bootstrap._vny
        billboardCount: number;
        // 822 obf: bootstrap._voa
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4716 = arg0.js5ResourceProvider;
            field_4717 = arg0.field_872;
            field_4718 = BillboardRawLoader;
            (field_4718.method_1 as ((arg0: typeof field_4716, arg1: typeof field_4717) => void) & typeof field_4718.method_1)(
                field_4716,
                field_4717
            );
        } else {
            BillboardManager.#field_4719 = arg0.field_685;
            BillboardManager.#field_4720 = arg0.billboardCount;
            BillboardManager.#field_4721 = arg0.billboardTypes as (class_110 | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_4720; var1++) {
                if (BillboardManager.#field_4721![var1] !== undefined) {
                    BillboardManager.#field_4721![var1] = new (
                        class_110 as (new (arg0: { serializedModel: class_110 | null }) => class_110) & typeof class_110
                    )({
                        serializedModel: BillboardManager.#field_4721![var1]
                    });
                }
            }
        }
    }

    // 822 obf: bootstrap.btm._bdd
    static serialize(): { field_685: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_4720);
        for (let var2 = 0; var2 < BillboardManager.#field_4720; var2++) {
            if (BillboardManager.#field_4721![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_4721![var2]!.serialize();
            }
        }
        return {
            field_685: BillboardManager.#field_4719,
            billboardCount: BillboardManager.#field_4720,
            billboardTypes: var1
        };
    }

    // 822 obf: bootstrap.btm._vob
    static method_801(): boolean {
        return BillboardManager.#field_4721 !== null;
    }

    // 822 obf: bootstrap.btm._bci
    static method_586(arg0: number): class_110 | null {
        if (BillboardManager.#field_4721 === null) {
            throw new Error('1599 ');
        }
        return BillboardManager.#field_4721[arg0];
    }

    // 822 obf: bootstrap.btm._rt
    static method_196(): void {
        if (BillboardManager.#field_4721 === null) {
            const var1 = field_4718!.service();
            if (var1) {
                BillboardManager.#field_4720 = field_4718!.method_798();
                BillboardManager.#field_4719 = field_4718!.method_585();
                const var2 = field_4718!.method_799();
                BillboardManager.#field_4721 = new Array<class_110 | null>(BillboardManager.#field_4720);
                for (let var3 = 0; var3 < BillboardManager.#field_4720; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_4721[var3] = new class_110({
                            myID: var3,
                            textureID: var2![var3].method_587(),
                            field_868: var2![var3].method_588(),
                            field_869: var2![var3].method_589(),
                            blendMode: var2![var3].method_90(),
                            field_870: var2![var3].method_796(),
                            field_871: var2![var3].method_797(),
                            field_760: var2![var3].method_673()
                        });
                    } else {
                        BillboardManager.#field_4721[var3] = null;
                    }
                }
                field_4718!.method_150();
                field_4718 = null;
            }
        }
    }
}
