import type { class_86 } from '../../../../unidentified/class_86';
import { class_163 } from '../../../../unidentified/class_163';
import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';

// Candidate method: _bg = init
// Candidate method: _rq = mainLogic

// 783 obf: bootstrap.btq.g
let field_4796: unknown;
// 783 obf: bootstrap.btq.c
let field_4797: unknown;
// 783 obf: bootstrap.btq.f
let field_4798: typeof BillboardRawLoader | null;

// 783 obf: bootstrap.btq.e
// 783 obf: bootstrap.btq
export class BillboardManager {
    // 783 obf: bootstrap.btq.a
    static #field_4799: unknown;

    // 783 obf: bootstrap.btq.h
    static #field_4800: number;

    // 783 obf: bootstrap.btq.d
    static #field_4801: (class_163 | null)[] | null = null;

    private constructor() {}

    // 783 obf: bootstrap.btq._fuu
    static method_311(): unknown {
        return BillboardManager.#field_4799;
    }

    // 783 obf: bootstrap.btq._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: unknown;
        // 783 obf: bootstrap._cpd
        field_1274: unknown;
        // 783 obf: bootstrap._fty
        field_1275: unknown;
        // 783 obf: bootstrap._umi
        billboardCount: number;
        // 783 obf: bootstrap._umk
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4796 = arg0.js5ResourceProvider;
            field_4797 = arg0.field_1274;
            field_4798 = BillboardRawLoader;
            (field_4798.method_1 as ((arg0: typeof field_4796, arg1: typeof field_4797) => void) & typeof field_4798.method_1)(
                field_4796,
                field_4797
            );
        } else {
            BillboardManager.#field_4799 = arg0.field_1275;
            BillboardManager.#field_4800 = arg0.billboardCount;
            BillboardManager.#field_4801 = arg0.billboardTypes as (class_163 | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_4800; var1++) {
                if (BillboardManager.#field_4801![var1] !== undefined) {
                    BillboardManager.#field_4801![var1] = new (
                        class_163 as (new (arg0: { serializedModel: class_163 | null }) => class_163) & typeof class_163
                    )({
                        serializedModel: BillboardManager.#field_4801![var1]
                    });
                }
            }
        }
    }

    // 783 obf: bootstrap.btq._bcp
    static serialize(): { field_1275: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_4800);
        for (let var2 = 0; var2 < BillboardManager.#field_4800; var2++) {
            if (BillboardManager.#field_4801![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_4801![var2]!.serialize();
            }
        }
        return {
            field_1275: BillboardManager.#field_4799,
            billboardCount: BillboardManager.#field_4800,
            billboardTypes: var1
        };
    }

    // 783 obf: bootstrap.btq._umm
    static method_1156(): boolean {
        return BillboardManager.#field_4801 !== null;
    }

    // 783 obf: bootstrap.btq._bbs
    static method_1157(arg0: number): class_163 | null {
        if (BillboardManager.#field_4801 === null) {
            throw new Error('1741 ');
        }
        return BillboardManager.#field_4801[arg0];
    }

    // 783 obf: bootstrap.btq._rq
    static method_698(): void {
        if (BillboardManager.#field_4801 === null) {
            const var1 = field_4798!.method_46();
            if (var1) {
                BillboardManager.#field_4800 = field_4798!.method_312();
                BillboardManager.#field_4799 = field_4798!.method_311();
                const var2 = field_4798!.method_313();
                BillboardManager.#field_4801 = new Array<class_163 | null>(BillboardManager.#field_4800);
                for (let var3 = 0; var3 < BillboardManager.#field_4800; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_4801[var3] = new class_163({
                            myID: var3,
                            textureID: var2![var3].method_300(),
                            field_388: var2![var3].method_301(),
                            field_389: var2![var3].method_302(),
                            blendMode: var2![var3].method_303(),
                            field_390: var2![var3].method_304(),
                            field_391: var2![var3].method_305(),
                            field_392: var2![var3].method_306()
                        });
                    } else {
                        BillboardManager.#field_4801[var3] = null;
                    }
                }
                field_4798!.method_68();
                field_4798 = null;
            }
        }
    }
}
