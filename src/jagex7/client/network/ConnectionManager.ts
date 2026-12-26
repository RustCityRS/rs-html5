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
import { class_27 } from '../../unidentified/class_27';
import { class_64 } from '../../unidentified/class_64';
import { class_3 } from '../../unidentified/class_3';
import { class_99 } from '../../unidentified/class_99';
import { ClientState } from '../ClientState';
import { Audio_ } from './packethandlers/Audio';
import { Camera__ } from './packethandlers/Camera';
import { Chat } from './packethandlers/Chat';
import { ClientStatePackets } from './packethandlers/ClientStatePackets';
import { Cutscene } from './packethandlers/Cutscene';
import { Debug_ } from './packethandlers/Debug';
import { Friends_ } from './packethandlers/Friends';
import { Hints } from './packethandlers/Hints';
import { Ignores_ } from './packethandlers/Ignores';
import { Interfaces } from './packethandlers/Interfaces';
import { Inventories_ } from './packethandlers/Inventories';
import { Lobby } from './packethandlers/Lobby';
import { PlayerInfo } from './packethandlers/PlayerInfo';
import { ServerReply } from './packethandlers/ServerReply';
import { Telemetry_ } from './packethandlers/Telemetry';
import { Variables } from './packethandlers/Variables';
import { WebPage } from './packethandlers/WebPage';
import { ZoneUpdate } from './packethandlers/ZoneUpdate';

// 854 obf: bootstrap.bov.e
let method_5277: (arg0: {
    // 854 obf: bootstrap._dwy
    method_3291: () => void;

    // 854 obf: bootstrap._dww
    method_3473: () => { field_2390: { handler: (arg0: unknown, arg1: unknown) => unknown }; field_2391: unknown };

    // 854 obf: bootstrap._dwf
    method_3465: () => Packet;
}) => void;

// 854 obf: bootstrap.bov.i
let field_6786: {
    // 854 obf: bootstrap._ckn
    getMainState: () => number;
    // 854 obf: bootstrap._cmd
    field_3417: typeof AccountCreationManager;
    // 854 obf: bootstrap._civ
    field_3393: typeof LoginManager;

    // 854 obf: bootstrap._ckp
    method_2985: (arg0: number) => void;
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._coz
    field_3394: typeof ClientDebugOverlay;
    // 854 obf: bootstrap._om
    field_3123: typeof ScriptRunner;
};
// 854 obf: bootstrap.bov.h
const field_6787 = new ServerConnection({
    // 854 obf: bootstrap.bov._dwj
    field_3735: ServerProt
});

// 854 obf: bootstrap.bov.o
let field_6788 = 0;
// 854 obf: bootstrap.bov.a
let field_6789 = false;

// 854 obf: bootstrap.bov.c
const field_6790 = new ServerConnection({
    // 854 obf: bootstrap.bov._dwj
    field_3735: ServerProt
});

// 854 obf: bootstrap.bov.g
// 854 obf: bootstrap.bov
export class ConnectionManager {
    // 854 obf: bootstrap.bov.d
    static #field_6792 = 0;

    // 854 obf: bootstrap.bov.k
    static readonly #method_5278 = () => {
        if (field_6787.method_2917()) {
            return field_6787;
        } else if (field_6790.method_2917()) {
            return field_6790;
        } else {
            return undefined;
        }
    };

    private constructor() {}

    // 854 obf: bootstrap.bov._iel
    static getWorldConnection(): ServerConnection {
        return field_6787;
    }

    // 854 obf: bootstrap.bov._ien
    static method_2918(): void {
        field_6787.method_3475();
    }

    // 854 obf: bootstrap.bov._iep
    static method_3452(): boolean {
        return field_6789;
    }

    // 854 obf: bootstrap.bov._ier
    static method_3453(): void {
        field_6789 = false;
    }

    // 854 obf: bootstrap.bov._iet
    static getLobbyConnection(): ServerConnection {
        return field_6790;
    }

    // 854 obf: bootstrap.bov._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._ckn
        getMainState: () => number;
        // 854 obf: bootstrap._cmd
        field_3417: typeof AccountCreationManager;
        // 854 obf: bootstrap._civ
        field_3393: typeof LoginManager;

        // 854 obf: bootstrap._ckp
        method_2985: (arg0: number) => void;
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._coz
        field_3394: typeof ClientDebugOverlay;
        // 854 obf: bootstrap._om
        field_3123: typeof ScriptRunner;
    }): void {
        field_6786 = arg0;
        {
            (class_99.method_1 as ((arg0: typeof field_6786) => void) & typeof class_99.method_1)(field_6786);
            Audio_.method_1(field_6786);
            (Camera__.method_1 as ((arg0: typeof field_6786) => void) & typeof Camera__.method_1)(field_6786);
            (Cutscene.method_1 as ((arg0: typeof field_6786) => void) & typeof Cutscene.method_1)(field_6786);
            (Debug_.method_1 as ((arg0: typeof field_6786) => void) & typeof Debug_.method_1)(field_6786);
            (class_27.method_1 as ((arg0: typeof field_6786) => void) & typeof class_27.method_1)(field_6786);
            (Hints.method_1 as ((arg0: typeof field_6786) => void) & typeof Hints.method_1)(field_6786);
            (Interfaces.method_1 as ((arg0: typeof field_6786) => void) & typeof Interfaces.method_1)(field_6786);
            (class_64.method_1 as ((arg0: typeof field_6786) => void) & typeof class_64.method_1)(field_6786);
            (ZoneUpdate.method_1 as ((arg0: typeof field_6786) => void) & typeof ZoneUpdate.method_1)(field_6786);
        }
        (Chat.method_1 as ((arg0: typeof field_6786) => void) & typeof Chat.method_1)(field_6786);
        (ClientStatePackets.method_1 as ((arg0: typeof field_6786) => void) & typeof ClientStatePackets.method_1)(field_6786);
        (Friends_.method_1 as ((arg0: typeof field_6786) => void) & typeof Friends_.method_1)(field_6786);
        (Ignores_.method_1 as ((arg0: typeof field_6786) => void) & typeof Ignores_.method_1)(field_6786);
        (Inventories_.method_1 as ((arg0: typeof field_6786) => void) & typeof Inventories_.method_1)(field_6786);
        (Lobby.method_1 as ((arg0: typeof field_6786) => void) & typeof Lobby.method_1)(field_6786);
        (class_3.method_1 as ((arg0: typeof field_6786) => void) & typeof class_3.method_1)(field_6786);
        (PlayerInfo.method_1 as ((arg0: typeof field_6786) => void) & typeof PlayerInfo.method_1)(field_6786);
        (ServerReply.method_1 as ((arg0: typeof field_6786) => void) & typeof ServerReply.method_1)(field_6786);
        Telemetry_.method_1(field_6786);
        (Variables.method_1 as ((arg0: typeof field_6786) => void) & typeof Variables.method_1)(field_6786);
        (WebPage.method_1 as ((arg0: typeof field_6786) => void) & typeof WebPage.method_1)(field_6786);
    }

    // 854 obf: bootstrap.bov._cau
    static changeMainState(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            field_6790.method_3474();
            field_6787.method_3474();
        } else if (arg1 === ClientState.field_3397) {
            field_6787.method_3474();
        } else if (arg1 === ClientState.field_3411) {
            field_6790.method_3474();
            if (arg0 !== ClientState.field_3412) {
                field_6789 = true;
            }
        }
    }

    // 854 obf: bootstrap.bov._rz
    static method_291(arg0?: unknown): void {
        const var1 = field_6786.getMainState();
        if (var1 === ClientState.field_3397 || (var1 === ClientState.field_3410 && field_6786.field_3417.method_2917())) {
            if (field_6790.method_2917()) {
                (method_5277 as ((arg0: typeof field_6790) => void) & typeof method_5277)(field_6790);
                ConnectionManager.#field_6792++;
                if (ConnectionManager.#field_6792 > 50) {
                    const var2: unknown = field_6790.method_2435(ClientProt.field_2538);
                    field_6790.method_2436(
                        var2 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2932: (arg0: number) => void;
                            method_2931: () => unknown;
                            method_82: () => void;
                        }
                    );
                    ConnectionManager.#field_6792 = 0;
                }
                field_6790.method_3476();
            } else if (!field_6786.field_3393.method_2909()) {
                field_6786.method_2985(ClientState.LOGINSCREEN);
            }
        } else if (var1 === ClientState.field_3411) {
            if (field_6787.method_2917()) {
                (method_5277 as ((arg0: typeof field_6787) => void) & typeof method_5277)(field_6787);
                field_6788++;
                if (field_6788 > 50) {
                    const var3: unknown = field_6787.method_2435(ClientProt.field_2538);
                    field_6787.method_2436(
                        var3 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2932: (arg0: number) => void;
                            method_2931: () => unknown;
                            method_82: () => void;
                        }
                    );
                    field_6788 = 0;
                }
                field_6787.method_3476();
            } else {
                field_6787.method_3474();
                field_6786.method_2985(ClientState.field_3412);
            }
        }

        if (field_6786.field_2329.method_2107() % 50 === 0) {
            const var4 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('lobbyactivity');
            const var5 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('worldactivity');
            if ((var4 !== null && var5 !== null) || (field_6786.field_3394 !== undefined && field_6786.field_3394.method_2915())) {
                let var6 = 'Disconnected';
                if (field_6790.method_2917()) {
                    var6 = 'Sent: ' + Math.floor(field_6790.method_3466() / 1024) + 'KB ';
                    var6 += 'Rec: ' + Math.floor(field_6790.method_3467() / 1024) + 'KB';
                }
                let var7 = 'Disconnected';
                if (field_6787.method_2917()) {
                    var7 = 'Sent: ' + Math.floor(field_6787.method_3466() / 1024) + 'KB ';
                    var7 += 'Rec: ' + Math.floor(field_6787.method_3467() / 1024) + 'KB';
                }
                if (var4 !== null) {
                    (var4 as typeof var4 & { textContent: string }).textContent = var6;
                }
                if (var5 !== null) {
                    (var5 as typeof var5 & { textContent: string }).textContent = var7;
                }
                if (field_6786.field_3394.method_2915()) {
                    field_6786.field_3394.setLobbyActivity(var6);
                    field_6786.field_3394.setWorldActivity(var7);
                }
            }
        }
    }

    // 854 obf: bootstrap.bov._ieu
    static readonly getConnection: () => undefined = ConnectionManager.#method_5278 as () => undefined;
}

// 854 obf: bootstrap.bov.e
method_5277 = (arg0) => {
    if (field_6786.field_3123.method_3527() > 0) {
        return;
    }
    try {
        for (let var1 = 0; var1 < 100; var1++) {
            if (!method_5279(arg0)) {
                break;
            }
        }
    } catch ($ex) {
        arg0.method_3291();
        throw $ex;
    }
};

// 854 obf: bootstrap.bov.m
const method_5279 = (arg0: {
    // 854 obf: bootstrap._dwy
    method_3291: () => void;

    // 854 obf: bootstrap._dww
    method_3473: () => { field_2390: { handler: (arg0: unknown, arg1: unknown) => unknown }; field_2391: unknown };

    // 854 obf: bootstrap._dwf
    method_3465: () => Packet;
}) => {
    const var1 = arg0.method_3473();
    if (var1 === null) {
        return false;
    }
    if (var1.field_2390.handler !== undefined) {
        if (var1.field_2390.handler(arg0.method_3465(), var1.field_2391)) {
            return false;
        } else {
            arg0.method_3291();
            return true;
        }
    } else {
        arg0.method_3291();
        return true;
    }
};
