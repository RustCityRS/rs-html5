import type { MiniMenuEntry } from './MiniMenuEntry';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { MiniMenuAction } from './MiniMenuAction';

// 831 obf: bootstrap.bxn.a
let field_6142: {
    // 831 obf: bootstrap._cpq
    interfaceManager: {
        method_1807: () => { method_1917: (arg0: unknown, arg1: unknown) => { method_2268: unknown } };
        method_2360: () => void;
        method_2942: (arg0: { method_2268: () => unknown }, arg1: string) => void;
        method_2312: () => unknown;
        method_2313: (arg0: unknown) => void;
        method_2314: () => void;
        method_2943: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
        method_2359: () => unknown;
        method_2944: () => unknown;
        method_2945: () => unknown;
        method_2946: () => unknown;
    };
    // 831 obf: bootstrap._on
    field_2256: { method_2947: (arg0: HookRequest) => void };
    // 831 obf: bootstrap._cms
    field_3318: {
        method_2754: () => { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void };
    };
};

// 831 obf: bootstrap.bxn.b
// 831 obf: bootstrap.bxn
export class MiniMenuInterfaceActions {
    private constructor() {}

    // 831 obf: bootstrap.bxn._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cpq
        interfaceManager: {
            method_1807: () => { method_1917: (arg0: unknown, arg1: unknown) => { method_2268: unknown } };
            method_2360: () => void;
            method_2942: (arg0: { method_2268: () => unknown }, arg1: string) => void;
            method_2312: () => unknown;
            method_2313: (arg0: unknown) => void;
            method_2314: () => void;
            method_2943: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
            method_2359: () => unknown;
            method_2944: () => unknown;
            method_2945: () => unknown;
            method_2946: () => unknown;
        };
        // 831 obf: bootstrap._on
        field_2256: { method_2947: (arg0: HookRequest) => void };
        // 831 obf: bootstrap._cms
        field_3318: {
            method_2754: () => { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void };
        };
    }): void {
        field_6142 = arg0;
    }
}

// 831 obf: bootstrap.brn._cea._bcq
MiniMenuAction.field_337.execute = (arg0?: unknown): void => {};

// 831 obf: bootstrap.brn._nlm._bcq
MiniMenuAction.field_317.execute = (arg0) => {
    const var1 = field_6142.interfaceManager;
    const var2 = arg0.method_2948();
    const var3 = arg0.method_2949();
    const var4 = var1.method_1807().method_1917(var3, var2);
    if (var4 === null) {
        return;
    }
    var1.method_2360();
    var1.method_2942(var4 as { method_2268: () => unknown }, (var4.method_2268 as () => string)() + '<col=ffffff>');
};

// 831 obf: bootstrap.brn._nlo._bcq
MiniMenuAction.field_318.execute = (arg0): void => {
    const var1 = field_6142.interfaceManager;
    if (var1.method_2312() === null) {
        const var2 = arg0.method_2948();
        const var3 = arg0.method_2949();
        const var4 = var1.method_1807().method_1917(var3, var2);
        var1.method_2313(var4);
        var1.method_2314();
    }
};
// 831 obf: bootstrap.brn._nme._bcq
MiniMenuAction.field_329.execute = MiniMenuAction.field_338.execute = (arg0): void => {
    const var1 = arg0.method_2950();
    const var2 = arg0.method_2951();
    const var3 = arg0.method_2948();
    const var4 = arg0.method_2949();
    const var5 = field_6142.interfaceManager;
    const var6 = var5.method_1807().method_1917(var4, var3);
    var5.method_2943(var6, var4, var3, var1, var2);
};

// 831 obf: bootstrap.brn._nmf._bcq
MiniMenuAction.field_330.execute = (arg0) => {
    const var1 = field_6142.interfaceManager;
    if (!var1.method_2359()) {
        return;
    }
    const var2 = arg0.method_2948();
    const var3 = arg0.method_2949();
    const var4 = var1.method_1807().method_1917(var3, var2);
    if (var4 === null) {
        return;
    }
    const var5 = (var4 as typeof var4 & { method_2290: () => unknown }).method_2290();
    if (var5 !== undefined && (var5 as typeof var5 & { method_2191: () => unknown }).method_2191() !== null) {
        const var6 = var1.method_1807().method_1917(var1.method_2944(), var1.method_2945());
        if (var6 !== null) {
            const var7 = HookRequest(
                (var5 as typeof var5 & { method_2191: () => unknown }).method_2191(),
                (var4 as typeof var4 & { method_2233: () => number }).method_2233(),
                var4,
                var6
            );
            field_6142.field_2256.method_2947(var7);
        }
    }
    const var8 = field_6142.field_3318.method_2754();
    if (var8 === undefined) {
        return;
    }
    const var9 = var8.method_2384(ClientProt.field_330);
    (var9.packet as { method_265: (arg0: unknown) => void }).method_265(
        (var4 as typeof var4 & { method_2303: () => unknown }).method_2303()
    );
    (var9.packet as { method_264: (arg0: unknown) => void }).method_264(var1.method_2945());
    (var9.packet as { method_282: (arg0: unknown) => void }).method_282(var1.method_2944());
    (var9.packet as { method_212: (arg0: unknown) => void }).method_212(var1.method_2946());
    (var9.packet as { method_264: (arg0: unknown) => void }).method_264(var2);
    (var9.packet as { method_282: (arg0: unknown) => void }).method_282(var3);
    var8.method_2385(var9);
};
