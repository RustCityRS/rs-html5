import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { BillboardRaw } from '../../../runetek5/BillboardRaw';
import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// Candidate method: _bf = init

// 858 obf: bootstrap.mh.e
let field_2635: typeof Js5ResourceProvider | null;
// 858 obf: bootstrap.mh.h
let field_2636: Js5ArchiveSettings;
// 858 obf: bootstrap.mh.d
let field_2637: typeof BillboardRawLoader | null;

// 858 obf: bootstrap.mh.a
// 858 obf: bootstrap.mh
export class BillboardManager {
    // 858 obf: bootstrap.mh.c
    static #field_2638: unknown;

    // 858 obf: bootstrap.mh.g
    static #field_2639: number;

    // 858 obf: bootstrap.mh.b
    static #field_2640: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 858 obf: bootstrap.mh._fyj
    static method_93(): unknown {
        return BillboardManager.#field_2638;
    }

    // 858 obf: bootstrap.mh._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._cra
        configBillboardJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._fxo
        field_233: unknown;
        // 858 obf: bootstrap._vzs
        billboardCount: number;
        // 858 obf: bootstrap._vzu
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_2635 = arg0.js5ResourceProvider;
            field_2636 = arg0.configBillboardJs5;
            field_2637 = BillboardRawLoader;
            (field_2637.method_7 as ((arg0: typeof field_2635, arg1: typeof field_2636) => void) & typeof field_2637.method_7)(
                field_2635,
                field_2636
            );
        } else {
            BillboardManager.#field_2638 = arg0.field_233;
            BillboardManager.#field_2639 = arg0.billboardCount;
            BillboardManager.#field_2640 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_2639; var1++) {
                if (BillboardManager.#field_2640![var1] !== undefined) {
                    BillboardManager.#field_2640![var1] = new (
                        BillboardType as (new (arg0: { serializedModel: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        serializedModel: BillboardManager.#field_2640![var1]
                    });
                }
            }
        }
    }

    // 858 obf: bootstrap.mh._bdb
    static serialize(): { field_233: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_2639);
        for (let var2 = 0; var2 < BillboardManager.#field_2639; var2++) {
            if (BillboardManager.#field_2640![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_2640![var2]!.serialize();
            }
        }
        return {
            field_233: BillboardManager.#field_2638,
            billboardCount: BillboardManager.#field_2639,
            billboardTypes: var1
        };
    }

    // 858 obf: bootstrap.mh._vzv
    static method_97(): boolean {
        return BillboardManager.#field_2640 !== null;
    }

    // 858 obf: bootstrap.mh._bce
    static method_98(arg0: number): BillboardType | null {
        if (BillboardManager.#field_2640 === null) {
            throw new Error('1744 ');
        }
        return BillboardManager.#field_2640[arg0];
    }

    // 858 obf: bootstrap.mh._rv
    static mainLogic(): void {
        if (BillboardManager.#field_2640 === null) {
            const var1 = field_2637!.service();
            if (var1) {
                BillboardManager.#field_2639 = field_2637!.method_94();
                BillboardManager.#field_2638 = field_2637!.method_93();
                const var2 = field_2637!.method_95();
                BillboardManager.#field_2640 = new Array<BillboardType | null>(BillboardManager.#field_2639);
                for (let var3 = 0; var3 < BillboardManager.#field_2639; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_2640[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_229: var2![var3].method_88(),
                            field_230: var2![var3].method_89(),
                            blendMode: var2![var3].getBlendMode(),
                            field_231: var2![var3].method_90(),
                            field_232: var2![var3].method_92(),
                            field_85: var2![var3].method_73()
                        });
                    } else {
                        BillboardManager.#field_2640[var3] = null;
                    }
                }
                field_2637!.destroy();
                field_2637 = null;
            }
        }
    }
}
