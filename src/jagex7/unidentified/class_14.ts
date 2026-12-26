import type { Packet } from '../bytepacking/Packet';
import type { class_136 } from './class_136';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { QuickChatCatType } from '../game/runetek5/config/quickchatcattype/QuickChatCatType';

// 783 obf: bootstrap.bey
export interface class_14 {
    // 783 obf: bootstrap.bey._pu
    method_1892: () => number;

    // 783 obf: bootstrap.bey._bvs
    method_3728: () => number;

    // 783 obf: bootstrap.bey._bvt
    method_3727: () => number;

    // 783 obf: bootstrap.bey.list
    list: (arg0: number) => {} | null;

    // 783 obf: bootstrap.bey._re
    method_1894: () => void;

    // 783 obf: bootstrap.bey._rf
    method_1895: (arg0: number) => void;
}

// 783 obf: bootstrap.bey
export const class_14 = (arg0: {
    // 783 obf: bootstrap._qe
    field_650: unknown;
    // 783 obf: bootstrap._qf
    field_604: unknown;
    // 783 obf: bootstrap._bi
    js5ResourceProvider: {
        method_309: (arg0: class_136) => { method_310: (arg0: number) => number };
        getFile: (arg0: class_136, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
}) => {
    let var1: {
        // 783 obf: bootstrap._ssb
        method_309: (arg0: class_136) => { method_310: (arg0: number) => number };

        // 783 obf: bootstrap.getFile
        getFile: (arg0: class_136, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    let var2 = 0;

    let var3 = 0;

    const var4 = new LRUCache({ cacheSize: 512 });
    const var5 = 0;
    const var6 = 32768;

    const var8 = var6 - 1;
    if (arg0.field_650 !== undefined && arg0.field_604 !== undefined && arg0.js5ResourceProvider !== undefined) {
        const var9: unknown = arg0.field_650;
        const var10: unknown = arg0.field_604;
        var1 = arg0.js5ResourceProvider;
        var2 = var1.method_309(Js5Archive.field_1010).method_310(var5);
        var3 = var1.method_309(Js5Archive.field_1011).method_310(var5);
    } else {
        throw new Error('1031 ');
    }

    const var7: class_14 = {
        // 783 obf: bootstrap.bey._pu
        method_1892(): number {
            return var2;
        },

        // 783 obf: bootstrap.bey._bvs
        method_3728(): number {
            return var3;
        },

        // 783 obf: bootstrap.bey._bvt
        method_3727(): number {
            return var6;
        },

        list(arg0: number) {
            let var1_2 = var4.find(arg0);
            if (var1_2 === null) {
                const var2 = arg0 >= var6;
                let var3: unknown;
                if (var2) {
                    var3 = var1.getFile(Js5Archive.field_1011, var5, arg0 & var8, Js5FetchPriority.field_393);
                } else {
                    var3 = var1.getFile(Js5Archive.field_1010, var5, arg0, Js5FetchPriority.field_393);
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

        method_1894(): void {
            var4.method_388();
        },

        method_1895(arg0: number): void {
            var4.method_434(arg0 * 10);
        }
    };

    return var7;
};
