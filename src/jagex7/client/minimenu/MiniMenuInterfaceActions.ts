import type { MiniMenuEntry } from './MiniMenuEntry';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { MiniMenuAction } from './MiniMenuAction';

// 789 obf: bootstrap.uy.a
let field_6062: {
    // 789 obf: bootstrap._coj
    interfaceManager: {
        method_1781: () => { method_2902: (arg0: unknown, arg1: unknown) => { method_2592: unknown } };
        method_3188: () => void;
        method_3189: (arg0: { method_2592: () => unknown }, arg1: string) => void;
        method_3190: () => unknown;
        method_3191: (arg0: unknown) => void;
        method_3192: () => void;
        method_3193: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
        method_2656: () => unknown;
        method_2796: () => unknown;
        method_2797: () => unknown;
        method_2795: () => unknown;
    };
    // 789 obf: bootstrap._oe
    field_1707: { method_3194: (arg0: HookRequest) => void };
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2081: () => { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void };
    };
};

// 789 obf: bootstrap.uy.b
// 789 obf: bootstrap.uy
export class MiniMenuInterfaceActions {
    private constructor() {}

    // 789 obf: bootstrap.uy._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._coj
        interfaceManager: {
            method_1781: () => { method_2902: (arg0: unknown, arg1: unknown) => { method_2592: unknown } };
            method_3188: () => void;
            method_3189: (arg0: { method_2592: () => unknown }, arg1: string) => void;
            method_3190: () => unknown;
            method_3191: (arg0: unknown) => void;
            method_3192: () => void;
            method_3193: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
            method_2656: () => unknown;
            method_2796: () => unknown;
            method_2797: () => unknown;
            method_2795: () => unknown;
        };
        // 789 obf: bootstrap._oe
        field_1707: { method_3194: (arg0: HookRequest) => void };
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2081: () => { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void };
        };
    }): void {
        field_6062 = arg0;
    }
}

// 789 obf: bootstrap.hf._cdh._bbn
(MiniMenuAction.field_2763 as { id: number } & { execute: (arg0?: unknown) => void }).execute = (arg0?: unknown): void => {};

// 789 obf: bootstrap.hf._myc._bbn
(
    MiniMenuAction.field_3208 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0) => {
    const var1 = field_6062.interfaceManager;
    const var2 = arg0.method_2799();
    const var3 = arg0.method_2804();
    const var4 = var1.method_1781().method_2902(var3, var2);
    if (var4 === null) {
        return;
    }
    var1.method_3188();
    var1.method_3189(var4 as { method_2592: () => unknown }, (var4.method_2592 as () => string)() + '<col=ffffff>');
};

// 789 obf: bootstrap.hf._myd._bbn
(
    MiniMenuAction.field_3209 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    const var1 = field_6062.interfaceManager;
    if (var1.method_3190() === null) {
        const var2 = arg0.method_2799();
        const var3 = arg0.method_2804();
        const var4 = var1.method_1781().method_2902(var3, var2);
        var1.method_3191(var4);
        var1.method_3192();
    }
};
// 789 obf: bootstrap.hf._myq._bbn
(
    MiniMenuAction.field_3220 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (
    MiniMenuAction.field_3226 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    const var1 = arg0.method_2800();
    const var2 = arg0.method_3195();
    const var3 = arg0.method_2799();
    const var4 = arg0.method_2804();
    const var5 = field_6062.interfaceManager;
    const var6 = var5.method_1781().method_2902(var4, var3);
    var5.method_3193(var6, var4, var3, var1, var2);
};

// 789 obf: bootstrap.hf._myr._bbn
(
    MiniMenuAction.field_2265 as { id: number; type: 1 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0) => {
    const var1 = field_6062.interfaceManager;
    if (!var1.method_2656()) {
        return;
    }
    const var2 = arg0.method_2799();
    const var3 = arg0.method_2804();
    const var4 = var1.method_1781().method_2902(var3, var2);
    if (var4 === null) {
        return;
    }
    const var5 = (var4 as typeof var4 & { method_2614: () => unknown }).method_2614();
    if (var5 !== undefined && (var5 as typeof var5 & { method_2504: () => unknown }).method_2504() !== null) {
        const var6 = var1.method_1781().method_2902(var1.method_2796(), var1.method_2797());
        if (var6 !== null) {
            const var7 = new HookRequest(
                (var5 as typeof var5 & { method_2504: () => unknown }).method_2504(),
                (var4 as typeof var4 & { method_2285: () => number }).method_2285(),
                var4,
                var6
            );
            field_6062.field_1707.method_3194(var7);
        }
    }
    const var8 = field_6062.field_2370.method_2081();
    if (var8 === undefined) {
        return;
    }
    const var9 = var8.method_2082(ClientProt.field_2265);
    (var9.packet as { method_186: (arg0: unknown) => void }).method_186(var2);
    (var9.packet as { method_328: (arg0: unknown) => void }).method_328(
        (var4 as typeof var4 & { method_2123: () => unknown }).method_2123()
    );
    (var9.packet as { method_329: (arg0: unknown) => void }).method_329(var1.method_2797());
    (var9.packet as { method_196: (arg0: unknown) => void }).method_196(var3);
    (var9.packet as { method_347: (arg0: unknown) => void }).method_347(var1.method_2796());
    (var9.packet as { method_186: (arg0: unknown) => void }).method_186(var1.method_2795());
    var8.method_2083(var9);
};
