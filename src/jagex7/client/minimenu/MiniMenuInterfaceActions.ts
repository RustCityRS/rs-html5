import type { MiniMenuEntry } from './MiniMenuEntry';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { MiniMenuAction } from './MiniMenuAction';

// 783 obf: bootstrap.gj.a
let field_5702: {
    // 783 obf: bootstrap._ckj
    field_1694: {
        method_2435: () => { method_2523: (arg0: unknown, arg1: unknown) => { method_236: unknown } };
        method_2747: () => void;
        method_2748: (arg0: { method_236: () => unknown }, arg1: string) => void;
        method_2524: () => unknown;
        method_2525: (arg0: unknown) => void;
        method_2526: () => void;
        method_2749: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
        method_2601: () => unknown;
        method_2600: () => unknown;
        method_2598: () => unknown;
        method_2599: () => unknown;
    };
    // 783 obf: bootstrap._of
    field_2840: { method_2750: (arg0: HookRequest) => void };
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2620: () => { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void };
    };
};

// 783 obf: bootstrap.gj.b
// 783 obf: bootstrap.gj
export class MiniMenuInterfaceActions {
    private constructor() {}

    // 783 obf: bootstrap.gj._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ckj
        field_1694: {
            method_2435: () => { method_2523: (arg0: unknown, arg1: unknown) => { method_236: unknown } };
            method_2747: () => void;
            method_2748: (arg0: { method_236: () => unknown }, arg1: string) => void;
            method_2524: () => unknown;
            method_2525: (arg0: unknown) => void;
            method_2526: () => void;
            method_2749: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
            method_2601: () => unknown;
            method_2600: () => unknown;
            method_2598: () => unknown;
            method_2599: () => unknown;
        };
        // 783 obf: bootstrap._of
        field_2840: { method_2750: (arg0: HookRequest) => void };
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2620: () => { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void };
        };
    }): void {
        field_5702 = arg0;
    }
}

// 783 obf: bootstrap.bgl._cco._bbq
(MiniMenuAction.field_1883 as { id: number } & { execute: (arg0?: unknown) => void }).execute = (arg0?: unknown): void => {};

// 783 obf: bootstrap.bgl._mqh._bbq
(
    MiniMenuAction.field_2770 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0) => {
    const var1 = field_5702.field_1694;
    const var2 = arg0.method_2604();
    const var3 = arg0.method_2609();
    const var4 = var1.method_2435().method_2523(var3, var2);
    if (var4 === null) {
        return;
    }
    var1.method_2747();
    var1.method_2748(var4 as { method_236: () => unknown }, (var4.method_236 as () => string)() + '<col=ffffff>');
};

// 783 obf: bootstrap.bgl._mqj._bbq
(
    MiniMenuAction.field_2771 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    const var1 = field_5702.field_1694;
    if (var1.method_2524() === null) {
        const var2 = arg0.method_2604();
        const var3 = arg0.method_2609();
        const var4 = var1.method_2435().method_2523(var3, var2);
        var1.method_2525(var4);
        var1.method_2526();
    }
};
// 783 obf: bootstrap.bgl._mqx._bbq
(
    MiniMenuAction.field_2782 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (
    MiniMenuAction.field_2788 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    const var1 = arg0.method_2605();
    const var2 = arg0.method_2751();
    const var3 = arg0.method_2604();
    const var4 = arg0.method_2609();
    const var5 = field_5702.field_1694;
    const var6 = var5.method_2435().method_2523(var4, var3);
    var5.method_2749(var6, var4, var3, var1, var2);
};

// 783 obf: bootstrap.bgl._mqy._bbq
(
    MiniMenuAction.field_2383 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0) => {
    const var1 = field_5702.field_1694;
    if (!var1.method_2601()) {
        return;
    }
    const var2 = arg0.method_2604();
    const var3 = arg0.method_2609();
    const var4 = var1.method_2435().method_2523(var3, var2);
    if (var4 === null) {
        return;
    }
    const var5 = (var4 as typeof var4 & { method_258: () => unknown }).method_258();
    if (var5 !== undefined && (var5 as typeof var5 & { method_125: () => unknown }).method_125() !== null) {
        const var6 = var1.method_2435().method_2523(var1.method_2600(), var1.method_2598());
        if (var6 !== null) {
            const var7 = new HookRequest(
                (var5 as typeof var5 & { method_125: () => unknown }).method_125(),
                (var4 as typeof var4 & { method_198: () => number }).method_198(),
                var4,
                var6
            );
            field_5702.field_2840.method_2750(var7);
        }
    }
    const var8 = field_5702.field_2649.method_2620();
    if (var8 === undefined) {
        return;
    }
    const var9 = var8.method_2172(ClientProt.field_2383);
    (var9.packet as { method_456: (arg0: unknown) => void }).method_456(var1.method_2599());
    (var9.packet as { method_456: (arg0: unknown) => void }).method_456((var4 as typeof var4 & { method_270: () => unknown }).method_270());
    (var9.packet as { method_506: (arg0: unknown) => void }).method_506(var1.method_2598());
    (var9.packet as { method_524: (arg0: unknown) => void }).method_524(var3);
    (var9.packet as { method_458: (arg0: unknown) => void }).method_458(var1.method_2600());
    (var9.packet as { method_504: (arg0: unknown) => void }).method_504(var2);
    var8.method_2173(var9);
};
