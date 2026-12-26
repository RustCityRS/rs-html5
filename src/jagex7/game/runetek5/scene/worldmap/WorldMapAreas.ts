import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../config/Js5Archive';
import { WorldMapAreaMetadata } from './WorldMapAreaMetadata';

// 780 obf: bootstrap.lv.b
// 780 obf: bootstrap.lv
export class WorldMapAreas {
    // 780 obf: bootstrap.lv.g
    static #field_5785: {
        // 780 obf: bootstrap._srb
        method_536: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._srd
        method_537: (arg0: unknown) => { method_497: (arg0: string) => unknown; method_501: (arg0: unknown) => unknown[] };

        // 780 obf: bootstrap._srg
        method_539: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;

        // 780 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
    };

    // 780 obf: bootstrap.lv.j
    static #field_5786: WorldMapAreaMetadata[] | null = null;

    // 780 obf: bootstrap.lv.d
    static readonly #method_4616 = () => {
        if (WorldMapAreas.#field_5785.method_536(Js5Archive.field_889)) {
            const var1 = WorldMapAreas.#field_5785.method_537(Js5Archive.field_889);
            if (var1 === null) {
                return false;
            }
            let var2 = true;
            const var3 = var1.method_497('details');
            if (var3 === undefined) {
                throw new Error('1493 ');
            }
            const var4 = var1.method_501(var3);
            for (let var5 = 0; var5 < var4.length; var5++) {
                const var6 = WorldMapAreas.#field_5785.method_539(Js5Archive.field_889, var3, var4[var5]);
                if (var6 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            const var7 = var1.method_497('compositemap');
            if (var7 === undefined) {
                throw new Error('1494 ');
            }
            const var8 = var1.method_501(var7);
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = WorldMapAreas.#field_5785.method_539(Js5Archive.field_889, var7, var8[var9]);
                if (var10 === false) {
                    var2 = false;
                }
            }
            if (!var2) {
                return false;
            }
            WorldMapAreas.#field_5786 = new Array<WorldMapAreaMetadata>(var4.length);
            for (let var11 = 0; var11 < var4.length; var11++) {
                const var12 = WorldMapAreas.#field_5785.getFile(Js5Archive.field_889, var3, var4[var11], Js5FetchPriority.field_574);
                const var13 = WorldMapAreas.#field_5785.getFile(Js5Archive.field_889, var7, var8[var11], Js5FetchPriority.field_574);
                if (var12 !== undefined && var13 !== undefined) {
                    WorldMapAreas.#field_5786[var11] = new (
                        WorldMapAreaMetadata as (new (arg0: {
                            field_3167: {} | null;
                            field_3168: {} | null;
                            myID: unknown;
                            js5ResourceProvider: {
                                // 780 obf: bootstrap._srb
                                method_536: (arg0: unknown) => unknown;

                                // 780 obf: bootstrap._srd
                                method_537: (arg0: unknown) => {
                                    method_497: (arg0: string) => unknown;
                                    method_501: (arg0: unknown) => unknown[];
                                };

                                // 780 obf: bootstrap._srg
                                method_539: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;

                                // 780 obf: bootstrap.getFile
                                getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                            };
                        }) => WorldMapAreaMetadata) &
                            typeof WorldMapAreaMetadata
                    )({
                        field_3167: var12,
                        field_3168: var13,
                        myID: var4[var11],
                        js5ResourceProvider: WorldMapAreas.#field_5785
                    });
                }
            }
            return true;
        } else {
            return false;
        }
    };

    private constructor() {}

    // 780 obf: bootstrap.lv._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._srb
        method_536: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._srd
        method_537: (arg0: unknown) => { method_497: (arg0: string) => unknown; method_501: (arg0: unknown) => unknown[] };

        // 780 obf: bootstrap._srg
        method_539: (arg0: unknown, arg1: unknown, arg2: unknown) => boolean;

        // 780 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
    }): void {
        WorldMapAreas.#field_5785 = arg0;
    }

    // 780 obf: bootstrap.lv._vly
    static method_2877(): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_5786 === null && !WorldMapAreas.#method_4616()) {
            return null;
        }
        return WorldMapAreas.#field_5786;
    }

    // 780 obf: bootstrap.lv._vma
    static method_2878(arg0: number): WorldMapAreaMetadata[] | null {
        if (WorldMapAreas.#field_5786 === null && !WorldMapAreas.#method_4616()) {
            return null;
        }
        const var1 = new Array<WorldMapAreaMetadata>(0);
        for (let var2 = 0; var2 < WorldMapAreas.#field_5786!.length; var2++) {
            if ((WorldMapAreas.#field_5786![var2].method_2841 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_2841)(arg0)) {
                var1[var1.length] = WorldMapAreas.#field_5786![var2];
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.lv._vmb
    static method_2879(arg0: number): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5786 === null && !WorldMapAreas.#method_4616()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5786!.length; var1++) {
            if (WorldMapAreas.#field_5786![var1].method_2837() && (WorldMapAreas.#field_5786![var1].method_2841 as ((arg0: number) => boolean) & typeof WorldMapAreaMetadata.prototype.method_2841)(arg0)) {
                return WorldMapAreas.#field_5786![var1];
            }
        }
        return undefined;
    }

    // 780 obf: bootstrap.lv._vmd
    static method_2880(arg0: string): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5786 === null && !WorldMapAreas.#method_4616()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5786!.length; var1++) {
            if (WorldMapAreas.#field_5786![var1].method_2833() === arg0) {
                return WorldMapAreas.#field_5786![var1];
            }
        }
        return undefined;
    }

    // 780 obf: bootstrap.lv._vme
    static method_2881(arg0: unknown): WorldMapAreaMetadata | null | undefined {
        if (WorldMapAreas.#field_5786 === null && !WorldMapAreas.#method_4616()) {
            return null;
        }
        for (let var1 = 0; var1 < WorldMapAreas.#field_5786!.length; var1++) {
            if (WorldMapAreas.#field_5786![var1].method_2832() === arg0) {
                return WorldMapAreas.#field_5786![var1];
            }
        }
        return undefined;
    }
}
