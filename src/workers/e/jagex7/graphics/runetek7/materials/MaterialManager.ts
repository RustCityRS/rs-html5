import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 822 obf: e.dvj.n
let field_8206: unknown;
// 822 obf: e.dvj.o
let field_8207: unknown;
// 822 obf: e.dvj.j
const field_8208 = 65535;
// 822 obf: e.dvj.m
let field_8209: typeof MaterialRawLoader | null;

// 822 obf: e.dvj.d
// 822 obf: e.dvj
export class MaterialManager {
    // 822 obf: e.dvj.c
    static #field_8210: unknown;

    // 822 obf: e.dvj.a
    static #field_8211: number;

    // 822 obf: e.dvj.p
    static #field_8212: Material[] | null = null;

    private constructor() {}

    // 822 obf: e.dvj._bg
    static init(arg0: {
        // 822 obf: e._bk
        js5ResourceProvider: unknown;
        // 822 obf: e._beg
        materialsJs5: unknown;
        // 822 obf: e._xlc
        materialCount: unknown;
        // 822 obf: e._xld
        materialArrayLength: number;
        // 822 obf: e._xle
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8206 = arg0.js5ResourceProvider;
            field_8207 = arg0.materialsJs5;
            field_8209 = MaterialRawLoader;
            (field_8209.init as ((arg0: typeof field_8206, arg1: typeof field_8207) => void) & typeof field_8209.init)(
                field_8206,
                field_8207
            );
        } else {
            MaterialManager.#field_8210 = arg0.materialCount;
            MaterialManager.#field_8211 = arg0.materialArrayLength;
            MaterialManager.#field_8212 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_8211; var1++) {
                if (MaterialManager.#field_8212![var1] !== undefined) {
                    MaterialManager.#field_8212![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_8212![var1]);
                }
            }
            if (MaterialManager.#field_8212![MaterialManager.#field_8211] !== undefined) {
                MaterialManager.#field_8212![field_8208] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_8212![MaterialManager.#field_8211]);
            }
        }
    }

    // 822 obf: e.dvj._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_8211 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_8211; var2++) {
            if (MaterialManager.#field_8212![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_8212![var2].serialize();
            }
        }
        if (MaterialManager.#field_8212![field_8208] !== undefined) {
            var1[MaterialManager.#field_8211] = MaterialManager.#field_8212![field_8208].serialize();
        }
        return {
            materialCount: MaterialManager.#field_8210,
            materialArrayLength: MaterialManager.#field_8211,
            materials: var1
        };
    }

    // 822 obf: e.dvj._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_8210;
    }

    // 822 obf: e.dvj._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_8212;
    }

    // 822 obf: e.dvj._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_8212 !== null;
    }

    // 822 obf: e.dvj._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_8212 === null) {
            throw new Error('2228 ');
        }
        return MaterialManager.#field_8212[arg0];
    }

    // 822 obf: e.dvj._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_8212 === null) {
            const var1 = field_8209!.service();
            if (var1) {
                MaterialManager.#field_8211 = field_8209!.getMaterialArrayLength();
                MaterialManager.#field_8210 = field_8209!.getMaterialCount();
                const var2 = field_8209!.getMaterialRaws();
                MaterialManager.#field_8212 = new Array<Material>(MaterialManager.#field_8211);
                for (let var3 = 0; var3 < MaterialManager.#field_8211; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_8212[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_8212[field_8208] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_8209!.getNullMaterialRaw()
                );
                field_8209!.destroy();
                field_8209 = null;
            }
        }
    }
}
