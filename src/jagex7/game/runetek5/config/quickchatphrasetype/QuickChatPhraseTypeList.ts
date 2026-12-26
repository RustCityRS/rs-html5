import type { Packet } from '../../../../bytepacking/Packet';
import type { class_25 } from '../../../../unidentified/class_25';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { QuickChatPhraseType } from './QuickChatPhraseType';

// 789 obf: bootstrap.gi
export interface QuickChatPhraseTypeList {
    // 789 obf: bootstrap.gi._pu
    method_2435: () => number;

    // 789 obf: bootstrap.gi._bwd
    method_3606: () => number;

    // 789 obf: bootstrap.gi._bwf
    method_3605: () => number;

    // 789 obf: bootstrap.gi._bwh
    method_3671: (arg0: number) => { id: unknown; text: unknown; field_3950: unknown };

    // 789 obf: bootstrap.gi._bwj
    method_3762: () => boolean;

    // 789 obf: bootstrap.gi._bwn
    method_3763: () => void;

    // 789 obf: bootstrap.gi.list
    list: (arg0: number) => {} | null;

    // 789 obf: bootstrap.gi._bwr
    method_3676: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap.toString
            toString: () => string;
        }
    ) => string;

    // 789 obf: bootstrap.gi._rb
    method_2065: () => void;

    // 789 obf: bootstrap.gi._rc
    method_2066: (arg0: number) => void;
}

// 789 obf: bootstrap.gi
export const QuickChatPhraseTypeList = (arg0: {
    // 789 obf: bootstrap._qd
    field_1294: unknown;
    // 789 obf: bootstrap._qf
    field_1269: unknown;
    // 789 obf: bootstrap._bk
    js5ResourceProvider: {
        method_131: (arg0: class_25) => { method_132: (arg0: number) => number };
        getFile: (arg0: class_25, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    // 789 obf: bootstrap._bwp
    field_4020: {
        method_3676: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 789 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
}) => {
    let method_7857: (arg0: number) => {} | null;

    let var2: {
        // 789 obf: bootstrap._prr
        method_131: (arg0: class_25) => { method_132: (arg0: number) => number };

        // 789 obf: bootstrap.getFile
        getFile: (arg0: class_25, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    let var3 = 0;

    let var4 = 0;

    const var5 = new LRUCache({ cacheSize: 512 });
    const var6 = 1;
    const var7 = 32768;

    const var8 = var7 - 1;
    let var9: { id: unknown; text: unknown; field_3950: unknown }[] | undefined = undefined;

    let var11 = 0;

    let var12: {
        // 789 obf: bootstrap._bwr
        method_3676: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 789 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
    if (arg0.field_1294 !== undefined && arg0.field_1269 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_4020 !== undefined) {
        const var13: unknown = arg0.field_1294;
        const var14: unknown = arg0.field_1269;
        var2 = arg0.js5ResourceProvider;
        var12 = arg0.field_4020;
        var3 = var2.method_131(Js5Archive.field_291).method_132(var6);
        var4 = var2.method_131(Js5Archive.field_292).method_132(var6);
    } else {
        throw new Error('480 ');
    }
    method_7857 = (arg0: number) => {
        let var1 = var5.find(arg0);
        if (var1 === null) {
            const var2_2 = arg0 >= var7;
            let var3: unknown;
            if (var2_2) {
                var3 = var2.getFile(Js5Archive.field_292, var6, arg0 & var8, Js5FetchPriority.field_210);
            } else {
                var3 = var2.getFile(Js5Archive.field_291, var6, arg0, Js5FetchPriority.field_210);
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
        // 789 obf: bootstrap.gi._pu
        method_2435(): number {
            return var3;
        },

        // 789 obf: bootstrap.gi._bwd
        method_3606(): number {
            return var4;
        },

        // 789 obf: bootstrap.gi._bwf
        method_3605(): number {
            return var7;
        },

        // 789 obf: bootstrap.gi._bwh
        method_3671(arg0: number) {
            return var9![arg0];
        },

        // 789 obf: bootstrap.gi._bwj
        method_3762(): boolean {
            return var11 >= var3 + var4 && var3 !== 0 && var4 !== 0;
        },

        // 789 obf: bootstrap.gi._bwn
        method_3763() {
            if (var9 === undefined) {
                var9 = new Array<{ id: unknown; text: unknown; field_3950: unknown }>(var3 + var4);
            }
            if (var11 === var3 + var4) {
                return;
            }
            for (let var1_2 = 0; var1_2 < 100 && var11 <= var3 + var4; var1_2++) {
                let var2 = var11;
                if (var2 >= var3) {
                    var2 = var11 - var3 + var7;
                }
                const var3_2 = method_7857(var2);
                if (var3_2 === null) {
                    return;
                }
                if (var3_2 !== undefined) {
                    var9[var11] = {
                        id: (var3_2 as { getID: () => unknown }).getID(),
                        text: (var3_2 as { method_3759: () => unknown }).method_3759(),
                        field_3950: (var3_2 as { method_3754: () => unknown }).method_3754()
                    };
                }
                var11++;
            }
        },
        list: method_7857,

        method_3676(
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 789 obf: bootstrap.toString
                toString: () => string;
            }
        ): string {
            const var1 = var12.method_3676(arg0, arg1, arg2);
            return var1 ?? arg2.toString();
        },

        method_2065(): void {
            var5.method_444();
        },

        method_2066(arg0: number): void {
            var5.method_588(arg0 * 10);
        }
    };

    return var10;
};
