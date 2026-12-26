import type { Packet } from '../bytepacking/Packet';
import type { class_45 } from './class_45';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { QuickChatCatType } from '../game/runetek5/config/quickchatcattype/QuickChatCatType';

// 854 obf: bootstrap.ih
export interface class_93 {
    // 854 obf: bootstrap.ih._qj
    method_2069: () => number;

    // 854 obf: bootstrap.ih._bwf
    method_3748: () => number;

    // 854 obf: bootstrap.ih._bwg
    method_3747: () => number;

    // 854 obf: bootstrap.ih.list
    list: (arg0: number) => {} | null;

    // 854 obf: bootstrap.ih._rm
    method_2071: () => void;

    // 854 obf: bootstrap.ih._ro
    method_2072: (arg0: number) => void;
}

// 854 obf: bootstrap.ih
export const class_93 = (arg0: {
    // 854 obf: bootstrap._qt
    field_1177: unknown;
    // 854 obf: bootstrap._qu
    field_1337: unknown;
    // 854 obf: bootstrap._bj
    js5ResourceProvider: {
        method_403: (arg0: class_45) => { method_404: (arg0: number) => number };
        getFile: (arg0: class_45, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
}) => {
    let var1: {
        // 854 obf: bootstrap._qix
        method_403: (arg0: class_45) => { method_404: (arg0: number) => number };

        // 854 obf: bootstrap.getFile
        getFile: (arg0: class_45, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    let var2 = 0;

    let var3 = 0;

    const var4 = new LRUCache({ cacheSize: 512 });
    const var5 = 0;
    const var6 = 32768;

    const var8 = var6 - 1;
    if (arg0.field_1177 !== undefined && arg0.field_1337 !== undefined && arg0.js5ResourceProvider !== undefined) {
        const var9: unknown = arg0.field_1177;
        const var10: unknown = arg0.field_1337;
        var1 = arg0.js5ResourceProvider;
        var2 = var1.method_403(Js5Archive.field_668).method_404(var5);
        var3 = var1.method_403(Js5Archive.field_669).method_404(var5);
    } else {
        throw new Error('1136 ');
    }

    const var7: class_93 = {
        // 854 obf: bootstrap.ih._qj
        method_2069(): number {
            return var2;
        },

        // 854 obf: bootstrap.ih._bwf
        method_3748(): number {
            return var3;
        },

        // 854 obf: bootstrap.ih._bwg
        method_3747(): number {
            return var6;
        },

        list(arg0: number) {
            let var1_2 = var4.find(arg0);
            if (var1_2 === null) {
                const var2 = arg0 >= var6;
                let var3: unknown;
                if (var2) {
                    var3 = var1.getFile(Js5Archive.field_669, var5, arg0 & var8, Js5FetchPriority.field_463);
                } else {
                    var3 = var1.getFile(Js5Archive.field_668, var5, arg0, Js5FetchPriority.field_463);
                }
                if (var3 === null) {
                    return null;
                }
                var1_2 = new QuickChatCatType(arg0, var7);
                if (var3 !== undefined) {
                    (var1_2 as { decode: (arg0: {}) => void }).decode(var3);
                    (var1_2 as { postDecode: () => void }).postDecode();
                }
                var4.put(var1_2, 1, arg0);
            }
            return var1_2;
        },

        method_2071(): void {
            var4.method_64();
        },

        method_2072(arg0: number): void {
            var4.method_523(arg0 * 10);
        }
    };

    return var7;
};
