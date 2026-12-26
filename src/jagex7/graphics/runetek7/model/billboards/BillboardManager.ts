import type { class_87 } from '../../../../unidentified/class_87';
import { class_38 } from '../../../../unidentified/class_38';
import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';

// Candidate method: _bg = init
// Candidate method: _sg = mainLogic

// 831 obf: bootstrap.brb.e
let field_4741: unknown;
// 831 obf: bootstrap.brb.a
let field_4742: unknown;
// 831 obf: bootstrap.brb.d
let field_4743: typeof BillboardRawLoader | null;

// 831 obf: bootstrap.brb.c
// 831 obf: bootstrap.brb
export class BillboardManager {
    // 831 obf: bootstrap.brb.b
    static #field_4744: unknown;

    // 831 obf: bootstrap.brb.h
    static #field_4745: number;

    // 831 obf: bootstrap.brb.g
    static #field_4746: (class_38 | null)[] | null = null;

    private constructor() {}

    // 831 obf: bootstrap.brb._gbo
    static method_330(): unknown {
        return BillboardManager.#field_4744;
    }

    // 831 obf: bootstrap.brb._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bi
        js5ResourceProvider: unknown;
        // 831 obf: bootstrap._crj
        field_1167: unknown;
        // 831 obf: bootstrap._gax
        field_1168: unknown;
        // 831 obf: bootstrap._vxy
        billboardCount: number;
        // 831 obf: bootstrap._vxz
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4741 = arg0.js5ResourceProvider;
            field_4742 = arg0.field_1167;
            field_4743 = BillboardRawLoader;
            (field_4743.method_21 as ((arg0: typeof field_4741, arg1: typeof field_4742) => void) & typeof field_4743.method_21)(
                field_4741,
                field_4742
            );
        } else {
            BillboardManager.#field_4744 = arg0.field_1168;
            BillboardManager.#field_4745 = arg0.billboardCount;
            BillboardManager.#field_4746 = arg0.billboardTypes as (class_38 | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_4745; var1++) {
                if (BillboardManager.#field_4746![var1] !== undefined) {
                    BillboardManager.#field_4746![var1] = new (
                        class_38 as (new (arg0: { serializedModel: class_38 | null }) => class_38) & typeof class_38
                    )({
                        serializedModel: BillboardManager.#field_4746![var1]
                    });
                }
            }
        }
    }

    // 831 obf: bootstrap.brb._bdo
    static serialize(): { field_1168: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_4745);
        for (let var2 = 0; var2 < BillboardManager.#field_4745; var2++) {
            if (BillboardManager.#field_4746![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_4746![var2]!.serialize();
            }
        }
        return {
            field_1168: BillboardManager.#field_4744,
            billboardCount: BillboardManager.#field_4745,
            billboardTypes: var1
        };
    }

    // 831 obf: bootstrap.brb._vyb
    static method_674(): boolean {
        return BillboardManager.#field_4746 !== null;
    }

    // 831 obf: bootstrap.brb._bcs
    static method_675(arg0: number): class_38 | null {
        if (BillboardManager.#field_4746 === null) {
            throw new Error('861 ');
        }
        return BillboardManager.#field_4746[arg0];
    }

    // 831 obf: bootstrap.brb._sg
    static method_434(): void {
        if (BillboardManager.#field_4746 === null) {
            const var1 = field_4743!.service();
            if (var1) {
                BillboardManager.#field_4745 = field_4743!.method_671();
                BillboardManager.#field_4744 = field_4743!.method_330();
                const var2 = field_4743!.method_672();
                BillboardManager.#field_4746 = new Array<class_38 | null>(BillboardManager.#field_4745);
                for (let var3 = 0; var3 < BillboardManager.#field_4745; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_4746[var3] = new class_38({
                            myID: var3,
                            textureID: var2![var3].method_659(),
                            field_1162: var2![var3].method_660(),
                            field_1163: var2![var3].method_661(),
                            blendMode: var2![var3].method_662(),
                            field_1164: var2![var3].method_663(),
                            field_1165: var2![var3].method_665(),
                            field_1166: var2![var3].method_666()
                        });
                    } else {
                        BillboardManager.#field_4746[var3] = null;
                    }
                }
                field_4743!.method_420();
                field_4743 = null;
            }
        }
    }
}
