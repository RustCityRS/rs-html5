import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { AccountCreationManager } from '../login/AccountCreationManager';
import type { LoginManager } from '../login/LoginManager';
import type { Packet } from '../../bytepacking/Packet';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { class_110 } from '../../unidentified/class_110';
import { class_78 } from '../../unidentified/class_78';
import { class_59 } from '../../unidentified/class_59';
import { class_95 } from '../../unidentified/class_95';
import { class_45 } from '../../unidentified/class_45';
import { class_161 } from '../../unidentified/class_161';
import { class_83 } from '../../unidentified/class_83';
import { class_112 } from '../../unidentified/class_112';
import { class_102 } from '../../unidentified/class_102';
import { ClientState } from '../ClientState';
import { Audio_ } from './packethandlers/Audio';
import { Camera__ } from './packethandlers/Camera';
import { Chat_ } from './packethandlers/Chat';
import { ClientStatePackets } from './packethandlers/ClientStatePackets';
import { Cutscene } from './packethandlers/Cutscene';
import { Hints } from './packethandlers/Hints';
import { Interfaces } from './packethandlers/Interfaces';
import { Inventories_ } from './packethandlers/Inventories';
import { Misc } from './packethandlers/Misc';
import { PlayerInfo } from './packethandlers/PlayerInfo';
import { Variables } from './packethandlers/Variables';
import { WebPage } from './packethandlers/WebPage';
import { ZoneUpdate } from './packethandlers/ZoneUpdate';

// 783 obf: bootstrap.bdy.e
let method_5129: (arg0: {
    // 783 obf: bootstrap._dvu
    method_2682: () => void;

    // 783 obf: bootstrap._dvt
    method_3268: () => { field_2066: { method_1925: (arg0: unknown, arg1: unknown) => unknown }; field_2067: unknown };

    // 783 obf: bootstrap._dvb
    method_3264: () => Packet;
}) => void;

// 783 obf: bootstrap.bdy.k
let field_6638: {
    // 783 obf: bootstrap._cjb
    getMainState: () => number;
    // 783 obf: bootstrap._cks
    field_3074: typeof AccountCreationManager;
    // 783 obf: bootstrap._chp
    field_2675: typeof LoginManager;

    // 783 obf: bootstrap._cjc
    method_2668: (arg0: number) => void;
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap._cmz
    field_2678: typeof ClientDebugOverlay;
    // 783 obf: bootstrap._of
    field_2840: typeof ScriptRunner;
};
// 783 obf: bootstrap.bdy.i
const field_6639 = new ServerConnection({
    // 783 obf: bootstrap.bdy._dvg
    field_3557: class_110
});

// 783 obf: bootstrap.bdy.n
let field_6640 = 0;
// 783 obf: bootstrap.bdy.j
let field_6641 = false;

// 783 obf: bootstrap.bdy.c
const field_6642 = new ServerConnection({
    // 783 obf: bootstrap.bdy._dvg
    field_3557: class_110
});

// 783 obf: bootstrap.bdy.f
// 783 obf: bootstrap.bdy
export class ConnectionManager {
    // 783 obf: bootstrap.bdy.d
    static #field_6644 = 0;

    // 783 obf: bootstrap.bdy.g
    static readonly #method_5130 = () => {
        if (field_6639.method_2259()) {
            return field_6639;
        } else if (field_6642.method_2259()) {
            return field_6642;
        } else {
            return undefined;
        }
    };

    private constructor() {}

    // 783 obf: bootstrap.bdy._htj
    static method_2258(): ServerConnection {
        return field_6639;
    }

    // 783 obf: bootstrap.bdy._htl
    static method_2257(): void {
        field_6639.method_3269();
    }

    // 783 obf: bootstrap.bdy._htn
    static method_3854(): boolean {
        return field_6641;
    }

    // 783 obf: bootstrap.bdy._htp
    static method_3855(): void {
        field_6641 = false;
    }

    // 783 obf: bootstrap.bdy._htr
    static method_2171(): ServerConnection {
        return field_6642;
    }

    // 783 obf: bootstrap.bdy._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cjb
        getMainState: () => number;
        // 783 obf: bootstrap._cks
        field_3074: typeof AccountCreationManager;
        // 783 obf: bootstrap._chp
        field_2675: typeof LoginManager;

        // 783 obf: bootstrap._cjc
        method_2668: (arg0: number) => void;
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._cmz
        field_2678: typeof ClientDebugOverlay;
        // 783 obf: bootstrap._of
        field_2840: typeof ScriptRunner;
    }): void {
        field_6638 = arg0;
        (class_59.method_1 as ((arg0: typeof field_6638) => void) & typeof class_59.method_1)(field_6638);
        Audio_.method_1(field_6638);
        (Camera__.method_1 as ((arg0: typeof field_6638) => void) & typeof Camera__.method_1)(field_6638);
        (Chat_.method_1 as ((arg0: typeof field_6638) => void) & typeof Chat_.method_1)(field_6638);
        (ClientStatePackets.method_1 as ((arg0: typeof field_6638) => void) & typeof ClientStatePackets.method_1)(field_6638);
        (Cutscene.method_1 as ((arg0: typeof field_6638) => void) & typeof Cutscene.method_1)(field_6638);
        (class_95.method_1 as ((arg0: typeof field_6638) => void) & typeof class_95.method_1)(field_6638);
        (class_102.method_1 as ((arg0: typeof field_6638) => void) & typeof class_102.method_1)(field_6638);
        (class_45.method_1 as ((arg0: typeof field_6638) => void) & typeof class_45.method_1)(field_6638);
        (Hints.method_1 as ((arg0: typeof field_6638) => void) & typeof Hints.method_1)(field_6638);
        (class_83.method_1 as ((arg0: typeof field_6638) => void) & typeof class_83.method_1)(field_6638);
        (Interfaces.method_1 as ((arg0: typeof field_6638) => void) & typeof Interfaces.method_1)(field_6638);
        (Inventories_.method_1 as ((arg0: typeof field_6638) => void) & typeof Inventories_.method_1)(field_6638);
        (class_112.method_1 as ((arg0: typeof field_6638) => void) & typeof class_112.method_1)(field_6638);
        (Misc.method_1 as ((arg0: typeof field_6638) => void) & typeof Misc.method_1)(field_6638);
        (class_161.method_1 as ((arg0: typeof field_6638) => void) & typeof class_161.method_1)(field_6638);
        (PlayerInfo.method_1 as ((arg0: typeof field_6638) => void) & typeof PlayerInfo.method_1)(field_6638);
        (Variables.method_1 as ((arg0: typeof field_6638) => void) & typeof Variables.method_1)(field_6638);
        (class_78.method_1 as ((arg0: typeof field_6638) => void) & typeof class_78.method_1)(field_6638);
        (WebPage.method_1 as ((arg0: typeof field_6638) => void) & typeof WebPage.method_1)(field_6638);
        (ZoneUpdate.method_1 as ((arg0: typeof field_6638) => void) & typeof ZoneUpdate.method_1)(field_6638);
    }

    // 783 obf: bootstrap.bdy._cag
    static method_2501(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            field_6642.method_2856();
            field_6639.method_2856();
        } else if (arg1 === ClientState.field_3065) {
            field_6639.method_2856();
        } else if (arg1 === ClientState.field_3067) {
            field_6642.method_2856();
            if (arg0 !== ClientState.field_3068) {
                field_6641 = true;
            }
        }
    }

    // 783 obf: bootstrap.bdy._rq
    static method_698(arg0?: unknown): void {
        const var1 = field_6638.getMainState();
        if (var1 === ClientState.field_3065 || (var1 === ClientState.field_3066 && field_6638.field_3074.method_2259())) {
            if (field_6642.method_2259()) {
                (method_5129 as ((arg0: typeof field_6642) => void) & typeof method_5129)(field_6642);
                ConnectionManager.#field_6644++;
                if (ConnectionManager.#field_6644 > 50) {
                    const var2: unknown = field_6642.method_2172(ClientProt.field_2218);
                    field_6642.method_2173(
                        var2 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2583: (arg0: number) => void;
                            method_2582: () => unknown;
                            method_1261: () => void;
                        }
                    );
                    ConnectionManager.#field_6644 = 0;
                }
                field_6642.method_2859();
            } else if (!field_6638.field_2675.method_2878()) {
                field_6638.method_2668(ClientState.LOGINSCREEN);
            }
        } else if (var1 === ClientState.field_3067) {
            if (field_6639.method_2259()) {
                (method_5129 as ((arg0: typeof field_6639) => void) & typeof method_5129)(field_6639);
                field_6640++;
                if (field_6640 > 50) {
                    const var3: unknown = field_6639.method_2172(ClientProt.field_2218);
                    field_6639.method_2173(
                        var3 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2583: (arg0: number) => void;
                            method_2582: () => unknown;
                            method_1261: () => void;
                        }
                    );
                    field_6640 = 0;
                }
                field_6639.method_2859();
            } else {
                field_6639.method_2856();
                field_6638.method_2668(ClientState.field_3068);
            }
        }

        if (field_6638.field_1693.method_1746() % 50 === 0) {
            const var4 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('lobbyactivity');
            const var5 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('worldactivity');
            if ((var4 !== null && var5 !== null) || field_6638.field_2678.method_2253()) {
                let var6 = 'Disconnected';
                if (field_6642.method_2259()) {
                    var6 = 'Sent: ' + Math.floor(field_6642.method_3265() / 1024) + 'KB ';
                    var6 += 'Rec: ' + Math.floor(field_6642.method_3266() / 1024) + 'KB';
                }
                let var7 = 'Disconnected';
                if (field_6639.method_2259()) {
                    var7 = 'Sent: ' + Math.floor(field_6639.method_3265() / 1024) + 'KB ';
                    var7 += 'Rec: ' + Math.floor(field_6639.method_3266() / 1024) + 'KB';
                }
                if (var4 !== null) {
                    (var4 as typeof var4 & { textContent: string }).textContent = var6;
                }
                if (var5 !== null) {
                    (var5 as typeof var5 & { textContent: string }).textContent = var7;
                }
                if (field_6638.field_2678.method_2253()) {
                    field_6638.field_2678.method_3859(var6);
                    field_6638.field_2678.method_3858(var7);
                }
            }
        }
    }

    // 783 obf: bootstrap.bdy._hts
    static readonly method_2620: () => undefined = ConnectionManager.#method_5130 as () => undefined;
}

// 783 obf: bootstrap.bdy.e
method_5129 = (arg0) => {
    if (field_6638.field_2840.method_3868() > 0) {
        return;
    }
    try {
        for (let var1 = 0; var1 < 100; var1++) {
            if (!method_5131(arg0)) {
                break;
            }
        }
    } catch ($ex) {
        arg0.method_2682();
        throw $ex;
    }
};

// 783 obf: bootstrap.bdy.m
const method_5131 = (arg0: {
    // 783 obf: bootstrap._dvu
    method_2682: () => void;

    // 783 obf: bootstrap._dvt
    method_3268: () => { field_2066: { method_1925: (arg0: unknown, arg1: unknown) => unknown }; field_2067: unknown };

    // 783 obf: bootstrap._dvb
    method_3264: () => Packet;
}) => {
    const var1 = arg0.method_3268();
    if (var1 === null) {
        return false;
    }
    if (var1.field_2066.method_1925 !== undefined) {
        if (var1.field_2066.method_1925(arg0.method_3264(), var1.field_2067)) {
            return false;
        } else {
            arg0.method_2682();
            return true;
        }
    } else {
        arg0.method_2682();
        return true;
    }
};
