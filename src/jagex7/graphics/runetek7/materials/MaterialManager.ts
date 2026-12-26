import { class_114 } from '../../../unidentified/class_114';
import { class_122 } from '../../../unidentified/class_122';

// 783 obf: bootstrap.bky.r
let field_4687: unknown;
// 783 obf: bootstrap.bky.h
let field_4688: unknown;
// 783 obf: bootstrap.bky.m
const field_4689 = 65535;
// 783 obf: bootstrap.bky.n
let field_4690: typeof class_122 | null;

// 783 obf: bootstrap.bky.e
// 783 obf: bootstrap.bky
export class MaterialManager {
    // 783 obf: bootstrap.bky.k
    static #field_4691: unknown;

    // 783 obf: bootstrap.bky.j
    static #field_4692: number;

    // 783 obf: bootstrap.bky.i
    static #field_4693: class_114[] | null = null;

    private constructor() {}

    // 783 obf: bootstrap.bky._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: unknown;
        // 783 obf: bootstrap._cpb
        field_1115: unknown;
        // 783 obf: bootstrap._wfq
        materialCount: unknown;
        // 783 obf: bootstrap._wfr
        materialArrayLength: number;
        // 783 obf: bootstrap._wfs
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4687 = arg0.js5ResourceProvider;
            field_4688 = arg0.field_1115;
            field_4690 = class_122;
            (field_4690.method_1 as ((arg0: typeof field_4687, arg1: typeof field_4688) => void) & typeof field_4690.method_1)(
                field_4687,
                field_4688
            );
        } else {
            MaterialManager.#field_4691 = arg0.materialCount;
            MaterialManager.#field_4692 = arg0.materialArrayLength;
            MaterialManager.#field_4693 = arg0.materials as class_114[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_4692; var1++) {
                if (MaterialManager.#field_4693![var1] !== undefined) {
                    MaterialManager.#field_4693![var1] = new (
                        class_114 as (new (arg0: undefined, arg1: class_114) => class_114) & typeof class_114
                    )(undefined, MaterialManager.#field_4693![var1]);
                }
            }
            if (MaterialManager.#field_4693![MaterialManager.#field_4692] !== undefined) {
                MaterialManager.#field_4693![field_4689] = new (
                    class_114 as (new (arg0: undefined, arg1: class_114) => class_114) & typeof class_114
                )(undefined, MaterialManager.#field_4693![MaterialManager.#field_4692]);
            }
        }
    }

    // 783 obf: bootstrap.bky._bcp
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_4692 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_4692; var2++) {
            if (MaterialManager.#field_4693![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_4693![var2].serialize();
            }
        }
        if (MaterialManager.#field_4693![field_4689] !== undefined) {
            var1[MaterialManager.#field_4692] = MaterialManager.#field_4693![field_4689].serialize();
        }
        return {
            materialCount: MaterialManager.#field_4691,
            materialArrayLength: MaterialManager.#field_4692,
            materials: var1
        };
    }

    // 783 obf: bootstrap.bky._ssx
    static method_895(): unknown {
        return MaterialManager.#field_4691;
    }

    // 783 obf: bootstrap.bky._wfu
    static method_899(): class_114[] | null {
        return MaterialManager.#field_4693;
    }

    // 783 obf: bootstrap.bky._wfv
    static method_900(): boolean {
        return MaterialManager.#field_4693 !== null;
    }

    // 783 obf: bootstrap.bky._hzx
    static method_901(arg0: number): class_114 {
        if (MaterialManager.#field_4693 === null) {
            throw new Error('1822 ');
        }
        return MaterialManager.#field_4693[arg0];
    }

    // 783 obf: bootstrap.bky._rq
    static method_698(): void {
        if (MaterialManager.#field_4693 === null) {
            const var1 = field_4690!.method_46();
            if (var1) {
                MaterialManager.#field_4692 = field_4690!.method_896();
                MaterialManager.#field_4691 = field_4690!.method_895();
                const var2 = field_4690!.method_897();
                MaterialManager.#field_4693 = new Array<class_114>(MaterialManager.#field_4692);
                for (let var3 = 0; var3 < MaterialManager.#field_4692; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_4693[var3] = new class_114(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_4693[field_4689] = new (class_114 as (new (arg0: unknown) => class_114) & typeof class_114)(
                    field_4690!.method_898()
                );
                field_4690!.method_68();
                field_4690 = null;
            }
        }
    }
}
