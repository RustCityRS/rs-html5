import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { AccountCreationManager } from '../login/AccountCreationManager';
import type { LoginManager } from '../login/LoginManager';
import type { Packet } from '../../bytepacking/Packet';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { class_139 } from '../../unidentified/class_139';
import { class_146 } from '../../unidentified/class_146';
import { class_89 } from '../../unidentified/class_89';
import { class_85 } from '../../unidentified/class_85';
import { class_150 } from '../../unidentified/class_150';
import { class_29 } from '../../unidentified/class_29';
import { class_83 } from '../../unidentified/class_83';
import { class_105 } from '../../unidentified/class_105';
import { class_165 } from '../../unidentified/class_165';
import { class_107 } from '../../unidentified/class_107';
import { ClientState } from '../ClientState';
import { Animations } from './packethandlers/Animations';
import { Audio_ } from './packethandlers/Audio';
import { Camera__ } from './packethandlers/Camera';
import { Chat_ } from './packethandlers/Chat';
import { ClientStatePackets } from './packethandlers/ClientStatePackets';
import { Cutscene } from './packethandlers/Cutscene';
import { Hints } from './packethandlers/Hints';
import { Interfaces } from './packethandlers/Interfaces';
import { Inventories_ } from './packethandlers/Inventories';
import { PlayerInfo } from './packethandlers/PlayerInfo';
import { Variables } from './packethandlers/Variables';
import { WebPage } from './packethandlers/WebPage';
import { ZoneUpdate } from './packethandlers/ZoneUpdate';

// 789 obf: bootstrap.kq.c
let method_5294: (arg0: {
    // 789 obf: bootstrap._dxc
    method_3765: () => void;

    // 789 obf: bootstrap._dxa
    method_3783: () => { field_2251: { method_2309: (arg0: unknown, arg1: unknown) => unknown }; field_2252: unknown };

    // 789 obf: bootstrap._dwj
    method_3779: () => Packet;
}) => void;

// 789 obf: bootstrap.kq.i
let field_6919: {
    // 789 obf: bootstrap._cjz
    getMainState: () => number;
    // 789 obf: bootstrap._clh
    field_2511: typeof AccountCreationManager;
    // 789 obf: bootstrap._cig
    field_3255: typeof LoginManager;

    // 789 obf: bootstrap._cka
    method_2229: (arg0: number) => void;
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._cny
    field_3757: typeof ClientDebugOverlay;
    // 789 obf: bootstrap._oe
    field_1707: typeof ScriptRunner;
};
// 789 obf: bootstrap.kq.g
const field_6920 = new ServerConnection({
    // 789 obf: bootstrap.kq._dwn
    field_4049: class_139
});

// 789 obf: bootstrap.kq.n
let field_6921 = 0;
// 789 obf: bootstrap.kq.h
let field_6922 = false;

// 789 obf: bootstrap.kq.a
const field_6923 = new ServerConnection({
    // 789 obf: bootstrap.kq._dwn
    field_4049: class_139
});

// 789 obf: bootstrap.kq.e
// 789 obf: bootstrap.kq
export class ConnectionManager {
    // 789 obf: bootstrap.kq.b
    static #field_6925 = 0;

    // 789 obf: bootstrap.kq.f
    static readonly #method_5295 = () => {
        if (field_6920.method_2250()) {
            return field_6920;
        } else if (field_6923.method_2250()) {
            return field_6923;
        } else {
            return undefined;
        }
    };

    private constructor() {}

    // 789 obf: bootstrap.kq._hwk
    static method_2228(): ServerConnection {
        return field_6920;
    }

    // 789 obf: bootstrap.kq._hwl
    static method_2226(): void {
        field_6920.method_3784();
    }

    // 789 obf: bootstrap.kq._hwn
    static method_3937(): boolean {
        return field_6922;
    }

    // 789 obf: bootstrap.kq._hwp
    static method_3938(): void {
        field_6922 = false;
    }

    // 789 obf: bootstrap.kq._hwr
    static method_2227(): ServerConnection {
        return field_6923;
    }

    // 789 obf: bootstrap.kq._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cjz
        getMainState: () => number;
        // 789 obf: bootstrap._clh
        field_2511: typeof AccountCreationManager;
        // 789 obf: bootstrap._cig
        field_3255: typeof LoginManager;

        // 789 obf: bootstrap._cka
        method_2229: (arg0: number) => void;
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._cny
        field_3757: typeof ClientDebugOverlay;
        // 789 obf: bootstrap._oe
        field_1707: typeof ScriptRunner;
    }): void {
        field_6919 = arg0;
        {
            (Animations.method_27 as ((arg0: typeof field_6919) => void) & typeof Animations.method_27)(field_6919);
            Audio_.method_27(field_6919);
            (Camera__.method_27 as ((arg0: typeof field_6919) => void) & typeof Camera__.method_27)(field_6919);
            (Cutscene.method_27 as ((arg0: typeof field_6919) => void) & typeof Cutscene.method_27)(field_6919);
            (class_29.method_27 as ((arg0: typeof field_6919) => void) & typeof class_29.method_27)(field_6919);
            (class_150.method_27 as ((arg0: typeof field_6919) => void) & typeof class_150.method_27)(field_6919);
            (Hints.method_27 as ((arg0: typeof field_6919) => void) & typeof Hints.method_27)(field_6919);
            (Interfaces.method_27 as ((arg0: typeof field_6919) => void) & typeof Interfaces.method_27)(field_6919);
            (class_83.method_27 as ((arg0: typeof field_6919) => void) & typeof class_83.method_27)(field_6919);
            (class_165.method_27 as ((arg0: typeof field_6919) => void) & typeof class_165.method_27)(field_6919);
            (ZoneUpdate.method_27 as ((arg0: typeof field_6919) => void) & typeof ZoneUpdate.method_27)(field_6919);
        }
        (Chat_.method_27 as ((arg0: typeof field_6919) => void) & typeof Chat_.method_27)(field_6919);
        (ClientStatePackets.method_27 as ((arg0: typeof field_6919) => void) & typeof ClientStatePackets.method_27)(field_6919);
        (class_107.method_27 as ((arg0: typeof field_6919) => void) & typeof class_107.method_27)(field_6919);
        (class_85.method_27 as ((arg0: typeof field_6919) => void) & typeof class_85.method_27)(field_6919);
        (Inventories_.method_27 as ((arg0: typeof field_6919) => void) & typeof Inventories_.method_27)(field_6919);
        (class_105.method_27 as ((arg0: typeof field_6919) => void) & typeof class_105.method_27)(field_6919);
        (class_89.method_27 as ((arg0: typeof field_6919) => void) & typeof class_89.method_27)(field_6919);
        (PlayerInfo.method_27 as ((arg0: typeof field_6919) => void) & typeof PlayerInfo.method_27)(field_6919);
        (class_146.method_27 as ((arg0: typeof field_6919) => void) & typeof class_146.method_27)(field_6919);
        (Variables.method_27 as ((arg0: typeof field_6919) => void) & typeof Variables.method_27)(field_6919);
        (WebPage.method_27 as ((arg0: typeof field_6919) => void) & typeof WebPage.method_27)(field_6919);
    }

    // 789 obf: bootstrap.kq._cav
    static method_1923(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            field_6923.method_2248();
            field_6920.method_2248();
        } else if (arg1 === ClientState.field_2239) {
            field_6920.method_2248();
        } else if (arg1 === ClientState.field_2241) {
            field_6923.method_2248();
            if (arg0 !== ClientState.field_2242) {
                field_6922 = true;
            }
        }
    }

    // 789 obf: bootstrap.kq._rm
    static method_142(arg0?: unknown): void {
        const var1 = field_6919.getMainState();
        if (var1 === ClientState.field_2239 || (var1 === ClientState.field_2240 && field_6919.field_2511.method_2250())) {
            if (field_6923.method_2250()) {
                (method_5294 as ((arg0: typeof field_6923) => void) & typeof method_5294)(field_6923);
                ConnectionManager.#field_6925++;
                if (ConnectionManager.#field_6925 > 50) {
                    const var2: unknown = field_6923.method_2082(ClientProt.field_2250);
                    field_6923.method_2083(
                        var2 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2078: (arg0: number) => void;
                            method_2077: () => unknown;
                            method_541: () => void;
                        }
                    );
                    ConnectionManager.#field_6925 = 0;
                }
                field_6923.method_2252();
            } else if (!field_6919.field_3255.method_2271()) {
                field_6919.method_2229(ClientState.LOGINSCREEN);
            }
        } else if (var1 === ClientState.field_2241) {
            if (field_6920.method_2250()) {
                (method_5294 as ((arg0: typeof field_6920) => void) & typeof method_5294)(field_6920);
                field_6921++;
                if (field_6921 > 50) {
                    const var3: unknown = field_6920.method_2082(ClientProt.field_2250);
                    field_6920.method_2083(
                        var3 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2078: (arg0: number) => void;
                            method_2077: () => unknown;
                            method_541: () => void;
                        }
                    );
                    field_6921 = 0;
                }
                field_6920.method_2252();
            } else {
                field_6920.method_2248();
                field_6919.method_2229(ClientState.field_2242);
            }
        }

        if (field_6919.field_1482.method_1492() % 50 === 0) {
            const var4 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('lobbyactivity');
            const var5 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('worldactivity');
            if ((var4 !== null && var5 !== null) || (field_6919.field_3757 !== undefined && field_6919.field_3757.method_2832())) {
                let var6 = 'Disconnected';
                if (field_6923.method_2250()) {
                    var6 = 'Sent: ' + Math.floor(field_6923.method_3780() / 1024) + 'KB ';
                    var6 += 'Rec: ' + Math.floor(field_6923.method_3781() / 1024) + 'KB';
                }
                let var7 = 'Disconnected';
                if (field_6920.method_2250()) {
                    var7 = 'Sent: ' + Math.floor(field_6920.method_3780() / 1024) + 'KB ';
                    var7 += 'Rec: ' + Math.floor(field_6920.method_3781() / 1024) + 'KB';
                }
                if (var4 !== null) {
                    (var4 as typeof var4 & { textContent: string }).textContent = var6;
                }
                if (var5 !== null) {
                    (var5 as typeof var5 & { textContent: string }).textContent = var7;
                }
                if (field_6919.field_3757.method_2832()) {
                    field_6919.field_3757.setLobbyActivity(var6);
                    field_6919.field_3757.setWorldActivity(var7);
                }
            }
        }
    }

    // 789 obf: bootstrap.kq._hws
    static readonly method_2081: () => undefined = ConnectionManager.#method_5295 as () => undefined;
}

// 789 obf: bootstrap.kq.c
method_5294 = (arg0) => {
    if (field_6919.field_1707.method_3876() > 0) {
        return;
    }
    try {
        for (let var1 = 0; var1 < 100; var1++) {
            if (!method_5296(arg0)) {
                break;
            }
        }
    } catch ($ex) {
        arg0.method_3765();
        throw $ex;
    }
};

// 789 obf: bootstrap.kq.j
const method_5296 = (arg0: {
    // 789 obf: bootstrap._dxc
    method_3765: () => void;

    // 789 obf: bootstrap._dxa
    method_3783: () => { field_2251: { method_2309: (arg0: unknown, arg1: unknown) => unknown }; field_2252: unknown };

    // 789 obf: bootstrap._dwj
    method_3779: () => Packet;
}) => {
    const var1 = arg0.method_3783();
    if (var1 === null) {
        return false;
    }
    if (var1.field_2251.method_2309 !== undefined) {
        if (var1.field_2251.method_2309(arg0.method_3779(), var1.field_2252)) {
            return false;
        } else {
            arg0.method_3765();
            return true;
        }
    } else {
        arg0.method_3765();
        return true;
    }
};
