import type { Packet } from '../bytepacking/Packet';
import type { class_108 } from './class_108';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { QuickChatCatType } from '../game/runetek5/config/quickchatcattype/QuickChatCatType';

// 831 obf: bootstrap.bns
export interface class_41 {
    // 831 obf: bootstrap.bns._qk
    method_1985: () => number;

    // 831 obf: bootstrap.bns._bwv
    method_1986: () => number;

    // 831 obf: bootstrap.bns._bww
    method_1984: () => number;

    // 831 obf: bootstrap.bns.list
    list: (arg0: number) => {} | null;

    // 831 obf: bootstrap.bns._ru
    method_1987: () => void;

    // 831 obf: bootstrap.bns._rv
    method_1988: (arg0: number) => void;
}

// 831 obf: bootstrap.bns
export const class_41 = (arg0: {
    // 831 obf: bootstrap._qu
    field_1611: unknown;
    // 831 obf: bootstrap._qv
    field_1551: unknown;
    // 831 obf: bootstrap._bi
    js5ResourceProvider: {
        method_669: (arg0: class_108) => { method_670: (arg0: number) => number };
        getFile: (arg0: class_108, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
}) => {
    let var1: {
        // 831 obf: bootstrap._qhg
        method_669: (arg0: class_108) => { method_670: (arg0: number) => number };

        // 831 obf: bootstrap.getFile
        getFile: (arg0: class_108, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    let var2 = 0;

    let var3 = 0;

    const var4 = new LRUCache({ cacheSize: 512 });
    const var5 = 0;
    const var6 = 32768;

    const var8 = var6 - 1;
    if (arg0.field_1611 !== undefined && arg0.field_1551 !== undefined && arg0.js5ResourceProvider !== undefined) {
        const var9: unknown = arg0.field_1611;
        const var10: unknown = arg0.field_1551;
        var1 = arg0.js5ResourceProvider;
        var2 = var1.method_669(Js5Archive.field_1077).method_670(var5);
        var3 = var1.method_669(Js5Archive.field_1078).method_670(var5);
    } else {
        throw new Error('136 ');
    }

    const var7: class_41 = {
        // 831 obf: bootstrap.bns._qk
        method_1985(): number {
            return var2;
        },

        // 831 obf: bootstrap.bns._bwv
        method_1986(): number {
            return var3;
        },

        // 831 obf: bootstrap.bns._bww
        method_1984(): number {
            return var6;
        },

        list(arg0: number) {
            let var1_2 = var4.find(arg0);
            if (var1_2 === null) {
                const var2 = arg0 >= var6;
                let var3: unknown;
                if (var2) {
                    var3 = var1.getFile(Js5Archive.field_1078, var5, arg0 & var8, Js5FetchPriority.field_1050);
                } else {
                    var3 = var1.getFile(Js5Archive.field_1077, var5, arg0, Js5FetchPriority.field_1050);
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

        method_1987(): void {
            var4.method_154();
        },

        method_1988(arg0: number): void {
            var4.method_160(arg0 * 10);
        }
    };

    return var7;
};
