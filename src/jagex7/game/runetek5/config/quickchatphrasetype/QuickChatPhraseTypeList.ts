import type { Packet } from '../../../../bytepacking/Packet';
import type { class_45 } from '../../../../unidentified/class_45';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { QuickChatPhraseType } from './QuickChatPhraseType';

// 854 obf: bootstrap.bon
export interface QuickChatPhraseTypeList {
    // 854 obf: bootstrap.bon._qj
    method_2069: () => number;

    // 854 obf: bootstrap.bon._bwf
    method_3748: () => number;

    // 854 obf: bootstrap.bon._bwg
    method_3747: () => number;

    // 854 obf: bootstrap.bon._bwh
    method_3749: (arg0: number) => { id: unknown; text: unknown; field_3882: unknown };

    // 854 obf: bootstrap.bon._bwj
    method_3703: () => boolean;

    // 854 obf: bootstrap.bon._bwm
    method_3750: () => void;

    // 854 obf: bootstrap.bon.list
    list: (arg0: number) => {} | null;

    // 854 obf: bootstrap.bon._bwp
    method_3745: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap.toString
            toString: () => string;
        }
    ) => string;

    // 854 obf: bootstrap.bon._rm
    method_2071: () => void;

    // 854 obf: bootstrap.bon._ro
    method_2072: (arg0: number) => void;
}

// 854 obf: bootstrap.bon
export const QuickChatPhraseTypeList = (arg0: {
    // 854 obf: bootstrap._qt
    field_1177: unknown;
    // 854 obf: bootstrap._qu
    field_1337: unknown;
    // 854 obf: bootstrap._bj
    js5ResourceProvider: {
        method_403: (arg0: class_45) => { method_404: (arg0: number) => number };
        getFile: (arg0: class_45, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    // 854 obf: bootstrap._bwo
    field_3840: {
        method_3745: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 854 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
}) => {
    let method_7950: (arg0: number) => {} | null;

    let var2: {
        // 854 obf: bootstrap._qix
        method_403: (arg0: class_45) => { method_404: (arg0: number) => number };

        // 854 obf: bootstrap.getFile
        getFile: (arg0: class_45, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    let var3 = 0;

    let var4 = 0;

    const var5 = new LRUCache({ cacheSize: 512 });
    const var6 = 1;
    const var7 = 32768;

    const var8 = var7 - 1;
    let var9: { id: unknown; text: unknown; field_3882: unknown }[] | undefined = undefined;

    let var11 = 0;

    let var12: {
        // 854 obf: bootstrap._bwp
        method_3745: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 854 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
    if (arg0.field_1177 !== undefined && arg0.field_1337 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_3840 !== undefined) {
        const var13: unknown = arg0.field_1177;
        const var14: unknown = arg0.field_1337;
        var2 = arg0.js5ResourceProvider;
        var12 = arg0.field_3840;
        var3 = var2.method_403(Js5Archive.field_668).method_404(var6);
        var4 = var2.method_403(Js5Archive.field_669).method_404(var6);
    } else {
        throw new Error('1033 ');
    }
    method_7950 = (arg0: number) => {
        let var1 = var5.find(arg0);
        if (var1 === null) {
            const var2_2 = arg0 >= var7;
            let var3: unknown;
            if (var2_2) {
                var3 = var2.getFile(Js5Archive.field_669, var6, arg0 & var8, Js5FetchPriority.field_463);
            } else {
                var3 = var2.getFile(Js5Archive.field_668, var6, arg0, Js5FetchPriority.field_463);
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
        // 854 obf: bootstrap.bon._qj
        method_2069(): number {
            return var3;
        },

        // 854 obf: bootstrap.bon._bwf
        method_3748(): number {
            return var4;
        },

        // 854 obf: bootstrap.bon._bwg
        method_3747(): number {
            return var7;
        },

        // 854 obf: bootstrap.bon._bwh
        method_3749(arg0: number) {
            return var9![arg0];
        },

        // 854 obf: bootstrap.bon._bwj
        method_3703(): boolean {
            return var11 >= var3 + var4 && var3 !== 0 && var4 !== 0;
        },

        // 854 obf: bootstrap.bon._bwm
        method_3750() {
            if (var9 === undefined) {
                var9 = new Array<{ id: unknown; text: unknown; field_3882: unknown }>(var3 + var4);
            }
            if (var11 === var3 + var4) {
                return;
            }
            for (let var1_2 = 0; var1_2 < 100 && var11 <= var3 + var4; var1_2++) {
                let var2 = var11;
                if (var2 >= var3) {
                    var2 = var11 - var3 + var7;
                }
                const var3_2 = method_7950(var2);
                if (var3_2 === null) {
                    return;
                }
                if (var3_2 !== undefined) {
                    var9[var11] = {
                        id: (var3_2 as { getID: () => unknown }).getID(),
                        text: (var3_2 as { method_3701: () => unknown }).method_3701(),
                        field_3882: (var3_2 as { method_3746: () => unknown }).method_3746()
                    };
                }
                var11++;
            }
        },
        list: method_7950,

        method_3745(
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 854 obf: bootstrap.toString
                toString: () => string;
            }
        ): string {
            const var1 = var12.method_3745(arg0, arg1, arg2);
            return var1 ?? arg2.toString();
        },

        method_2071(): void {
            var5.method_64();
        },

        method_2072(arg0: number): void {
            var5.method_523(arg0 * 10);
        }
    };

    return var10;
};
