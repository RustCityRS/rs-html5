import { SortUtils } from '../../core/utils/SortUtils';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatDynamicCommand } from '../../game/shared/framework/chat/QuickChatDynamicCommand';

// 858 obf: bootstrap.bfj.e
// 858 obf: bootstrap.bfj
export class QuickChatManager {
    // 858 obf: bootstrap.bfj.d
    static #field_5289: {
        // 858 obf: bootstrap._vns
        getChatPhraseTypeList: () => {
            method_2676: () => number;
            method_642: () => number;
            method_2677: (arg0: number) => { field_1884: unknown; text: string };
            method_2162: () => number;
        };

        // 858 obf: bootstrap._enn
        getConfigType: (arg0: number, arg1: unknown) => { method_2525: (arg0: unknown) => unknown } | { getName: () => unknown };
    };

    // 858 obf: bootstrap.bfj.b
    static #field_5290: number[] | undefined;

    // 858 obf: bootstrap.bfj.a
    static #field_5291 = 0;

    private constructor() {}

    // 858 obf: bootstrap.bfj._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._vns
        getChatPhraseTypeList: () => {
            method_2676: () => number;
            method_642: () => number;
            method_2677: (arg0: number) => { field_1884: unknown; text: string };
            method_2162: () => number;
        };

        // 858 obf: bootstrap._enn
        getConfigType: (arg0: number, arg1: unknown) => { method_2525: (arg0: unknown) => unknown } | { getName: () => unknown };
    }): void {
        QuickChatManager.#field_5289 = arg0;
    }

    // 858 obf: bootstrap.bfj._vrr
    static method_2597(): number {
        if (QuickChatManager.#field_5290 === undefined) {
            return -1;
        }
        if (QuickChatManager.#field_5291 >= QuickChatManager.#field_5290.length) {
            return -1;
        }
        return QuickChatManager.#field_5290[QuickChatManager.#field_5291++];
    }

    // 858 obf: bootstrap.bfj._vrt
    static method_2598(): void {
        QuickChatManager.#field_5291 = 0;
    }

    // 858 obf: bootstrap.bfj._vru
    static method_2596(): number {
        if (QuickChatManager.#field_5290 === undefined) {
            return -1;
        }
        return QuickChatManager.#field_5290.length;
    }

    // 858 obf: bootstrap.bfj._vrw
    static method_2595(arg0: string, arg1: unknown): undefined {
        arg0 = arg0.toLowerCase();
        const var1: number[] = [];
        const var2: string[] = [];
        const var3 = QuickChatManager.#field_5289.getChatPhraseTypeList();
        const var4 = arg1 ? var3.method_2676() : var3.method_642();
        const var5 = arg1 ? var3.method_642() : 0;
        const var6 = var5 + var4;
        for (let var7 = var5; var7 < var6; var7++) {
            const var8 = var3.method_2677(var7);
            if (!var8.field_1884) {
                continue;
            }
            if (var8.text.toLowerCase().indexOf(arg0) === -1) {
                continue;
            }
            if (var1.length >= 50) {
                QuickChatManager.#field_5290 = undefined;
                QuickChatManager.#field_5291 = 0;
                return;
            }
            let var9 = var7;
            if (arg1) {
                var9 = var7 - var5 + var3.method_2162();
            }
            var1.push(var9);
            var2.push(var8.text);
        }
        (
            SortUtils.method_1167 as ((arg0: typeof method_4202, arg1: typeof var2, arg2: typeof var1) => void) &
                typeof SortUtils.method_1167
        )(method_4202, var2, var1);
        QuickChatManager.#field_5290 = var1;
        QuickChatManager.#field_5291 = 0;
    }

    // 858 obf: bootstrap.bfj._bxl
    static method_2155(arg0: unknown, arg1: unknown[], arg2: unknown): unknown {
        if (arg0 === QuickChatDynamicCommand.field_1864 || arg0 === QuickChatDynamicCommand.field_1871 || arg0 === QuickChatDynamicCommand.field_1872 || arg0 === QuickChatDynamicCommand.field_1876) {
            const var1 = QuickChatManager.#field_5289.getConfigType(Js5ConfigGroup_.ENUMTYPE.groupId, arg1[0]);
            if (var1 === null) {
                return null;
            }
            return (var1 as typeof var1 & { method_2525: (arg0: unknown) => null | undefined }).method_2525(arg2);
        }
        if (arg0 === QuickChatDynamicCommand.field_1868 || arg0 === QuickChatDynamicCommand.field_1875) {
            const var2 = QuickChatManager.#field_5289.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, arg2);
            if (var2 === null) {
                return null;
            }
            return (var2 as typeof var2 & { getName: () => null | undefined }).getName();
        }
        return undefined;
    }
}

// 858 obf: bootstrap.bfj.c
const method_4202 = (arg0: { localeCompare: (arg0: unknown) => unknown }, arg1: unknown) => {
    return arg0.localeCompare(arg1);
};
