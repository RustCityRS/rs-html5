import type { Packet } from '../../../../bytepacking/Packet';
import type { class_86 } from '../../../../unidentified/class_86';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { QuickChatPhraseType } from './QuickChatPhraseType';

// 822 obf: bootstrap.bkq
export interface QuickChatPhraseTypeList {
    // 822 obf: bootstrap.bkq._pv
    method_2454: () => number;

    // 822 obf: bootstrap.bkq._bwd
    method_4010: () => number;

    // 822 obf: bootstrap.bkq._bwe
    method_3738: () => number;

    // 822 obf: bootstrap.bkq._bwf
    method_4011: (arg0: number) => { id: unknown; text: unknown; field_3849: unknown };

    // 822 obf: bootstrap.bkq._bwg
    method_3920: () => boolean;

    // 822 obf: bootstrap.bkq._bwm
    method_4012: () => void;

    // 822 obf: bootstrap.bkq.list
    list: (arg0: number) => {} | null;

    // 822 obf: bootstrap.bkq._bwp
    method_3731: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap.toString
            toString: () => string;
        }
    ) => string;

    // 822 obf: bootstrap.bkq._rg
    method_2456: () => void;

    // 822 obf: bootstrap.bkq._rh
    method_2457: (arg0: number) => void;
}

// 822 obf: bootstrap.bkq
export const QuickChatPhraseTypeList = (arg0: {
    // 822 obf: bootstrap._qg
    field_1364: unknown;
    // 822 obf: bootstrap._qk
    field_1309: unknown;
    // 822 obf: bootstrap._bj
    js5ResourceProvider: {
        method_146: (arg0: class_86) => { method_147: (arg0: number) => number };
        getFile: (arg0: class_86, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    // 822 obf: bootstrap._bwo
    field_4087: {
        method_3731: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 822 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
}) => {
    let method_8038: (arg0: number) => {} | null;

    let var2: {
        // 822 obf: bootstrap._pzr
        method_146: (arg0: class_86) => { method_147: (arg0: number) => number };

        // 822 obf: bootstrap.getFile
        getFile: (arg0: class_86, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    let var3 = 0;

    let var4 = 0;

    const var5 = new LRUCache({ cacheSize: 512 });
    const var6 = 1;
    const var7 = 32768;

    const var8 = var7 - 1;
    let var9: { id: unknown; text: unknown; field_3849: unknown }[] | undefined = undefined;

    let var11 = 0;

    let var12: {
        // 822 obf: bootstrap._bwp
        method_3731: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 822 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
    if (arg0.field_1364 !== undefined && arg0.field_1309 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_4087 !== undefined) {
        const var13: unknown = arg0.field_1364;
        const var14: unknown = arg0.field_1309;
        var2 = arg0.js5ResourceProvider;
        var12 = arg0.field_4087;
        var3 = var2.method_146(Js5Archive.field_582).method_147(var6);
        var4 = var2.method_146(Js5Archive.field_583).method_147(var6);
    } else {
        throw new Error('775 ');
    }
    method_8038 = (arg0: number) => {
        let var1 = var5.find(arg0);
        if (var1 === null) {
            const var2_2 = arg0 >= var7;
            let var3: unknown;
            if (var2_2) {
                var3 = var2.getFile(Js5Archive.field_583, var6, arg0 & var8, Js5FetchPriority.field_191);
            } else {
                var3 = var2.getFile(Js5Archive.field_582, var6, arg0, Js5FetchPriority.field_191);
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
        // 822 obf: bootstrap.bkq._pv
        method_2454(): number {
            return var3;
        },

        // 822 obf: bootstrap.bkq._bwd
        method_4010(): number {
            return var4;
        },

        // 822 obf: bootstrap.bkq._bwe
        method_3738(): number {
            return var7;
        },

        // 822 obf: bootstrap.bkq._bwf
        method_4011(arg0: number) {
            return var9![arg0];
        },

        // 822 obf: bootstrap.bkq._bwg
        method_3920(): boolean {
            return var11 >= var3 + var4 && var3 !== 0 && var4 !== 0;
        },

        // 822 obf: bootstrap.bkq._bwm
        method_4012() {
            if (var9 === undefined) {
                var9 = new Array<{ id: unknown; text: unknown; field_3849: unknown }>(var3 + var4);
            }
            if (var11 === var3 + var4) {
                return;
            }
            for (let var1_2 = 0; var1_2 < 100 && var11 <= var3 + var4; var1_2++) {
                let var2 = var11;
                if (var2 >= var3) {
                    var2 = var11 - var3 + var7;
                }
                const var3_2 = method_8038(var2);
                if (var3_2 === null) {
                    return;
                }
                if (var3_2 !== undefined) {
                    var9[var11] = {
                        id: (var3_2 as { getID: () => unknown }).getID(),
                        text: (var3_2 as { method_3739: () => unknown }).method_3739(),
                        field_3849: (var3_2 as { method_3733: () => unknown }).method_3733()
                    };
                }
                var11++;
            }
        },
        list: method_8038,

        method_3731(
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 822 obf: bootstrap.toString
                toString: () => string;
            }
        ): string {
            const var1 = var12.method_3731(arg0, arg1, arg2);
            return var1 ?? arg2.toString();
        },

        method_2456(): void {
            var5.method_33();
        },

        method_2457(arg0: number): void {
            var5.method_486(arg0 * 10);
        }
    };

    return var10;
};
