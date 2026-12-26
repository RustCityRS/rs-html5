import { SortUtils } from '../../core/utils/SortUtils';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatDynamicCommand } from '../../game/shared/framework/chat/QuickChatDynamicCommand';

// 783 obf: bootstrap.biv.e
// 783 obf: bootstrap.biv
export class QuickChatManager {
    // 783 obf: bootstrap.biv.b
    static #field_6645: {
        // 783 obf: bootstrap._ubm
        method_3486: () => {
            method_3728: () => number;
            method_1892: () => number;
            method_3754: (arg0: number) => { field_3886: unknown; text: string };
            method_3727: () => number;
        };

        // 783 obf: bootstrap._elb
        method_2019: (arg0: number, arg1: unknown) => { method_2557: (arg0: unknown) => unknown } | { getName: () => unknown };
    };

    // 783 obf: bootstrap.biv.c
    static #field_6646: number[] | undefined;

    // 783 obf: bootstrap.biv.a
    static #field_6647 = 0;

    private constructor() {}

    // 783 obf: bootstrap.biv._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ubm
        method_3486: () => {
            method_3728: () => number;
            method_1892: () => number;
            method_3754: (arg0: number) => { field_3886: unknown; text: string };
            method_3727: () => number;
        };

        // 783 obf: bootstrap._elb
        method_2019: (arg0: number, arg1: unknown) => { method_2557: (arg0: unknown) => unknown } | { getName: () => unknown };
    }): void {
        QuickChatManager.#field_6645 = arg0;
    }

    // 783 obf: bootstrap.biv._ues
    static method_3490(): number {
        if (QuickChatManager.#field_6646 === undefined) {
            return -1;
        }
        if (QuickChatManager.#field_6647 >= QuickChatManager.#field_6646.length) {
            return -1;
        }
        return QuickChatManager.#field_6646[QuickChatManager.#field_6647++];
    }

    // 783 obf: bootstrap.biv._uet
    static method_3491(): void {
        QuickChatManager.#field_6647 = 0;
    }

    // 783 obf: bootstrap.biv._ueu
    static method_3489(): number {
        if (QuickChatManager.#field_6646 === undefined) {
            return -1;
        }
        return QuickChatManager.#field_6646.length;
    }

    // 783 obf: bootstrap.biv._uew
    static method_3488(arg0: string, arg1: unknown): undefined {
        arg0 = arg0.toLowerCase();
        const var1: number[] = [];
        const var2: string[] = [];
        const var3 = QuickChatManager.#field_6645.method_3486();
        const var4 = arg1 ? var3.method_3728() : var3.method_1892();
        const var5 = arg1 ? var3.method_1892() : 0;
        const var6 = var5 + var4;
        for (let var7 = var5; var7 < var6; var7++) {
            const var8 = var3.method_3754(var7);
            if (!var8.field_3886) {
                continue;
            }
            if (var8.text.toLowerCase().indexOf(arg0) === -1) {
                continue;
            }
            if (var1.length >= 50) {
                QuickChatManager.#field_6646 = undefined;
                QuickChatManager.#field_6647 = 0;
                return;
            }
            let var9 = var7;
            if (arg1) {
                var9 = var7 - var5 + var3.method_3727();
            }
            var1.push(var9);
            var2.push(var8.text);
        }
        (
            SortUtils.method_3306 as ((arg0: typeof method_5132, arg1: typeof var2, arg2: typeof var1) => void) &
                typeof SortUtils.method_3306
        )(method_5132, var2, var1);
        QuickChatManager.#field_6646 = var1;
        QuickChatManager.#field_6647 = 0;
    }

    // 783 obf: bootstrap.biv._bwf
    static method_3752(arg0: unknown, arg1: unknown[], arg2: unknown): unknown {
        if (arg0 === QuickChatDynamicCommand.field_3866 || arg0 === QuickChatDynamicCommand.field_3873 || arg0 === QuickChatDynamicCommand.field_3874 || arg0 === QuickChatDynamicCommand.field_3878) {
            const var1 = QuickChatManager.#field_6645.method_2019(Js5ConfigGroup_.field_1124.field_634, arg1[0]);
            if (var1 === null) {
                return null;
            }
            return (var1 as typeof var1 & { method_2557: (arg0: unknown) => null | undefined }).method_2557(arg2);
        }
        if (arg0 === QuickChatDynamicCommand.field_3870 || arg0 === QuickChatDynamicCommand.field_3877) {
            const var2 = QuickChatManager.#field_6645.method_2019(Js5ConfigGroup_.field_1126.field_634, arg2);
            if (var2 === null) {
                return null;
            }
            return (var2 as typeof var2 & { getName: () => null | undefined }).getName();
        }
        return undefined;
    }
}

// 783 obf: bootstrap.biv.d
const method_5132 = (arg0: { localeCompare: (arg0: unknown) => unknown }, arg1: unknown) => {
    return arg0.localeCompare(arg1);
};
