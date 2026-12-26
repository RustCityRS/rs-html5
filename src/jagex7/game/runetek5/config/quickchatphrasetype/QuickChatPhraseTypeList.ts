import type { Packet } from '../../../../bytepacking/Packet';
import type { class_139 } from '../../../../unidentified/class_139';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { QuickChatPhraseType } from './QuickChatPhraseType';

// 780 obf: bootstrap.kg
export interface QuickChatPhraseTypeList {
    // 780 obf: bootstrap.kg._pv
    method_1806: () => number;

    // 780 obf: bootstrap.kg._bvx
    method_1820: () => number;

    // 780 obf: bootstrap.kg._bvz
    method_1819: () => number;

    // 780 obf: bootstrap.kg._bwb
    method_1858: (arg0: number) => { id: unknown; text: unknown; field_2356: unknown };

    // 780 obf: bootstrap.kg._bwc
    method_1859: () => boolean;

    // 780 obf: bootstrap.kg._bwi
    method_1860: () => void;

    // 780 obf: bootstrap.kg.list
    list: (arg0: number) => {} | null;

    // 780 obf: bootstrap.kg._bwk
    method_1849: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap.toString
            toString: () => string;
        }
    ) => string;

    // 780 obf: bootstrap.kg._rd
    method_1807: () => void;

    // 780 obf: bootstrap.kg._re
    method_1808: (arg0: number) => void;
}

// 780 obf: bootstrap.kg
export const QuickChatPhraseTypeList = (arg0: {
    // 780 obf: bootstrap._qf
    field_766: unknown;
    // 780 obf: bootstrap._qg
    field_729: unknown;
    // 780 obf: bootstrap._bo
    js5ResourceProvider: {
        method_537: (arg0: class_139) => { method_492: (arg0: number) => number };
        getFile: (arg0: class_139, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    // 780 obf: bootstrap._bwj
    field_2357: {
        method_1849: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 780 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
}) => {
    let method_7562: (arg0: number) => {} | null;

    let var2: {
        // 780 obf: bootstrap._srd
        method_537: (arg0: class_139) => { method_492: (arg0: number) => number };

        // 780 obf: bootstrap.getFile
        getFile: (arg0: class_139, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    let var3 = 0;

    let var4 = 0;

    const var5 = new LRUCache({ cacheSize: 512 });
    const var6 = 1;
    const var7 = 32768;

    const var8 = var7 - 1;
    let var9: { id: unknown; text: unknown; field_2356: unknown }[] | undefined = undefined;

    let var11 = 0;

    let var12: {
        // 780 obf: bootstrap._bwk
        method_1849: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 780 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
    if (arg0.field_766 !== undefined && arg0.field_729 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_2357 !== undefined) {
        const var13: unknown = arg0.field_766;
        const var14: unknown = arg0.field_729;
        var2 = arg0.js5ResourceProvider;
        var12 = arg0.field_2357;
        var3 = var2.method_537(Js5Archive.field_890).method_492(var6);
        var4 = var2.method_537(Js5Archive.field_891).method_492(var6);
    } else {
        throw new Error('666 ');
    }
    method_7562 = (arg0: number) => {
        let var1 = var5.find(arg0);
        if (var1 === null) {
            const var2_2 = arg0 >= var7;
            let var3: unknown;
            if (var2_2) {
                var3 = var2.getFile(Js5Archive.field_891, var6, arg0 & var8, Js5FetchPriority.field_574);
            } else {
                var3 = var2.getFile(Js5Archive.field_890, var6, arg0, Js5FetchPriority.field_574);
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
        // 780 obf: bootstrap.kg._pv
        method_1806(): number {
            return var3;
        },

        // 780 obf: bootstrap.kg._bvx
        method_1820(): number {
            return var4;
        },

        // 780 obf: bootstrap.kg._bvz
        method_1819(): number {
            return var7;
        },

        // 780 obf: bootstrap.kg._bwb
        method_1858(arg0: number) {
            return var9![arg0];
        },

        // 780 obf: bootstrap.kg._bwc
        method_1859(): boolean {
            return var11 >= var3 + var4 && var3 !== 0 && var4 !== 0;
        },

        // 780 obf: bootstrap.kg._bwi
        method_1860() {
            if (var9 === undefined) {
                var9 = new Array<{ id: unknown; text: unknown; field_2356: unknown }>(var3 + var4);
            }
            if (var11 === var3 + var4) {
                return;
            }
            for (let var1_2 = 0; var1_2 < 100 && var11 <= var3 + var4; var1_2++) {
                let var2 = var11;
                if (var2 >= var3) {
                    var2 = var11 - var3 + var7;
                }
                const var3_2 = method_7562(var2);
                if (var3_2 === null) {
                    return;
                }
                if (var3_2 !== undefined) {
                    var9[var11] = {
                        id: (var3_2 as { getID: () => unknown }).getID(),
                        text: (var3_2 as { method_1856: () => unknown }).method_1856(),
                        field_2356: (var3_2 as { method_1851: () => unknown }).method_1851()
                    };
                }
                var11++;
            }
        },
        list: method_7562,

        method_1849(
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 780 obf: bootstrap.toString
                toString: () => string;
            }
        ): string {
            const var1 = var12.method_1849(arg0, arg1, arg2);
            return var1 ?? arg2.toString();
        },

        method_1807(): void {
            var5.method_179();
        },

        method_1808(arg0: number): void {
            var5.method_529(arg0 * 10);
        }
    };

    return var10;
};
