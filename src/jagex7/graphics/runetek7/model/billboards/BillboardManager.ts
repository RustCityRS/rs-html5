import type { class_26 } from '../../../../unidentified/class_26';
import { class_49 } from '../../../../unidentified/class_49';
import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';

// Candidate method: _bg = init
// Candidate method: _rw = mainLogic

// 855 obf: bootstrap.bqr.e
let field_4736: unknown;
// 855 obf: bootstrap.bqr.c
let field_4737: unknown;
// 855 obf: bootstrap.bqr.h
let field_4738: typeof BillboardRawLoader | null;

// 855 obf: bootstrap.bqr.g
// 855 obf: bootstrap.bqr
export class BillboardManager {
    // 855 obf: bootstrap.bqr.b
    static #field_4739: unknown;

    // 855 obf: bootstrap.bqr.d
    static #field_4740: number;

    // 855 obf: bootstrap.bqr.a
    static #field_4741: (class_49 | null)[] | null = null;

    private constructor() {}

    // 855 obf: bootstrap.bqr._fzd
    static method_494(): unknown {
        return BillboardManager.#field_4739;
    }

    // 855 obf: bootstrap.bqr._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 855 obf: bootstrap._cqf
        field_859: unknown;
        // 855 obf: bootstrap._fyk
        field_860: unknown;
        // 855 obf: bootstrap._wac
        billboardCount: number;
        // 855 obf: bootstrap._wae
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4736 = arg0.js5ResourceProvider;
            field_4737 = arg0.field_859;
            field_4738 = BillboardRawLoader;
            (field_4738.method_1 as ((arg0: typeof field_4736, arg1: typeof field_4737) => void) & typeof field_4738.method_1)(
                field_4736,
                field_4737
            );
        } else {
            BillboardManager.#field_4739 = arg0.field_860;
            BillboardManager.#field_4740 = arg0.billboardCount;
            BillboardManager.#field_4741 = arg0.billboardTypes as (class_49 | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_4740; var1++) {
                if (BillboardManager.#field_4741![var1] !== undefined) {
                    BillboardManager.#field_4741![var1] = new (
                        class_49 as (new (arg0: { serializedModel: class_49 | null }) => class_49) & typeof class_49
                    )({
                        serializedModel: BillboardManager.#field_4741![var1]
                    });
                }
            }
        }
    }

    // 855 obf: bootstrap.bqr._bcq
    static serialize(): { field_860: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_4740);
        for (let var2 = 0; var2 < BillboardManager.#field_4740; var2++) {
            if (BillboardManager.#field_4741![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_4741![var2]!.serialize();
            }
        }
        return {
            field_860: BillboardManager.#field_4739,
            billboardCount: BillboardManager.#field_4740,
            billboardTypes: var1
        };
    }

    // 855 obf: bootstrap.bqr._waf
    static method_756(): boolean {
        return BillboardManager.#field_4741 !== null;
    }

    // 855 obf: bootstrap.bqr._bca
    static method_757(arg0: number): class_49 | null {
        if (BillboardManager.#field_4741 === null) {
            throw new Error('1669 ');
        }
        return BillboardManager.#field_4741[arg0];
    }

    // 855 obf: bootstrap.bqr._rw
    static method_124(): void {
        if (BillboardManager.#field_4741 === null) {
            const var1 = field_4738!.service();
            if (var1) {
                BillboardManager.#field_4740 = field_4738!.method_495();
                BillboardManager.#field_4739 = field_4738!.method_494();
                const var2 = field_4738!.method_496();
                BillboardManager.#field_4741 = new Array<class_49 | null>(BillboardManager.#field_4740);
                for (let var3 = 0; var3 < BillboardManager.#field_4740; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_4741[var3] = new class_49({
                            myID: var3,
                            textureID: var2![var3].method_359(),
                            field_616: var2![var3].method_360(),
                            field_617: var2![var3].method_361(),
                            blendMode: var2![var3].method_51(),
                            field_618: var2![var3].method_362(),
                            field_619: var2![var3].method_492(),
                            field_620: var2![var3].method_493()
                        });
                    } else {
                        BillboardManager.#field_4741[var3] = null;
                    }
                }
                field_4738!.method_93();
                field_4738 = null;
            }
        }
    }
}
