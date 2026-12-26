import { SortUtils } from '../../core/utils/SortUtils';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatDynamicCommand } from '../../game/shared/framework/chat/QuickChatDynamicCommand';

// 822 obf: bootstrap.byb.e
// 822 obf: bootstrap.byb
export class QuickChatManager {
    // 822 obf: bootstrap.byb.b
    static #field_6889: {
        // 822 obf: bootstrap._vbz
        method_3919: () => {
            method_4010: () => number;
            method_2454: () => number;
            method_4011: (arg0: number) => { field_3849: unknown; text: string };
            method_3738: () => number;
        };

        // 822 obf: bootstrap._eqe
        method_1505: (arg0: number, arg1: unknown) => { method_2510: (arg0: unknown) => unknown } | { getName: () => unknown };
    };

    // 822 obf: bootstrap.byb.c
    static #field_6890: number[] | undefined;

    // 822 obf: bootstrap.byb.a
    static #field_6891 = 0;

    private constructor() {}

    // 822 obf: bootstrap.byb._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._vbz
        method_3919: () => {
            method_4010: () => number;
            method_2454: () => number;
            method_4011: (arg0: number) => { field_3849: unknown; text: string };
            method_3738: () => number;
        };

        // 822 obf: bootstrap._eqe
        method_1505: (arg0: number, arg1: unknown) => { method_2510: (arg0: unknown) => unknown } | { getName: () => unknown };
    }): void {
        QuickChatManager.#field_6889 = arg0;
    }

    // 822 obf: bootstrap.byb._vga
    static method_3923(): number {
        if (QuickChatManager.#field_6890 === undefined) {
            return -1;
        }
        if (QuickChatManager.#field_6891 >= QuickChatManager.#field_6890.length) {
            return -1;
        }
        return QuickChatManager.#field_6890[QuickChatManager.#field_6891++];
    }

    // 822 obf: bootstrap.byb._vgc
    static method_3924(): void {
        QuickChatManager.#field_6891 = 0;
    }

    // 822 obf: bootstrap.byb._vge
    static method_3922(): number {
        if (QuickChatManager.#field_6890 === undefined) {
            return -1;
        }
        return QuickChatManager.#field_6890.length;
    }

    // 822 obf: bootstrap.byb._vgg
    static method_3921(arg0: string, arg1: unknown): undefined {
        arg0 = arg0.toLowerCase();
        const var1: number[] = [];
        const var2: string[] = [];
        const var3 = QuickChatManager.#field_6889.method_3919();
        const var4 = arg1 ? var3.method_4010() : var3.method_2454();
        const var5 = arg1 ? var3.method_2454() : 0;
        const var6 = var5 + var4;
        for (let var7 = var5; var7 < var6; var7++) {
            const var8 = var3.method_4011(var7);
            if (!var8.field_3849) {
                continue;
            }
            if (var8.text.toLowerCase().indexOf(arg0) === -1) {
                continue;
            }
            if (var1.length >= 50) {
                QuickChatManager.#field_6890 = undefined;
                QuickChatManager.#field_6891 = 0;
                return;
            }
            let var9 = var7;
            if (arg1) {
                var9 = var7 - var5 + var3.method_3738();
            }
            var1.push(var9);
            var2.push(var8.text);
        }
        (
            SortUtils.method_1066 as ((arg0: typeof method_5329, arg1: typeof var2, arg2: typeof var1) => void) &
                typeof SortUtils.method_1066
        )(method_5329, var2, var1);
        QuickChatManager.#field_6890 = var1;
        QuickChatManager.#field_6891 = 0;
    }

    // 822 obf: bootstrap.byb._bwp
    static method_3731(arg0: unknown, arg1: unknown[], arg2: unknown): unknown {
        if (arg0 === QuickChatDynamicCommand.field_3829 || arg0 === QuickChatDynamicCommand.field_3836 || arg0 === QuickChatDynamicCommand.field_3837 || arg0 === QuickChatDynamicCommand.field_3841) {
            const var1 = QuickChatManager.#field_6889.method_1505(Js5ConfigGroup_.field_622.field_614, arg1[0]);
            if (var1 === null) {
                return null;
            }
            return (var1 as typeof var1 & { method_2510: (arg0: unknown) => null | undefined }).method_2510(arg2);
        }
        if (arg0 === QuickChatDynamicCommand.field_3833 || arg0 === QuickChatDynamicCommand.field_3840) {
            const var2 = QuickChatManager.#field_6889.method_1505(Js5ConfigGroup_.field_624.field_614, arg2);
            if (var2 === null) {
                return null;
            }
            return (var2 as typeof var2 & { getName: () => null | undefined }).getName();
        }
        return undefined;
    }
}

// 822 obf: bootstrap.byb.d
const method_5329 = (arg0: { localeCompare: (arg0: unknown) => unknown }, arg1: unknown) => {
    return arg0.localeCompare(arg1);
};
