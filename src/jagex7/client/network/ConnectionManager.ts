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
import { class_84 } from '../../unidentified/class_84';
import { class_63 } from '../../unidentified/class_63';
import { class_46 } from '../../unidentified/class_46';
import { class_56 } from '../../unidentified/class_56';
import { class_32 } from '../../unidentified/class_32';
import { class_74 } from '../../unidentified/class_74';
import { ClientState } from '../ClientState';
import { Audio } from './packethandlers/Audio';
import { Camera } from './packethandlers/Camera';
import { Chat_ } from './packethandlers/Chat';
import { ClientStatePackets } from './packethandlers/ClientStatePackets';
import { Cutscene } from './packethandlers/Cutscene';
import { Friends } from './packethandlers/Friends';
import { Hints } from './packethandlers/Hints';
import { Ignores } from './packethandlers/Ignores';
import { Interfaces } from './packethandlers/Interfaces';
import { Inventories_ } from './packethandlers/Inventories';
import { PlayerInfo } from './packethandlers/PlayerInfo';
import { ServerReply } from './packethandlers/ServerReply';
import { Variables } from './packethandlers/Variables';
import { WebPage } from './packethandlers/WebPage';
import { ZoneUpdate } from './packethandlers/ZoneUpdate';

// 831 obf: bootstrap.bop.e
let method_5267: (arg0: {
    // 831 obf: bootstrap._dzt
    method_2381: () => void;

    // 831 obf: bootstrap._dzr
    method_2380: () => { field_105: { handler: (arg0: unknown, arg1: unknown) => unknown }; field_106: unknown };

    // 831 obf: bootstrap._dyx
    method_2371: () => Packet;
}) => void;

// 831 obf: bootstrap.bop.m
let field_7043: {
    // 831 obf: bootstrap._cky
    getMainState: () => number;
    // 831 obf: bootstrap._cml
    field_4053: typeof AccountCreationManager;
    // 831 obf: bootstrap._cjn
    field_3591: typeof LoginManager;

    // 831 obf: bootstrap._ckz
    method_3179: (arg0: number) => void;
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._cph
    field_4062: typeof ClientDebugOverlay;
    // 831 obf: bootstrap._on
    field_2256: typeof ScriptRunner;
};
// 831 obf: bootstrap.bop.j
const field_7044 = new ServerConnection({
    // 831 obf: bootstrap.bop._dzc
    field_2817: ServerProt
});

// 831 obf: bootstrap.bop.o
let field_7045 = 0;
// 831 obf: bootstrap.bop.i
let field_7046 = false;

// 831 obf: bootstrap.bop.b
const field_7047 = new ServerConnection({
    // 831 obf: bootstrap.bop._dzc
    field_2817: ServerProt
});

// 831 obf: bootstrap.bop.h
// 831 obf: bootstrap.bop
export class ConnectionManager {
    // 831 obf: bootstrap.bop.c
    static #field_7049 = 0;

    // 831 obf: bootstrap.bop.g
    static readonly #method_5268 = () => {
        if (field_7044.method_2376()) {
            return field_7044;
        } else if (field_7047.method_2376()) {
            return field_7047;
        } else {
            return undefined;
        }
    };

    private constructor() {}

    // 831 obf: bootstrap.bop._igk
    static method_3069(): ServerConnection {
        return field_7044;
    }

    // 831 obf: bootstrap.bop._igl
    static method_3698(): void {
        field_7044.method_2383();
    }

    // 831 obf: bootstrap.bop._igm
    static method_3924(): boolean {
        return field_7046;
    }

    // 831 obf: bootstrap.bop._ign
    static method_3925(): void {
        field_7046 = false;
    }

    // 831 obf: bootstrap.bop._igp
    static method_3180(): ServerConnection {
        return field_7047;
    }

    // 831 obf: bootstrap.bop._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cky
        getMainState: () => number;
        // 831 obf: bootstrap._cml
        field_4053: typeof AccountCreationManager;
        // 831 obf: bootstrap._cjn
        field_3591: typeof LoginManager;

        // 831 obf: bootstrap._ckz
        method_3179: (arg0: number) => void;
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._cph
        field_4062: typeof ClientDebugOverlay;
        // 831 obf: bootstrap._on
        field_2256: typeof ScriptRunner;
    }): void {
        field_7043 = arg0;
        {
            (class_84.method_21 as ((arg0: typeof field_7043) => void) & typeof class_84.method_21)(field_7043);
            Audio.method_21(field_7043);
            (Camera.method_21 as ((arg0: typeof field_7043) => void) & typeof Camera.method_21)(field_7043);
            (Cutscene.method_21 as ((arg0: typeof field_7043) => void) & typeof Cutscene.method_21)(field_7043);
            (class_46.method_21 as ((arg0: typeof field_7043) => void) & typeof class_46.method_21)(field_7043);
            (class_63.method_21 as ((arg0: typeof field_7043) => void) & typeof class_63.method_21)(field_7043);
            (Hints.method_21 as ((arg0: typeof field_7043) => void) & typeof Hints.method_21)(field_7043);
            (Interfaces.method_21 as ((arg0: typeof field_7043) => void) & typeof Interfaces.method_21)(field_7043);
            (class_56.method_21 as ((arg0: typeof field_7043) => void) & typeof class_56.method_21)(field_7043);
            (ZoneUpdate.method_21 as ((arg0: typeof field_7043) => void) & typeof ZoneUpdate.method_21)(field_7043);
        }
        (Chat_.method_21 as ((arg0: typeof field_7043) => void) & typeof Chat_.method_21)(field_7043);
        (ClientStatePackets.method_21 as ((arg0: typeof field_7043) => void) & typeof ClientStatePackets.method_21)(field_7043);
        (Friends.method_21 as ((arg0: typeof field_7043) => void) & typeof Friends.method_21)(field_7043);
        (Ignores.method_21 as ((arg0: typeof field_7043) => void) & typeof Ignores.method_21)(field_7043);
        (Inventories_.method_21 as ((arg0: typeof field_7043) => void) & typeof Inventories_.method_21)(field_7043);
        (class_74.method_21 as ((arg0: typeof field_7043) => void) & typeof class_74.method_21)(field_7043);
        (class_32.method_21 as ((arg0: typeof field_7043) => void) & typeof class_32.method_21)(field_7043);
        (PlayerInfo.method_21 as ((arg0: typeof field_7043) => void) & typeof PlayerInfo.method_21)(field_7043);
        (ServerReply.method_21 as ((arg0: typeof field_7043) => void) & typeof ServerReply.method_21)(field_7043);
        (Variables.method_21 as ((arg0: typeof field_7043) => void) & typeof Variables.method_21)(field_7043);
        (WebPage.method_21 as ((arg0: typeof field_7043) => void) & typeof WebPage.method_21)(field_7043);
    }

    // 831 obf: bootstrap.bop._cbr
    static method_1898(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            field_7047.method_2382();
            field_7044.method_2382();
        } else if (arg1 === ClientState.field_555) {
            field_7044.method_2382();
        } else if (arg1 === ClientState.field_557) {
            field_7047.method_2382();
            if (arg0 !== ClientState.field_558) {
                field_7046 = true;
            }
        }
    }

    // 831 obf: bootstrap.bop._sg
    static method_434(arg0?: unknown): void {
        const var1 = field_7043.getMainState();
        if (var1 === ClientState.field_555 || (var1 === ClientState.field_556 && field_7043.field_4053.method_2376())) {
            if (field_7047.method_2376()) {
                (method_5267 as ((arg0: typeof field_7047) => void) & typeof method_5267)(field_7047);
                ConnectionManager.#field_7049++;
                if (ConnectionManager.#field_7049 > 50) {
                    const var2: unknown = field_7047.method_2384(ClientProt.field_257);
                    field_7047.method_2385(
                        var2 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2369: (arg0: number) => void;
                            method_2368: () => unknown;
                            method_1007: () => void;
                        }
                    );
                    ConnectionManager.#field_7049 = 0;
                }
                field_7047.method_2386();
            } else if (!field_7043.field_3591.method_3178()) {
                field_7043.method_3179(ClientState.LOGINSCREEN);
            }
        } else if (var1 === ClientState.field_557) {
            if (field_7044.method_2376()) {
                (method_5267 as ((arg0: typeof field_7044) => void) & typeof method_5267)(field_7044);
                field_7045++;
                if (field_7045 > 50) {
                    const var3: unknown = field_7044.method_2384(ClientProt.field_257);
                    field_7044.method_2385(
                        var3 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2369: (arg0: number) => void;
                            method_2368: () => unknown;
                            method_1007: () => void;
                        }
                    );
                    field_7045 = 0;
                }
                field_7044.method_2386();
            } else {
                field_7044.method_2382();
                field_7043.method_3179(ClientState.field_558);
            }
        }

        if (field_7043.field_2119.method_1607() % 50 === 0) {
            const var4 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('lobbyactivity');
            const var5 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('worldactivity');
            if ((var4 !== null && var5 !== null) || (field_7043.field_4062 !== undefined && field_7043.field_4062.method_3348())) {
                let var6 = 'Disconnected';
                if (field_7047.method_2376()) {
                    var6 = 'Sent: ' + Math.floor(field_7047.method_2372() / 1024) + 'KB ';
                    var6 += 'Rec: ' + Math.floor(field_7047.method_2373() / 1024) + 'KB';
                }
                let var7 = 'Disconnected';
                if (field_7044.method_2376()) {
                    var7 = 'Sent: ' + Math.floor(field_7044.method_2372() / 1024) + 'KB ';
                    var7 += 'Rec: ' + Math.floor(field_7044.method_2373() / 1024) + 'KB';
                }
                if (var4 !== null) {
                    (var4 as typeof var4 & { textContent: string }).textContent = var6;
                }
                if (var5 !== null) {
                    (var5 as typeof var5 & { textContent: string }).textContent = var7;
                }
                if (field_7043.field_4062.method_3348()) {
                    field_7043.field_4062.setLobbyActivity(var6);
                    field_7043.field_4062.setWorldActivity(var7);
                }
            }
        }
    }

    // 831 obf: bootstrap.bop._igq
    static readonly method_2754: () => undefined = ConnectionManager.#method_5268 as () => undefined;
}

// 831 obf: bootstrap.bop.e
method_5267 = (arg0) => {
    if (field_7043.field_2256.method_3930() > 0) {
        return;
    }
    try {
        for (let var1 = 0; var1 < 100; var1++) {
            if (!method_5269(arg0)) {
                break;
            }
        }
    } catch ($ex) {
        arg0.method_2381();
        throw $ex;
    }
};

// 831 obf: bootstrap.bop.n
const method_5269 = (arg0: {
    // 831 obf: bootstrap._dzt
    method_2381: () => void;

    // 831 obf: bootstrap._dzr
    method_2380: () => { field_105: { handler: (arg0: unknown, arg1: unknown) => unknown }; field_106: unknown };

    // 831 obf: bootstrap._dyx
    method_2371: () => Packet;
}) => {
    const var1 = arg0.method_2380();
    if (var1 === null) {
        return false;
    }
    if (var1.field_105.handler !== undefined) {
        if (var1.field_105.handler(arg0.method_2371(), var1.field_106)) {
            return false;
        } else {
            arg0.method_2381();
            return true;
        }
    } else {
        arg0.method_2381();
        return true;
    }
};
