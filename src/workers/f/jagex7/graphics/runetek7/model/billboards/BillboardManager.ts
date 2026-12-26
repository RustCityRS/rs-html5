import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';

// 789 obf: f.fkw.b
let field_9370: unknown;
// 789 obf: f.fkw.a
let field_9371: unknown;
// 789 obf: f.fkw.g
let field_9372: typeof BillboardRawLoader | null;

// 789 obf: f.fkw.d
// 789 obf: f.fkw
export class BillboardManager {
    // 789 obf: f.fkw.c
    static #field_9373: unknown;

    // 789 obf: f.fkw.h
    static #field_9374: number;

    // 789 obf: f.fkw.e
    static #field_9375: (BillboardType | null)[] | null = null;

    private constructor() {}

    // 789 obf: f.fkw._gmv
    static method_6641(): unknown {
        return BillboardManager.#field_9373;
    }

    // 789 obf: f.fkw._bg
    static init(arg0: {
        // 789 obf: f._bk
        js5ResourceProvider: unknown;
        // 789 obf: f._bei
        configBillboardJs5: unknown;
        // 789 obf: f._fwz
        field_8753: unknown;
        // 789 obf: f._uym
        billboardCount: number;
        // 789 obf: f._uyn
        billboardTypes: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9370 = arg0.js5ResourceProvider;
            field_9371 = arg0.configBillboardJs5;
            field_9372 = BillboardRawLoader;
            (field_9372.init as ((arg0: typeof field_9370, arg1: typeof field_9371) => void) & typeof field_9372.init)(
                field_9370,
                field_9371
            );
        } else {
            BillboardManager.#field_9373 = arg0.field_8753;
            BillboardManager.#field_9374 = arg0.billboardCount;
            BillboardManager.#field_9375 = arg0.billboardTypes as (BillboardType | null)[] | null;
            for (let var1 = 0; var1 < BillboardManager.#field_9374; var1++) {
                if (BillboardManager.#field_9375![var1] !== undefined) {
                    BillboardManager.#field_9375![var1] = new (
                        BillboardType as (new (arg0: { field_8317: BillboardType | null }) => BillboardType) & typeof BillboardType
                    )({
                        field_8317: BillboardManager.#field_9375![var1]
                    });
                }
            }
        }
    }

    // 789 obf: f.fkw._rv
    static serialize(): { field_8753: unknown; billboardCount: number; billboardTypes: unknown[] } {
        const var1 = new Array<unknown>(BillboardManager.#field_9374);
        for (let var2 = 0; var2 < BillboardManager.#field_9374; var2++) {
            if (BillboardManager.#field_9375![var2] !== undefined) {
                var1[var2] = BillboardManager.#field_9375![var2]!.serialize();
            }
        }
        return {
            field_8753: BillboardManager.#field_9373,
            billboardCount: BillboardManager.#field_9374,
            billboardTypes: var1
        };
    }

    // 789 obf: f.fkw._pyv
    static method_6645(): boolean {
        return BillboardManager.#field_9375 !== null;
    }

    // 789 obf: f.fkw._bhw
    static method_6646(arg0: number): BillboardType | null {
        if (BillboardManager.#field_9375 === null) {
            throw new Error('2773 ');
        }
        return BillboardManager.#field_9375[arg0];
    }

    // 789 obf: f.fkw._bfc
    static mainLogic(): void {
        if (BillboardManager.#field_9375 === null) {
            const var1 = field_9372!.service();
            if (var1) {
                BillboardManager.#field_9374 = field_9372!.method_6642();
                BillboardManager.#field_9373 = field_9372!.method_6641();
                const var2 = field_9372!.method_6643();
                BillboardManager.#field_9375 = new Array<BillboardType | null>(BillboardManager.#field_9374);
                for (let var3 = 0; var3 < BillboardManager.#field_9374; var3++) {
                    if (var2![var3] !== undefined) {
                        BillboardManager.#field_9375[var3] = new BillboardType({
                            myID: var3,
                            textureID: var2![var3].getMaterialID(),
                            field_8749: var2![var3].method_6637(),
                            field_8750: var2![var3].method_6638(),
                            blendMode: var2![var3].getBlendMode(),
                            field_8751: var2![var3].method_6639(),
                            field_8752: var2![var3].method_6640(),
                            field_8557: var2![var3].method_6635()
                        });
                    } else {
                        BillboardManager.#field_9375[var3] = null;
                    }
                }
                field_9372!.destroy();
                field_9372 = null;
            }
        }
    }
}
