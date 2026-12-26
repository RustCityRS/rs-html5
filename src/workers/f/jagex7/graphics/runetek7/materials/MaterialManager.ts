import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 831 obf: f.fjf.n
let field_9564: unknown;
// 831 obf: f.fjf.o
let field_9565: unknown;
// 831 obf: f.fjf.j
const field_9566 = 65535;
// 831 obf: f.fjf.m
let field_9567: typeof MaterialRawLoader | null;

// 831 obf: f.fjf.d
// 831 obf: f.fjf
export class MaterialManager {
    // 831 obf: f.fjf.c
    static #field_9568: unknown;

    // 831 obf: f.fjf.a
    static #field_9569: number;

    // 831 obf: f.fjf.p
    static #field_9570: Material[] | null = null;

    private constructor() {}

    // 831 obf: f.fjf._bg
    static init(arg0: {
        // 831 obf: f._bk
        js5ResourceProvider: unknown;
        // 831 obf: f._beg
        materialsJs5: unknown;
        // 831 obf: f._xvs
        materialCount: unknown;
        // 831 obf: f._xvu
        materialArrayLength: number;
        // 831 obf: f._xvw
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9564 = arg0.js5ResourceProvider;
            field_9565 = arg0.materialsJs5;
            field_9567 = MaterialRawLoader;
            (field_9567.init as ((arg0: typeof field_9564, arg1: typeof field_9565) => void) & typeof field_9567.init)(
                field_9564,
                field_9565
            );
        } else {
            MaterialManager.#field_9568 = arg0.materialCount;
            MaterialManager.#field_9569 = arg0.materialArrayLength;
            MaterialManager.#field_9570 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_9569; var1++) {
                if (MaterialManager.#field_9570![var1] !== undefined) {
                    MaterialManager.#field_9570![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_9570![var1]);
                }
            }
            if (MaterialManager.#field_9570![MaterialManager.#field_9569] !== undefined) {
                MaterialManager.#field_9570![field_9566] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_9570![MaterialManager.#field_9569]);
            }
        }
    }

    // 831 obf: f.fjf._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_9569 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_9569; var2++) {
            if (MaterialManager.#field_9570![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_9570![var2].serialize();
            }
        }
        if (MaterialManager.#field_9570![field_9566] !== undefined) {
            var1[MaterialManager.#field_9569] = MaterialManager.#field_9570![field_9566].serialize();
        }
        return {
            materialCount: MaterialManager.#field_9568,
            materialArrayLength: MaterialManager.#field_9569,
            materials: var1
        };
    }

    // 831 obf: f.fjf._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_9568;
    }

    // 831 obf: f.fjf._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_9570;
    }

    // 831 obf: f.fjf._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_9570 !== null;
    }

    // 831 obf: f.fjf._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_9570 === null) {
            throw new Error('2952 ');
        }
        return MaterialManager.#field_9570[arg0];
    }

    // 831 obf: f.fjf._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_9570 === null) {
            const var1 = field_9567!.service();
            if (var1) {
                MaterialManager.#field_9569 = field_9567!.getMaterialArrayLength();
                MaterialManager.#field_9568 = field_9567!.getMaterialCount();
                const var2 = field_9567!.getMaterialRaws();
                MaterialManager.#field_9570 = new Array<Material>(MaterialManager.#field_9569);
                for (let var3 = 0; var3 < MaterialManager.#field_9569; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_9570[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_9570[field_9566] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_9567!.getNullMaterialRaw()
                );
                field_9567!.destroy();
                field_9567 = null;
            }
        }
    }
}
