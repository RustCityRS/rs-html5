import type { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 858 obf: bootstrap.bjz.q
let field_2851: typeof Js5ResourceProvider | null;
// 858 obf: bootstrap.bjz.d
let field_2852: Js5ArchiveSettings;
// 858 obf: bootstrap.bjz.k
const field_2853 = 65535;
// 858 obf: bootstrap.bjz.n
let field_2854: typeof MaterialRawLoader | null;

// 858 obf: bootstrap.bjz.g
// 858 obf: bootstrap.bjz
export class MaterialManager {
    // 858 obf: bootstrap.bjz.c
    static #field_2855: unknown;

    // 858 obf: bootstrap.bjz.a
    static #field_2856: number;

    // 858 obf: bootstrap.bjz.r
    static #field_2857: Material[] | null = null;

    private constructor() {}

    // 858 obf: bootstrap.bjz._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._cqy
        materialsJs5: Js5ArchiveSettings;
        // 858 obf: bootstrap._xzl
        materialCount: unknown;
        // 858 obf: bootstrap._xzn
        materialArrayLength: number;
        // 858 obf: bootstrap._xzp
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_2851 = arg0.js5ResourceProvider;
            field_2852 = arg0.materialsJs5;
            field_2854 = MaterialRawLoader;
            (field_2854.method_7 as ((arg0: typeof field_2851, arg1: typeof field_2852) => void) & typeof field_2854.method_7)(
                field_2851,
                field_2852
            );
        } else {
            MaterialManager.#field_2855 = arg0.materialCount;
            MaterialManager.#field_2856 = arg0.materialArrayLength;
            MaterialManager.#field_2857 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_2856; var1++) {
                if (MaterialManager.#field_2857![var1] !== undefined) {
                    MaterialManager.#field_2857![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_2857![var1]);
                }
            }
            if (MaterialManager.#field_2857![MaterialManager.#field_2856] !== undefined) {
                MaterialManager.#field_2857![field_2853] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_2857![MaterialManager.#field_2856]);
            }
        }
    }

    // 858 obf: bootstrap.bjz._bdb
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_2856 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_2856; var2++) {
            if (MaterialManager.#field_2857![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_2857![var2].serialize();
            }
        }
        if (MaterialManager.#field_2857![field_2853] !== undefined) {
            var1[MaterialManager.#field_2856] = MaterialManager.#field_2857![field_2853].serialize();
        }
        return {
            materialCount: MaterialManager.#field_2855,
            materialArrayLength: MaterialManager.#field_2856,
            materials: var1
        };
    }

    // 858 obf: bootstrap.bjz._uby
    static getMaterialCount(): unknown {
        return MaterialManager.#field_2855;
    }

    // 858 obf: bootstrap.bjz._xzr
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_2857;
    }

    // 858 obf: bootstrap.bjz._xzt
    static hasMaterials(): boolean {
        return MaterialManager.#field_2857 !== null;
    }

    // 858 obf: bootstrap.bjz._ikv
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_2857 === null) {
            throw new Error('1826 ');
        }
        return MaterialManager.#field_2857[arg0];
    }

    // 858 obf: bootstrap.bjz._rv
    static mainLogic(): void {
        if (MaterialManager.#field_2857 === null) {
            const var1 = field_2854!.service();
            if (var1) {
                MaterialManager.#field_2856 = field_2854!.getMaterialArrayLength();
                MaterialManager.#field_2855 = field_2854!.getMaterialCount();
                const var2 = field_2854!.getMaterialRaws();
                MaterialManager.#field_2857 = new Array<Material>(MaterialManager.#field_2856);
                for (let var3 = 0; var3 < MaterialManager.#field_2856; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_2857[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_2857[field_2853] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_2854!.getNullMaterialRaw()
                );
                field_2854!.destroy();
                field_2854 = null;
            }
        }
    }
}
