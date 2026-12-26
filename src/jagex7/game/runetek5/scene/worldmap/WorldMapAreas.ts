import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../config/Js5Archive';
import { WorldMapAreaMetadata } from './WorldMapAreaMetadata';

// 831 obf: bootstrap.xk.e
// 831 obf: bootstrap.xk
export class WorldMapAreas {
    // 831 obf: bootstrap.xk.j
    static #field_6243: {
        // 831 obf: bootstrap._uap
        method_667: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._qhg
        method_669: (arg0: unknown) => { method_1194: (arg0: number) => unknown[] };

        // 831 obf: bootstrap._uau
        method_834: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

        // 831 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
    };

    // 831 obf: bootstrap.xk.k
    static #field_6244: WorldMapAreaMetadata[] | null = null;

    // 831 obf: bootstrap.xk.i
    static readonly #method_4860 = () => {
        if (WorldMapAreas.#field_6243.method_667(Js5Archive.field_1076)) {
            const var1 = WorldMapAreas.#field_6243.method_669(Js5Archive.field_1076);
            if (var1 === null) {
                return false;
            }
            let var2 = true;
            const var3 = 0;
            const var4 = var1.method_1194(var3);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = WorldMapAreas.#field_6243.method_834(Js5Archive.field_1076, var3, var4[var5]);
                if (var6 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            const var7 = 1;
            const var8 = var1.method_1194(var7);
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = WorldMapAreas.#field_6243.method_834(Js5Archive.field_1076, var7, var8[var9]);
                if (var10 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            WorldMapAreas.#field_6244 = new Array<WorldMapAreaMetadata>(var4.length);
            for (let var11 = 0; var11 < var4.length; var11++) {
                const var12 = WorldMapAreas.#field_6243.getFile(Js5Archive.field_1076, var3, var4[var11], Js5FetchPriority.field_1050);
                const var13 = WorldMapAreas.#field_6243.getFile(Js5Archive.field_1076, var7, var8[var11], Js5FetchPriority.field_1050);
                if (var12 !== undefined && var13 !== undefined) {
                    WorldMapAreas.#field_6244[var11] = new (
                        WorldMapAreaMetadata as (new (arg0: {
                            field_3613: {} | null;
                            field_3614: {} | null;
                            myID: unknown;
                            js5ResourceProvider: {
                                // 831 obf: bootstrap._uap
                                method_667: (arg0: unknown) => unknown;

                                // 831 obf: bootstrap._qhg
                                method_669: (arg0: unknown) => { method_1194: (arg0: number) => unknown[] };

                                // 831 obf: bootstrap._uau
                                method_834: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

                                // 831 obf: bootstrap.getFile
                                getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
                            };
                        }) => WorldMapAreaMetadata) &
                            typeof WorldMapAreaMetadata
                    )({
                        field_3613: var12,
                        field_3614: var13,
                        myID: var4[var11],
                        js5ResourceProvider: WorldMapAreas.#field_6243
                    });
                }
            }
            return true;
        } else {
            return false;
        }
    };

    private constructor() {}

    // 831 obf: bootstrap.xk._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._uap
        method_667: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._qhg
        method_669: (arg0: unknown) => { method_1194: (arg0: number) => unknown[] };

        // 831 obf: bootstrap._uau
        method_834: (arg0: unknown, arg1: number, arg2: unknown) => boolean;

        // 831 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => unknown;
    }): void {
        WorldMapAreas.#field_6243 = arg0;
    }

    // 831 obf: bootstrap.xk._xcf
    static method_3220(): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_6244 === null && !WorldMapAreas.#method_4860()) {
            return null;
        }
        return WorldMapAreas.#field_6244;
    }

    // 831 obf: bootstrap.xk._xcg
    static method_3221(arg0: number): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_6244 === null && !WorldMapAreas.#method_4860()) {
            return null;
        }
        const var1 = new Array<WorldMapAreaMetadata>(0);
        for (let var2 = 0; var2 < WorldMapAreas.#field_6244!.length; var2++) {
            if ((WorldMapAreas.#field_6244![var2].method_3219 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_3219)(arg0)) {
                var1[var1.length] = WorldMapAreas.#field_6244![var2];
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.xk._xch
    static method_3222(arg0: number): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_6244 === null && !WorldMapAreas.#method_4860()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_6244!.length; var1++) {
            if (WorldMapAreas.#field_6244![var1].method_3214() && (WorldMapAreas.#field_6244![var1].method_3219 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_3219)(arg0)) {
                return WorldMapAreas.#field_6244![var1];
            }
        }
        return undefined;
    }

    // 831 obf: bootstrap.xk._xci
    static method_3223(arg0: string): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_6244 === null && !WorldMapAreas.#method_4860()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_6244!.length; var1++) {
            if (WorldMapAreas.#field_6244![var1].method_3211() === arg0) {
                return WorldMapAreas.#field_6244![var1];
            }
        }
        return undefined;
    }

    // 831 obf: bootstrap.xk._xck
    static method_3224(arg0: unknown): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_6244 === null && !WorldMapAreas.#method_4860()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_6244!.length; var1++) {
            if (WorldMapAreas.#field_6244![var1].method_3210() === arg0) {
                return WorldMapAreas.#field_6244![var1];
            }
        }
        return undefined;
    }
}
