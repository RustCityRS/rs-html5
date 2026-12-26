import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 858 obf: g.fjf.n
let field_7778: unknown;
// 858 obf: g.fjf.o
let field_7779: unknown;
// 858 obf: g.fjf.j
const field_7780 = 65535;
// 858 obf: g.fjf.m
let field_7781: typeof MaterialRawLoader | null;

// 858 obf: g.fjf.d
// 858 obf: g.fjf
export class MaterialManager {
    // 858 obf: g.fjf.c
    static #field_7782: unknown;

    // 858 obf: g.fjf.a
    static #field_7783: number;

    // 858 obf: g.fjf.p
    static #field_7784: Material[] | null = null;

    private constructor() {}

    // 858 obf: g.fjf._bg
    static init(arg0: {
        // 858 obf: g._bk
        js5ResourceProvider: unknown;
        // 858 obf: g._beg
        materialsJs5: unknown;
        // 858 obf: g._sxe
        materialCount: unknown;
        // 858 obf: g._sxf
        materialArrayLength: number;
        // 858 obf: g._sxh
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_7778 = arg0.js5ResourceProvider;
            field_7779 = arg0.materialsJs5;
            field_7781 = MaterialRawLoader;
            (field_7781.init as ((arg0: typeof field_7778, arg1: typeof field_7779) => void) & typeof field_7781.init)(
                field_7778,
                field_7779
            );
        } else {
            MaterialManager.#field_7782 = arg0.materialCount;
            MaterialManager.#field_7783 = arg0.materialArrayLength;
            MaterialManager.#field_7784 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_7783; var1++) {
                if (MaterialManager.#field_7784![var1] !== undefined) {
                    MaterialManager.#field_7784![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_7784![var1]);
                }
            }
            if (MaterialManager.#field_7784![MaterialManager.#field_7783] !== undefined) {
                MaterialManager.#field_7784![field_7780] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_7784![MaterialManager.#field_7783]);
            }
        }
    }

    // 858 obf: g.fjf._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_7783 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_7783; var2++) {
            if (MaterialManager.#field_7784![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_7784![var2].serialize();
            }
        }
        if (MaterialManager.#field_7784![field_7780] !== undefined) {
            var1[MaterialManager.#field_7783] = MaterialManager.#field_7784![field_7780].serialize();
        }
        return {
            materialCount: MaterialManager.#field_7782,
            materialArrayLength: MaterialManager.#field_7783,
            materials: var1
        };
    }

    // 858 obf: g.fjf._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_7782;
    }

    // 858 obf: g.fjf._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_7784;
    }

    // 858 obf: g.fjf._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_7784 !== null;
    }

    // 858 obf: g.fjf._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_7784 === null) {
            throw new Error('2952 ');
        }
        return MaterialManager.#field_7784[arg0];
    }

    // 858 obf: g.fjf._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_7784 === null) {
            const var1 = field_7781!.service();
            if (var1) {
                MaterialManager.#field_7783 = field_7781!.getMaterialArrayLength();
                MaterialManager.#field_7782 = field_7781!.getMaterialCount();
                const var2 = field_7781!.getMaterialRaws();
                MaterialManager.#field_7784 = new Array<Material>(MaterialManager.#field_7783);
                for (let var3 = 0; var3 < MaterialManager.#field_7783; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_7784[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_7784[field_7780] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_7781!.getNullMaterialRaw()
                );
                field_7781!.destroy();
                field_7781 = null;
            }
        }
    }
}
