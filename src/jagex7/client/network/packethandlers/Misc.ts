import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { RS2ClientConsole } from '../../debug/RS2ClientConsole';
import type { MinimapOverlay } from '../../draw/MinimapOverlay';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { Packet } from '../../../bytepacking/Packet';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { InterfaceManager } from '../../interface/InterfaceManager';

// 858 obf: bootstrap.mk.a
let field_4846: {
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () => ServerConnection;
    };
    // 858 obf: bootstrap._cmp
    worldSwitcher: { decodeWorldList: (arg0: unknown, arg1: number) => void };
    // 858 obf: bootstrap._cox
    field_1995: typeof MinimapOverlay;
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
    // 858 obf: bootstrap._cny
    delayedStateChange: typeof DelayedStateChange;
    // 858 obf: bootstrap._cpg
    console: typeof RS2ClientConsole;
};

// 858 obf: bootstrap.mk.b
// 858 obf: bootstrap.mk
export class Misc {
    private constructor() {}

    // 858 obf: bootstrap.mk._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getConnection: () => ServerConnection;
        };
        // 858 obf: bootstrap._cmp
        worldSwitcher: { decodeWorldList: (arg0: unknown, arg1: number) => void };
        // 858 obf: bootstrap._cox
        field_1995: typeof MinimapOverlay;
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
        // 858 obf: bootstrap._cny
        delayedStateChange: typeof DelayedStateChange;
        // 858 obf: bootstrap._cpg
        console: typeof RS2ClientConsole;
    }): void {
        field_4846 = arg0;
    }
}

// 858 obf: bootstrap.bih._fnn._bec
ServerProt.SEND_PING.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.g4();
    const var3 = field_4846.connectionManager.getConnection();
    const var4 = var3.createGameMessage(ClientProt.SEND_PING_REPLY);
    var4.packet.p4_alt2(var1);
    var4.packet.p4_alt2(var2);
    (var4.packet as { p1_alt1: (arg0: number | undefined) => void }).p1_alt1(GameShell.getMeanFPS());
    var3.sendClientMessage(var4);
};

// 858 obf: bootstrap.bih._fod._bec
ServerProt.WORLDLIST_FETCH_REPLY.handler = (arg0, arg1: number): void => {
    field_4846.worldSwitcher.decodeWorldList(arg0, arg1 - 1);
};
{
    ServerProt.MINIMAP_TOGGLE.handler = (arg0, arg1): void => {
        const var1 = arg0.g1();
        field_4846.field_1995.method_2705(var1 % 3);
        if (var1 >= 3) {
            InterfaceManager.method_2452(false);
        } else {
            InterfaceManager.method_2452(true);
        }
    };

    ServerProt.SETDRAWORDER.handler = (arg0: Packet, arg1): void => {
        field_4846.mainLogicManager.method_2347(arg0.g1_alt2());
        field_4846.delayedStateChange.incrementVerifyID();
    };

    ServerProt.DO_CHEAT.handler = (arg0, arg1): void => {
        const var1 = arg0.gjstr();
        field_4846.console.executeCommand(var1, false, false);
    };

    ServerProt.SHOW_FACE_HERE.handler = (arg0: Packet, arg1): void => {
        const var1 = arg0.g1_alt1() === 1;
        field_4846.delayedStateChange.incrementVerifyID();
    };
}
