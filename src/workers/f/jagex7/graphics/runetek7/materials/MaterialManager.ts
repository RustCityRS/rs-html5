import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 855 obf: f.dvj.n
let field_8178: unknown;
// 855 obf: f.dvj.o
let field_8179: unknown;
// 855 obf: f.dvj.j
const field_8180 = 65535;
// 855 obf: f.dvj.m
let field_8181: typeof MaterialRawLoader | null;

// 855 obf: f.dvj.d
// 855 obf: f.dvj
export class MaterialManager {
    // 855 obf: f.dvj.c
    static #field_8182: unknown;

    // 855 obf: f.dvj.a
    static #field_8183: number;

    // 855 obf: f.dvj.p
    static #field_8184: Material[] | null = null;

    private constructor() {}

    // 855 obf: f.dvj._bg
    static init(arg0: {
        // 855 obf: f._bk
        js5ResourceProvider: unknown;
        // 855 obf: f._beg
        materialsJs5: unknown;
        // 855 obf: f._yae
        materialCount: unknown;
        // 855 obf: f._yaf
        materialArrayLength: number;
        // 855 obf: f._yag
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8178 = arg0.js5ResourceProvider;
            field_8179 = arg0.materialsJs5;
            field_8181 = MaterialRawLoader;
            (field_8181.init as ((arg0: typeof field_8178, arg1: typeof field_8179) => void) & typeof field_8181.init)(
                field_8178,
                field_8179
            );
        } else {
            MaterialManager.#field_8182 = arg0.materialCount;
            MaterialManager.#field_8183 = arg0.materialArrayLength;
            MaterialManager.#field_8184 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_8183; var1++) {
                if (MaterialManager.#field_8184![var1] !== undefined) {
                    MaterialManager.#field_8184![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_8184![var1]);
                }
            }
            if (MaterialManager.#field_8184![MaterialManager.#field_8183] !== undefined) {
                MaterialManager.#field_8184![field_8180] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_8184![MaterialManager.#field_8183]);
            }
        }
    }

    // 855 obf: f.dvj._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_8183 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_8183; var2++) {
            if (MaterialManager.#field_8184![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_8184![var2].serialize();
            }
        }
        if (MaterialManager.#field_8184![field_8180] !== undefined) {
            var1[MaterialManager.#field_8183] = MaterialManager.#field_8184![field_8180].serialize();
        }
        return {
            materialCount: MaterialManager.#field_8182,
            materialArrayLength: MaterialManager.#field_8183,
            materials: var1
        };
    }

    // 855 obf: f.dvj._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_8182;
    }

    // 855 obf: f.dvj._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_8184;
    }

    // 855 obf: f.dvj._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_8184 !== null;
    }

    // 855 obf: f.dvj._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_8184 === null) {
            throw new Error('2228 ');
        }
        return MaterialManager.#field_8184[arg0];
    }

    // 855 obf: f.dvj._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_8184 === null) {
            const var1 = field_8181!.service();
            if (var1) {
                MaterialManager.#field_8183 = field_8181!.getMaterialArrayLength();
                MaterialManager.#field_8182 = field_8181!.getMaterialCount();
                const var2 = field_8181!.getMaterialRaws();
                MaterialManager.#field_8184 = new Array<Material>(MaterialManager.#field_8183);
                for (let var3 = 0; var3 < MaterialManager.#field_8183; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_8184[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_8184[field_8180] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_8181!.getNullMaterialRaw()
                );
                field_8181!.destroy();
                field_8181 = null;
            }
        }
    }
}
