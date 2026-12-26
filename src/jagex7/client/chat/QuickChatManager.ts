import { SortUtils } from '../../core/utils/SortUtils';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatDynamicCommand } from '../../game/shared/framework/chat/QuickChatDynamicCommand';

// 789 obf: bootstrap.bro.e
// 789 obf: bootstrap.bro
export class QuickChatManager {
    // 789 obf: bootstrap.bro.a
    static #field_6292: {
        // 789 obf: bootstrap._umn
        method_3670: () => {
            method_3606: () => number;
            method_2435: () => number;
            method_3671: (arg0: number) => { field_3950: unknown; text: string };
            method_3605: () => number;
        };

        // 789 obf: bootstrap._enp
        method_1493: (arg0: number, arg1: unknown) => { method_3218: (arg0: unknown) => unknown } | { getName: () => unknown };
    };

    // 789 obf: bootstrap.bro.c
    static #field_6293: number[] | undefined;

    // 789 obf: bootstrap.bro.b
    static #field_6294 = 0;

    private constructor() {}

    // 789 obf: bootstrap.bro._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._umn
        method_3670: () => {
            method_3606: () => number;
            method_2435: () => number;
            method_3671: (arg0: number) => { field_3950: unknown; text: string };
            method_3605: () => number;
        };

        // 789 obf: bootstrap._enp
        method_1493: (arg0: number, arg1: unknown) => { method_3218: (arg0: unknown) => unknown } | { getName: () => unknown };
    }): void {
        QuickChatManager.#field_6292 = arg0;
    }

    // 789 obf: bootstrap.bro._uqq
    static method_3672(): number {
        if (QuickChatManager.#field_6293 === undefined) {
            return -1;
        }
        if (QuickChatManager.#field_6294 >= QuickChatManager.#field_6293.length) {
            return -1;
        }
        return QuickChatManager.#field_6293[QuickChatManager.#field_6294++];
    }

    // 789 obf: bootstrap.bro._uqr
    static method_3673(): void {
        QuickChatManager.#field_6294 = 0;
    }

    // 789 obf: bootstrap.bro._uqs
    static method_3674(): number {
        if (QuickChatManager.#field_6293 === undefined) {
            return -1;
        }
        return QuickChatManager.#field_6293.length;
    }

    // 789 obf: bootstrap.bro._uqt
    static method_3675(arg0: string, arg1: unknown): undefined {
        arg0 = arg0.toLowerCase();
        const var1: number[] = [];
        const var2: string[] = [];
        const var3 = QuickChatManager.#field_6292.method_3670();
        const var4 = arg1 ? var3.method_3606() : var3.method_2435();
        const var5 = arg1 ? var3.method_2435() : 0;
        const var6 = var5 + var4;
        for (let var7 = var5; var7 < var6; var7++) {
            const var8 = var3.method_3671(var7);
            if (!var8.field_3950) {
                continue;
            }
            if (var8.text.toLowerCase().indexOf(arg0) === -1) {
                continue;
            }
            if (var1.length >= 50) {
                QuickChatManager.#field_6293 = undefined;
                QuickChatManager.#field_6294 = 0;
                return;
            }
            let var9 = var7;
            if (arg1) {
                var9 = var7 - var5 + var3.method_3605();
            }
            var1.push(var9);
            var2.push(var8.text);
        }
        (
            SortUtils.method_3573 as ((arg0: typeof method_4994, arg1: typeof var2, arg2: typeof var1) => void) &
                typeof SortUtils.method_3573
        )(method_4994, var2, var1);
        QuickChatManager.#field_6293 = var1;
        QuickChatManager.#field_6294 = 0;
    }

    // 789 obf: bootstrap.bro._bwr
    static method_3676(arg0: unknown, arg1: unknown[], arg2: unknown): unknown {
        if (arg0 === QuickChatDynamicCommand.field_3836 || arg0 === QuickChatDynamicCommand.field_3843 || arg0 === QuickChatDynamicCommand.field_3844 || arg0 === QuickChatDynamicCommand.field_3848) {
            const var1 = QuickChatManager.#field_6292.method_1493(Js5ConfigGroup_.field_488.field_480, arg1[0]);
            if (var1 === null) {
                return null;
            }
            return (var1 as typeof var1 & { method_3218: (arg0: unknown) => null | undefined }).method_3218(arg2);
        }
        if (arg0 === QuickChatDynamicCommand.field_3840 || arg0 === QuickChatDynamicCommand.field_3847) {
            const var2 = QuickChatManager.#field_6292.method_1493(Js5ConfigGroup_.field_490.field_480, arg2);
            if (var2 === null) {
                return null;
            }
            return (var2 as typeof var2 & { getName: () => null | undefined }).getName();
        }
        return undefined;
    }
}

// 789 obf: bootstrap.bro.d
const method_4994 = (arg0: { localeCompare: (arg0: unknown) => unknown }, arg1: unknown) => {
    return arg0.localeCompare(arg1);
};
