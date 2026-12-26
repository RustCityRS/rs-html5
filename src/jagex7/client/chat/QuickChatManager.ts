import { SortUtils } from '../../core/utils/SortUtils';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatDynamicCommand } from '../../game/shared/framework/chat/QuickChatDynamicCommand';

// 831 obf: bootstrap.bew.d
// 831 obf: bootstrap.bew
export class QuickChatManager {
    // 831 obf: bootstrap.bew.e
    static #field_6656: {
        // 831 obf: bootstrap._vme
        method_3799: () => {
            method_1986: () => number;
            method_1985: () => number;
            method_2498: (arg0: number) => { field_2963: unknown; text: string };
            method_1984: () => number;
        };

        // 831 obf: bootstrap._equ
        method_1483: (arg0: number, arg1: unknown) => { method_3619: (arg0: unknown) => unknown } | { getName: () => unknown };
    };

    // 831 obf: bootstrap.bew.b
    static #field_6657: number[] | undefined;

    // 831 obf: bootstrap.bew.a
    static #field_6658 = 0;

    private constructor() {}

    // 831 obf: bootstrap.bew._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._vme
        method_3799: () => {
            method_1986: () => number;
            method_1985: () => number;
            method_2498: (arg0: number) => { field_2963: unknown; text: string };
            method_1984: () => number;
        };

        // 831 obf: bootstrap._equ
        method_1483: (arg0: number, arg1: unknown) => { method_3619: (arg0: unknown) => unknown } | { getName: () => unknown };
    }): void {
        QuickChatManager.#field_6656 = arg0;
    }

    // 831 obf: bootstrap.bew._vqg
    static method_3800(): number {
        if (QuickChatManager.#field_6657 === undefined) {
            return -1;
        }
        if (QuickChatManager.#field_6658 >= QuickChatManager.#field_6657.length) {
            return -1;
        }
        return QuickChatManager.#field_6657[QuickChatManager.#field_6658++];
    }

    // 831 obf: bootstrap.bew._vqi
    static method_3801(): void {
        QuickChatManager.#field_6658 = 0;
    }

    // 831 obf: bootstrap.bew._vqk
    static method_3802(): number {
        if (QuickChatManager.#field_6657 === undefined) {
            return -1;
        }
        return QuickChatManager.#field_6657.length;
    }

    // 831 obf: bootstrap.bew._vql
    static method_3803(arg0: string, arg1: unknown): undefined {
        arg0 = arg0.toLowerCase();
        const var1: number[] = [];
        const var2: string[] = [];
        const var3 = QuickChatManager.#field_6656.method_3799();
        const var4 = arg1 ? var3.method_1986() : var3.method_1985();
        const var5 = arg1 ? var3.method_1985() : 0;
        const var6 = var5 + var4;
        for (let var7 = var5; var7 < var6; var7++) {
            const var8 = var3.method_2498(var7);
            if (!var8.field_2963) {
                continue;
            }
            if (var8.text.toLowerCase().indexOf(arg0) === -1) {
                continue;
            }
            if (var1.length >= 50) {
                QuickChatManager.#field_6657 = undefined;
                QuickChatManager.#field_6658 = 0;
                return;
            }
            let var9 = var7;
            if (arg1) {
                var9 = var7 - var5 + var3.method_1984();
            }
            var1.push(var9);
            var2.push(var8.text);
        }
        (SortUtils.method_105 as ((arg0: typeof method_5065, arg1: typeof var2, arg2: typeof var1) => void) & typeof SortUtils.method_105)(
            method_5065,
            var2,
            var1
        );
        QuickChatManager.#field_6657 = var1;
        QuickChatManager.#field_6658 = 0;
    }

    // 831 obf: bootstrap.bew._bxh
    static method_2489(arg0: unknown, arg1: unknown[], arg2: unknown): unknown {
        if (arg0 === QuickChatDynamicCommand.field_2943 || arg0 === QuickChatDynamicCommand.field_2950 || arg0 === QuickChatDynamicCommand.field_2951 || arg0 === QuickChatDynamicCommand.field_2955) {
            const var1 = QuickChatManager.#field_6656.method_1483(Js5ConfigGroup_.field_1275.field_1267, arg1[0]);
            if (var1 === null) {
                return null;
            }
            return (var1 as typeof var1 & { method_3619: (arg0: unknown) => null | undefined }).method_3619(arg2);
        }
        if (arg0 === QuickChatDynamicCommand.field_2947 || arg0 === QuickChatDynamicCommand.field_2954) {
            const var2 = QuickChatManager.#field_6656.method_1483(Js5ConfigGroup_.field_1277.field_1267, arg2);
            if (var2 === null) {
                return null;
            }
            return (var2 as typeof var2 & { getName: () => null | undefined }).getName();
        }
        return undefined;
    }
}

// 831 obf: bootstrap.bew.c
const method_5065 = (arg0: { localeCompare: (arg0: unknown) => unknown }, arg1: unknown) => {
    return arg0.localeCompare(arg1);
};
