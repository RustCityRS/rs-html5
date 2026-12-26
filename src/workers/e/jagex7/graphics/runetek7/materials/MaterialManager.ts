import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 780 obf: e.dvj.n
let field_7842: unknown;
// 780 obf: e.dvj.o
let field_7843: unknown;
// 780 obf: e.dvj.j
const field_7844 = 65535;
// 780 obf: e.dvj.m
let field_7845: typeof MaterialRawLoader | null;

// 780 obf: e.dvj.d
// 780 obf: e.dvj
export class MaterialManager {
    // 780 obf: e.dvj.c
    static #field_7846: unknown;

    // 780 obf: e.dvj.a
    static #field_7847: number;

    // 780 obf: e.dvj.p
    static #field_7848: Material[] | null = null;

    private constructor() {}

    // 780 obf: e.dvj._bg
    static init(arg0: {
        // 780 obf: e._bk
        js5ResourceProvider: unknown;
        // 780 obf: e._beg
        materialsJs5: unknown;
        // 780 obf: e._wex
        materialCount: unknown;
        // 780 obf: e._wey
        materialArrayLength: number;
        // 780 obf: e._wfa
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_7842 = arg0.js5ResourceProvider;
            field_7843 = arg0.materialsJs5;
            field_7845 = MaterialRawLoader;
            (field_7845.init as ((arg0: typeof field_7842, arg1: typeof field_7843) => void) & typeof field_7845.init)(
                field_7842,
                field_7843
            );
        } else {
            MaterialManager.#field_7846 = arg0.materialCount;
            MaterialManager.#field_7847 = arg0.materialArrayLength;
            MaterialManager.#field_7848 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_7847; var1++) {
                if (MaterialManager.#field_7848![var1] !== undefined) {
                    MaterialManager.#field_7848![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_7848![var1]);
                }
            }
            if (MaterialManager.#field_7848![MaterialManager.#field_7847] !== undefined) {
                MaterialManager.#field_7848![field_7844] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_7848![MaterialManager.#field_7847]);
            }
        }
    }

    // 780 obf: e.dvj._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_7847 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_7847; var2++) {
            if (MaterialManager.#field_7848![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_7848![var2].serialize();
            }
        }
        if (MaterialManager.#field_7848![field_7844] !== undefined) {
            var1[MaterialManager.#field_7847] = MaterialManager.#field_7848![field_7844].serialize();
        }
        return {
            materialCount: MaterialManager.#field_7846,
            materialArrayLength: MaterialManager.#field_7847,
            materials: var1
        };
    }

    // 780 obf: e.dvj._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_7846;
    }

    // 780 obf: e.dvj._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_7848;
    }

    // 780 obf: e.dvj._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_7848 !== null;
    }

    // 780 obf: e.dvj._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_7848 === null) {
            throw new Error('2228 ');
        }
        return MaterialManager.#field_7848[arg0];
    }

    // 780 obf: e.dvj._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_7848 === null) {
            const var1 = field_7845!.service();
            if (var1) {
                MaterialManager.#field_7847 = field_7845!.getMaterialArrayLength();
                MaterialManager.#field_7846 = field_7845!.getMaterialCount();
                const var2 = field_7845!.getMaterialRaws();
                MaterialManager.#field_7848 = new Array<Material>(MaterialManager.#field_7847);
                for (let var3 = 0; var3 < MaterialManager.#field_7847; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_7848[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_7848[field_7844] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_7845!.getNullMaterialRaw()
                );
                field_7845!.destroy();
                field_7845 = null;
            }
        }
    }
}
