import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 789 obf: e.dvj.n
let field_7979: unknown;
// 789 obf: e.dvj.o
let field_7980: unknown;
// 789 obf: e.dvj.j
const field_7981 = 65535;
// 789 obf: e.dvj.m
let field_7982: typeof MaterialRawLoader | null;

// 789 obf: e.dvj.d
// 789 obf: e.dvj
export class MaterialManager {
    // 789 obf: e.dvj.c
    static #field_7983: unknown;

    // 789 obf: e.dvj.a
    static #field_7984: number;

    // 789 obf: e.dvj.p
    static #field_7985: Material[] | null = null;

    private constructor() {}

    // 789 obf: e.dvj._bg
    static init(arg0: {
        // 789 obf: e._bk
        js5ResourceProvider: unknown;
        // 789 obf: e._beg
        materialsJs5: unknown;
        // 789 obf: e._wsy
        materialCount: unknown;
        // 789 obf: e._wsz
        materialArrayLength: number;
        // 789 obf: e._wtb
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_7979 = arg0.js5ResourceProvider;
            field_7980 = arg0.materialsJs5;
            field_7982 = MaterialRawLoader;
            (field_7982.init as ((arg0: typeof field_7979, arg1: typeof field_7980) => void) & typeof field_7982.init)(
                field_7979,
                field_7980
            );
        } else {
            MaterialManager.#field_7983 = arg0.materialCount;
            MaterialManager.#field_7984 = arg0.materialArrayLength;
            MaterialManager.#field_7985 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_7984; var1++) {
                if (MaterialManager.#field_7985![var1] !== undefined) {
                    MaterialManager.#field_7985![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_7985![var1]);
                }
            }
            if (MaterialManager.#field_7985![MaterialManager.#field_7984] !== undefined) {
                MaterialManager.#field_7985![field_7981] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_7985![MaterialManager.#field_7984]);
            }
        }
    }

    // 789 obf: e.dvj._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_7984 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_7984; var2++) {
            if (MaterialManager.#field_7985![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_7985![var2].serialize();
            }
        }
        if (MaterialManager.#field_7985![field_7981] !== undefined) {
            var1[MaterialManager.#field_7984] = MaterialManager.#field_7985![field_7981].serialize();
        }
        return {
            materialCount: MaterialManager.#field_7983,
            materialArrayLength: MaterialManager.#field_7984,
            materials: var1
        };
    }

    // 789 obf: e.dvj._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_7983;
    }

    // 789 obf: e.dvj._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_7985;
    }

    // 789 obf: e.dvj._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_7985 !== null;
    }

    // 789 obf: e.dvj._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_7985 === null) {
            throw new Error('2228 ');
        }
        return MaterialManager.#field_7985[arg0];
    }

    // 789 obf: e.dvj._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_7985 === null) {
            const var1 = field_7982!.service();
            if (var1) {
                MaterialManager.#field_7984 = field_7982!.getMaterialArrayLength();
                MaterialManager.#field_7983 = field_7982!.getMaterialCount();
                const var2 = field_7982!.getMaterialRaws();
                MaterialManager.#field_7985 = new Array<Material>(MaterialManager.#field_7984);
                for (let var3 = 0; var3 < MaterialManager.#field_7984; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_7985[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_7985[field_7981] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_7982!.getNullMaterialRaw()
                );
                field_7982!.destroy();
                field_7982 = null;
            }
        }
    }
}
