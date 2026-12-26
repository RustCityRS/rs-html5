import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../config/Js5Archive';
import { WorldMapAreaMetadata } from './WorldMapAreaMetadata';

// 854 obf: bootstrap.ki.c
// 854 obf: bootstrap.ki
export class WorldMapAreas {
    // 854 obf: bootstrap.ki.j
    static #field_5937: {
        // 854 obf: bootstrap._uco
        method_401: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._qix
        method_403: (arg0: unknown) => { method_1017: (arg0: number) => unknown[] };

        // 854 obf: bootstrap._ucq
        method_589: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

        // 854 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
    };

    // 854 obf: bootstrap.ki.k
    static #field_5938: WorldMapAreaMetadata[] | null = null;

    // 854 obf: bootstrap.ki.d
    static readonly #method_4769 = () => {
        if (WorldMapAreas.#field_5937.method_401(Js5Archive.field_667)) {
            const var1 = WorldMapAreas.#field_5937.method_403(Js5Archive.field_667);
            if (var1 === null) {
                return false;
            }
            let var2 = true;
            const var3 = 0;
            const var4 = var1.method_1017(var3);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = WorldMapAreas.#field_5937.method_589(Js5Archive.field_667, var3, var4[var5]);
                if (var6 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            const var7 = 1;
            const var8 = var1.method_1017(var7);
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = WorldMapAreas.#field_5937.method_589(Js5Archive.field_667, var7, var8[var9]);
                if (var10 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            WorldMapAreas.#field_5938 = new Array<WorldMapAreaMetadata>(var4.length);
            for (let var11 = 0; var11 < var4.length; var11++) {
                const var12 = WorldMapAreas.#field_5937.getFile(Js5Archive.field_667, var3, var4[var11], Js5FetchPriority.field_463);
                const var13 = WorldMapAreas.#field_5937.getFile(Js5Archive.field_667, var7, var8[var11], Js5FetchPriority.field_463);
                if (var12 !== undefined && var13 !== undefined) {
                    WorldMapAreas.#field_5938[var11] = new (
                        WorldMapAreaMetadata as (new (arg0: {
                            field_3173: {} | null;
                            field_2680: {} | null;
                            myID: unknown;
                            js5ResourceProvider: {
                                // 854 obf: bootstrap._uco
                                method_401: (arg0: unknown) => unknown;

                                // 854 obf: bootstrap._qix
                                method_403: (arg0: unknown) => { method_1017: (arg0: number) => unknown[] };

                                // 854 obf: bootstrap._ucq
                                method_589: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

                                // 854 obf: bootstrap.getFile
                                getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
                            };
                        }) => WorldMapAreaMetadata) &
                            typeof WorldMapAreaMetadata
                    )({
                        field_3173: var12,
                        field_2680: var13,
                        myID: var4[var11],
                        js5ResourceProvider: WorldMapAreas.#field_5937
                    });
                }
            }
            return true;
        } else {
            return false;
        }
    };

    private constructor() {}

    // 854 obf: bootstrap.ki._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._uco
        method_401: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._qix
        method_403: (arg0: unknown) => { method_1017: (arg0: number) => unknown[] };

        // 854 obf: bootstrap._ucq
        method_589: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

        // 854 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
    }): void {
        WorldMapAreas.#field_5937 = arg0;
    }

    // 854 obf: bootstrap.ki._xgf
    static method_2509(): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_5938 === null && !WorldMapAreas.#method_4769()) {
            return null;
        }
        return WorldMapAreas.#field_5938;
    }

    // 854 obf: bootstrap.ki._xgh
    static getAreasByCoord(arg0: number): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_5938 === null && !WorldMapAreas.#method_4769()) {
            return null;
        }
        const var1 = new Array<WorldMapAreaMetadata>(0);
        for (let var2 = 0; var2 < WorldMapAreas.#field_5938!.length; var2++) {
            if ((WorldMapAreas.#field_5938![var2].method_2508 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_2508)(arg0)) {
                var1[var1.length] = WorldMapAreas.#field_5938![var2];
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.ki._xgi
    static getAreaByCoord(arg0: number): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5938 === null && !WorldMapAreas.#method_4769()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5938!.length; var1++) {
            if (WorldMapAreas.#field_5938![var1].method_2504() && (WorldMapAreas.#field_5938![var1].method_2508 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_2508)(arg0)) {
                return WorldMapAreas.#field_5938![var1];
            }
        }
        return undefined;
    }

    // 854 obf: bootstrap.ki._xgj
    static method_2510(arg0: string): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5938 === null && !WorldMapAreas.#method_4769()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5938!.length; var1++) {
            if (WorldMapAreas.#field_5938![var1].method_2191() === arg0) {
                return WorldMapAreas.#field_5938![var1];
            }
        }
        return undefined;
    }

    // 854 obf: bootstrap.ki._xgl
    static getAreaByID(arg0: unknown): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5938 === null && !WorldMapAreas.#method_4769()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5938!.length; var1++) {
            if (WorldMapAreas.#field_5938![var1].method_2500() === arg0) {
                return WorldMapAreas.#field_5938![var1];
            }
        }
        return undefined;
    }
}
