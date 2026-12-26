import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../config/Js5Archive';
import { WorldMapAreaMetadata } from './WorldMapAreaMetadata';

// 783 obf: bootstrap.bno.b
// 783 obf: bootstrap.bno
export class WorldMapAreas {
    // 783 obf: bootstrap.bno.i
    static #field_5983: {
        // 783 obf: bootstrap._srz
        method_307: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._ssb
        method_309: (arg0: unknown) => { method_572: (arg0: string) => unknown; method_564: (arg0: unknown) => unknown[] };

        // 783 obf: bootstrap._ssf
        method_582: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;

        // 783 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
    };

    // 783 obf: bootstrap.bno.j
    static #field_5984: WorldMapAreaMetadata[] | null = null;

    // 783 obf: bootstrap.bno.c
    static readonly #method_4698 = () => {
        if (WorldMapAreas.#field_5983.method_307(Js5Archive.field_1009)) {
            const var1 = WorldMapAreas.#field_5983.method_309(Js5Archive.field_1009);
            if (var1 === null) {
                return false;
            }
            let var2 = true;
            const var3 = var1.method_572('details');
            if (var3 === undefined) {
                throw new Error('1778 ');
            }
            const var4 = var1.method_564(var3);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = WorldMapAreas.#field_5983.method_582(Js5Archive.field_1009, var3, var4[var5]);
                if (var6 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            const var7 = var1.method_572('compositemap');
            if (var7 === undefined) {
                throw new Error('1779 ');
            }
            const var8 = var1.method_564(var7);
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = WorldMapAreas.#field_5983.method_582(Js5Archive.field_1009, var7, var8[var9]);
                if (var10 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            WorldMapAreas.#field_5984 = new Array<WorldMapAreaMetadata>(var4.length);
            for (let var11 = 0; var11 < var4.length; var11++) {
                const var12 = WorldMapAreas.#field_5983.getFile(Js5Archive.field_1009, var3, var4[var11], Js5FetchPriority.field_393);
                const var13 = WorldMapAreas.#field_5983.getFile(Js5Archive.field_1009, var7, var8[var11], Js5FetchPriority.field_393);
                if (var12 !== undefined && var13 !== undefined) {
                    WorldMapAreas.#field_5984[var11] = new (
                        WorldMapAreaMetadata as (new (arg0: {
                            field_3517: {} | null;
                            field_3518: {} | null;
                            myID: unknown;
                            js5ResourceProvider: {
                                // 783 obf: bootstrap._srz
                                method_307: (arg0: unknown) => unknown;

                                // 783 obf: bootstrap._ssb
                                method_309: (arg0: unknown) => {
                                    method_572: (arg0: string) => unknown;
                                    method_564: (arg0: unknown) => unknown[];
                                };

                                // 783 obf: bootstrap._ssf
                                method_582: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;

                                // 783 obf: bootstrap.getFile
                                getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                            };
                        }) => WorldMapAreaMetadata) &
                            typeof WorldMapAreaMetadata
                    )({
                        field_3517: var12,
                        field_3518: var13,
                        myID: var4[var11],
                        js5ResourceProvider: WorldMapAreas.#field_5983
                    });
                }
            }
            return true;
        } else {
            return false;
        }
    };

    private constructor() {}

    // 783 obf: bootstrap.bno._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._srz
        method_307: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._ssb
        method_309: (arg0: unknown) => { method_572: (arg0: string) => unknown; method_564: (arg0: unknown) => unknown[] };

        // 783 obf: bootstrap._ssf
        method_582: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;

        // 783 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
    }): void {
        WorldMapAreas.#field_5983 = arg0;
    }

    // 783 obf: bootstrap.bno._vnk
    static method_3354(): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_5984 === null && !WorldMapAreas.#method_4698()) {
            return null;
        }
        return WorldMapAreas.#field_5984;
    }

    // 783 obf: bootstrap.bno._vnm
    static method_3355(arg0: number): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_5984 === null && !WorldMapAreas.#method_4698()) {
            return null;
        }
        const var1 = new Array<WorldMapAreaMetadata>(0);
        for (let var2 = 0; var2 < WorldMapAreas.#field_5984!.length; var2++) {
            if ((WorldMapAreas.#field_5984![var2].method_3259 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_3259)(arg0)) {
                var1[var1.length] = WorldMapAreas.#field_5984![var2];
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.bno._vnn
    static method_3356(arg0: number): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5984 === null && !WorldMapAreas.#method_4698()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5984!.length; var1++) {
            if (WorldMapAreas.#field_5984![var1].method_3255() && (WorldMapAreas.#field_5984![var1].method_3259 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_3259)(arg0)) {
                return WorldMapAreas.#field_5984![var1];
            }
        }
        return undefined;
    }

    // 783 obf: bootstrap.bno._vno
    static method_3357(arg0: string): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5984 === null && !WorldMapAreas.#method_4698()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5984!.length; var1++) {
            if (WorldMapAreas.#field_5984![var1].method_3252() === arg0) {
                return WorldMapAreas.#field_5984![var1];
            }
        }
        return undefined;
    }

    // 783 obf: bootstrap.bno._vnp
    static method_3358(arg0: unknown): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5984 === null && !WorldMapAreas.#method_4698()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5984!.length; var1++) {
            if (WorldMapAreas.#field_5984![var1].method_3251() === arg0) {
                return WorldMapAreas.#field_5984![var1];
            }
        }
        return undefined;
    }
}
