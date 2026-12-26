import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 783 obf: e.dvj.n
let field_7870: unknown;
// 783 obf: e.dvj.o
let field_7871: unknown;
// 783 obf: e.dvj.j
const field_7872 = 65535;
// 783 obf: e.dvj.m
let field_7873: typeof MaterialRawLoader | null;

// 783 obf: e.dvj.d
// 783 obf: e.dvj
export class MaterialManager {
    // 783 obf: e.dvj.c
    static #field_7874: unknown;

    // 783 obf: e.dvj.a
    static #field_7875: number;

    // 783 obf: e.dvj.p
    static #field_7876: Material[] | null = null;

    private constructor() {}

    // 783 obf: e.dvj._bg
    static init(arg0: {
        // 783 obf: e._bk
        js5ResourceProvider: unknown;
        // 783 obf: e._beg
        materialsJs5: unknown;
        // 783 obf: e._wfq
        materialCount: unknown;
        // 783 obf: e._wfr
        materialArrayLength: number;
        // 783 obf: e._wfs
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_7870 = arg0.js5ResourceProvider;
            field_7871 = arg0.materialsJs5;
            field_7873 = MaterialRawLoader;
            (field_7873.init as ((arg0: typeof field_7870, arg1: typeof field_7871) => void) & typeof field_7873.init)(
                field_7870,
                field_7871
            );
        } else {
            MaterialManager.#field_7874 = arg0.materialCount;
            MaterialManager.#field_7875 = arg0.materialArrayLength;
            MaterialManager.#field_7876 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_7875; var1++) {
                if (MaterialManager.#field_7876![var1] !== undefined) {
                    MaterialManager.#field_7876![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_7876![var1]);
                }
            }
            if (MaterialManager.#field_7876![MaterialManager.#field_7875] !== undefined) {
                MaterialManager.#field_7876![field_7872] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_7876![MaterialManager.#field_7875]);
            }
        }
    }

    // 783 obf: e.dvj._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_7875 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_7875; var2++) {
            if (MaterialManager.#field_7876![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_7876![var2].serialize();
            }
        }
        if (MaterialManager.#field_7876![field_7872] !== undefined) {
            var1[MaterialManager.#field_7875] = MaterialManager.#field_7876![field_7872].serialize();
        }
        return {
            materialCount: MaterialManager.#field_7874,
            materialArrayLength: MaterialManager.#field_7875,
            materials: var1
        };
    }

    // 783 obf: e.dvj._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_7874;
    }

    // 783 obf: e.dvj._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_7876;
    }

    // 783 obf: e.dvj._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_7876 !== null;
    }

    // 783 obf: e.dvj._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_7876 === null) {
            throw new Error('2228 ');
        }
        return MaterialManager.#field_7876[arg0];
    }

    // 783 obf: e.dvj._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_7876 === null) {
            const var1 = field_7873!.service();
            if (var1) {
                MaterialManager.#field_7875 = field_7873!.getMaterialArrayLength();
                MaterialManager.#field_7874 = field_7873!.getMaterialCount();
                const var2 = field_7873!.getMaterialRaws();
                MaterialManager.#field_7876 = new Array<Material>(MaterialManager.#field_7875);
                for (let var3 = 0; var3 < MaterialManager.#field_7875; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_7876[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_7876[field_7872] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_7873!.getNullMaterialRaw()
                );
                field_7873!.destroy();
                field_7873 = null;
            }
        }
    }
}
