import { SortUtils } from '../../core/utils/SortUtils';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatDynamicCommand } from '../../game/shared/framework/chat/QuickChatDynamicCommand';

// 855 obf: bootstrap.bss.d
// 855 obf: bootstrap.bss
export class QuickChatManager {
    // 855 obf: bootstrap.bss.e
    static #field_6804: {
        // 855 obf: bootstrap._vom
        method_3816: () => {
            method_3913: () => number;
            method_1357: () => number;
            method_3917: (arg0: number) => { field_3638: unknown; text: string };
            method_3576: () => number;
        };

        // 855 obf: bootstrap._enb
        method_1317: (arg0: number, arg1: unknown) => { method_3782: (arg0: unknown) => unknown } | { getName: () => unknown };
    };

    // 855 obf: bootstrap.bss.b
    static #field_6805: number[] | undefined;

    // 855 obf: bootstrap.bss.a
    static #field_6806 = 0;

    private constructor() {}

    // 855 obf: bootstrap.bss._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._vom
        method_3816: () => {
            method_3913: () => number;
            method_1357: () => number;
            method_3917: (arg0: number) => { field_3638: unknown; text: string };
            method_3576: () => number;
        };

        // 855 obf: bootstrap._enb
        method_1317: (arg0: number, arg1: unknown) => { method_3782: (arg0: unknown) => unknown } | { getName: () => unknown };
    }): void {
        QuickChatManager.#field_6804 = arg0;
    }

    // 855 obf: bootstrap.bss._vsn
    static method_3820(): number {
        if (QuickChatManager.#field_6805 === undefined) {
            return -1;
        }
        if (QuickChatManager.#field_6806 >= QuickChatManager.#field_6805.length) {
            return -1;
        }
        return QuickChatManager.#field_6805[QuickChatManager.#field_6806++];
    }

    // 855 obf: bootstrap.bss._vsp
    static method_3821(): void {
        QuickChatManager.#field_6806 = 0;
    }

    // 855 obf: bootstrap.bss._vsr
    static method_3819(): number {
        if (QuickChatManager.#field_6805 === undefined) {
            return -1;
        }
        return QuickChatManager.#field_6805.length;
    }

    // 855 obf: bootstrap.bss._vss
    static method_3818(arg0: string, arg1: unknown): undefined {
        arg0 = arg0.toLowerCase();
        const var1: number[] = [];
        const var2: string[] = [];
        const var3 = QuickChatManager.#field_6804.method_3816();
        const var4 = arg1 ? var3.method_3913() : var3.method_1357();
        const var5 = arg1 ? var3.method_1357() : 0;
        const var6 = var5 + var4;
        for (let var7 = var5; var7 < var6; var7++) {
            const var8 = var3.method_3917(var7);
            if (!var8.field_3638) {
                continue;
            }
            if (var8.text.toLowerCase().indexOf(arg0) === -1) {
                continue;
            }
            if (var1.length >= 50) {
                QuickChatManager.#field_6805 = undefined;
                QuickChatManager.#field_6806 = 0;
                return;
            }
            let var9 = var7;
            if (arg1) {
                var9 = var7 - var5 + var3.method_3576();
            }
            var1.push(var9);
            var2.push(var8.text);
        }
        (
            SortUtils.method_1912 as ((arg0: typeof method_5318, arg1: typeof var2, arg2: typeof var1) => void) &
                typeof SortUtils.method_1912
        )(method_5318, var2, var1);
        QuickChatManager.#field_6805 = var1;
        QuickChatManager.#field_6806 = 0;
    }

    // 855 obf: bootstrap.bss._bwh
    static method_3569(arg0: unknown, arg1: unknown[], arg2: unknown): unknown {
        if (arg0 === QuickChatDynamicCommand.field_3618 || arg0 === QuickChatDynamicCommand.field_3625 || arg0 === QuickChatDynamicCommand.field_3626 || arg0 === QuickChatDynamicCommand.field_3630) {
            const var1 = QuickChatManager.#field_6804.method_1317(Js5ConfigGroup_.field_338.field_330, arg1[0]);
            if (var1 === null) {
                return null;
            }
            return (var1 as typeof var1 & { method_3782: (arg0: unknown) => null | undefined }).method_3782(arg2);
        }
        if (arg0 === QuickChatDynamicCommand.field_3622 || arg0 === QuickChatDynamicCommand.field_3629) {
            const var2 = QuickChatManager.#field_6804.method_1317(Js5ConfigGroup_.field_340.field_330, arg2);
            if (var2 === null) {
                return null;
            }
            return (var2 as typeof var2 & { getName: () => null | undefined }).getName();
        }
        return undefined;
    }
}

// 855 obf: bootstrap.bss.c
const method_5318 = (arg0: { localeCompare: (arg0: unknown) => unknown }, arg1: unknown) => {
    return arg0.localeCompare(arg1);
};
