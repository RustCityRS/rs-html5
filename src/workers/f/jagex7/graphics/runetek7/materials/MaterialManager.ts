import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 858 obf: f.dvj.n
let field_6462: unknown;
// 858 obf: f.dvj.o
let field_6463: unknown;
// 858 obf: f.dvj.j
const field_6464 = 65535;
// 858 obf: f.dvj.m
let field_6465: typeof MaterialRawLoader | null;

// 858 obf: f.dvj.d
// 858 obf: f.dvj
export class MaterialManager {
    // 858 obf: f.dvj.c
    static #field_6466: unknown;

    // 858 obf: f.dvj.a
    static #field_6467: number;

    // 858 obf: f.dvj.p
    static #field_6468: Material[] | null = null;

    private constructor() {}

    // 858 obf: f.dvj._bg
    static init(arg0: {
        // 858 obf: f._bk
        js5ResourceProvider: unknown;
        // 858 obf: f._beg
        materialsJs5: unknown;
        // 858 obf: f._sxe
        materialCount: unknown;
        // 858 obf: f._sxf
        materialArrayLength: number;
        // 858 obf: f._sxh
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_6462 = arg0.js5ResourceProvider;
            field_6463 = arg0.materialsJs5;
            field_6465 = MaterialRawLoader;
            (field_6465.init as ((arg0: typeof field_6462, arg1: typeof field_6463) => void) & typeof field_6465.init)(
                field_6462,
                field_6463
            );
        } else {
            MaterialManager.#field_6466 = arg0.materialCount;
            MaterialManager.#field_6467 = arg0.materialArrayLength;
            MaterialManager.#field_6468 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_6467; var1++) {
                if (MaterialManager.#field_6468![var1] !== undefined) {
                    MaterialManager.#field_6468![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_6468![var1]);
                }
            }
            if (MaterialManager.#field_6468![MaterialManager.#field_6467] !== undefined) {
                MaterialManager.#field_6468![field_6464] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_6468![MaterialManager.#field_6467]);
            }
        }
    }

    // 858 obf: f.dvj._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_6467 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_6467; var2++) {
            if (MaterialManager.#field_6468![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_6468![var2].serialize();
            }
        }
        if (MaterialManager.#field_6468![field_6464] !== undefined) {
            var1[MaterialManager.#field_6467] = MaterialManager.#field_6468![field_6464].serialize();
        }
        return {
            materialCount: MaterialManager.#field_6466,
            materialArrayLength: MaterialManager.#field_6467,
            materials: var1
        };
    }

    // 858 obf: f.dvj._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_6466;
    }

    // 858 obf: f.dvj._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_6468;
    }

    // 858 obf: f.dvj._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_6468 !== null;
    }

    // 858 obf: f.dvj._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_6468 === null) {
            throw new Error('2228 ');
        }
        return MaterialManager.#field_6468[arg0];
    }

    // 858 obf: f.dvj._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_6468 === null) {
            const var1 = field_6465!.service();
            if (var1) {
                MaterialManager.#field_6467 = field_6465!.getMaterialArrayLength();
                MaterialManager.#field_6466 = field_6465!.getMaterialCount();
                const var2 = field_6465!.getMaterialRaws();
                MaterialManager.#field_6468 = new Array<Material>(MaterialManager.#field_6467);
                for (let var3 = 0; var3 < MaterialManager.#field_6467; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_6468[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_6468[field_6464] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_6465!.getNullMaterialRaw()
                );
                field_6465!.destroy();
                field_6465 = null;
            }
        }
    }
}
