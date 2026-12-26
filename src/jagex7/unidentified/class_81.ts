import type { Packet } from '../bytepacking/Packet';
import type { class_25 } from './class_25';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { QuickChatCatType } from '../game/runetek5/config/quickchatcattype/QuickChatCatType';

// 789 obf: bootstrap.brf
export interface class_81 {
    // 789 obf: bootstrap.brf._pu
    method_2435: () => number;

    // 789 obf: bootstrap.brf._bwd
    method_3606: () => number;

    // 789 obf: bootstrap.brf._bwf
    method_3605: () => number;

    // 789 obf: bootstrap.brf.list
    list: (arg0: number) => {} | null;

    // 789 obf: bootstrap.brf._rb
    method_2065: () => void;

    // 789 obf: bootstrap.brf._rc
    method_2066: (arg0: number) => void;
}

// 789 obf: bootstrap.brf
export const class_81 = (arg0: {
    // 789 obf: bootstrap._qd
    field_1294: unknown;
    // 789 obf: bootstrap._qf
    field_1269: unknown;
    // 789 obf: bootstrap._bk
    js5ResourceProvider: {
        method_131: (arg0: class_25) => { method_132: (arg0: number) => number };
        getFile: (arg0: class_25, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
}) => {
    let var1: {
        // 789 obf: bootstrap._prr
        method_131: (arg0: class_25) => { method_132: (arg0: number) => number };

        // 789 obf: bootstrap.getFile
        getFile: (arg0: class_25, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    let var2 = 0;

    let var3 = 0;

    const var4 = new LRUCache({ cacheSize: 512 });
    const var5 = 0;
    const var6 = 32768;

    const var8 = var6 - 1;
    if (arg0.field_1294 !== undefined && arg0.field_1269 !== undefined && arg0.js5ResourceProvider !== undefined) {
        const var9: unknown = arg0.field_1294;
        const var10: unknown = arg0.field_1269;
        var1 = arg0.js5ResourceProvider;
        var2 = var1.method_131(Js5Archive.field_291).method_132(var5);
        var3 = var1.method_131(Js5Archive.field_292).method_132(var5);
    } else {
        throw new Error('569 ');
    }

    const var7: class_81 = {
        // 789 obf: bootstrap.brf._pu
        method_2435(): number {
            return var2;
        },

        // 789 obf: bootstrap.brf._bwd
        method_3606(): number {
            return var3;
        },

        // 789 obf: bootstrap.brf._bwf
        method_3605(): number {
            return var6;
        },

        list(arg0: number) {
            let var1_2 = var4.find(arg0);
            if (var1_2 === null) {
                const var2 = arg0 >= var6;
                let var3: unknown;
                if (var2) {
                    var3 = var1.getFile(Js5Archive.field_292, var5, arg0 & var8, Js5FetchPriority.field_210);
                } else {
                    var3 = var1.getFile(Js5Archive.field_291, var5, arg0, Js5FetchPriority.field_210);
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

        method_2065(): void {
            var4.method_444();
        },

        method_2066(arg0: number): void {
            var4.method_588(arg0 * 10);
        }
    };

    return var7;
};
