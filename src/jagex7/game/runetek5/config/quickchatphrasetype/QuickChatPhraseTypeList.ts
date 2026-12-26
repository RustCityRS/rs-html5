import type { Packet } from '../../../../bytepacking/Packet';
import type { class_65 } from '../../../../unidentified/class_65';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { QuickChatPhraseType } from './QuickChatPhraseType';

// 855 obf: bootstrap.bkk
export interface QuickChatPhraseTypeList {
    // 855 obf: bootstrap.bkk._qd
    method_1357: () => number;

    // 855 obf: bootstrap.bkk._bvu
    method_3913: () => number;

    // 855 obf: bootstrap.bkk._bvv
    method_3576: () => number;

    // 855 obf: bootstrap.bkk._bvx
    method_3917: (arg0: number) => { id: unknown; text: unknown; field_3638: unknown };

    // 855 obf: bootstrap.bkk._bvz
    method_3817: () => boolean;

    // 855 obf: bootstrap.bkk._bwe
    method_3918: () => void;

    // 855 obf: bootstrap.bkk.list
    list: (arg0: number) => {} | null;

    // 855 obf: bootstrap.bkk._bwh
    method_3569: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap.toString
            toString: () => string;
        }
    ) => string;

    // 855 obf: bootstrap.bkk._rh
    method_456: () => void;

    // 855 obf: bootstrap.bkk._rj
    method_457: (arg0: number) => void;
}

// 855 obf: bootstrap.bkk
export const QuickChatPhraseTypeList = (arg0: {
    // 855 obf: bootstrap._qm
    field_1722: unknown;
    // 855 obf: bootstrap._qo
    field_1849: unknown;
    // 855 obf: bootstrap._bj
    js5ResourceProvider: {
        method_155: (arg0: class_65) => { method_156: (arg0: number) => number };
        getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };
    // 855 obf: bootstrap._bwg
    field_3931: {
        method_3569: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 855 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
}) => {
    let method_7973: (arg0: number) => {} | null;

    let var2: {
        // 855 obf: bootstrap._qjd
        method_155: (arg0: class_65) => { method_156: (arg0: number) => number };

        // 855 obf: bootstrap.getFile
        getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    let var3 = 0;

    let var4 = 0;

    const var5 = new LRUCache({ cacheSize: 512 });
    const var6 = 1;
    const var7 = 32768;

    const var8 = var7 - 1;
    let var9: { id: unknown; text: unknown; field_3638: unknown }[] | undefined = undefined;

    let var11 = 0;

    let var12: {
        // 855 obf: bootstrap._bwh
        method_3569: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 855 obf: bootstrap.toString
                toString: () => string;
            }
        ) => string;
    };
    if (arg0.field_1722 !== undefined && arg0.field_1849 !== undefined && arg0.js5ResourceProvider !== undefined && arg0.field_3931 !== undefined) {
        const var13: unknown = arg0.field_1722;
        const var14: unknown = arg0.field_1849;
        var2 = arg0.js5ResourceProvider;
        var12 = arg0.field_3931;
        var3 = var2.method_155(Js5Archive.field_407).method_156(var6);
        var4 = var2.method_155(Js5Archive.field_408).method_156(var6);
    } else {
        throw new Error('824 ');
    }
    method_7973 = (arg0: number) => {
        let var1 = var5.find(arg0);
        if (var1 === null) {
            const var2_2 = arg0 >= var7;
            let var3: unknown;
            if (var2_2) {
                var3 = var2.getFile(Js5Archive.field_408, var6, arg0 & var8, Js5FetchPriority.field_324);
            } else {
                var3 = var2.getFile(Js5Archive.field_407, var6, arg0, Js5FetchPriority.field_324);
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
        // 855 obf: bootstrap.bkk._qd
        method_1357(): number {
            return var3;
        },

        // 855 obf: bootstrap.bkk._bvu
        method_3913(): number {
            return var4;
        },

        // 855 obf: bootstrap.bkk._bvv
        method_3576(): number {
            return var7;
        },

        // 855 obf: bootstrap.bkk._bvx
        method_3917(arg0: number) {
            return var9![arg0];
        },

        // 855 obf: bootstrap.bkk._bvz
        method_3817(): boolean {
            return var11 >= var3 + var4 && var3 !== 0 && var4 !== 0;
        },

        // 855 obf: bootstrap.bkk._bwe
        method_3918() {
            if (var9 === undefined) {
                var9 = new Array<{ id: unknown; text: unknown; field_3638: unknown }>(var3 + var4);
            }
            if (var11 === var3 + var4) {
                return;
            }
            for (let var1_2 = 0; var1_2 < 100 && var11 <= var3 + var4; var1_2++) {
                let var2 = var11;
                if (var2 >= var3) {
                    var2 = var11 - var3 + var7;
                }
                const var3_2 = method_7973(var2);
                if (var3_2 === null) {
                    return;
                }
                if (var3_2 !== undefined) {
                    var9[var11] = {
                        id: (var3_2 as { getID: () => unknown }).getID(),
                        text: (var3_2 as { method_3577: () => unknown }).method_3577(),
                        field_3638: (var3_2 as { method_3571: () => unknown }).method_3571()
                    };
                }
                var11++;
            }
        },
        list: method_7973,

        method_3569(
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 855 obf: bootstrap.toString
                toString: () => string;
            }
        ): string {
            const var1 = var12.method_3569(arg0, arg1, arg2);
            return var1 ?? arg2.toString();
        },

        method_456(): void {
            var5.method_380();
        },

        method_457(arg0: number): void {
            var5.method_454(arg0 * 10);
        }
    };

    return var10;
};
