import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 855 obf: bootstrap.jb.r
let field_4344: unknown;
// 855 obf: bootstrap.jb.b
let field_4345: unknown;
// 855 obf: bootstrap.jb.o
const field_4346 = 65535;
// 855 obf: bootstrap.jb.q
let field_4347: typeof MaterialRawLoader | null;

// 855 obf: bootstrap.jb.j
// 855 obf: bootstrap.jb
export class MaterialManager {
    // 855 obf: bootstrap.jb.k
    static #field_4348: unknown;

    // 855 obf: bootstrap.jb.i
    static #field_4349: number;

    // 855 obf: bootstrap.jb.h
    static #field_4350: Material[] | null = null;

    private constructor() {}

    // 855 obf: bootstrap.jb._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 855 obf: bootstrap._cqd
        field_388: unknown;
        // 855 obf: bootstrap._yae
        materialCount: unknown;
        // 855 obf: bootstrap._yaf
        materialArrayLength: number;
        // 855 obf: bootstrap._yag
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4344 = arg0.js5ResourceProvider;
            field_4345 = arg0.field_388;
            field_4347 = MaterialRawLoader;
            (field_4347.method_1 as ((arg0: typeof field_4344, arg1: typeof field_4345) => void) & typeof field_4347.method_1)(
                field_4344,
                field_4345
            );
        } else {
            MaterialManager.#field_4348 = arg0.materialCount;
            MaterialManager.#field_4349 = arg0.materialArrayLength;
            MaterialManager.#field_4350 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_4349; var1++) {
                if (MaterialManager.#field_4350![var1] !== undefined) {
                    MaterialManager.#field_4350![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_4350![var1]);
                }
            }
            if (MaterialManager.#field_4350![MaterialManager.#field_4349] !== undefined) {
                MaterialManager.#field_4350![field_4346] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_4350![MaterialManager.#field_4349]);
            }
        }
    }

    // 855 obf: bootstrap.jb._bcq
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_4349 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_4349; var2++) {
            if (MaterialManager.#field_4350![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_4350![var2].serialize();
            }
        }
        if (MaterialManager.#field_4350![field_4346] !== undefined) {
            var1[MaterialManager.#field_4349] = MaterialManager.#field_4350![field_4346].serialize();
        }
        return {
            materialCount: MaterialManager.#field_4348,
            materialArrayLength: MaterialManager.#field_4349,
            materials: var1
        };
    }

    // 855 obf: bootstrap.jb._udl
    static getMaterialCount(): unknown {
        return MaterialManager.#field_4348;
    }

    // 855 obf: bootstrap.jb._yah
    static method_175(): Material[] | null {
        return MaterialManager.#field_4350;
    }

    // 855 obf: bootstrap.jb._yaj
    static method_176(): boolean {
        return MaterialManager.#field_4350 !== null;
    }

    // 855 obf: bootstrap.jb._ilk
    static method_177(arg0: number): Material {
        if (MaterialManager.#field_4350 === null) {
            throw new Error('1751 ');
        }
        return MaterialManager.#field_4350[arg0];
    }

    // 855 obf: bootstrap.jb._rw
    static method_124(): void {
        if (MaterialManager.#field_4350 === null) {
            const var1 = field_4347!.service();
            if (var1) {
                MaterialManager.#field_4349 = field_4347!.getMaterialArrayLength();
                MaterialManager.#field_4348 = field_4347!.getMaterialCount();
                const var2 = field_4347!.getMaterialRaws();
                MaterialManager.#field_4350 = new Array<Material>(MaterialManager.#field_4349);
                for (let var3 = 0; var3 < MaterialManager.#field_4349; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_4350[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_4350[field_4346] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_4347!.getNullMaterialRaw()
                );
                field_4347!.method_93();
                field_4347 = null;
            }
        }
    }
}
