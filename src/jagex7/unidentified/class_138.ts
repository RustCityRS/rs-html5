import type { Packet } from '../bytepacking/Packet';
import type { class_139 } from './class_139';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { QuickChatCatType } from '../game/runetek5/config/quickchatcattype/QuickChatCatType';

// 780 obf: bootstrap.mu
export interface class_138 {
    // 780 obf: bootstrap.mu._pv
    method_1806: () => number;

    // 780 obf: bootstrap.mu._bvx
    method_1820: () => number;

    // 780 obf: bootstrap.mu._bvz
    method_1819: () => number;

    // 780 obf: bootstrap.mu.list
    list: (arg0: number) => {} | null;

    // 780 obf: bootstrap.mu._rd
    method_1807: () => void;

    // 780 obf: bootstrap.mu._re
    method_1808: (arg0: number) => void;
}

// 780 obf: bootstrap.mu
export const class_138 = (arg0: {
    // 780 obf: bootstrap._qf
    field_766: unknown;
    // 780 obf: bootstrap._qg
    field_729: unknown;
    // 780 obf: bootstrap._bo
    js5ResourceProvider: {
        method_537: (arg0: class_139) => { method_492: (arg0: number) => number };
        getFile: (arg0: class_139, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
}) => {
    let var1: {
        // 780 obf: bootstrap._srd
        method_537: (arg0: class_139) => { method_492: (arg0: number) => number };

        // 780 obf: bootstrap.getFile
        getFile: (arg0: class_139, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    let var2 = 0;

    let var3 = 0;

    const var4 = new LRUCache({ cacheSize: 512 });
    const var5 = 0;
    const var6 = 32768;

    const var8 = var6 - 1;
    if (arg0.field_766 !== undefined && arg0.field_729 !== undefined && arg0.js5ResourceProvider !== undefined) {
        const var9: unknown = arg0.field_766;
        const var10: unknown = arg0.field_729;
        var1 = arg0.js5ResourceProvider;
        var2 = var1.method_537(Js5Archive.field_890).method_492(var5);
        var3 = var1.method_537(Js5Archive.field_891).method_492(var5);
    } else {
        throw new Error('755 ');
    }

    const var7: class_138 = {
        // 780 obf: bootstrap.mu._pv
        method_1806(): number {
            return var2;
        },

        // 780 obf: bootstrap.mu._bvx
        method_1820(): number {
            return var3;
        },

        // 780 obf: bootstrap.mu._bvz
        method_1819(): number {
            return var6;
        },

        list(arg0: number) {
            let var1_2 = var4.find(arg0);
            if (var1_2 === null) {
                const var2 = arg0 >= var6;
                let var3: unknown;
                if (var2) {
                    var3 = var1.getFile(Js5Archive.field_891, var5, arg0 & var8, Js5FetchPriority.field_574);
                } else {
                    var3 = var1.getFile(Js5Archive.field_890, var5, arg0, Js5FetchPriority.field_574);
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

        method_1807(): void {
            var4.method_179();
        },

        method_1808(arg0: number): void {
            var4.method_529(arg0 * 10);
        }
    };

    return var7;
};
