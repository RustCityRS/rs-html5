import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../config/Js5Archive';
import { WorldMapAreaMetadata } from './WorldMapAreaMetadata';

// 858 obf: bootstrap.cbz.d
// 858 obf: bootstrap.cbz
export class WorldMapAreas {
    // 858 obf: bootstrap.cbz.j
    static #field_4146: {
        // 858 obf: bootstrap._ubg
        indexReady: (arg0: unknown) => unknown;

        // 858 obf: bootstrap._qia
        getIndex: (arg0: unknown) => { method_703: (arg0: number) => unknown[] };

        // 858 obf: bootstrap._ubj
        fileReady: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

        // 858 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
    };

    // 858 obf: bootstrap.cbz.k
    static #field_4147: WorldMapAreaMetadata[] | null = null;

    // 858 obf: bootstrap.cbz.e
    static readonly #method_3681 = () => {
        if (WorldMapAreas.#field_4146.indexReady(Js5Archive.JS5_WORLDMAPDATA)) {
            const var1 = WorldMapAreas.#field_4146.getIndex(Js5Archive.JS5_WORLDMAPDATA);
            if (var1 === null) {
                return false;
            }
            let var2 = true;
            const var3 = 0;
            const var4 = var1.method_703(var3);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = WorldMapAreas.#field_4146.fileReady(Js5Archive.JS5_WORLDMAPDATA, var3, var4[var5]);
                if (var6 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            const var7 = 1;
            const var8 = var1.method_703(var7);
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = WorldMapAreas.#field_4146.fileReady(Js5Archive.JS5_WORLDMAPDATA, var7, var8[var9]);
                if (var10 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            WorldMapAreas.#field_4147 = new Array<WorldMapAreaMetadata>(var4.length);
            for (let var11 = 0; var11 < var4.length; var11++) {
                const var12 = WorldMapAreas.#field_4146.getFile(Js5Archive.JS5_WORLDMAPDATA, var3, var4[var11], Js5FetchPriority.SHARED);
                const var13 = WorldMapAreas.#field_4146.getFile(Js5Archive.JS5_WORLDMAPDATA, var7, var8[var11], Js5FetchPriority.SHARED);
                if (var12 !== undefined && var13 !== undefined) {
                    WorldMapAreas.#field_4147[var11] = new (
                        WorldMapAreaMetadata as (new (arg0: {
                            field_1449: {} | null;
                            field_1450: {} | null;
                            myID: unknown;
                            js5ResourceProvider: {
                                // 858 obf: bootstrap._ubg
                                indexReady: (arg0: unknown) => unknown;

                                // 858 obf: bootstrap._qia
                                getIndex: (arg0: unknown) => { method_703: (arg0: number) => unknown[] };

                                // 858 obf: bootstrap._ubj
                                fileReady: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

                                // 858 obf: bootstrap.getFile
                                getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
                            };
                        }) => WorldMapAreaMetadata) &
                            typeof WorldMapAreaMetadata
                    )({
                        field_1449: var12,
                        field_1450: var13,
                        myID: var4[var11],
                        js5ResourceProvider: WorldMapAreas.#field_4146
                    });
                }
            }
            return true;
        } else {
            return false;
        }
    };

    private constructor() {}

    // 858 obf: bootstrap.cbz._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._ubg
        indexReady: (arg0: unknown) => unknown;

        // 858 obf: bootstrap._qia
        getIndex: (arg0: unknown) => { method_703: (arg0: number) => unknown[] };

        // 858 obf: bootstrap._ubj
        fileReady: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

        // 858 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
    }): void {
        WorldMapAreas.#field_4146 = arg0;
    }

    // 858 obf: bootstrap.cbz._xfm
    static getAreas(): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_4147 === null && !WorldMapAreas.#method_3681()) {
            return null;
        }
        return WorldMapAreas.#field_4147;
    }

    // 858 obf: bootstrap.cbz._xfn
    static getAreasByCoord(arg0: number): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_4147 === null && !WorldMapAreas.#method_3681()) {
            return null;
        }
        const var1 = new Array<WorldMapAreaMetadata>(0);
        for (let var2 = 0; var2 < WorldMapAreas.#field_4147!.length; var2++) {
            if ((WorldMapAreas.#field_4147![var2].containsCoord as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.containsCoord)(arg0)) {
                var1[var1.length] = WorldMapAreas.#field_4147![var2];
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.cbz._xfp
    static getAreaByCoord(arg0: number): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_4147 === null && !WorldMapAreas.#method_3681()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_4147!.length; var1++) {
            if (WorldMapAreas.#field_4147![var1].method_1438() && (WorldMapAreas.#field_4147![var1].containsCoord as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.containsCoord)(arg0)) {
                return WorldMapAreas.#field_4147![var1];
            }
        }
        return undefined;
    }

    // 858 obf: bootstrap.cbz._xfq
    static getAreaByDebugName(arg0: string): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_4147 === null && !WorldMapAreas.#method_3681()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_4147!.length; var1++) {
            if (WorldMapAreas.#field_4147![var1].getDebugName() === arg0) {
                return WorldMapAreas.#field_4147![var1];
            }
        }
        return undefined;
    }

    // 858 obf: bootstrap.cbz._xfr
    static getAreaByID(arg0: unknown): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_4147 === null && !WorldMapAreas.#method_3681()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_4147!.length; var1++) {
            if (WorldMapAreas.#field_4147![var1].getConfigID() === arg0) {
                return WorldMapAreas.#field_4147![var1];
            }
        }
        return undefined;
    }
}
