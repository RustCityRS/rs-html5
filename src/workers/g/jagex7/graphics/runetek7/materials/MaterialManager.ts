import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 783 obf: g.fjf.n
let field_9181: unknown;
// 783 obf: g.fjf.o
let field_9182: unknown;
// 783 obf: g.fjf.j
const field_9183 = 65535;
// 783 obf: g.fjf.m
let field_9184: typeof MaterialRawLoader | null;

// 783 obf: g.fjf.d
// 783 obf: g.fjf
export class MaterialManager {
    // 783 obf: g.fjf.c
    static #field_9185: unknown;

    // 783 obf: g.fjf.a
    static #field_9186: number;

    // 783 obf: g.fjf.p
    static #field_9187: Material[] | null = null;

    private constructor() {}

    // 783 obf: g.fjf._bg
    static init(arg0: {
        // 783 obf: g._bk
        js5ResourceProvider: unknown;
        // 783 obf: g._beg
        materialsJs5: unknown;
        // 783 obf: g._wfq
        materialCount: unknown;
        // 783 obf: g._wfr
        materialArrayLength: number;
        // 783 obf: g._wfs
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9181 = arg0.js5ResourceProvider;
            field_9182 = arg0.materialsJs5;
            field_9184 = MaterialRawLoader;
            (field_9184.init as ((arg0: typeof field_9181, arg1: typeof field_9182) => void) & typeof field_9184.init)(
                field_9181,
                field_9182
            );
        } else {
            MaterialManager.#field_9185 = arg0.materialCount;
            MaterialManager.#field_9186 = arg0.materialArrayLength;
            MaterialManager.#field_9187 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_9186; var1++) {
                if (MaterialManager.#field_9187![var1] !== undefined) {
                    MaterialManager.#field_9187![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_9187![var1]);
                }
            }
            if (MaterialManager.#field_9187![MaterialManager.#field_9186] !== undefined) {
                MaterialManager.#field_9187![field_9183] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_9187![MaterialManager.#field_9186]);
            }
        }
    }

    // 783 obf: g.fjf._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_9186 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_9186; var2++) {
            if (MaterialManager.#field_9187![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_9187![var2].serialize();
            }
        }
        if (MaterialManager.#field_9187![field_9183] !== undefined) {
            var1[MaterialManager.#field_9186] = MaterialManager.#field_9187![field_9183].serialize();
        }
        return {
            materialCount: MaterialManager.#field_9185,
            materialArrayLength: MaterialManager.#field_9186,
            materials: var1
        };
    }

    // 783 obf: g.fjf._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_9185;
    }

    // 783 obf: g.fjf._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_9187;
    }

    // 783 obf: g.fjf._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_9187 !== null;
    }

    // 783 obf: g.fjf._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_9187 === null) {
            throw new Error('2952 ');
        }
        return MaterialManager.#field_9187[arg0];
    }

    // 783 obf: g.fjf._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_9187 === null) {
            const var1 = field_9184!.service();
            if (var1) {
                MaterialManager.#field_9186 = field_9184!.getMaterialArrayLength();
                MaterialManager.#field_9185 = field_9184!.getMaterialCount();
                const var2 = field_9184!.getMaterialRaws();
                MaterialManager.#field_9187 = new Array<Material>(MaterialManager.#field_9186);
                for (let var3 = 0; var3 < MaterialManager.#field_9186; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_9187[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_9187[field_9183] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_9184!.getNullMaterialRaw()
                );
                field_9184!.destroy();
                field_9184 = null;
            }
        }
    }
}
