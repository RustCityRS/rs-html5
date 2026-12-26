import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { AccountCreationManager } from '../login/AccountCreationManager';
import type { LoginManager } from '../login/LoginManager';
import type { Packet } from '../../bytepacking/Packet';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { class_137 } from '../../unidentified/class_137';
import { class_152 } from '../../unidentified/class_152';
import { class_40 } from '../../unidentified/class_40';
import { class_109 } from '../../unidentified/class_109';
import { class_50 } from '../../unidentified/class_50';
import { class_133 } from '../../unidentified/class_133';
import { class_97 } from '../../unidentified/class_97';
import { class_141 } from '../../unidentified/class_141';
import { ClientState } from '../ClientState';
import { Animations } from './packethandlers/Animations';
import { Audio_ } from './packethandlers/Audio';
import { Camera_ } from './packethandlers/Camera';
import { Chat } from './packethandlers/Chat';
import { ClientStatePackets } from './packethandlers/ClientStatePackets';
import { Cutscene } from './packethandlers/Cutscene';
import { Hints } from './packethandlers/Hints';
import { Interfaces } from './packethandlers/Interfaces';
import { Inventories } from './packethandlers/Inventories';
import { PlayerInfo } from './packethandlers/PlayerInfo';
import { ServerReply } from './packethandlers/ServerReply';
import { Variables } from './packethandlers/Variables';
import { WebPage } from './packethandlers/WebPage';
import { ZoneUpdate } from './packethandlers/ZoneUpdate';

// 822 obf: bootstrap.lo.e
let method_4915: (arg0: {
    // 822 obf: bootstrap._dzj
    method_2464: () => void;

    // 822 obf: bootstrap._dzi
    method_3138: () => { field_1902: { method_2159: (arg0: unknown, arg1: unknown) => unknown }; field_1903: unknown };

    // 822 obf: bootstrap._dyo
    method_3130: () => Packet;
}) => void;

// 822 obf: bootstrap.lo.k
let field_6283: {
    // 822 obf: bootstrap._ckb
    getMainState: () => number;
    // 822 obf: bootstrap._cln
    field_3363: typeof AccountCreationManager;
    // 822 obf: bootstrap._cik
    field_2578: typeof LoginManager;

    // 822 obf: bootstrap._ckc
    method_3022: (arg0: number) => void;
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._com
    field_41: typeof ClientDebugOverlay;
    // 822 obf: bootstrap._og
    field_1654: typeof ScriptRunner;
};
// 822 obf: bootstrap.lo.i
const field_6284 = new ServerConnection({
    // 822 obf: bootstrap.lo._dyu
    field_3416: class_137
});

// 822 obf: bootstrap.lo.o
let field_6285 = 0;
// 822 obf: bootstrap.lo.j
let field_6286 = false;

// 822 obf: bootstrap.lo.c
const field_6287 = new ServerConnection({
    // 822 obf: bootstrap.lo._dyu
    field_3416: class_137
});

// 822 obf: bootstrap.lo.g
// 822 obf: bootstrap.lo
export class ConnectionManager {
    // 822 obf: bootstrap.lo.d
    static #field_6289 = 0;

    // 822 obf: bootstrap.lo.h
    static readonly #method_4916 = () => {
        if (field_6284.method_2174()) {
            return field_6284;
        } else if (field_6287.method_2174()) {
            return field_6287;
        } else {
            return undefined;
        }
    };

    private constructor() {}

    // 822 obf: bootstrap.lo._iay
    static method_2173(): ServerConnection {
        return field_6284;
    }

    // 822 obf: bootstrap.lo._iba
    static method_2175(): void {
        field_6284.method_3140();
    }

    // 822 obf: bootstrap.lo._ibb
    static method_3374(): boolean {
        return field_6286;
    }

    // 822 obf: bootstrap.lo._ibc
    static method_3375(): void {
        field_6286 = false;
    }

    // 822 obf: bootstrap.lo._ibd
    static method_2086(): ServerConnection {
        return field_6287;
    }

    // 822 obf: bootstrap.lo._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._ckb
        getMainState: () => number;
        // 822 obf: bootstrap._cln
        field_3363: typeof AccountCreationManager;
        // 822 obf: bootstrap._cik
        field_2578: typeof LoginManager;

        // 822 obf: bootstrap._ckc
        method_3022: (arg0: number) => void;
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._com
        field_41: typeof ClientDebugOverlay;
        // 822 obf: bootstrap._og
        field_1654: typeof ScriptRunner;
    }): void {
        field_6283 = arg0;
        {
            (Animations.method_1 as ((arg0: typeof field_6283) => void) & typeof Animations.method_1)(field_6283);
            Audio_.method_1(field_6283);
            (Camera_.method_1 as ((arg0: typeof field_6283) => void) & typeof Camera_.method_1)(field_6283);
            (Cutscene.method_1 as ((arg0: typeof field_6283) => void) & typeof Cutscene.method_1)(field_6283);
            (class_109.method_1 as ((arg0: typeof field_6283) => void) & typeof class_109.method_1)(field_6283);
            (class_141.method_1 as ((arg0: typeof field_6283) => void) & typeof class_141.method_1)(field_6283);
            (Hints.method_1 as ((arg0: typeof field_6283) => void) & typeof Hints.method_1)(field_6283);
            (Interfaces.method_1 as ((arg0: typeof field_6283) => void) & typeof Interfaces.method_1)(field_6283);
            (class_50.method_1 as ((arg0: typeof field_6283) => void) & typeof class_50.method_1)(field_6283);
            (ZoneUpdate.method_1 as ((arg0: typeof field_6283) => void) & typeof ZoneUpdate.method_1)(field_6283);
        }
        (Chat.method_1 as ((arg0: typeof field_6283) => void) & typeof Chat.method_1)(field_6283);
        (ClientStatePackets.method_1 as ((arg0: typeof field_6283) => void) & typeof ClientStatePackets.method_1)(field_6283);
        (class_40.method_1 as ((arg0: typeof field_6283) => void) & typeof class_40.method_1)(field_6283);
        (class_133.method_1 as ((arg0: typeof field_6283) => void) & typeof class_133.method_1)(field_6283);
        (Inventories.method_1 as ((arg0: typeof field_6283) => void) & typeof Inventories.method_1)(field_6283);
        (class_152.method_1 as ((arg0: typeof field_6283) => void) & typeof class_152.method_1)(field_6283);
        (class_97.method_1 as ((arg0: typeof field_6283) => void) & typeof class_97.method_1)(field_6283);
        (PlayerInfo.method_1 as ((arg0: typeof field_6283) => void) & typeof PlayerInfo.method_1)(field_6283);
        (ServerReply.method_1 as ((arg0: typeof field_6283) => void) & typeof ServerReply.method_1)(field_6283);
        (Variables.method_1 as ((arg0: typeof field_6283) => void) & typeof Variables.method_1)(field_6283);
        (WebPage.method_1 as ((arg0: typeof field_6283) => void) & typeof WebPage.method_1)(field_6283);
    }

    // 822 obf: bootstrap.lo._car
    static method_2255(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            field_6287.method_3139();
            field_6284.method_3139();
        } else if (arg1 === ClientState.field_3248) {
            field_6284.method_3139();
        } else if (arg1 === ClientState.field_3250) {
            field_6287.method_3139();
            if (arg0 !== ClientState.field_3251) {
                field_6286 = true;
            }
        }
    }

    // 822 obf: bootstrap.lo._rt
    static method_196(arg0?: unknown): void {
        const var1 = field_6283.getMainState();
        if (var1 === ClientState.field_3248 || (var1 === ClientState.field_3249 && field_6283.field_3363.method_2174())) {
            if (field_6287.method_2174()) {
                (method_4915 as ((arg0: typeof field_6287) => void) & typeof method_4915)(field_6287);
                ConnectionManager.#field_6289++;
                if (ConnectionManager.#field_6289 > 50) {
                    const var2: unknown = field_6287.method_2087(ClientProt.field_1901);
                    field_6287.method_2088(
                        var2 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2992: (arg0: number) => void;
                            method_2991: () => unknown;
                            method_639: () => void;
                        }
                    );
                    ConnectionManager.#field_6289 = 0;
                }
                field_6287.method_3141();
            } else if (!field_6283.field_2578.method_3413()) {
                field_6283.method_3022(ClientState.LOGINSCREEN);
            }
        } else if (var1 === ClientState.field_3250) {
            if (field_6284.method_2174()) {
                (method_4915 as ((arg0: typeof field_6284) => void) & typeof method_4915)(field_6284);
                field_6285++;
                if (field_6285 > 50) {
                    const var3: unknown = field_6284.method_2087(ClientProt.field_1901);
                    field_6284.method_2088(
                        var3 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2992: (arg0: number) => void;
                            method_2991: () => unknown;
                            method_639: () => void;
                        }
                    );
                    field_6285 = 0;
                }
                field_6284.method_3141();
            } else {
                field_6284.method_3139();
                field_6283.method_3022(ClientState.field_3251);
            }
        }

        if (field_6283.field_1612.method_1681() % 50 === 0) {
            const var4 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('lobbyactivity');
            const var5 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('worldactivity');
            if ((var4 !== null && var5 !== null) || (field_6283.field_41 !== undefined && field_6283.field_41.method_2169())) {
                let var6 = 'Disconnected';
                if (field_6287.method_2174()) {
                    var6 = 'Sent: ' + Math.floor(field_6287.method_3131() / 1024) + 'KB ';
                    var6 += 'Rec: ' + Math.floor(field_6287.method_3132() / 1024) + 'KB';
                }
                let var7 = 'Disconnected';
                if (field_6284.method_2174()) {
                    var7 = 'Sent: ' + Math.floor(field_6284.method_3131() / 1024) + 'KB ';
                    var7 += 'Rec: ' + Math.floor(field_6284.method_3132() / 1024) + 'KB';
                }
                if (var4 !== null) {
                    (var4 as typeof var4 & { textContent: string }).textContent = var6;
                }
                if (var5 !== null) {
                    (var5 as typeof var5 & { textContent: string }).textContent = var7;
                }
                if (field_6283.field_41.method_2169()) {
                    field_6283.field_41.setLobbyActivity(var6);
                    field_6283.field_41.setWorldActivity(var7);
                }
            }
        }
    }

    // 822 obf: bootstrap.lo._ibf
    static readonly method_2343: () => undefined = ConnectionManager.#method_4916 as () => undefined;
}

// 822 obf: bootstrap.lo.e
method_4915 = (arg0) => {
    if (field_6283.field_1654.method_3312() > 0) {
        return;
    }
    try {
        for (let var1 = 0; var1 < 100; var1++) {
            if (!method_4917(arg0)) {
                break;
            }
        }
    } catch ($ex) {
        arg0.method_2464();
        throw $ex;
    }
};

// 822 obf: bootstrap.lo.m
const method_4917 = (arg0: {
    // 822 obf: bootstrap._dzj
    method_2464: () => void;

    // 822 obf: bootstrap._dzi
    method_3138: () => { field_1902: { method_2159: (arg0: unknown, arg1: unknown) => unknown }; field_1903: unknown };

    // 822 obf: bootstrap._dyo
    method_3130: () => Packet;
}) => {
    const var1 = arg0.method_3138();
    if (var1 === null) {
        return false;
    }
    if (var1.field_1902.method_2159 !== undefined) {
        if (var1.field_1902.method_2159(arg0.method_3130(), var1.field_1903)) {
            return false;
        } else {
            arg0.method_2464();
            return true;
        }
    } else {
        arg0.method_2464();
        return true;
    }
};
