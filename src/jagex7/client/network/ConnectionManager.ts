import type { ScriptRunner } from '../clientscript/ScriptRunner';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { AccountCreationManager } from '../login/AccountCreationManager';
import type { LoginManager } from '../login/LoginManager';
import type { Packet } from '../../bytepacking/Packet';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { class_50 } from '../../unidentified/class_50';
import { class_77 } from '../../unidentified/class_77';
import { class_65 } from '../../unidentified/class_65';
import { class_36 } from '../../unidentified/class_36';
import { class_21 } from '../../unidentified/class_21';
import { class_42 } from '../../unidentified/class_42';
import { class_133 } from '../../unidentified/class_133';
import { class_38 } from '../../unidentified/class_38';
import { class_73 } from '../../unidentified/class_73';
import { ClientState } from '../ClientState';
import { Audio_ } from './packethandlers/Audio';
import { Camera__ } from './packethandlers/Camera';
import { Chat_ } from './packethandlers/Chat';
import { ClientStatePackets } from './packethandlers/ClientStatePackets';
import { Cutscene } from './packethandlers/Cutscene';
import { Hints } from './packethandlers/Hints';
import { Interfaces } from './packethandlers/Interfaces';
import { Inventories } from './packethandlers/Inventories';
import { PlayerInfo } from './packethandlers/PlayerInfo';
import { Variables } from './packethandlers/Variables';
import { WebPage } from './packethandlers/WebPage';
import { ZoneUpdate } from './packethandlers/ZoneUpdate';

// 780 obf: bootstrap.bes.f
let method_4745: (arg0: {
    // 780 obf: bootstrap._dwq
    method_2891: () => void;

    // 780 obf: bootstrap._dwo
    method_2927: () => { field_1535: { method_1526: (arg0: unknown, arg1: unknown) => unknown }; field_1477: unknown };

    // 780 obf: bootstrap._dvu
    method_2919: () => Packet;
}) => void;

// 780 obf: bootstrap.bes.c
let field_6139: {
    // 780 obf: bootstrap._cjm
    getMainState: () => number;
    // 780 obf: bootstrap._cld
    field_3529: typeof AccountCreationManager;
    // 780 obf: bootstrap._cia
    field_3755: typeof LoginManager;

    // 780 obf: bootstrap._cjo
    method_3327: (arg0: number) => void;
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap._cnn
    field_3134: typeof ClientDebugOverlay;
    // 780 obf: bootstrap._ob
    field_3124: typeof ScriptRunner;
};
// 780 obf: bootstrap.bes.j
const field_6140 = new ServerConnection({
    // 780 obf: bootstrap.bes._dwa
    field_3278: class_50
});

// 780 obf: bootstrap.bes.n
let field_6141 = 0;
// 780 obf: bootstrap.bes.i
let field_6142 = false;

// 780 obf: bootstrap.bes.a
const field_6143 = new ServerConnection({
    // 780 obf: bootstrap.bes._dwa
    field_3278: class_50
});

// 780 obf: bootstrap.bes.h
// 780 obf: bootstrap.bes
export class ConnectionManager {
    // 780 obf: bootstrap.bes.b
    static #field_6145 = 0;

    // 780 obf: bootstrap.bes.g
    static readonly #method_4746 = () => {
        if (field_6140.method_1556()) {
            return field_6140;
        } else if (field_6143.method_1556()) {
            return field_6143;
        } else {
            return undefined;
        }
    };

    private constructor() {}

    // 780 obf: bootstrap.bes._huf
    static method_2633(): ServerConnection {
        return field_6140;
    }

    // 780 obf: bootstrap.bes._huh
    static method_3326(): void {
        field_6140.method_2929();
    }

    // 780 obf: bootstrap.bes._huj
    static method_3438(): boolean {
        return field_6142;
    }

    // 780 obf: bootstrap.bes._hul
    static method_3439(): void {
        field_6142 = false;
    }

    // 780 obf: bootstrap.bes._hum
    static method_3200(): ServerConnection {
        return field_6143;
    }

    // 780 obf: bootstrap.bes._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cjm
        getMainState: () => number;
        // 780 obf: bootstrap._cld
        field_3529: typeof AccountCreationManager;
        // 780 obf: bootstrap._cia
        field_3755: typeof LoginManager;

        // 780 obf: bootstrap._cjo
        method_3327: (arg0: number) => void;
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._cnn
        field_3134: typeof ClientDebugOverlay;
        // 780 obf: bootstrap._ob
        field_3124: typeof ScriptRunner;
    }): void {
        field_6139 = arg0;
        (class_77.method_7 as ((arg0: typeof field_6139) => void) & typeof class_77.method_7)(field_6139);
        Audio_.method_7(field_6139);
        (Camera__.method_7 as ((arg0: typeof field_6139) => void) & typeof Camera__.method_7)(field_6139);
        (Chat_.method_7 as ((arg0: typeof field_6139) => void) & typeof Chat_.method_7)(field_6139);
        (ClientStatePackets.method_7 as ((arg0: typeof field_6139) => void) & typeof ClientStatePackets.method_7)(field_6139);
        (Cutscene.method_7 as ((arg0: typeof field_6139) => void) & typeof Cutscene.method_7)(field_6139);
        (class_21.method_7 as ((arg0: typeof field_6139) => void) & typeof class_21.method_7)(field_6139);
        (class_38.method_7 as ((arg0: typeof field_6139) => void) & typeof class_38.method_7)(field_6139);
        (Inventories.method_7 as ((arg0: typeof field_6139) => void) & typeof Inventories.method_7)(field_6139);
        (Hints.method_7 as ((arg0: typeof field_6139) => void) & typeof Hints.method_7)(field_6139);
        (class_133.method_7 as ((arg0: typeof field_6139) => void) & typeof class_133.method_7)(field_6139);
        (Interfaces.method_7 as ((arg0: typeof field_6139) => void) & typeof Interfaces.method_7)(field_6139);
        (class_42.method_7 as ((arg0: typeof field_6139) => void) & typeof class_42.method_7)(field_6139);
        (class_36.method_7 as ((arg0: typeof field_6139) => void) & typeof class_36.method_7)(field_6139);
        (class_73.method_7 as ((arg0: typeof field_6139) => void) & typeof class_73.method_7)(field_6139);
        (PlayerInfo.method_7 as ((arg0: typeof field_6139) => void) & typeof PlayerInfo.method_7)(field_6139);
        (Variables.method_7 as ((arg0: typeof field_6139) => void) & typeof Variables.method_7)(field_6139);
        (class_65.method_7 as ((arg0: typeof field_6139) => void) & typeof class_65.method_7)(field_6139);
        (WebPage.method_7 as ((arg0: typeof field_6139) => void) & typeof WebPage.method_7)(field_6139);
        (ZoneUpdate.method_7 as ((arg0: typeof field_6139) => void) & typeof ZoneUpdate.method_7)(field_6139);
    }

    // 780 obf: bootstrap.bes._can
    static method_1549(arg0: number, arg1: number): void {
        if (arg1 === ClientState.LOGINSCREEN) {
            field_6143.method_2928();
            field_6140.method_2928();
        } else if (arg1 === ClientState.field_3076) {
            field_6140.method_2928();
        } else if (arg1 === ClientState.field_3078) {
            field_6143.method_2928();
            if (arg0 !== ClientState.field_3079) {
                field_6142 = true;
            }
        }
    }

    // 780 obf: bootstrap.bes._rn
    static method_567(arg0?: unknown): void {
        const var1 = field_6139.getMainState();
        if (var1 === ClientState.field_3076 || (var1 === ClientState.field_3077 && field_6139.field_3529.method_1556())) {
            if (field_6143.method_1556()) {
                (method_4745 as ((arg0: typeof field_6143) => void) & typeof method_4745)(field_6143);
                ConnectionManager.#field_6145++;
                if (ConnectionManager.#field_6145 > 50) {
                    const var2: unknown = field_6143.method_1557(ClientProt.field_1672);
                    field_6143.method_1558(
                        var2 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2789: (arg0: number) => void;
                            method_2788: () => unknown;
                            method_1038: () => void;
                        }
                    );
                    ConnectionManager.#field_6145 = 0;
                }
                field_6143.method_2930();
            } else if (!field_6139.field_3755.method_3350()) {
                field_6139.method_3327(ClientState.LOGINSCREEN);
            }
        } else if (var1 === ClientState.field_3078) {
            if (field_6140.method_1556()) {
                (method_4745 as ((arg0: typeof field_6140) => void) & typeof method_4745)(field_6140);
                field_6141++;
                if (field_6141 > 50) {
                    const var3: unknown = field_6140.method_1557(ClientProt.field_1672);
                    field_6140.method_1558(
                        var3 as {
                            packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
                            method_2789: (arg0: number) => void;
                            method_2788: () => unknown;
                            method_1038: () => void;
                        }
                    );
                    field_6141 = 0;
                }
                field_6140.method_2930();
            } else {
                field_6140.method_2928();
                field_6139.method_3327(ClientState.field_3079);
            }
        }

        if (field_6139.field_1459.method_1480() % 50 === 0) {
            const var4 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('lobbyactivity');
            const var5 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('worldactivity');
            if ((var4 !== null && var5 !== null) || field_6139.field_3134.method_3457()) {
                let var6 = 'Disconnected';
                if (field_6143.method_1556()) {
                    var6 = 'Sent: ' + Math.floor(field_6143.method_2920() / 1024) + 'KB ';
                    var6 += 'Rec: ' + Math.floor(field_6143.method_2921() / 1024) + 'KB';
                }
                let var7 = 'Disconnected';
                if (field_6140.method_1556()) {
                    var7 = 'Sent: ' + Math.floor(field_6140.method_2920() / 1024) + 'KB ';
                    var7 += 'Rec: ' + Math.floor(field_6140.method_2921() / 1024) + 'KB';
                }
                if (var4 !== null) {
                    (var4 as typeof var4 & { textContent: string }).textContent = var6;
                }
                if (var5 !== null) {
                    (var5 as typeof var5 & { textContent: string }).textContent = var7;
                }
                if (field_6139.field_3134.method_3457()) {
                    field_6139.field_3134.method_3458(var6);
                    field_6139.field_3134.method_3459(var7);
                }
            }
        }
    }

    // 780 obf: bootstrap.bes._huo
    static readonly method_1555: () => undefined = ConnectionManager.#method_4746 as () => undefined;
}

// 780 obf: bootstrap.bes.f
method_4745 = (arg0) => {
    if (field_6139.field_3124.method_3460() > 0) {
        return;
    }
    try {
        for (let var1 = 0; var1 < 100; var1++) {
            if (!method_4747(arg0)) {
                break;
            }
        }
    } catch ($ex) {
        arg0.method_2891();
        throw $ex;
    }
};

// 780 obf: bootstrap.bes.k
const method_4747 = (arg0: {
    // 780 obf: bootstrap._dwq
    method_2891: () => void;

    // 780 obf: bootstrap._dwo
    method_2927: () => { field_1535: { method_1526: (arg0: unknown, arg1: unknown) => unknown }; field_1477: unknown };

    // 780 obf: bootstrap._dvu
    method_2919: () => Packet;
}) => {
    const var1 = arg0.method_2927();
    if (var1 === null) {
        return false;
    }
    if (var1.field_1535.method_1526 !== undefined) {
        if (var1.field_1535.method_1526(arg0.method_2919(), var1.field_1477)) {
            return false;
        } else {
            arg0.method_2891();
            return true;
        }
    } else {
        arg0.method_2891();
        return true;
    }
};
