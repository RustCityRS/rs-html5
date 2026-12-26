import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 854 obf: bootstrap.vs.r
let field_4617: unknown;
// 854 obf: bootstrap.vs.e
let field_4618: unknown;
// 854 obf: bootstrap.vs.n
const field_4619 = 65535;
// 854 obf: bootstrap.vs.o
let field_4620: typeof MaterialRawLoader | null;

// 854 obf: bootstrap.vs.i
// 854 obf: bootstrap.vs
export class MaterialManager {
    // 854 obf: bootstrap.vs.k
    static #field_4621: unknown;

    // 854 obf: bootstrap.vs.j
    static #field_4622: number;

    // 854 obf: bootstrap.vs.g
    static #field_4623: Material[] | null = null;

    private constructor() {}

    // 854 obf: bootstrap.vs._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bj
        js5ResourceProvider: unknown;
        // 854 obf: bootstrap._cqv
        field_521: unknown;
        // 854 obf: bootstrap._xze
        materialCount: unknown;
        // 854 obf: bootstrap._xzg
        materialArrayLength: number;
        // 854 obf: bootstrap._xzi
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_4617 = arg0.js5ResourceProvider;
            field_4618 = arg0.field_521;
            field_4620 = MaterialRawLoader;
            (field_4620.method_1 as ((arg0: typeof field_4617, arg1: typeof field_4618) => void) & typeof field_4620.method_1)(
                field_4617,
                field_4618
            );
        } else {
            MaterialManager.#field_4621 = arg0.materialCount;
            MaterialManager.#field_4622 = arg0.materialArrayLength;
            MaterialManager.#field_4623 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_4622; var1++) {
                if (MaterialManager.#field_4623![var1] !== undefined) {
                    MaterialManager.#field_4623![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_4623![var1]);
                }
            }
            if (MaterialManager.#field_4623![MaterialManager.#field_4622] !== undefined) {
                MaterialManager.#field_4623![field_4619] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_4623![MaterialManager.#field_4622]);
            }
        }
    }

    // 854 obf: bootstrap.vs._bcw
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_4622 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_4622; var2++) {
            if (MaterialManager.#field_4623![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_4623![var2].serialize();
            }
        }
        if (MaterialManager.#field_4623![field_4619] !== undefined) {
            var1[MaterialManager.#field_4622] = MaterialManager.#field_4623![field_4619].serialize();
        }
        return {
            materialCount: MaterialManager.#field_4621,
            materialArrayLength: MaterialManager.#field_4622,
            materials: var1
        };
    }

    // 854 obf: bootstrap.vs._udh
    static getMaterialCount(): unknown {
        return MaterialManager.#field_4621;
    }

    // 854 obf: bootstrap.vs._xzk
    static method_447(): Material[] | null {
        return MaterialManager.#field_4623;
    }

    // 854 obf: bootstrap.vs._xzm
    static method_448(): boolean {
        return MaterialManager.#field_4623 !== null;
    }

    // 854 obf: bootstrap.vs._ild
    static method_449(arg0: number): Material {
        if (MaterialManager.#field_4623 === null) {
            throw new Error('1960 ');
        }
        return MaterialManager.#field_4623[arg0];
    }

    // 854 obf: bootstrap.vs._rz
    static method_291(): void {
        if (MaterialManager.#field_4623 === null) {
            const var1 = field_4620!.service();
            if (var1) {
                MaterialManager.#field_4622 = field_4620!.getMaterialArrayLength();
                MaterialManager.#field_4621 = field_4620!.getMaterialCount();
                const var2 = field_4620!.getMaterialRaws();
                MaterialManager.#field_4623 = new Array<Material>(MaterialManager.#field_4622);
                for (let var3 = 0; var3 < MaterialManager.#field_4622; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_4623[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_4623[field_4619] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_4620!.getNullMaterialRaw()
                );
                field_4620!.method_302();
                field_4620 = null;
            }
        }
    }
}
