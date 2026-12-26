import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 854 obf: f.dvj.n
let field_8186: unknown;
// 854 obf: f.dvj.o
let field_8187: unknown;
// 854 obf: f.dvj.j
const field_8188 = 65535;
// 854 obf: f.dvj.m
let field_8189: typeof MaterialRawLoader | null;

// 854 obf: f.dvj.d
// 854 obf: f.dvj
export class MaterialManager {
    // 854 obf: f.dvj.c
    static #field_8190: unknown;

    // 854 obf: f.dvj.a
    static #field_8191: number;

    // 854 obf: f.dvj.p
    static #field_8192: Material[] | null = null;

    private constructor() {}

    // 854 obf: f.dvj._bg
    static init(arg0: {
        // 854 obf: f._bk
        js5ResourceProvider: unknown;
        // 854 obf: f._beg
        materialsJs5: unknown;
        // 854 obf: f._xze
        materialCount: unknown;
        // 854 obf: f._xzg
        materialArrayLength: number;
        // 854 obf: f._xzi
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8186 = arg0.js5ResourceProvider;
            field_8187 = arg0.materialsJs5;
            field_8189 = MaterialRawLoader;
            (field_8189.init as ((arg0: typeof field_8186, arg1: typeof field_8187) => void) & typeof field_8189.init)(
                field_8186,
                field_8187
            );
        } else {
            MaterialManager.#field_8190 = arg0.materialCount;
            MaterialManager.#field_8191 = arg0.materialArrayLength;
            MaterialManager.#field_8192 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_8191; var1++) {
                if (MaterialManager.#field_8192![var1] !== undefined) {
                    MaterialManager.#field_8192![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_8192![var1]);
                }
            }
            if (MaterialManager.#field_8192![MaterialManager.#field_8191] !== undefined) {
                MaterialManager.#field_8192![field_8188] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_8192![MaterialManager.#field_8191]);
            }
        }
    }

    // 854 obf: f.dvj._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_8191 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_8191; var2++) {
            if (MaterialManager.#field_8192![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_8192![var2].serialize();
            }
        }
        if (MaterialManager.#field_8192![field_8188] !== undefined) {
            var1[MaterialManager.#field_8191] = MaterialManager.#field_8192![field_8188].serialize();
        }
        return {
            materialCount: MaterialManager.#field_8190,
            materialArrayLength: MaterialManager.#field_8191,
            materials: var1
        };
    }

    // 854 obf: f.dvj._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_8190;
    }

    // 854 obf: f.dvj._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_8192;
    }

    // 854 obf: f.dvj._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_8192 !== null;
    }

    // 854 obf: f.dvj._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_8192 === null) {
            throw new Error('2228 ');
        }
        return MaterialManager.#field_8192[arg0];
    }

    // 854 obf: f.dvj._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_8192 === null) {
            const var1 = field_8189!.service();
            if (var1) {
                MaterialManager.#field_8191 = field_8189!.getMaterialArrayLength();
                MaterialManager.#field_8190 = field_8189!.getMaterialCount();
                const var2 = field_8189!.getMaterialRaws();
                MaterialManager.#field_8192 = new Array<Material>(MaterialManager.#field_8191);
                for (let var3 = 0; var3 < MaterialManager.#field_8191; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_8192[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_8192[field_8188] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_8189!.getNullMaterialRaw()
                );
                field_8189!.destroy();
                field_8189 = null;
            }
        }
    }
}
