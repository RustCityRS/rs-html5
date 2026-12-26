import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { QuickChatCatType } from './QuickChatCatType';

// 858 obf: bootstrap.bxq
export interface QuickChatCatTypeList {
    // 858 obf: bootstrap.bxq._qb
    method_642: () => number;

    // 858 obf: bootstrap.bxq._bwz
    method_2676: () => number;

    // 858 obf: bootstrap.bxq._bxb
    method_2162: () => number;

    // 858 obf: bootstrap.bxq.list
    list: (arg0: number) => QuickChatCatType | null;

    // 858 obf: bootstrap.bxq._rf
    resetCache: () => void;

    // 858 obf: bootstrap.bxq._rg
    cleanCache: (arg0: number) => void;
}

// 858 obf: bootstrap.bxq
export const QuickChatCatTypeList = (arg0: {
    // 858 obf: bootstrap._qj
    modeGame: ModeGame | null | undefined;
    // 858 obf: bootstrap._qk
    field_1079: Language | null | undefined;
    // 858 obf: bootstrap._bi
    js5ResourceProvider: {
        getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: number) => number };
        getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
}) => {
    let var1: {
        // 858 obf: bootstrap._qia
        getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: number) => number };

        // 858 obf: bootstrap.getFile
        getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    let var2 = 0;

    let var3 = 0;

    const var4 = new LRUCache<QuickChatCatType>({ cacheSize: 512 });
    const var5 = 0;
    const var6 = 32768;

    const var8 = var6 - 1;
    if (arg0.modeGame !== undefined && arg0.field_1079 !== undefined && arg0.js5ResourceProvider !== undefined) {
        const var9: ModeGame | null = arg0.modeGame;
        const var10: Language | null = arg0.field_1079;
        var1 = arg0.js5ResourceProvider;
        var2 = var1.getIndex(Js5Archive.JS5_QUICKCHAT).getGroupFileArrayLength(var5);
        var3 = var1.getIndex(Js5Archive.JS5_QUICKCHAT_GLOBAL).getGroupFileArrayLength(var5);
    } else {
        throw new Error('1000 ');
    }

    const var7: QuickChatCatTypeList = {
        // 858 obf: bootstrap.bxq._qb
        method_642(): number {
            return var2;
        },

        // 858 obf: bootstrap.bxq._bwz
        method_2676(): number {
            return var3;
        },

        // 858 obf: bootstrap.bxq._bxb
        method_2162(): number {
            return var6;
        },

        list(arg0: number) {
            let var1_2 = var4.find(arg0);
            if (var1_2 === null) {
                const var2 = arg0 >= var6;
                let var3;
                if (var2) {
                    var3 = var1.getFile(Js5Archive.JS5_QUICKCHAT_GLOBAL, var5, arg0 & var8, Js5FetchPriority.SHARED);
                } else {
                    var3 = var1.getFile(Js5Archive.JS5_QUICKCHAT, var5, arg0, Js5FetchPriority.SHARED);
                }
                if (var3 === null) {
                    return null;
                }
                var1_2 = new QuickChatCatType(arg0, var7);
                if (var3 !== undefined) {
                    var1_2.decode(var3);
                    var1_2.postDecode();
                }
                var4.put(var1_2, 1, arg0);
            }
            return var1_2;
        },

        resetCache(): void {
            var4.reset();
        },

        cleanCache(arg0: number): void {
            var4.clean(arg0 * 10);
        }
    };

    return var7;
};
