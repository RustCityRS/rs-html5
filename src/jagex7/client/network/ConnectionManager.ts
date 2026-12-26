import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { AccountCreationManager } from '../login/AccountCreationManager';
import type { LoginManager } from '../login/LoginManager';
import type { Packet } from '../../bytepacking/Packet';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../game/runetek5/network/protocol/ServerProt';
import { class_70 } from '../../unidentified/class_70';
import { class_86 } from '../../unidentified/class_86';
import { class_111 } from '../../unidentified/class_111';
import { class_76 } from '../../unidentified/class_76';
import { class_83 } from '../../unidentified/class_83';
import { ClientState } from '../ClientState';
import { Audio } from './packethandlers/Audio';
import { Camera_ } from './packethandlers/Camera';
import { Chat } from './packethandlers/Chat';
import { ClientStatePackets } from './packethandlers/ClientStatePackets';
import { Cutscene } from './packethandlers/Cutscene';
import { Friends } from './packethandlers/Friends';
import { Hints } from './packethandlers/Hints';
import { Ignores } from './packethandlers/Ignores';
import { Interfaces } from './packethandlers/Interfaces';
import { Inventories } from './packethandlers/Inventories';
import { Lobby } from './packethandlers/Lobby';
import { PlayerInfo } from './packethandlers/PlayerInfo';
import { ServerReply } from './packethandlers/ServerReply';
import { Telemetry } from './packethandlers/Telemetry';
import { Variables } from './packethandlers/Variables';
import { WebPage } from './packethandlers/WebPage';
import { ZoneUpdate } from './packethandlers/ZoneUpdate';

// 855 obf: bootstrap.cy.d
let method_4934: (arg0: {
    // 855 obf: bootstrap._dwh
    method_2807: () => void;

    // 855 obf: bootstrap._dwf
    method_3618: () => { field_1435: { handler: (arg0: unknown, arg1: unknown) => unknown }; field_1436: unknown };

    // 855 obf: bootstrap._dvn
    method_3131: () => Packet;
}) => void;

// 855 obf: bootstrap.cy.j
let field_6329: {
    // 855 obf: bootstrap._cjx
    getMainState: () => number;
    // 855 obf: bootstrap._clm
    field_3537: typeof AccountCreationManager;
    // 855 obf: bootstrap._cie
    field_3329: typeof LoginManager;

    // 855 obf: bootstrap._cjz
    method_3122: (arg0: number) => void;
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._coa
    field_3352: typeof ClientDebugOverlay;
    // 855 obf: bootstrap._om
    field_1584: typeof ScriptRunner;
};
// 855 obf: bootstrap.cy.i
const field_6330 = new ServerConnection({
    // 855 obf: bootstrap.cy._dvs
    field_3662: ServerProt
});

// 855 obf: bootstrap.cy.o
let field_6331 = 0;
// 855 obf: bootstrap.cy.k
let field_6332 = false;

// 855 obf: bootstrap.cy.b
const field_6333 = new ServerConnection({
    // 855 obf: bootstrap.cy._dvs
    field_3662: ServerProt
});

// 855 obf: bootstrap.cy.g
// 855 obf: bootstrap.cy
export class ConnectionManager {
    // 855 obf: bootstrap.cy.c
    static #field_6335 = 0;

    // 855 obf: bootstrap.cy.e
    static readonly #method_4935 = () => {
        if (field_6330.method_2383()) {
            return field_6330;
        } else if (field_6333.method_2383()) {
            return field_6333;
        } else {
            return undefined;
        }
    };

    private constructor() {}

    // 855 obf: bootstrap.cy._iet
    static method_1155(): ServerConnection {
        return field_6330;
    }

    // 855 obf: bootstrap.cy._iev
    static method_3650(): void {
        field_6330.method_3619();
    }

    // 855 obf: bootstrap.cy._iex
    static method_3625(): boolean {
        return field_6332;
    }

    // 855 obf: bootstrap.cy._iey
    static method_3626(): void {
        field_6332 = false;
    }

    // 855 obf: bootstrap.cy._iez
    static method_3123(): ServerConnection {
        return field_6333;
    }

    // 855 obf: bootstrap.cy._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cjx
        getMainState: () => number;
        // 855 obf: bootstrap._clm
        field_3537: typeof AccountCreationManager;
        // 855 obf: bootstrap._cie
        field_3329: typeof LoginManager;

        // 855 obf: bootstrap._cjz
        method_3122: (arg0: number) => void;
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._coa
        field_3352: typeof ClientDebugOverlay;
        // 855 obf: bootstrap._om
        field_1584: typeof ScriptRunner;
    }): void {
        field_6329 = arg0;
        {
            (class_70.method_1 as ((arg0: typeof field_6329) => void) & typeof class_70.method_1)(field_6329);
            Audio.method_1(field_6329);
            (Camera_.method_1 as ((arg0: typeof field_6329) => void) & typeof Camera_.method_1)(field_6329);
            (Cutscene.method_1 as ((arg0: typeof field_6329) => void) & typeof Cutscene.method_1)(field_6329);
            (class_76.method_1 as ((arg0: typeof field_6329) => void) & typeof class_76.method_1)(field_6329);
            (class_111.method_1 as ((arg0: typeof field_6329) => void) & typeof class_111.method_1)(field_6329);
            (Hints.method_1 as ((arg0: typeof field_6329) => void) & typeof Hints.method_1)(field_6329);
            (Interfaces.method_1 as ((arg0: typeof field_6329) => void) & typeof Interfaces.method_1)(field_6329);
            (class_83.method_1 as ((arg0: typeof field_6329) => void) & typeof class_83.method_1)(field_6329);
            (ZoneUpdate.method_1 as ((arg0: typeof field_6329) => void) & typeof ZoneUpdate.method_1)(field_6329);
        }
        (Chat.method_1 as ((arg0: typeof field_6329) => void) & typeof Chat.method_1)(field_6329);
        (ClientStatePackets.method_1 as ((arg0: typeof field_6329) => void) & typeof ClientStatePackets.method_1)(field_6329);
        (Friends.method_1 as ((arg0: typeof field_6329) => void) & typeof Friends.method_1)(field_6329);
        (Ignores.method_1 as ((arg0: typeof field_6329) => void) & typeof Ignores.method_1)(field_6329);
        (Inventories.method_1 as ((arg0: typeof field_6329) => void) & typeof Inventories.method_1)(field_6329);
        (Lobby.method_1 as ((arg0: typeof field_6329) => void) & typeof Lobby.method_1)(field_6329);
        (class_86.method_1 as ((arg0: typeof field_6329) => void) & typeof class_86.method_1)(field_6329);
        (PlayerInfo.method_1 as ((arg0: typeof field_6329) => void) & typeof PlayerInfo.method_1)(field_6329);
        (ServerReply.method_1 as ((arg0: typeof field_6329) => void) & typeof ServerReply.method_1)(field_6329);
        Telemetry.method_1(field_6329);
        (Variables.method_1 as ((arg0: typeof field_6329) => void) & typeof Variables.method_1)(field_6329);
        (WebPage.method_1 as ((arg0: typeof field_6329) => void) & typeof WebPage.method_1)(field_6329);
    }

    // 855 obf: bootstrap.cy._cag
    static changeMainState(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            field_6333.method_3124();
            field_6330.method_3124();
        } else if (arg1 === ClientState.field_785) {
            field_6330.method_3124();
        } else if (arg1 === ClientState.field_787) {
            field_6333.method_3124();
            if (arg0 !== ClientState.field_788) {
                field_6332 = true;
            }
        }
    }

    // 855 obf: bootstrap.cy._rw
    static method_124(arg0?: unknown): void {
        const var1 = field_6329.getMainState();
        if (var1 === ClientState.field_785 || (var1 === ClientState.field_786 && field_6329.field_3537.method_2383())) {
            if (field_6333.method_2383()) {
                (method_4934 as ((arg0: typeof field_6333) => void) & typeof method_4934)(field_6333);
                ConnectionManager.#field_6335++;
                if (ConnectionManager.#field_6335 > 50) {
                    const var2: unknown = field_6333.method_1157(ClientProt.field_1434);
                    field_6333.method_1156(
                        var2 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_3120: (arg0: number) => void;
                            method_3119: () => unknown;
                            method_942: () => void;
                        }
                    );
                    ConnectionManager.#field_6335 = 0;
                }
                field_6333.method_3127();
            } else if (!field_6329.field_3329.method_3121()) {
                field_6329.method_3122(ClientState.LOGINSCREEN);
            }
        } else if (var1 === ClientState.field_787) {
            if (field_6330.method_2383()) {
                (method_4934 as ((arg0: typeof field_6330) => void) & typeof method_4934)(field_6330);
                field_6331++;
                if (field_6331 > 50) {
                    const var3: unknown = field_6330.method_1157(ClientProt.field_1434);
                    field_6330.method_1156(
                        var3 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_3120: (arg0: number) => void;
                            method_3119: () => unknown;
                            method_942: () => void;
                        }
                    );
                    field_6331 = 0;
                }
                field_6330.method_3127();
            } else {
                field_6330.method_3124();
                field_6329.method_3122(ClientState.field_788);
            }
        }

        if (field_6329.field_1322.method_2287() % 50 === 0) {
            const var4 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('lobbyactivity');
            const var5 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('worldactivity');
            if ((var4 !== null && var5 !== null) || (field_6329.field_3352 !== undefined && field_6329.field_3352.method_3302())) {
                let var6 = 'Disconnected';
                if (field_6333.method_2383()) {
                    var6 = 'Sent: ' + Math.floor(field_6333.method_3616() / 1024) + 'KB ';
                    var6 += 'Rec: ' + Math.floor(field_6333.method_3617() / 1024) + 'KB';
                }
                let var7 = 'Disconnected';
                if (field_6330.method_2383()) {
                    var7 = 'Sent: ' + Math.floor(field_6330.method_3616() / 1024) + 'KB ';
                    var7 += 'Rec: ' + Math.floor(field_6330.method_3617() / 1024) + 'KB';
                }
                if (var4 !== null) {
                    (var4 as typeof var4 & { textContent: string }).textContent = var6;
                }
                if (var5 !== null) {
                    (var5 as typeof var5 & { textContent: string }).textContent = var7;
                }
                if (field_6329.field_3352.method_3302()) {
                    field_6329.field_3352.setLobbyActivity(var6);
                    field_6329.field_3352.setWorldActivity(var7);
                }
            }
        }
    }

    // 855 obf: bootstrap.cy._ifb
    static readonly method_1256: () => undefined = ConnectionManager.#method_4935 as () => undefined;
}

// 855 obf: bootstrap.cy.d
method_4934 = (arg0) => {
    if (field_6329.field_1584.method_3303() > 0) {
        return;
    }
    try {
        for (let var1 = 0; var1 < 100; var1++) {
            if (!method_4936(arg0)) {
                break;
            }
        }
    } catch ($ex) {
        arg0.method_2807();
        throw $ex;
    }
};

// 855 obf: bootstrap.cy.n
const method_4936 = (arg0: {
    // 855 obf: bootstrap._dwh
    method_2807: () => void;

    // 855 obf: bootstrap._dwf
    method_3618: () => { field_1435: { handler: (arg0: unknown, arg1: unknown) => unknown }; field_1436: unknown };

    // 855 obf: bootstrap._dvn
    method_3131: () => Packet;
}) => {
    const var1 = arg0.method_3618();
    if (var1 === null) {
        return false;
    }
    if (var1.field_1435.handler !== undefined) {
        if (var1.field_1435.handler(arg0.method_3131(), var1.field_1436)) {
            return false;
        } else {
            arg0.method_2807();
            return true;
        }
    } else {
        arg0.method_2807();
        return true;
    }
};
