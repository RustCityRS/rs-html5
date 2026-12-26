import { SortUtils } from '../../core/utils/SortUtils';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatDynamicCommand } from '../../game/shared/framework/chat/QuickChatDynamicCommand';

// 780 obf: bootstrap.ex.e
// 780 obf: bootstrap.ex
export class QuickChatManager {
    // 780 obf: bootstrap.ex.d
    static #field_6680: {
        // 780 obf: bootstrap._uaa
        method_2260: () => {
            method_1820: () => number;
            method_1806: () => number;
            method_1858: (arg0: number) => { field_2356: unknown; text: string };
            method_1819: () => number;
        };

        // 780 obf: bootstrap._elu
        method_1446: (arg0: number, arg1: unknown) => { method_2091: (arg0: unknown) => unknown } | { getName: () => unknown };
    };

    // 780 obf: bootstrap.ex.b
    static #field_6681: number[] | undefined;

    // 780 obf: bootstrap.ex.a
    static #field_6682 = 0;

    private constructor() {}

    // 780 obf: bootstrap.ex._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._uaa
        method_2260: () => {
            method_1820: () => number;
            method_1806: () => number;
            method_1858: (arg0: number) => { field_2356: unknown; text: string };
            method_1819: () => number;
        };

        // 780 obf: bootstrap._elu
        method_1446: (arg0: number, arg1: unknown) => { method_2091: (arg0: unknown) => unknown } | { getName: () => unknown };
    }): void {
        QuickChatManager.#field_6680 = arg0;
    }

    // 780 obf: bootstrap.ex._udo
    static method_3173(): number {
        if (QuickChatManager.#field_6681 === undefined) {
            return -1;
        }
        if (QuickChatManager.#field_6682 >= QuickChatManager.#field_6681.length) {
            return -1;
        }
        return QuickChatManager.#field_6681[QuickChatManager.#field_6682++];
    }

    // 780 obf: bootstrap.ex._udq
    static method_3174(): void {
        QuickChatManager.#field_6682 = 0;
    }

    // 780 obf: bootstrap.ex._uds
    static method_3172(): number {
        if (QuickChatManager.#field_6681 === undefined) {
            return -1;
        }
        return QuickChatManager.#field_6681.length;
    }

    // 780 obf: bootstrap.ex._udt
    static method_3171(arg0: string, arg1: unknown): undefined {
        arg0 = arg0.toLowerCase();
        const var1: number[] = [];
        const var2: string[] = [];
        const var3 = QuickChatManager.#field_6680.method_2260();
        const var4 = arg1 ? var3.method_1820() : var3.method_1806();
        const var5 = arg1 ? var3.method_1806() : 0;
        const var6 = var5 + var4;
        for (let var7 = var5; var7 < var6; var7++) {
            const var8 = var3.method_1858(var7);
            if (!var8.field_2356) {
                continue;
            }
            if (var8.text.toLowerCase().indexOf(arg0) === -1) {
                continue;
            }
            if (var1.length >= 50) {
                QuickChatManager.#field_6681 = undefined;
                QuickChatManager.#field_6682 = 0;
                return;
            }
            let var9 = var7;
            if (arg1) {
                var9 = var7 - var5 + var3.method_1819();
            }
            var1.push(var9);
            var2.push(var8.text);
        }
        (
            SortUtils.method_3210 as ((arg0: typeof method_5136, arg1: typeof var2, arg2: typeof var1) => void) &
                typeof SortUtils.method_3210
        )(method_5136, var2, var1);
        QuickChatManager.#field_6681 = var1;
        QuickChatManager.#field_6682 = 0;
    }

    // 780 obf: bootstrap.ex._bwk
    static method_1849(arg0: unknown, arg1: unknown[], arg2: unknown): unknown {
        if (arg0 === QuickChatDynamicCommand.field_2336 || arg0 === QuickChatDynamicCommand.field_2343 || arg0 === QuickChatDynamicCommand.field_2344 || arg0 === QuickChatDynamicCommand.field_2348) {
            const var1 = QuickChatManager.#field_6680.method_1446(Js5ConfigGroup_.field_335.field_327, arg1[0]);
            if (var1 === null) {
                return null;
            }
            return (var1 as typeof var1 & { method_2091: (arg0: unknown) => null | undefined }).method_2091(arg2);
        }
        if (arg0 === QuickChatDynamicCommand.field_2340 || arg0 === QuickChatDynamicCommand.field_2347) {
            const var2 = QuickChatManager.#field_6680.method_1446(Js5ConfigGroup_.field_337.field_327, arg2);
            if (var2 === null) {
                return null;
            }
            return (var2 as typeof var2 & { getName: () => null | undefined }).getName();
        }
        return undefined;
    }
}

// 780 obf: bootstrap.ex.c
const method_5136 = (arg0: { localeCompare: (arg0: unknown) => unknown }, arg1: unknown) => {
    return arg0.localeCompare(arg1);
};
