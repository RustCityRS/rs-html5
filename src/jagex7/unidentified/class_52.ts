import type { Packet } from '../bytepacking/Packet';
import type { class_86 } from './class_86';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { QuickChatCatType } from '../game/runetek5/config/quickchatcattype/QuickChatCatType';

// 822 obf: bootstrap.bqo
export interface class_52 {
    // 822 obf: bootstrap.bqo._pv
    method_2454: () => number;

    // 822 obf: bootstrap.bqo._bwd
    method_4010: () => number;

    // 822 obf: bootstrap.bqo._bwe
    method_3738: () => number;

    // 822 obf: bootstrap.bqo.list
    list: (arg0: number) => {} | null;

    // 822 obf: bootstrap.bqo._rg
    method_2456: () => void;

    // 822 obf: bootstrap.bqo._rh
    method_2457: (arg0: number) => void;
}

// 822 obf: bootstrap.bqo
export const class_52 = (arg0: {
    // 822 obf: bootstrap._qg
    field_1364: unknown;
    // 822 obf: bootstrap._qk
    field_1309: unknown;
    // 822 obf: bootstrap._bj
    js5ResourceProvider: {
        method_146: (arg0: class_86) => { method_147: (arg0: number) => number };
        getFile: (arg0: class_86, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
}) => {
    let var1: {
        // 822 obf: bootstrap._pzr
        method_146: (arg0: class_86) => { method_147: (arg0: number) => number };

        // 822 obf: bootstrap.getFile
        getFile: (arg0: class_86, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    let var2 = 0;

    let var3 = 0;

    const var4 = new LRUCache({ cacheSize: 512 });
    const var5 = 0;
    const var6 = 32768;

    const var8 = var6 - 1;
    if (arg0.field_1364 !== undefined && arg0.field_1309 !== undefined && arg0.js5ResourceProvider !== undefined) {
        const var9: unknown = arg0.field_1364;
        const var10: unknown = arg0.field_1309;
        var1 = arg0.js5ResourceProvider;
        var2 = var1.method_146(Js5Archive.field_582).method_147(var5);
        var3 = var1.method_146(Js5Archive.field_583).method_147(var5);
    } else {
        throw new Error('873 ');
    }

    const var7: class_52 = {
        // 822 obf: bootstrap.bqo._pv
        method_2454(): number {
            return var2;
        },

        // 822 obf: bootstrap.bqo._bwd
        method_4010(): number {
            return var3;
        },

        // 822 obf: bootstrap.bqo._bwe
        method_3738(): number {
            return var6;
        },

        list(arg0: number) {
            let var1_2 = var4.find(arg0);
            if (var1_2 === null) {
                const var2 = arg0 >= var6;
                let var3: unknown;
                if (var2) {
                    var3 = var1.getFile(Js5Archive.field_583, var5, arg0 & var8, Js5FetchPriority.field_191);
                } else {
                    var3 = var1.getFile(Js5Archive.field_582, var5, arg0, Js5FetchPriority.field_191);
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

        method_2456(): void {
            var4.method_33();
        },

        method_2457(arg0: number): void {
            var4.method_486(arg0 * 10);
        }
    };

    return var7;
};
