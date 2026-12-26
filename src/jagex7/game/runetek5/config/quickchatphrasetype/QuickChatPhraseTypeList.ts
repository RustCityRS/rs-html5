import type { Packet } from '../../../../bytepacking/Packet';
import type { class_108 } from '../../../../unidentified/class_108';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { QuickChatPhraseType } from './QuickChatPhraseType';

// 831 obf: bootstrap.cav
export interface QuickChatPhraseTypeList {
    // 831 obf: bootstrap.cav._qk
    method_1985: () => number;

    // 831 obf: bootstrap.cav._bwv
    method_1986: () => number;

    // 831 obf: bootstrap.cav._bww
    method_1984: () => number;

    // 831 obf: bootstrap.cav._bwy
    method_2498: (arg0: number) => { id: unknown; text: unknown; field_2963: unknown };

    // 831 obf: bootstrap.cav._bxa
    method_2499: () => boolean;

    // 831 obf: bootstrap.cav._bxe
    method_2500: () => void;

    // 831 obf: bootstrap.cav.list
    list: (arg0: number) => {} | null;

    // 831 obf: bootstrap.cav._bxh
    method_2489: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap.toString
            toString: () => string;
        }
    ) => string;

    // 831 obf: bootstrap.cav._ru
    method_1987: () => void;

    // 831 obf: bootstrap.cav._rv
    method_1988: (arg0: number) => void;
}

// 831 obf: bootstrap.cav
export const QuickChatPhraseTypeList = (arg0: {
    // 831 obf: bootstrap._qu
    field_1611: unknown;
    // 831 obf: bootstrap._qv
    field_1551: unknown;
    // 831 obf: bootstrap._bi
    js5ResourceProvider: {
        method_669: (arg0: class_108) => { method_670: (arg0: number) => number };
        getFile: (arg0: class_108, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    // 831 obf: bootstrap._bxf
    field_2964: {
        method_2489: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 831 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
}) => {
    let method_7866: (arg0: number) => {} | null;

    let var2: {
        // 831 obf: bootstrap._qhg
        method_669: (arg0: class_108) => { method_670: (arg0: number) => number };

        // 831 obf: bootstrap.getFile
        getFile: (arg0: class_108, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    let var3 = 0;

    let var4 = 0;

    const var5 = new LRUCache({ cacheSize: 512 });
    const var6 = 1;
    const var7 = 32768;

    const var8 = var7 - 1;
    let var9: { id: unknown; text: unknown; field_2963: unknown }[] | undefined = undefined;

    let var11 = 0;

    let var12: {
        // 831 obf: bootstrap._bxh
        method_2489: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 831 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
    if (arg0.field_1611 !== undefined && arg0.field_1551 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_2964 !== undefined) {
        const var13: unknown = arg0.field_1611;
        const var14: unknown = arg0.field_1551;
        var2 = arg0.js5ResourceProvider;
        var12 = arg0.field_2964;
        var3 = var2.method_669(Js5Archive.field_1077).method_670(var6);
        var4 = var2.method_669(Js5Archive.field_1078).method_670(var6);
    } else {
        throw new Error('38 ');
    }
    method_7866 = (arg0: number) => {
        let var1 = var5.find(arg0);
        if (var1 === null) {
            const var2_2 = arg0 >= var7;
            let var3: unknown;
            if (var2_2) {
                var3 = var2.getFile(Js5Archive.field_1078, var6, arg0 & var8, Js5FetchPriority.field_1050);
            } else {
                var3 = var2.getFile(Js5Archive.field_1077, var6, arg0, Js5FetchPriority.field_1050);
            }
            if (var3 === null) {
                return null;
            }
            var1 = new QuickChatPhraseType(arg0, var10);
            if (var3 !== undefined) {
                (var1 as { decode: (arg0: {}) => void }).decode(var3);
                (var1 as { postDecode: () => void }).postDecode();
            }
            var5.put(var1, 1, arg0);
        }
        return var1;
    };

    const var10: QuickChatPhraseTypeList = {
        // 831 obf: bootstrap.cav._qk
        method_1985(): number {
            return var3;
        },

        // 831 obf: bootstrap.cav._bwv
        method_1986(): number {
            return var4;
        },

        // 831 obf: bootstrap.cav._bww
        method_1984(): number {
            return var7;
        },

        // 831 obf: bootstrap.cav._bwy
        method_2498(arg0: number) {
            return var9![arg0];
        },

        // 831 obf: bootstrap.cav._bxa
        method_2499(): boolean {
            return var11 >= var3 + var4 && var3 !== 0 && var4 !== 0;
        },

        // 831 obf: bootstrap.cav._bxe
        method_2500() {
            if (var9 === undefined) {
                var9 = new Array<{ id: unknown; text: unknown; field_2963: unknown }>(var3 + var4);
            }
            if (var11 === var3 + var4) {
                return;
            }
            for (let var1_2 = 0; var1_2 < 100 && var11 <= var3 + var4; var1_2++) {
                let var2 = var11;
                if (var2 >= var3) {
                    var2 = var11 - var3 + var7;
                }
                const var3_2 = method_7866(var2);
                if (var3_2 === null) {
                    return;
                }
                if (var3_2 !== undefined) {
                    var9[var11] = {
                        id: (var3_2 as { getID: () => unknown }).getID(),
                        text: (var3_2 as { method_2496: () => unknown }).method_2496(),
                        field_2963: (var3_2 as { method_2491: () => unknown }).method_2491()
                    };
                }
                var11++;
            }
        },
        list: method_7866,

        method_2489(
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 831 obf: bootstrap.toString
                toString: () => string;
            }
        ): string {
            const var1 = var12.method_2489(arg0, arg1, arg2);
            return var1 ?? arg2.toString();
        },

        method_1987(): void {
            var5.method_154();
        },

        method_1988(arg0: number): void {
            var5.method_160(arg0 * 10);
        }
    };

    return var10;
};
