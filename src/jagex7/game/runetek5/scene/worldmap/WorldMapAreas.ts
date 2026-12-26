import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../config/Js5Archive';
import { WorldMapAreaMetadata } from './WorldMapAreaMetadata';

// 855 obf: bootstrap.zm.c
// 855 obf: bootstrap.zm
export class WorldMapAreas {
    // 855 obf: bootstrap.zm.j
    static #field_6284: {
        // 855 obf: bootstrap._ucr
        method_153: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._qjd
        method_155: (arg0: unknown) => { method_1581: (arg0: number) => unknown[] };

        // 855 obf: bootstrap._ucu
        method_778: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

        // 855 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
    };

    // 855 obf: bootstrap.zm.k
    static #field_6285: WorldMapAreaMetadata[] | null = null;

    // 855 obf: bootstrap.zm.d
    static readonly #method_4927 = () => {
        if (WorldMapAreas.#field_6284.method_153(Js5Archive.field_406)) {
            const var1 = WorldMapAreas.#field_6284.method_155(Js5Archive.field_406);
            if (var1 === null) {
                return false;
            }
            let var2 = true;
            const var3 = 0;
            const var4 = var1.method_1581(var3);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = WorldMapAreas.#field_6284.method_778(Js5Archive.field_406, var3, var4[var5]);
                if (var6 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            const var7 = 1;
            const var8 = var1.method_1581(var7);
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = WorldMapAreas.#field_6284.method_778(Js5Archive.field_406, var7, var8[var9]);
                if (var10 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            WorldMapAreas.#field_6285 = new Array<WorldMapAreaMetadata>(var4.length);
            for (let var11 = 0; var11 < var4.length; var11++) {
                const var12 = WorldMapAreas.#field_6284.getFile(Js5Archive.field_406, var3, var4[var11], Js5FetchPriority.field_324);
                const var13 = WorldMapAreas.#field_6284.getFile(Js5Archive.field_406, var7, var8[var11], Js5FetchPriority.field_324);
                if (var12 !== undefined && var13 !== undefined) {
                    WorldMapAreas.#field_6285[var11] = new (
                        WorldMapAreaMetadata as (new (arg0: {
                            field_3010: {} | null;
                            field_3011: {} | null;
                            myID: unknown;
                            js5ResourceProvider: {
                                // 855 obf: bootstrap._ucr
                                method_153: (arg0: unknown) => unknown;

                                // 855 obf: bootstrap._qjd
                                method_155: (arg0: unknown) => { method_1581: (arg0: number) => unknown[] };

                                // 855 obf: bootstrap._ucu
                                method_778: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

                                // 855 obf: bootstrap.getFile
                                getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
                            };
                        }) => WorldMapAreaMetadata) &
                            typeof WorldMapAreaMetadata
                    )({
                        field_3010: var12,
                        field_3011: var13,
                        myID: var4[var11],
                        js5ResourceProvider: WorldMapAreas.#field_6284
                    });
                }
            }
            return true;
        } else {
            return false;
        }
    };

    private constructor() {}

    // 855 obf: bootstrap.zm._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._ucr
        method_153: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._qjd
        method_155: (arg0: unknown) => { method_1581: (arg0: number) => unknown[] };

        // 855 obf: bootstrap._ucu
        method_778: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

        // 855 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
    }): void {
        WorldMapAreas.#field_6284 = arg0;
    }

    // 855 obf: bootstrap.zm._xgf
    static method_3584(): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_6285 === null && !WorldMapAreas.#method_4927()) {
            return null;
        }
        return WorldMapAreas.#field_6285;
    }

    // 855 obf: bootstrap.zm._xgh
    static method_3585(arg0: number): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_6285 === null && !WorldMapAreas.#method_4927()) {
            return null;
        }
        const var1 = new Array<WorldMapAreaMetadata>(0);
        for (let var2 = 0; var2 < WorldMapAreas.#field_6285!.length; var2++) {
            if ((WorldMapAreas.#field_6285![var2].method_2792 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_2792)(arg0)) {
                var1[var1.length] = WorldMapAreas.#field_6285![var2];
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.zm._xgi
    static method_3586(arg0: number): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_6285 === null && !WorldMapAreas.#method_4927()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_6285!.length; var1++) {
            if (WorldMapAreas.#field_6285![var1].method_2788() && (WorldMapAreas.#field_6285![var1].method_2792 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_2792)(arg0)) {
                return WorldMapAreas.#field_6285![var1];
            }
        }
        return undefined;
    }

    // 855 obf: bootstrap.zm._xgj
    static method_3587(arg0: string): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_6285 === null && !WorldMapAreas.#method_4927()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_6285!.length; var1++) {
            if (WorldMapAreas.#field_6285![var1].method_2785() === arg0) {
                return WorldMapAreas.#field_6285![var1];
            }
        }
        return undefined;
    }

    // 855 obf: bootstrap.zm._xgl
    static method_3588(arg0: unknown): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_6285 === null && !WorldMapAreas.#method_4927()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_6285!.length; var1++) {
            if (WorldMapAreas.#field_6285![var1].method_2784() === arg0) {
                return WorldMapAreas.#field_6285![var1];
            }
        }
        return undefined;
    }
}
