import { SortUtils } from '../../core/utils/SortUtils';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatDynamicCommand } from '../../game/shared/framework/chat/QuickChatDynamicCommand';

// 854 obf: bootstrap.byy.d
// 854 obf: bootstrap.byy
export class QuickChatManager {
    // 854 obf: bootstrap.byy.e
    static #field_7065: {
        // 854 obf: bootstrap._vou
        method_3702: () => {
            method_3748: () => number;
            method_2069: () => number;
            method_3749: (arg0: number) => { field_3882: unknown; text: string };
            method_3747: () => number;
        };

        // 854 obf: bootstrap._eog
        method_1522: (arg0: number, arg1: unknown) => { method_3584: (arg0: unknown) => unknown } | { getName: () => unknown };
    };

    // 854 obf: bootstrap.byy.b
    static #field_7066: number[] | undefined;

    // 854 obf: bootstrap.byy.a
    static #field_7067 = 0;

    private constructor() {}

    // 854 obf: bootstrap.byy._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._vou
        method_3702: () => {
            method_3748: () => number;
            method_2069: () => number;
            method_3749: (arg0: number) => { field_3882: unknown; text: string };
            method_3747: () => number;
        };

        // 854 obf: bootstrap._eog
        method_1522: (arg0: number, arg1: unknown) => { method_3584: (arg0: unknown) => unknown } | { getName: () => unknown };
    }): void {
        QuickChatManager.#field_7065 = arg0;
    }

    // 854 obf: bootstrap.byy._vtd
    static method_3706(): number {
        if (QuickChatManager.#field_7066 === undefined) {
            return -1;
        }
        if (QuickChatManager.#field_7067 >= QuickChatManager.#field_7066.length) {
            return -1;
        }
        return QuickChatManager.#field_7066[QuickChatManager.#field_7067++];
    }

    // 854 obf: bootstrap.byy._vtf
    static method_3707(): void {
        QuickChatManager.#field_7067 = 0;
    }

    // 854 obf: bootstrap.byy._vth
    static method_3705(): number {
        if (QuickChatManager.#field_7066 === undefined) {
            return -1;
        }
        return QuickChatManager.#field_7066.length;
    }

    // 854 obf: bootstrap.byy._vti
    static method_3704(arg0: string, arg1: unknown): undefined {
        arg0 = arg0.toLowerCase();
        const var1: number[] = [];
        const var2: string[] = [];
        const var3 = QuickChatManager.#field_7065.method_3702();
        const var4 = arg1 ? var3.method_3748() : var3.method_2069();
        const var5 = arg1 ? var3.method_2069() : 0;
        const var6 = var5 + var4;
        for (let var7 = var5; var7 < var6; var7++) {
            const var8 = var3.method_3749(var7);
            if (!var8.field_3882) {
                continue;
            }
            if (var8.text.toLowerCase().indexOf(arg0) === -1) {
                continue;
            }
            if (var1.length >= 50) {
                QuickChatManager.#field_7066 = undefined;
                QuickChatManager.#field_7067 = 0;
                return;
            }
            let var9 = var7;
            if (arg1) {
                var9 = var7 - var5 + var3.method_3747();
            }
            var1.push(var9);
            var2.push(var8.text);
        }
        (
            SortUtils.method_1715 as ((arg0: typeof method_5413, arg1: typeof var2, arg2: typeof var1) => void) &
                typeof SortUtils.method_1715
        )(method_5413, var2, var1);
        QuickChatManager.#field_7066 = var1;
        QuickChatManager.#field_7067 = 0;
    }

    // 854 obf: bootstrap.byy._bwp
    static method_3745(arg0: unknown, arg1: unknown[], arg2: unknown): unknown {
        if (arg0 === QuickChatDynamicCommand.field_3565 || arg0 === QuickChatDynamicCommand.field_3572 || arg0 === QuickChatDynamicCommand.field_3573 || arg0 === QuickChatDynamicCommand.field_3577) {
            const var1 = QuickChatManager.#field_7065.method_1522(Js5ConfigGroup_.field_595.field_587, arg1[0]);
            if (var1 === null) {
                return null;
            }
            return (var1 as typeof var1 & { method_3584: (arg0: unknown) => null | undefined }).method_3584(arg2);
        }
        if (arg0 === QuickChatDynamicCommand.field_3569 || arg0 === QuickChatDynamicCommand.field_3576) {
            const var2 = QuickChatManager.#field_7065.method_1522(Js5ConfigGroup_.field_597.field_587, arg2);
            if (var2 === null) {
                return null;
            }
            return (var2 as typeof var2 & { getName: () => null | undefined }).getName();
        }
        return undefined;
    }
}

// 854 obf: bootstrap.byy.c
const method_5413 = (arg0: { localeCompare: (arg0: unknown) => unknown }, arg1: unknown) => {
    return arg0.localeCompare(arg1);
};
