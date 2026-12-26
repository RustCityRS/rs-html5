import type { Packet } from '../bytepacking/Packet';
import type { class_65 } from './class_65';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { QuickChatCatType } from '../game/runetek5/config/quickchatcattype/QuickChatCatType';

// 855 obf: bootstrap.di
export interface class_73 {
    // 855 obf: bootstrap.di._qd
    method_1357: () => number;

    // 855 obf: bootstrap.di._bvu
    method_3913: () => number;

    // 855 obf: bootstrap.di._bvv
    method_3576: () => number;

    // 855 obf: bootstrap.di.list
    list: (arg0: number) => {} | null;

    // 855 obf: bootstrap.di._rh
    method_456: () => void;

    // 855 obf: bootstrap.di._rj
    method_457: (arg0: number) => void;
}

// 855 obf: bootstrap.di
export const class_73 = (arg0: {
    // 855 obf: bootstrap._qm
    field_1722: unknown;
    // 855 obf: bootstrap._qo
    field_1849: unknown;
    // 855 obf: bootstrap._bj
    js5ResourceProvider: {
        method_155: (arg0: class_65) => { method_156: (arg0: number) => number };
        getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
}) => {
    let var1: {
        // 855 obf: bootstrap._qjd
        method_155: (arg0: class_65) => { method_156: (arg0: number) => number };

        // 855 obf: bootstrap.getFile
        getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    let var2 = 0;

    let var3 = 0;

    const var4 = new LRUCache({ cacheSize: 512 });
    const var5 = 0;
    const var6 = 32768;

    const var8 = var6 - 1;
    if (arg0.field_1722 !== undefined && arg0.field_1849 !== undefined && arg0.js5ResourceProvider !== undefined) {
        const var9: unknown = arg0.field_1722;
        const var10: unknown = arg0.field_1849;
        var1 = arg0.js5ResourceProvider;
        var2 = var1.method_155(Js5Archive.field_407).method_156(var5);
        var3 = var1.method_155(Js5Archive.field_408).method_156(var5);
    } else {
        throw new Error('927 ');
    }

    const var7: class_73 = {
        // 855 obf: bootstrap.di._qd
        method_1357(): number {
            return var2;
        },

        // 855 obf: bootstrap.di._bvu
        method_3913(): number {
            return var3;
        },

        // 855 obf: bootstrap.di._bvv
        method_3576(): number {
            return var6;
        },

        list(arg0: number) {
            let var1_2 = var4.find(arg0);
            if (var1_2 === null) {
                const var2 = arg0 >= var6;
                let var3: unknown;
                if (var2) {
                    var3 = var1.getFile(Js5Archive.field_408, var5, arg0 & var8, Js5FetchPriority.field_324);
                } else {
                    var3 = var1.getFile(Js5Archive.field_407, var5, arg0, Js5FetchPriority.field_324);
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

        method_456(): void {
            var4.method_380();
        },

        method_457(arg0: number): void {
            var4.method_454(arg0 * 10);
        }
    };

    return var7;
};
