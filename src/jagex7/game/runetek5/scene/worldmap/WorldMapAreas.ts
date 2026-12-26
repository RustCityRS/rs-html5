import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../config/Js5Archive';
import { WorldMapAreaMetadata } from './WorldMapAreaMetadata';

// 789 obf: bootstrap.rx.d
// 789 obf: bootstrap.rx
export class WorldMapAreas {
    // 789 obf: bootstrap.rx.h
    static #field_5395: {
        // 789 obf: bootstrap._tci
        method_129: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._prr
        method_131: (arg0: unknown) => { method_1165: (arg0: string) => unknown; method_1155: (arg0: unknown) => unknown[] };

        // 789 obf: bootstrap._tck
        method_858: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;

        // 789 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
    };

    // 789 obf: bootstrap.rx.j
    static #field_5396: WorldMapAreaMetadata[] | null = null;

    // 789 obf: bootstrap.rx.e
    static readonly #method_4584 = () => {
        if (WorldMapAreas.#field_5395.method_129(Js5Archive.field_290)) {
            const var1 = WorldMapAreas.#field_5395.method_131(Js5Archive.field_290);
            if (var1 === null) {
                return false;
            }
            let var2 = true;
            const var3 = var1.method_1165('details');
            if (var3 === undefined) {
                throw new Error('1319 ');
            }
            const var4 = var1.method_1155(var3);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = WorldMapAreas.#field_5395.method_858(Js5Archive.field_290, var3, var4[var5]);
                if (var6 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            const var7 = var1.method_1165('compositemap');
            if (var7 === undefined) {
                throw new Error('1320 ');
            }
            const var8 = var1.method_1155(var7);
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = WorldMapAreas.#field_5395.method_858(Js5Archive.field_290, var7, var8[var9]);
                if (var10 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            WorldMapAreas.#field_5396 = new Array<WorldMapAreaMetadata>(var4.length);
            for (let var11 = 0; var11 < var4.length; var11++) {
                const var12 = WorldMapAreas.#field_5395.getFile(Js5Archive.field_290, var3, var4[var11], Js5FetchPriority.field_210);
                const var13 = WorldMapAreas.#field_5395.getFile(Js5Archive.field_290, var7, var8[var11], Js5FetchPriority.field_210);
                if (var12 !== undefined && var13 !== undefined) {
                    WorldMapAreas.#field_5396[var11] = new (
                        WorldMapAreaMetadata as (new (arg0: {
                            field_1837: {} | null;
                            field_1838: {} | null;
                            myID: unknown;
                            js5ResourceProvider: {
                                // 789 obf: bootstrap._tci
                                method_129: (arg0: unknown) => unknown;

                                // 789 obf: bootstrap._prr
                                method_131: (arg0: unknown) => {
                                    method_1165: (arg0: string) => unknown;
                                    method_1155: (arg0: unknown) => unknown[];
                                };

                                // 789 obf: bootstrap._tck
                                method_858: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;

                                // 789 obf: bootstrap.getFile
                                getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                            };
                        }) => WorldMapAreaMetadata) &
                            typeof WorldMapAreaMetadata
                    )({
                        field_1837: var12,
                        field_1838: var13,
                        myID: var4[var11],
                        js5ResourceProvider: WorldMapAreas.#field_5395
                    });
                }
            }
            return true;
        } else {
            return false;
        }
    };

    private constructor() {}

    // 789 obf: bootstrap.rx._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._tci
        method_129: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._prr
        method_131: (arg0: unknown) => { method_1165: (arg0: string) => unknown; method_1155: (arg0: unknown) => unknown[] };

        // 789 obf: bootstrap._tck
        method_858: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;

        // 789 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
    }): void {
        WorldMapAreas.#field_5395 = arg0;
    }

    // 789 obf: bootstrap.rx._wav
    static method_1962(): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_5396 === null && !WorldMapAreas.#method_4584()) {
            return null;
        }
        return WorldMapAreas.#field_5396;
    }

    // 789 obf: bootstrap.rx._waw
    static method_1963(arg0: number): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_5396 === null && !WorldMapAreas.#method_4584()) {
            return null;
        }
        const var1 = new Array<WorldMapAreaMetadata>(0);
        for (let var2 = 0; var2 < WorldMapAreas.#field_5396!.length; var2++) {
            if ((WorldMapAreas.#field_5396![var2].method_1861 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_1861)(arg0)) {
                var1[var1.length] = WorldMapAreas.#field_5396![var2];
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.rx._way
    static method_1964(arg0: number): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5396 === null && !WorldMapAreas.#method_4584()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5396!.length; var1++) {
            if (WorldMapAreas.#field_5396![var1].method_1856() && (WorldMapAreas.#field_5396![var1].method_1861 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_1861)(arg0)) {
                return WorldMapAreas.#field_5396![var1];
            }
        }
        return undefined;
    }

    // 789 obf: bootstrap.rx._wba
    static method_1965(arg0: string): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5396 === null && !WorldMapAreas.#method_4584()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5396!.length; var1++) {
            if (WorldMapAreas.#field_5396![var1].method_1852() === arg0) {
                return WorldMapAreas.#field_5396![var1];
            }
        }
        return undefined;
    }

    // 789 obf: bootstrap.rx._wbb
    static method_1966(arg0: unknown): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5396 === null && !WorldMapAreas.#method_4584()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5396!.length; var1++) {
            if (WorldMapAreas.#field_5396![var1].method_1851() === arg0) {
                return WorldMapAreas.#field_5396![var1];
            }
        }
        return undefined;
    }
}
