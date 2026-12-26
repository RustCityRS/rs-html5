import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 831 obf: d.dvj.n
let field_8250: unknown;
// 831 obf: d.dvj.o
let field_8251: unknown;
// 831 obf: d.dvj.j
const field_8252 = 65535;
// 831 obf: d.dvj.m
let field_8253: typeof MaterialRawLoader | null;

// 831 obf: d.dvj.d
// 831 obf: d.dvj
export class MaterialManager {
    // 831 obf: d.dvj.c
    static #field_8254: unknown;

    // 831 obf: d.dvj.a
    static #field_8255: number;

    // 831 obf: d.dvj.p
    static #field_8256: Material[] | null = null;

    private constructor() {}

    // 831 obf: d.dvj._bg
    static init(arg0: {
        // 831 obf: d._bk
        js5ResourceProvider: unknown;
        // 831 obf: d._beg
        materialsJs5: unknown;
        // 831 obf: d._xvs
        materialCount: unknown;
        // 831 obf: d._xvu
        materialArrayLength: number;
        // 831 obf: d._xvw
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_8250 = arg0.js5ResourceProvider;
            field_8251 = arg0.materialsJs5;
            field_8253 = MaterialRawLoader;
            (field_8253.init as ((arg0: typeof field_8250, arg1: typeof field_8251) => void) & typeof field_8253.init)(
                field_8250,
                field_8251
            );
        } else {
            MaterialManager.#field_8254 = arg0.materialCount;
            MaterialManager.#field_8255 = arg0.materialArrayLength;
            MaterialManager.#field_8256 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_8255; var1++) {
                if (MaterialManager.#field_8256![var1] !== undefined) {
                    MaterialManager.#field_8256![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_8256![var1]);
                }
            }
            if (MaterialManager.#field_8256![MaterialManager.#field_8255] !== undefined) {
                MaterialManager.#field_8256![field_8252] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_8256![MaterialManager.#field_8255]);
            }
        }
    }

    // 831 obf: d.dvj._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_8255 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_8255; var2++) {
            if (MaterialManager.#field_8256![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_8256![var2].serialize();
            }
        }
        if (MaterialManager.#field_8256![field_8252] !== undefined) {
            var1[MaterialManager.#field_8255] = MaterialManager.#field_8256![field_8252].serialize();
        }
        return {
            materialCount: MaterialManager.#field_8254,
            materialArrayLength: MaterialManager.#field_8255,
            materials: var1
        };
    }

    // 831 obf: d.dvj._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_8254;
    }

    // 831 obf: d.dvj._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_8256;
    }

    // 831 obf: d.dvj._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_8256 !== null;
    }

    // 831 obf: d.dvj._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_8256 === null) {
            throw new Error('2228 ');
        }
        return MaterialManager.#field_8256[arg0];
    }

    // 831 obf: d.dvj._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_8256 === null) {
            const var1 = field_8253!.service();
            if (var1) {
                MaterialManager.#field_8255 = field_8253!.getMaterialArrayLength();
                MaterialManager.#field_8254 = field_8253!.getMaterialCount();
                const var2 = field_8253!.getMaterialRaws();
                MaterialManager.#field_8256 = new Array<Material>(MaterialManager.#field_8255);
                for (let var3 = 0; var3 < MaterialManager.#field_8255; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_8256[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_8256[field_8252] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_8253!.getNullMaterialRaw()
                );
                field_8253!.destroy();
                field_8253 = null;
            }
        }
    }
}
