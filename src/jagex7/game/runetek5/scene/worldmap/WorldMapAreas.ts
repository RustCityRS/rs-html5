import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../config/Js5Archive';
import { WorldMapAreaMetadata } from './WorldMapAreaMetadata';

// 822 obf: bootstrap.yn.c
// 822 obf: bootstrap.yn
export class WorldMapAreas {
    // 822 obf: bootstrap.yn.i
    static #field_5816: {
        // 822 obf: bootstrap._tql
        method_144: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._pzr
        method_146: (arg0: unknown) => { method_1449: (arg0: number) => unknown[] };

        // 822 obf: bootstrap._tqo
        method_581: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

        // 822 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
    };

    // 822 obf: bootstrap.yn.k
    static #field_5817: WorldMapAreaMetadata[] | null = null;

    // 822 obf: bootstrap.yn.d
    static readonly #method_4736 = () => {
        if (WorldMapAreas.#field_5816.method_144(Js5Archive.field_581)) {
            const var1 = WorldMapAreas.#field_5816.method_146(Js5Archive.field_581);
            if (var1 === null) {
                return false;
            }
            let var2 = true;
            const var3 = 0;
            const var4 = var1.method_1449(var3);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = WorldMapAreas.#field_5816.method_581(Js5Archive.field_581, var3, var4[var5]);
                if (var6 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            const var7 = 1;
            const var8 = var1.method_1449(var7);
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = WorldMapAreas.#field_5816.method_581(Js5Archive.field_581, var7, var8[var9]);
                if (var10 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            WorldMapAreas.#field_5817 = new Array<WorldMapAreaMetadata>(var4.length);
            for (let var11 = 0; var11 < var4.length; var11++) {
                const var12 = WorldMapAreas.#field_5816.getFile(Js5Archive.field_581, var3, var4[var11], Js5FetchPriority.field_191);
                const var13 = WorldMapAreas.#field_5816.getFile(Js5Archive.field_581, var7, var8[var11], Js5FetchPriority.field_191);
                if (var12 !== undefined && var13 !== undefined) {
                    WorldMapAreas.#field_5817[var11] = new (
                        WorldMapAreaMetadata as (new (arg0: {
                            field_2798: {} | null;
                            field_2799: {} | null;
                            myID: unknown;
                            js5ResourceProvider: {
                                // 822 obf: bootstrap._tql
                                method_144: (arg0: unknown) => unknown;

                                // 822 obf: bootstrap._pzr
                                method_146: (arg0: unknown) => { method_1449: (arg0: number) => unknown[] };

                                // 822 obf: bootstrap._tqo
                                method_581: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

                                // 822 obf: bootstrap.getFile
                                getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
                            };
                        }) => WorldMapAreaMetadata) &
                            typeof WorldMapAreaMetadata
                    )({
                        field_2798: var12,
                        field_2799: var13,
                        myID: var4[var11],
                        js5ResourceProvider: WorldMapAreas.#field_5816
                    });
                }
            }
            return true;
        } else {
            return false;
        }
    };

    private constructor() {}

    // 822 obf: bootstrap.yn._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._tql
        method_144: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._pzr
        method_146: (arg0: unknown) => { method_1449: (arg0: number) => unknown[] };

        // 822 obf: bootstrap._tqo
        method_581: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

        // 822 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
    }): void {
        WorldMapAreas.#field_5816 = arg0;
    }

    // 822 obf: bootstrap.yn._wre
    static method_2308(): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_5817 === null && !WorldMapAreas.#method_4736()) {
            return null;
        }
        return WorldMapAreas.#field_5817;
    }

    // 822 obf: bootstrap.yn._wrg
    static method_2309(arg0: number): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_5817 === null && !WorldMapAreas.#method_4736()) {
            return null;
        }
        const var1 = new Array<WorldMapAreaMetadata>(0);
        for (let var2 = 0; var2 < WorldMapAreas.#field_5817!.length; var2++) {
            if ((WorldMapAreas.#field_5817![var2].method_2305 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_2305)(arg0)) {
                var1[var1.length] = WorldMapAreas.#field_5817![var2];
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.yn._wrh
    static method_2310(arg0: number): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5817 === null && !WorldMapAreas.#method_4736()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5817!.length; var1++) {
            if (WorldMapAreas.#field_5817![var1].method_2300() && (WorldMapAreas.#field_5817![var1].method_2305 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_2305)(arg0)) {
                return WorldMapAreas.#field_5817![var1];
            }
        }
        return undefined;
    }

    // 822 obf: bootstrap.yn._wri
    static method_2311(arg0: string): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5817 === null && !WorldMapAreas.#method_4736()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5817!.length; var1++) {
            if (WorldMapAreas.#field_5817![var1].method_2296() === arg0) {
                return WorldMapAreas.#field_5817![var1];
            }
        }
        return undefined;
    }

    // 822 obf: bootstrap.yn._wrj
    static method_2312(arg0: unknown): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5817 === null && !WorldMapAreas.#method_4736()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5817!.length; var1++) {
            if (WorldMapAreas.#field_5817![var1].method_2295() === arg0) {
                return WorldMapAreas.#field_5817![var1];
            }
        }
        return undefined;
    }
}
