import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { MiniMenuEntry } from './MiniMenuEntry';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { MiniMenuAction } from './MiniMenuAction';

// 858 obf: bootstrap.ud.a
let field_4660: {
    // 858 obf: bootstrap._cpt
    interfaceManager: {
        method_1925: () => { method_1606: (arg0: unknown, arg1: unknown) => { method_1518: unknown } };
        method_1794: () => void;
        method_1795: (arg0: { method_1518: () => unknown }, arg1: string) => void;
        method_1683: () => unknown;
        method_1684: (arg0: unknown) => void;
        resumePauseButton: () => void;
        method_1811: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
        method_2213: () => unknown;
        method_2459: () => unknown;
        method_2460: () => unknown;
        method_2461: () => number;
    };
    // 858 obf: bootstrap._of
    scriptRunner: { method_2440: (arg0: HookRequest) => void };
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () => ServerConnection | undefined;
    };
};

// 858 obf: bootstrap.ud.b
// 858 obf: bootstrap.ud
export class MiniMenuInterfaceActions {
    private constructor() {}

    // 858 obf: bootstrap.ud._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cpt
        interfaceManager: {
            method_1925: () => { method_1606: (arg0: unknown, arg1: unknown) => { method_1518: unknown } };
            method_1794: () => void;
            method_1795: (arg0: { method_1518: () => unknown }, arg1: string) => void;
            method_1683: () => unknown;
            method_1684: (arg0: unknown) => void;
            resumePauseButton: () => void;
            method_1811: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
            method_2213: () => unknown;
            method_2459: () => unknown;
            method_2460: () => unknown;
            method_2461: () => number;
        };
        // 858 obf: bootstrap._of
        scriptRunner: { method_2440: (arg0: HookRequest) => void };
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getConnection: () => ServerConnection | undefined;
        };
    }): void {
        field_4660 = arg0;
    }
}

// 858 obf: bootstrap.pq._ced._bcc
MiniMenuAction.CANCEL.execute = (arg0?: unknown): void => {};

// 858 obf: bootstrap.pq._nka._bcc
MiniMenuAction.TGT_BUTTON.execute = (arg0) => {
    const var1 = field_4660.interfaceManager;
    const var2 = arg0.method_2539();
    const var3 = arg0.method_2543();
    const var4 = var1.method_1925().method_1606(var3, var2);
    if (var4 === null) {
        return;
    }
    var1.method_1794();
    var1.method_1795(var4 as { method_1518: () => unknown }, (var4.method_1518 as () => string)() + '<col=ffffff>');
};

// 858 obf: bootstrap.pq._nkc._bcc
MiniMenuAction.PAUSE_BUTTON.execute = (arg0): void => {
    const var1 = field_4660.interfaceManager;
    if (var1.method_1683() === null) {
        const var2 = arg0.method_2539();
        const var3 = arg0.method_2543();
        const var4 = var1.method_1925().method_1606(var3, var2);
        var1.method_1684(var4);
        var1.resumePauseButton();
    }
};
// 858 obf: bootstrap.pq._nkr._bcc
MiniMenuAction.IF_BUTTONX1.execute = MiniMenuAction.IF_BUTTONX2.execute = (arg0): void => {
    const var1 = arg0.method_2540();
    const var2 = arg0.method_2566();
    const var3 = arg0.method_2539();
    const var4 = arg0.method_2543();
    const var5 = field_4660.interfaceManager;
    const var6 = var5.method_1925().method_1606(var4, var3);
    var5.method_1811(var6, var4, var3, var1, var2);
};

// 858 obf: bootstrap.pq._nks._bcc
MiniMenuAction.IF_BUTTONT.execute = (arg0) => {
    const var1 = field_4660.interfaceManager;
    if (!var1.method_2213()) {
        return;
    }
    const var2 = arg0.method_2539();
    const var3 = arg0.method_2543();
    const var4 = var1.method_1925().method_1606(var3, var2);
    if (var4 === null) {
        return;
    }
    const var5 = (var4 as typeof var4 & { getHooks: () => unknown }).getHooks();
    if (var5 !== undefined && (var5 as typeof var5 & { getOnOpt: () => unknown }).getOnOpt() !== null) {
        const var6 = var1.method_1925().method_1606(var1.method_2459(), var1.method_2460());
        if (var6 !== null) {
            const var7 = HookRequest(
                (var5 as typeof var5 & { getOnOpt: () => unknown }).getOnOpt(),
                (var4 as typeof var4 & { method_1499: () => number }).method_1499(),
                var4,
                var6
            );
            field_4660.scriptRunner.method_2440(var7);
        }
    }
    const var8 = field_4660.connectionManager.getConnection();
    if (var8 === undefined) {
        return;
    }
    const var9 = var8.createGameMessage(ClientProt.IF_BUTTONT);
    (var9.packet as { p2_alt1: (arg0: unknown) => void }).p2_alt1(var1.method_2460());
    (var9.packet as { p2_alt1: (arg0: unknown) => void }).p2_alt1((var4 as typeof var4 & { method_1550: () => unknown }).method_1550());
    (var9.packet as { p4_alt2: (arg0: unknown) => void }).p4_alt2(var1.method_2459());
    var9.packet.p4(var3);
    var9.packet.p2_alt1(var2);
    var9.packet.p2(var1.method_2461());
    var8.sendClientMessage(var9);
};
