import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { QuickChatPhraseType } from './QuickChatPhraseType';

// 858 obf: bootstrap.bg
export interface QuickChatPhraseTypeList {
    // 858 obf: bootstrap.bg._qb
    method_642: () => number;

    // 858 obf: bootstrap.bg._bwz
    method_2676: () => number;

    // 858 obf: bootstrap.bg._bxb
    method_2162: () => number;

    // 858 obf: bootstrap.bg._bxc
    method_2677: (arg0: number) => { id: unknown; text: unknown; field_1884: unknown };

    // 858 obf: bootstrap.bg._bxd
    method_2594: () => boolean;

    // 858 obf: bootstrap.bg._bxh
    method_2678: () => void;

    // 858 obf: bootstrap.bg.list
    list: (arg0: number) => QuickChatPhraseType | null;

    // 858 obf: bootstrap.bg._bxl
    method_2155: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap.toString
            toString: () => string;
        }
    ) => string;

    // 858 obf: bootstrap.bg._rf
    resetCache: () => void;

    // 858 obf: bootstrap.bg._rg
    cleanCache: (arg0: number) => void;
}

// 858 obf: bootstrap.bg
export const QuickChatPhraseTypeList = (arg0: {
    // 858 obf: bootstrap._qj
    modeGame: ModeGame | null | undefined;
    // 858 obf: bootstrap._qk
    field_1079: Language | null | undefined;
    // 858 obf: bootstrap._bi
    js5ResourceProvider: {
        getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: number) => number };
        getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    // 858 obf: bootstrap._bxj
    field_2141: {
        method_2155: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 858 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
}) => {
    let method_6669: (arg0: number) => QuickChatPhraseType | null;

    let var2: {
        // 858 obf: bootstrap._qia
        getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: number) => number };

        // 858 obf: bootstrap.getFile
        getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    let var3 = 0;

    let var4 = 0;

    const var5 = new LRUCache<QuickChatPhraseType>({ cacheSize: 512 });
    const var6 = 1;
    const var7 = 32768;

    const var8 = var7 - 1;
    let var9: { id: unknown; text: unknown; field_1884: unknown }[] | undefined = undefined;

    let var11 = 0;

    let var12: {
        // 858 obf: bootstrap._bxl
        method_2155: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 858 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
    if (arg0.modeGame !== undefined && arg0.field_1079 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_2141 !== undefined) {
        const var13: ModeGame | null = arg0.modeGame;
        const var14: Language | null = arg0.field_1079;
        var2 = arg0.js5ResourceProvider;
        var12 = arg0.field_2141;
        var3 = var2.getIndex(Js5Archive.JS5_QUICKCHAT).getGroupFileArrayLength(var6);
        var4 = var2.getIndex(Js5Archive.JS5_QUICKCHAT_GLOBAL).getGroupFileArrayLength(var6);
    } else {
        throw new Error('897 ');
    }
    method_6669 = (arg0: number) => {
        let var1 = var5.find(arg0);
        if (var1 === null) {
            const var2_2 = arg0 >= var7;
            let var3;
            if (var2_2) {
                var3 = var2.getFile(Js5Archive.JS5_QUICKCHAT_GLOBAL, var6, arg0 & var8, Js5FetchPriority.SHARED);
            } else {
                var3 = var2.getFile(Js5Archive.JS5_QUICKCHAT, var6, arg0, Js5FetchPriority.SHARED);
            }
            if (var3 === null) {
                return null;
            }
            var1 = new QuickChatPhraseType(arg0, var10);
            if (var3 !== undefined) {
                var1.decode(var3);
                var1.postDecode();
            }
            var5.put(var1, 1, arg0);
        }
        return var1;
    };

    const var10: QuickChatPhraseTypeList = {
        // 858 obf: bootstrap.bg._qb
        method_642(): number {
            return var3;
        },

        // 858 obf: bootstrap.bg._bwz
        method_2676(): number {
            return var4;
        },

        // 858 obf: bootstrap.bg._bxb
        method_2162(): number {
            return var7;
        },

        // 858 obf: bootstrap.bg._bxc
        method_2677(arg0: number) {
            return var9![arg0];
        },

        // 858 obf: bootstrap.bg._bxd
        method_2594(): boolean {
            return var11 >= var3 + var4 && var3 !== 0 && var4 !== 0;
        },

        // 858 obf: bootstrap.bg._bxh
        method_2678() {
            if (var9 === undefined) {
                var9 = new Array<{ id: unknown; text: unknown; field_1884: unknown }>(var3 + var4);
            }
            if (var11 === var3 + var4) {
                return;
            }
            for (let var1_2 = 0; var1_2 < 100 && var11 <= var3 + var4; var1_2++) {
                let var2 = var11;
                if (var2 >= var3) {
                    var2 = var11 - var3 + var7;
                }
                const var3_2 = method_6669(var2);
                if (var3_2 === null) {
                    return;
                }
                if (var3_2 !== undefined) {
                    var9[var11] = {
                        id: var3_2.getID(),
                        text: var3_2.method_2163(),
                        field_1884: var3_2.method_2157()
                    };
                }
                var11++;
            }
        },
        list: method_6669,

        method_2155(
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 858 obf: bootstrap.toString
                toString: () => string;
            }
        ): string {
            const var1 = var12.method_2155(arg0, arg1, arg2);
            return var1 ?? arg2.toString();
        },

        resetCache(): void {
            var5.reset();
        },

        cleanCache(arg0: number): void {
            var5.clean(arg0 * 10);
        }
    };

    return var10;
};
