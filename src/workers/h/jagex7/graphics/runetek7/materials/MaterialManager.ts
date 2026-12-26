import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 855 obf: h.fjf.n
let field_9494: unknown;
// 855 obf: h.fjf.o
let field_9495: unknown;
// 855 obf: h.fjf.j
const field_9496 = 65535;
// 855 obf: h.fjf.m
let field_9497: typeof MaterialRawLoader | null;

// 855 obf: h.fjf.d
// 855 obf: h.fjf
export class MaterialManager {
    // 855 obf: h.fjf.c
    static #field_9498: unknown;

    // 855 obf: h.fjf.a
    static #field_9499: number;

    // 855 obf: h.fjf.p
    static #field_9500: Material[] | null = null;

    private constructor() {}

    // 855 obf: h.fjf._bg
    static init(arg0: {
        // 855 obf: h._bk
        js5ResourceProvider: unknown;
        // 855 obf: h._beg
        materialsJs5: unknown;
        // 855 obf: h._yae
        materialCount: unknown;
        // 855 obf: h._yaf
        materialArrayLength: number;
        // 855 obf: h._yag
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9494 = arg0.js5ResourceProvider;
            field_9495 = arg0.materialsJs5;
            field_9497 = MaterialRawLoader;
            (field_9497.init as ((arg0: typeof field_9494, arg1: typeof field_9495) => void) & typeof field_9497.init)(
                field_9494,
                field_9495
            );
        } else {
            MaterialManager.#field_9498 = arg0.materialCount;
            MaterialManager.#field_9499 = arg0.materialArrayLength;
            MaterialManager.#field_9500 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_9499; var1++) {
                if (MaterialManager.#field_9500![var1] !== undefined) {
                    MaterialManager.#field_9500![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_9500![var1]);
                }
            }
            if (MaterialManager.#field_9500![MaterialManager.#field_9499] !== undefined) {
                MaterialManager.#field_9500![field_9496] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_9500![MaterialManager.#field_9499]);
            }
        }
    }

    // 855 obf: h.fjf._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_9499 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_9499; var2++) {
            if (MaterialManager.#field_9500![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_9500![var2].serialize();
            }
        }
        if (MaterialManager.#field_9500![field_9496] !== undefined) {
            var1[MaterialManager.#field_9499] = MaterialManager.#field_9500![field_9496].serialize();
        }
        return {
            materialCount: MaterialManager.#field_9498,
            materialArrayLength: MaterialManager.#field_9499,
            materials: var1
        };
    }

    // 855 obf: h.fjf._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_9498;
    }

    // 855 obf: h.fjf._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_9500;
    }

    // 855 obf: h.fjf._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_9500 !== null;
    }

    // 855 obf: h.fjf._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_9500 === null) {
            throw new Error('2952 ');
        }
        return MaterialManager.#field_9500[arg0];
    }

    // 855 obf: h.fjf._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_9500 === null) {
            const var1 = field_9497!.service();
            if (var1) {
                MaterialManager.#field_9499 = field_9497!.getMaterialArrayLength();
                MaterialManager.#field_9498 = field_9497!.getMaterialCount();
                const var2 = field_9497!.getMaterialRaws();
                MaterialManager.#field_9500 = new Array<Material>(MaterialManager.#field_9499);
                for (let var3 = 0; var3 < MaterialManager.#field_9499; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_9500[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_9500[field_9496] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_9497!.getNullMaterialRaw()
                );
                field_9497!.destroy();
                field_9497 = null;
            }
        }
    }
}
