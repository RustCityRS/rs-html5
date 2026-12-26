import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 822 obf: g.fjf.n
let field_9521: unknown;
// 822 obf: g.fjf.o
let field_9522: unknown;
// 822 obf: g.fjf.j
const field_9523 = 65535;
// 822 obf: g.fjf.m
let field_9524: typeof MaterialRawLoader | null;

// 822 obf: g.fjf.d
// 822 obf: g.fjf
export class MaterialManager {
    // 822 obf: g.fjf.c
    static #field_9525: unknown;

    // 822 obf: g.fjf.a
    static #field_9526: number;

    // 822 obf: g.fjf.p
    static #field_9527: Material[] | null = null;

    private constructor() {}

    // 822 obf: g.fjf._bg
    static init(arg0: {
        // 822 obf: g._bk
        js5ResourceProvider: unknown;
        // 822 obf: g._beg
        materialsJs5: unknown;
        // 822 obf: g._xlc
        materialCount: unknown;
        // 822 obf: g._xld
        materialArrayLength: number;
        // 822 obf: g._xle
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9521 = arg0.js5ResourceProvider;
            field_9522 = arg0.materialsJs5;
            field_9524 = MaterialRawLoader;
            (field_9524.init as ((arg0: typeof field_9521, arg1: typeof field_9522) => void) & typeof field_9524.init)(
                field_9521,
                field_9522
            );
        } else {
            MaterialManager.#field_9525 = arg0.materialCount;
            MaterialManager.#field_9526 = arg0.materialArrayLength;
            MaterialManager.#field_9527 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_9526; var1++) {
                if (MaterialManager.#field_9527![var1] !== undefined) {
                    MaterialManager.#field_9527![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_9527![var1]);
                }
            }
            if (MaterialManager.#field_9527![MaterialManager.#field_9526] !== undefined) {
                MaterialManager.#field_9527![field_9523] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_9527![MaterialManager.#field_9526]);
            }
        }
    }

    // 822 obf: g.fjf._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_9526 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_9526; var2++) {
            if (MaterialManager.#field_9527![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_9527![var2].serialize();
            }
        }
        if (MaterialManager.#field_9527![field_9523] !== undefined) {
            var1[MaterialManager.#field_9526] = MaterialManager.#field_9527![field_9523].serialize();
        }
        return {
            materialCount: MaterialManager.#field_9525,
            materialArrayLength: MaterialManager.#field_9526,
            materials: var1
        };
    }

    // 822 obf: g.fjf._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_9525;
    }

    // 822 obf: g.fjf._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_9527;
    }

    // 822 obf: g.fjf._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_9527 !== null;
    }

    // 822 obf: g.fjf._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_9527 === null) {
            throw new Error('2952 ');
        }
        return MaterialManager.#field_9527[arg0];
    }

    // 822 obf: g.fjf._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_9527 === null) {
            const var1 = field_9524!.service();
            if (var1) {
                MaterialManager.#field_9526 = field_9524!.getMaterialArrayLength();
                MaterialManager.#field_9525 = field_9524!.getMaterialCount();
                const var2 = field_9524!.getMaterialRaws();
                MaterialManager.#field_9527 = new Array<Material>(MaterialManager.#field_9526);
                for (let var3 = 0; var3 < MaterialManager.#field_9526; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_9527[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_9527[field_9523] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_9524!.getNullMaterialRaw()
                );
                field_9524!.destroy();
                field_9524 = null;
            }
        }
    }
}
