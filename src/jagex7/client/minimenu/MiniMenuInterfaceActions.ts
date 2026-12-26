import type { MiniMenuEntry } from './MiniMenuEntry';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { MiniMenuAction } from './MiniMenuAction';

// 854 obf: bootstrap.brj.a
let field_6534: {
    // 854 obf: bootstrap._cpi
    interfaceManager: {
        method_3192: () => { method_2520: (arg0: unknown, arg1: unknown) => { method_2658: unknown } };
        method_2780: () => void;
        method_3157: (arg0: { method_2658: () => unknown }, arg1: string) => void;
        method_2735: () => unknown;
        method_2736: (arg0: unknown) => void;
        method_2737: () => void;
        method_3175: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
        method_2779: () => unknown;
        method_3261: () => unknown;
        method_3260: () => unknown;
        method_3259: () => unknown;
    };
    // 854 obf: bootstrap._om
    field_3123: { method_3458: (arg0: HookRequest) => void };
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () => { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void };
    };
};

// 854 obf: bootstrap.brj.b
// 854 obf: bootstrap.brj
export class MiniMenuInterfaceActions {
    private constructor() {}

    // 854 obf: bootstrap.brj._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cpi
        interfaceManager: {
            method_3192: () => { method_2520: (arg0: unknown, arg1: unknown) => { method_2658: unknown } };
            method_2780: () => void;
            method_3157: (arg0: { method_2658: () => unknown }, arg1: string) => void;
            method_2735: () => unknown;
            method_2736: (arg0: unknown) => void;
            method_2737: () => void;
            method_3175: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
            method_2779: () => unknown;
            method_3261: () => unknown;
            method_3260: () => unknown;
            method_3259: () => unknown;
        };
        // 854 obf: bootstrap._om
        field_3123: { method_3458: (arg0: HookRequest) => void };
        // 854 obf: bootstrap._cmn
        field_3052: {
            getConnection: () => { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void };
        };
    }): void {
        field_6534 = arg0;
    }
}

// 854 obf: bootstrap.yj._cdi._bcb
MiniMenuAction.field_2016.execute = (arg0?: unknown): void => {};

// 854 obf: bootstrap.yj._nkp._bcb
MiniMenuAction.field_2749.execute = (arg0) => {
    const var1 = field_6534.interfaceManager;
    const var2 = arg0.method_3264();
    const var3 = arg0.method_3269();
    const var4 = var1.method_3192().method_2520(var3, var2);
    if (var4 === null) {
        return;
    }
    var1.method_2780();
    var1.method_3157(var4 as { method_2658: () => unknown }, (var4.method_2658 as () => string)() + '<col=ffffff>');
};

// 854 obf: bootstrap.yj._nkr._bcb
MiniMenuAction.field_2750.execute = (arg0): void => {
    const var1 = field_6534.interfaceManager;
    if (var1.method_2735() === null) {
        const var2 = arg0.method_3264();
        const var3 = arg0.method_3269();
        const var4 = var1.method_3192().method_2520(var3, var2);
        var1.method_2736(var4);
        var1.method_2737();
    }
};
// 854 obf: bootstrap.yj._nlf._bcb
MiniMenuAction.field_2761.execute = MiniMenuAction.field_2769.execute = (arg0): void => {
    const var1 = arg0.method_3265();
    const var2 = arg0.method_3668();
    const var3 = arg0.method_3264();
    const var4 = arg0.method_3269();
    const var5 = field_6534.interfaceManager;
    const var6 = var5.method_3192().method_2520(var4, var3);
    var5.method_3175(var6, var4, var3, var1, var2);
};

// 854 obf: bootstrap.yj._nlh._bcb
MiniMenuAction.field_2762.execute = (arg0) => {
    const var1 = field_6534.interfaceManager;
    if (!var1.method_2779()) {
        return;
    }
    const var2 = arg0.method_3264();
    const var3 = arg0.method_3269();
    const var4 = var1.method_3192().method_2520(var3, var2);
    if (var4 === null) {
        return;
    }
    const var5 = (var4 as typeof var4 & { method_2680: () => unknown }).method_2680();
    if (var5 !== undefined && (var5 as typeof var5 & { method_2569: () => unknown }).method_2569() !== null) {
        const var6 = var1.method_3192().method_2520(var1.method_3261(), var1.method_3260());
        if (var6 !== null) {
            const var7 = HookRequest(
                (var5 as typeof var5 & { method_2569: () => unknown }).method_2569(),
                (var4 as typeof var4 & { method_2016: () => number }).method_2016(),
                var4,
                var6
            );
            field_6534.field_3123.method_3458(var7);
        }
    }
    const var8 = field_6534.field_3052.getConnection();
    if (var8 === undefined) {
        return;
    }
    const var9 = var8.method_2435(ClientProt.field_2762);
    (var9.packet as { method_197: (arg0: unknown) => void }).method_197(var2);
    (var9.packet as { method_198: (arg0: unknown) => void }).method_198(var1.method_3260());
    (var9.packet as { method_214: (arg0: unknown) => void }).method_214(var1.method_3261());
    (var9.packet as { method_215: (arg0: unknown) => void }).method_215(var3);
    (var9.packet as { method_197: (arg0: unknown) => void }).method_197(
        (var4 as typeof var4 & { method_2693: () => unknown }).method_2693()
    );
    (var9.packet as { method_198: (arg0: unknown) => void }).method_198(var1.method_3259());
    var8.method_2436(var9);
};
