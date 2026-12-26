import type { Packet } from '../../../../bytepacking/Packet';
import type { class_136 } from '../../../../unidentified/class_136';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { QuickChatPhraseType } from './QuickChatPhraseType';

// 783 obf: bootstrap.bwx
export interface QuickChatPhraseTypeList {
    // 783 obf: bootstrap.bwx._pu
    method_1892: () => number;

    // 783 obf: bootstrap.bwx._bvs
    method_3728: () => number;

    // 783 obf: bootstrap.bwx._bvt
    method_3727: () => number;

    // 783 obf: bootstrap.bwx._bvv
    method_3754: (arg0: number) => { id: unknown; text: unknown; field_3886: unknown };

    // 783 obf: bootstrap.bwx._bvx
    method_3487: () => boolean;

    // 783 obf: bootstrap.bwx._bwc
    method_3755: () => void;

    // 783 obf: bootstrap.bwx.list
    list: (arg0: number) => {} | null;

    // 783 obf: bootstrap.bwx._bwf
    method_3752: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap.toString
            toString: () => string;
        }
    ) => string;

    // 783 obf: bootstrap.bwx._re
    method_1894: () => void;

    // 783 obf: bootstrap.bwx._rf
    method_1895: (arg0: number) => void;
}

// 783 obf: bootstrap.bwx
export const QuickChatPhraseTypeList = (arg0: {
    // 783 obf: bootstrap._qe
    field_650: unknown;
    // 783 obf: bootstrap._qf
    field_604: unknown;
    // 783 obf: bootstrap._bi
    js5ResourceProvider: {
        method_309: (arg0: class_136) => { method_310: (arg0: number) => number };
        getFile: (arg0: class_136, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    // 783 obf: bootstrap._bwe
    field_3693: {
        method_3752: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 783 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
}) => {
    let method_7735: (arg0: number) => {} | null;

    let var2: {
        // 783 obf: bootstrap._ssb
        method_309: (arg0: class_136) => { method_310: (arg0: number) => number };

        // 783 obf: bootstrap.getFile
        getFile: (arg0: class_136, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    let var3 = 0;

    let var4 = 0;

    const var5 = new LRUCache({ cacheSize: 512 });
    const var6 = 1;
    const var7 = 32768;

    const var8 = var7 - 1;
    let var9: { id: unknown; text: unknown; field_3886: unknown }[] | undefined = undefined;

    let var11 = 0;

    let var12: {
        // 783 obf: bootstrap._bwf
        method_3752: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 783 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
    if (arg0.field_650 !== undefined && arg0.field_604 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_3693 !== undefined) {
        const var13: unknown = arg0.field_650;
        const var14: unknown = arg0.field_604;
        var2 = arg0.js5ResourceProvider;
        var12 = arg0.field_3693;
        var3 = var2.method_309(Js5Archive.field_1010).method_310(var6);
        var4 = var2.method_309(Js5Archive.field_1011).method_310(var6);
    } else {
        throw new Error('942 ');
    }
    method_7735 = (arg0: number) => {
        let var1 = var5.find(arg0);
        if (var1 === null) {
            const var2_2 = arg0 >= var7;
            let var3: unknown;
            if (var2_2) {
                var3 = var2.getFile(Js5Archive.field_1011, var6, arg0 & var8, Js5FetchPriority.field_393);
            } else {
                var3 = var2.getFile(Js5Archive.field_1010, var6, arg0, Js5FetchPriority.field_393);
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
        // 783 obf: bootstrap.bwx._pu
        method_1892(): number {
            return var3;
        },

        // 783 obf: bootstrap.bwx._bvs
        method_3728(): number {
            return var4;
        },

        // 783 obf: bootstrap.bwx._bvt
        method_3727(): number {
            return var7;
        },

        // 783 obf: bootstrap.bwx._bvv
        method_3754(arg0: number) {
            return var9![arg0];
        },

        // 783 obf: bootstrap.bwx._bvx
        method_3487(): boolean {
            return var11 >= var3 + var4 && var3 !== 0 && var4 !== 0;
        },

        // 783 obf: bootstrap.bwx._bwc
        method_3755() {
            if (var9 === undefined) {
                var9 = new Array<{ id: unknown; text: unknown; field_3886: unknown }>(var3 + var4);
            }
            if (var11 === var3 + var4) {
                return;
            }
            for (let var1_2 = 0; var1_2 < 100 && var11 <= var3 + var4; var1_2++) {
                let var2 = var11;
                if (var2 >= var3) {
                    var2 = var11 - var3 + var7;
                }
                const var3_2 = method_7735(var2);
                if (var3_2 === null) {
                    return;
                }
                if (var3_2 !== undefined) {
                    var9[var11] = {
                        id: (var3_2 as { getID: () => unknown }).getID(),
                        text: (var3_2 as { method_3485: () => unknown }).method_3485(),
                        field_3886: (var3_2 as { method_3753: () => unknown }).method_3753()
                    };
                }
                var11++;
            }
        },
        list: method_7735,

        method_3752(
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 783 obf: bootstrap.toString
                toString: () => string;
            }
        ): string {
            const var1 = var12.method_3752(arg0, arg1, arg2);
            return var1 ?? arg2.toString();
        },

        method_1894(): void {
            var5.method_388();
        },

        method_1895(arg0: number): void {
            var5.method_434(arg0 * 10);
        }
    };

    return var10;
};
