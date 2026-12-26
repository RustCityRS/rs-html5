import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { AccountCreationManager } from '../login/AccountCreationManager';
import type { LoginManager } from '../login/LoginManager';
import type { Packet } from '../../bytepacking/Packet';
import type { Client } from '../../../Client';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../game/runetek5/network/protocol/ServerProt';
import { ClientState } from '../ClientState';
import { Animations } from './packethandlers/Animations';
import { Audio_ } from './packethandlers/Audio';
import { Camera__ } from './packethandlers/Camera';
import { Chat_ } from './packethandlers/Chat';
import { ClientStatePackets } from './packethandlers/ClientStatePackets';
import { Cutscene } from './packethandlers/Cutscene';
import { Debug_ } from './packethandlers/Debug';
import { Environment } from './packethandlers/Environment';
import { Friends_ } from './packethandlers/Friends';
import { Hints } from './packethandlers/Hints';
import { Ignores } from './packethandlers/Ignores';
import { Interfaces } from './packethandlers/Interfaces';
import { Inventories_ } from './packethandlers/Inventories';
import { Lobby } from './packethandlers/Lobby';
import { Misc } from './packethandlers/Misc';
import { NPCInfo } from './packethandlers/NPCInfo';
import { PlayerInfo } from './packethandlers/PlayerInfo';
import { ServerReply } from './packethandlers/ServerReply';
import { Telemetry_ } from './packethandlers/Telemetry';
import { Variables } from './packethandlers/Variables';
import { WebPage } from './packethandlers/WebPage';
import { ZoneUpdate } from './packethandlers/ZoneUpdate';

// 858 obf: bootstrap.rd.g
let method_4086: (arg0: {
    // 858 obf: bootstrap._dww
    method_2684: () => void;

    // 858 obf: bootstrap._dwv
    method_2780: () => { protID: { handler: (arg0: unknown, arg1: unknown) => unknown }; protSize: unknown };

    // 858 obf: bootstrap._dwg
    method_2007: () => Packet;
}) => void;

// 858 obf: bootstrap.rd.a
let field_4983: {
    // 858 obf: bootstrap._cli
    getMainState: () => number;
    // 858 obf: bootstrap._cmw
    accountCreationManager: typeof AccountCreationManager;
    // 858 obf: bootstrap._cju
    loginManager$0: typeof LoginManager;

    // 858 obf: bootstrap._clj
    setMainState: (arg0: number) => void;
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._cpk
    debugOverlay: typeof ClientDebugOverlay;
    // 858 obf: bootstrap._of
    scriptRunner: typeof ScriptRunner;
};
// 858 obf: bootstrap.rd.i
const field_4984 = new ServerConnection({
    // 858 obf: bootstrap.rd._dwk
    field_2325: ServerProt
});

// 858 obf: bootstrap.rd.o
let field_4985 = 0;
// 858 obf: bootstrap.rd.b
let field_4986 = false;

// 858 obf: bootstrap.rd.c
const field_4987 = new ServerConnection({
    // 858 obf: bootstrap.rd._dwk
    field_2325: ServerProt
});
// 858 obf: bootstrap.rd.h
// 858 obf: bootstrap.rd
export class ConnectionManager {
    private constructor() {}

    // 858 obf: bootstrap.rd._iel
    static getWorldConnection(): ServerConnection {
        return field_4984;
    }

    // 858 obf: bootstrap.rd._ien
    static method_2744(): void {
        field_4984.method_2781();
    }

    // 858 obf: bootstrap.rd._iep
    static isReceivePlayerAbsolutePositions(): boolean {
        return field_4986;
    }

    // 858 obf: bootstrap.rd._ier
    static markReceivedPlayerAbsolutePositions(): void {
        field_4986 = false;
    }

    // 858 obf: bootstrap.rd._iet
    static getLobbyConnection(): ServerConnection {
        return field_4987;
    }

    // 858 obf: bootstrap.rd._bf
    static method_7: (arg0: typeof Client) => void;

    // 858 obf: bootstrap.rd._cbq
    static changeMainState: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.rd._rv
    static mainLogic: (arg0?: unknown) => void;

    // 858 obf: bootstrap.rd._ieu
    static getConnection: typeof method_4087;
}
// 858 obf: bootstrap.rd.e
let field_4989 = 0;

// 858 obf: bootstrap.rd._bf
ConnectionManager.method_7 = (arg0: {
    // 858 obf: bootstrap._cli
    getMainState: () => number;
    // 858 obf: bootstrap._cmw
    accountCreationManager: typeof AccountCreationManager;
    // 858 obf: bootstrap._cju
    loginManager$0: typeof LoginManager;

    // 858 obf: bootstrap._clj
    setMainState: (arg0: number) => void;
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._cpk
    debugOverlay: typeof ClientDebugOverlay;
    // 858 obf: bootstrap._of
    scriptRunner: typeof ScriptRunner;
}): void => {
    field_4983 = arg0;
    {
        (Animations.method_7 as ((arg0: typeof field_4983) => void) & typeof Animations.method_7)(field_4983);
        Audio_.method_7(field_4983);
        (Camera__.method_7 as ((arg0: typeof field_4983) => void) & typeof Camera__.method_7)(field_4983);
        (Cutscene.method_7 as ((arg0: typeof field_4983) => void) & typeof Cutscene.method_7)(field_4983);
        (Debug_.method_7 as ((arg0: typeof field_4983) => void) & typeof Debug_.method_7)(field_4983);
        (Environment.method_7 as ((arg0: typeof field_4983) => void) & typeof Environment.method_7)(field_4983);
        (Hints.method_7 as ((arg0: typeof field_4983) => void) & typeof Hints.method_7)(field_4983);
        (Interfaces.method_7 as ((arg0: typeof field_4983) => void) & typeof Interfaces.method_7)(field_4983);
        (NPCInfo.method_7 as ((arg0: typeof field_4983) => void) & typeof NPCInfo.method_7)(field_4983);
        (ZoneUpdate.method_7 as ((arg0: typeof field_4983) => void) & typeof ZoneUpdate.method_7)(field_4983);
    }
    (Chat_.method_7 as ((arg0: typeof field_4983) => void) & typeof Chat_.method_7)(field_4983);
    (ClientStatePackets.method_7 as ((arg0: typeof field_4983) => void) & typeof ClientStatePackets.method_7)(field_4983);
    (Friends_.method_7 as ((arg0: typeof field_4983) => void) & typeof Friends_.method_7)(field_4983);
    (Ignores.method_7 as ((arg0: typeof field_4983) => void) & typeof Ignores.method_7)(field_4983);
    (Inventories_.method_7 as ((arg0: typeof field_4983) => void) & typeof Inventories_.method_7)(field_4983);
    (Lobby.method_7 as ((arg0: typeof field_4983) => void) & typeof Lobby.method_7)(field_4983);
    (Misc.method_7 as ((arg0: typeof field_4983) => void) & typeof Misc.method_7)(field_4983);
    (PlayerInfo.method_7 as ((arg0: typeof field_4983) => void) & typeof PlayerInfo.method_7)(field_4983);
    (ServerReply.method_7 as ((arg0: typeof field_4983) => void) & typeof ServerReply.method_7)(field_4983);
    Telemetry_.method_7(field_4983);
    (Variables.method_7 as ((arg0: typeof field_4983) => void) & typeof Variables.method_7)(field_4983);
    (WebPage.method_7 as ((arg0: typeof field_4983) => void) & typeof WebPage.method_7)(field_4983);
};

// 858 obf: bootstrap.rd._cbq
ConnectionManager.changeMainState = (arg0: number, arg1: number): void => {
    if (arg1 === ClientState.LOGINSCREEN) {
        field_4987.method_2002();
        field_4984.method_2002();
    } else if (arg1 === ClientState.LOBBY) {
        field_4984.method_2002();
    } else if (arg1 === ClientState.GAME) {
        field_4987.method_2002();
        if (arg0 !== ClientState.field_1585) {
            field_4986 = true;
        }
    }
};

// 858 obf: bootstrap.rd._rv
ConnectionManager.mainLogic = (arg0?: unknown): void => {
    const var1 = field_4983.getMainState();
    if (var1 === ClientState.LOBBY || (var1 === ClientState.ACCOUNT_CREATION && field_4983.accountCreationManager.isConnected())) {
        if (field_4987.isConnected()) {
            (method_4086 as ((arg0: typeof field_4987) => void) & typeof method_4086)(field_4987);
            field_4989++;
            if (field_4989 > 50) {
                const var2: unknown = field_4987.createGameMessage(ClientProt.NO_TIMEOUT);
                field_4987.sendClientMessage(
                    var2 as {
                        packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                        method_1431: (arg0: number) => void;
                        method_1430: () => unknown;
                        recycle: () => void;
                    }
                );
                field_4989 = 0;
            }
            field_4987.flush();
        } else if (!field_4983.loginManager$0.isLoginInProgress()) {
            field_4983.setMainState(ClientState.LOGINSCREEN);
        }
    } else if (var1 === ClientState.GAME) {
        if (field_4984.isConnected()) {
            (method_4086 as ((arg0: typeof field_4984) => void) & typeof method_4086)(field_4984);
            field_4985++;
            if (field_4985 > 50) {
                const var3: unknown = field_4984.createGameMessage(ClientProt.NO_TIMEOUT);
                field_4984.sendClientMessage(
                    var3 as {
                        packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                        method_1431: (arg0: number) => void;
                        method_1430: () => unknown;
                        recycle: () => void;
                    }
                );
                field_4985 = 0;
            }
            field_4984.flush();
        } else {
            field_4984.method_2002();
            field_4983.setMainState(ClientState.field_1585);
        }
    }

    if (field_4983.field_1434.method_1634() % 50 === 0) {
        const var4 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('lobbyactivity');
        const var5 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('worldactivity');
        if ((var4 !== null && var5 !== null) || (field_4983.debugOverlay !== undefined && field_4983.debugOverlay.method_2438())) {
            let var6 = 'Disconnected';
            if (field_4987.isConnected()) {
                var6 = 'Sent: ' + Math.floor(field_4987.getSentBytes() / 1024) + 'KB ';
                var6 += 'Rec: ' + Math.floor(field_4987.getReceivedBytes() / 1024) + 'KB';
            }
            let var7 = 'Disconnected';
            if (field_4984.isConnected()) {
                var7 = 'Sent: ' + Math.floor(field_4984.getSentBytes() / 1024) + 'KB ';
                var7 += 'Rec: ' + Math.floor(field_4984.getReceivedBytes() / 1024) + 'KB';
            }
            if (var4 !== null) {
                (var4 as typeof var4 & { textContent: string }).textContent = var6;
            }
            if (var5 !== null) {
                (var5 as typeof var5 & { textContent: string }).textContent = var7;
            }
            if (field_4983.debugOverlay.method_2438()) {
                field_4983.debugOverlay.setLobbyActivity(var6);
                field_4983.debugOverlay.setWorldActivity(var7);
            }
        }
    }
};

// 858 obf: bootstrap.rd.k
const method_4087 = () => {
    if (field_4984.isConnected()) {
        return field_4984;
    } else if (field_4987.isConnected()) {
        return field_4987;
    } else {
        return undefined;
    }
};
// 858 obf: bootstrap.rd._ieu
ConnectionManager.getConnection = method_4087;

// 858 obf: bootstrap.rd.g
method_4086 = (arg0) => {
    if (field_4983.scriptRunner.method_2439() > 0) {
        return;
    }
    try {
        for (let var1 = 0; var1 < 100; var1++) {
            if (!method_4088(arg0)) {
                break;
            }
        }
    } catch ($ex) {
        arg0.method_2684();
        throw $ex;
    }
};

// 858 obf: bootstrap.rd.m
const method_4088 = (arg0: {
    // 858 obf: bootstrap._dww
    method_2684: () => void;

    // 858 obf: bootstrap._dwv
    method_2780: () => { protID: { handler: (arg0: unknown, arg1: unknown) => unknown }; protSize: unknown };

    // 858 obf: bootstrap._dwg
    method_2007: () => Packet;
}) => {
    const var1 = arg0.method_2780();
    if (var1 === null) {
        return false;
    }
    if (var1.protID.handler !== undefined) {
        if (var1.protID.handler(arg0.method_2007(), var1.protSize)) {
            return false;
        } else {
            arg0.method_2684();
            return true;
        }
    } else {
        arg0.method_2684();
        return true;
    }
};
