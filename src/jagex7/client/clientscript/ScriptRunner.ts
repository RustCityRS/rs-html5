// 858 bootstrap.cad (module 654)
import { AccountCreation } from './ops/AccountCreation';
import { Audio } from './ops/Audio';
import { BugReporting } from './ops/BugReporting';
import { Camera } from './ops/Camera';
import { DetailOptions } from './ops/DetailOptions';
import { Entities } from './ops/Entities';
import { InterfaceComponents } from './ops/InterfaceComponents';
import { InterfaceCore } from './ops/InterfaceCore';
import { InterfaceHooks } from './ops/InterfaceHooks';
import { InterfaceMisc } from './ops/InterfaceMisc';
import { MiniMenuOps } from './ops/MiniMenuOps';
import { Scene } from './ops/Scene';
import { Video } from './ops/Video';
import { WorldMapOps } from './ops/WorldMapOps';
import { Maths } from './ops/Maths';
import { Chat } from './ops/Chat';
import { Clans } from './ops/Clans';
import { ClientStateOps } from './ops/ClientStateOps';
import { Core } from './ops/Core';
import { ConfigEnums } from './ops/ConfigEnums';
import { ConfigMapElement } from './ops/ConfigMapElement';
import { ConfigMisc } from './ops/ConfigMisc';
import { ConfigObjects } from './ops/ConfigObjects';
import { ConfigQuests } from './ops/ConfigQuests';
import { DateAndTime } from './ops/DateAndTime';
import { Debug } from './ops/Debug';
import { FileSystem } from './ops/FileSystem';
import { Friends } from './ops/Friends';
import { FriendChat } from './ops/FriendChat';
import { Ignores } from './ops/Ignores';
import { Inventories } from './ops/Inventories';
import { Javascript } from './ops/Javascript';
import { Login } from './ops/Login';
import { MiscOps } from './ops/MiscOps';
import { PlayerGroups } from './ops/PlayerGroups';
import { Resume } from './ops/Resume';
import { Stats } from './ops/Stats';
import { Stockmarket } from './ops/Stockmarket';
import { Strings } from './ops/Strings';
import { Telemetry } from './ops/Telemetry';
import { WebPageOps } from './ops/WebPageOps';
import { WorldSwitcher } from './ops/WorldSwitcher';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { ClientScriptState } from './ClientScriptState';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
export class ScriptRunner {
    declare static init: typeof init;
    declare static mainLogic: typeof B;
    declare static member9643: typeof t;
    declare static member9159: typeof s;
    declare static member7771: typeof r;
    declare static member9644: typeof q;
    declare static member9301: typeof m;
    static member9507() {
        return b;
    }
    static member9147() {
        return L;
    }
    static runTriggerPathingEntity(X, V, T, U, Y) {
        const byTrigger = client.clientScriptHelpers.getByTrigger(X, V, T);
        if (byTrigger === undefined) {
            return;
        }
        if (byTrigger === null || L > 0) {
            return;
        }
        const W = e(byTrigger);
        W.triggerId = Y;
        W.activeEntity = U;
        if (X === ClientTriggerType.PROCESS_PLAYER) {
            W.intLocals[0] = Y;
        }
        J(byTrigger, D, W);
    }
    static member9645(X, U, T, V) {
        const byTrigger = client.clientScriptHelpers.getByTrigger(X, U, T);
        if (byTrigger === undefined) {
            return;
        }
        if (byTrigger === null || L > 0) {
            return;
        }
        const W = e(byTrigger);
        W.triggerId = V.getID();
        W.activeLocation = V;
        J(byTrigger, D, W);
    }
    static member9646(W, U, T, Y) {
        const byTrigger = client.clientScriptHelpers.getByTrigger(W, U, T);
        if (byTrigger === undefined) {
            return;
        }
        if (byTrigger === null || L > 0) {
            return;
        }
        const V = e(byTrigger);
        V.triggerId = Y.member9478(0).objTypeID;
        V.activeObjStack = Y;
        J(byTrigger, D, V);
    }
    static member9648(W, U, T) {
        const byTrigger = client.clientScriptHelpers.getByTrigger(W, U, T);
        if (byTrigger === undefined) {
            return;
        }
        if (byTrigger === null) {
            k[y++] = {
                member9639: W,
                member9640: U,
                member9641: T
            };
            return;
        }
        const V = e(byTrigger);
        V.triggerId = -1;
        J(byTrigger, D, V);
    }
}
const E = false;
var client;
let u;
var D = 200000;
const v = D * 10;
var b = 0;
let I;
const H = new Array(100);
let n = 0;
let O = new Array(100);
let N = new Array(100);
var L = 0;
let A = new Array(100);
let M = new Array(100);
let x = 0;
let i = new Array(100);
let S = new Array(100);
let R = 0;
var k = new Array(100);
const z = new Array(100);
var y = 0;
let K = new Array(100);
const g = new Array(100);
let h = 0;
const init = function (U) {
    client = U;
    u = client.interfaceManager.member7628();
    AccountCreation.init(client);
    Audio.init(client, client.gameStateManager);
    BugReporting.init(client);
    Camera.init(client, client.gameStateManager);
    DetailOptions.init(client);
    Entities.init(client);
    InterfaceComponents.init(client, u);
    InterfaceCore.init(client.configProvider, u, client.interfaceManager);
    InterfaceHooks.init(client.configProvider, u, client.interfaceManager);
    InterfaceMisc.init(client, u, client.interfaceManager, client.clanManager);
    MiniMenuOps.init(client);
    Scene.init(client);
    Video.init(client);
    WorldMapOps.init(client);
    const T = Maths;
    Chat.init(client);
    Clans.init(client, client.clanManager);
    ClientStateOps.init(client, client.gameStateManager, client.worldSwitcher);
    Core.init(client);
    ConfigEnums.init(client.configProvider);
    ConfigMapElement.init(client);
    ConfigMisc.init(client.configProvider);
    ConfigObjects.init(client, client.configProvider, client.gameStateManager);
    ConfigQuests.init(client, client.configProvider);
    DateAndTime.init(client);
    Debug.init(client);
    FileSystem.init(client);
    Friends.init(client, client.relationshipManager);
    FriendChat.init(client, client.friendChatManager);
    Ignores.init(client, client.relationshipManager);
    Inventories.init(client);
    Javascript.init(client);
    Login.init(client);
    MiscOps.init(client);
    PlayerGroups.init(client);
    Resume.init(client);
    Stats.init(client);
    Stockmarket.init(client, client.stockmarketManager);
    Strings.init(client, client.fontProvider);
    Telemetry.init(client);
    WebPageOps.init(client);
    WorldSwitcher.init(client, client.worldSwitcher, client.loginManager);
};
ScriptRunner.init = init;
const B = function () {
    client.clientScriptHelpers.service();
    let Y = O;
    O = N;
    N = Y;
    let U = L;
    L = 0;
    for (let W = 0; W < U; W++) {
        C(N[W].member9637, N[W].member9638);
    }
    Y = A;
    A = M;
    M = Y;
    U = x;
    x = 0;
    for (let T = 0; T < U; T++) {
        r(M[T]);
    }
    Y = i;
    i = S;
    S = Y;
    U = R;
    R = 0;
    for (let X = 0; X < U; X++) {
        o(S[X].hook, S[X].member9638);
    }
    Y = k;
    k = z;
    U = y;
    y = 0;
    for (var V = 0; V < U; V++) {
        a(z[V].member9639, z[V].member9640, z[V].member9641);
    }
    Y = K;
    K = g;
    U = h;
    h = 0;
    for (var V = 0; V < U; V++) {
        m(K[V].member9639, K[V].member9640, K[V].member9641, K[V].mouseX, K[V].mouseY);
    }
};
ScriptRunner.mainLogic = B;
const t = function (W, V) {
    for (var U = 0; U < L; U++) {
        const T = O[U].member9637;
        if (T.script.getScriptID() === W && T.triggerId === V) {
            return true;
        }
        if (T.hookRequest !== undefined) {
            if (T.hookRequest.member8709().scriptID === W && T.hookRequest.getTriggerId() === V) {
                return true;
            }
        }
    }
    for (var U = 0; U < R; U++) {
        if (i[U].hook.member8709().scriptID === W && i[U].hook.getTriggerId() === V) {
            return true;
        }
    }
    return false;
};
ScriptRunner.member9643 = t;
const s = function (T) {
    if (t(T.member8709().scriptID, T.getTriggerId())) {
        return;
    }
    o(T, D);
};
ScriptRunner.member9159 = s;
var r = function (T) {
    const U = u.getInterface(T, false, client.interfaceManager.member7323);
    if (U !== null) {
        q(U.member7327());
    } else {
        A[x++] = T;
    }
};
ScriptRunner.member7771 = r;
var q = function (V) {
    for (let T = 0; T < V.length; T++) {
        const Y = V[T];
        const hooks = Y.getHooks();
        if (hooks !== undefined) {
            const onLoad = hooks.getOnLoad();
            if (onLoad !== null) {
                const hookRequest = new HookRequest(onLoad, Y.getTriggerId(), Y);
                o(hookRequest, v);
            }
        }
    }
};
ScriptRunner.member9644 = q;
var m = function (Y, U, T, X, V) {
    const byTrigger = client.clientScriptHelpers.getByTrigger(Y, U, T);
    if (byTrigger === undefined) {
        return;
    }
    if (byTrigger === null) {
        K[h++] = {
            member9639: Y,
            member9640: U,
            member9641: T,
            mouseX: X,
            mouseY: V
        };
        return;
    }
    const W = e(byTrigger);
    if (
        Y === ClientTriggerType.WORLDMAPELEMENTMOUSEOVER ||
        Y === ClientTriggerType.WORLDMAPELEMENTMOUSEREPEAT ||
        Y === ClientTriggerType.WORLDMAPELEMENTMOUSELEAVE
    ) {
        W.intLocals[0] = U;
        W.intLocals[1] = X;
        W.intLocals[2] = V;
    } else if (
        Y === ClientTriggerType.OPWORLDMAPELEMENT1 ||
        Y === ClientTriggerType.OPWORLDMAPELEMENT2 ||
        Y === ClientTriggerType.OPWORLDMAPELEMENT3 ||
        Y === ClientTriggerType.OPWORLDMAPELEMENT4 ||
        Y === ClientTriggerType.OPWORLDMAPELEMENT5
    ) {
        W.intLocals[0] = U;
    }
    J(byTrigger, D, W);
};
ScriptRunner.member9301 = m;
const j = ScriptRunner.runTriggerPathingEntity;
const d = ScriptRunner.member9645;
const c = ScriptRunner.member9646;
var a = ScriptRunner.member9648;
var o = function (ad, ac) {
    const Z = ad.member8709();
    const byID = client.clientScriptHelpers.getByID(Z.scriptID);
    if (byID === undefined) {
        return;
    }
    if (byID === null || L > 0) {
        i[R++] = {
            hook: ad,
            member9638: ac
        };
        return;
    }
    const T = e(byID);
    T.triggerId = ad.getTriggerId();
    let aa = 0;
    let Y = 0;
    let U = 0;
    for (let W = 0; W < Z.hookArguments.length; W++) {
        if (Z.hookArguments[W].isInteger) {
            var V = Z.hookArguments[W].value;
            if (V === -2147483647) {
                V = ad.member8713();
            }
            if (V === -2147483646) {
                V = ad.member8714();
            }
            if (V === -2147483645) {
                var X = ad.member8712();
                if (X === null) {
                    V = -1;
                } else {
                    V = X.getParentLayer$0();
                }
            }
            if (V === -2147483644) {
                V = ad.member8715();
            }
            if (V === -2147483643) {
                var X = ad.member8712();
                if (X === null) {
                    V = -1;
                } else {
                    V = X.getStaticID();
                }
            }
            if (V === -2147483642) {
                var X = ad.member8716();
                if (X === null) {
                    V = -1;
                } else {
                    V = X.getParentLayer$0();
                }
            }
            if (V === -2147483641) {
                var X = ad.member8716();
                if (X === null) {
                    V = -1;
                } else {
                    V = X.getStaticID();
                }
            }
            if (V === -2147483640) {
                V = ad.member8717();
            }
            if (V === -2147483639) {
                V = ad.member8718();
            }
            if (V === -2147483638) {
                V = ad.member8719();
            }
            if (V === -2147483637) {
                V = ad.member8720();
            }
            T.intLocals[aa++] = V;
        } else if (Z.hookArguments[W].isObject) {
            var V = Z.hookArguments[W].value;
            if (V === 'event_opbase') {
                V = ad.member8721();
            }
            T.stringLocals[Y++] = V;
        } else if (Z.hookArguments[W].isLong) {
            var V = Z.hookArguments[W].value;
            T.longLocals[U++] = V;
        }
    }
    T.hookRequest = ad;
    T.hookDepth = ad.member8722();
    J(byID, ac, T);
};
var e = function (T) {
    if (n > 0) {
        const U = H[--n];
        delete H[n];
        U.intLocals.length = T.getIntLocalCount();
        U.stringLocals.length = T.getStringLocalCount();
        U.longLocals.length = T.getLongLocalCount();
        return U;
    } else {
        var clientScriptState = new ClientScriptState(client.interfaceManager, T);
        clientScriptState.recycle = function () {
            H[n++] = clientScriptState;
            clientScriptState.intLocals.length = 0;
            clientScriptState.stringLocals.length = 0;
            clientScriptState.longLocals.length = 0;
        };
        return clientScriptState;
    }
};
var J = function (U, V, state) {
    state.intStackPointer = 0;
    state.objectStackPointer = 0;
    state.commandPointer = -1;
    state.script = U;
    state.instructions = U.getInstructions();
    state.intOperands = U.getIntOperands();
    state.objectOperands = U.getObjectOperands();
    state.gosubFrameCursor = 0;
    state.primaryVarDomains.length = 0;
    state.primaryVarDomains[VarDomainType.PLAYER.serialID] = client.getVarValueProvider();
    state.primaryVarDomains[VarDomainType.CLIENT.serialID] = client.gameStateManager.member9649();
    state.primaryVarDomains[VarDomainType.CLAN.serialID] = client.gameStateManager.member9488();
    state.primaryVarDomains[VarDomainType.PLAYER_GROUP.serialID] = client.playerGroupManager.member8328();
    if (state.activeClanSettings !== undefined) {
        state.primaryVarDomains[VarDomainType.CLAN_SETTING.serialID] = state.activeClanSettings;
    }
    if (state.activeEntity !== undefined) {
        if (state.activeEntity.getEntityType() === EntityType.NPC) {
            state.primaryVarDomains[VarDomainType.NPC.serialID] = state.activeEntity.member7675();
        } else if (state.activeEntity.getEntityType() === EntityType.PLAYER) {
            state.secondaryVarDomains[VarDomainType.PLAYER.serialID] = state.activeEntity.member7675();
        }
    }
    if (client.debugTopBar.member9651()) {
        client.debugTopBar.member9652(state.script.getScriptID(), state.script.getName());
    }
    C(state, V);
};
var C = function (W, Z) {
    let Y = true;
    try {
        if (!F(W, Z)) {
            Y = false;
        }
    } catch (X) {
        let V = '' + W.script.getScriptID() + ' ';
        for (let T = W.gosubFrameCursor - 1; T >= 0; T--) {
            V += ' ' + W.gosubFrames[T].script.getScriptID();
        }
        V += ' ' + I.opcode;
        const U = X.member3463 === undefined ? X : X.member3463;
        if (U !== undefined) {
            V += ': ' + U + '\n';
        }
        client.reportError(X, V);
    } finally {
        if (Y) {
            W.recycle();
        }
    }
};
var F = function (T, V) {
    let U = false;
    U = client.debugTopBar.member9651();
    if (U) {
        var W = Date.now();
    }
    b = 0;
    while (true) {
        b++;
        if (b > V) {
            throw new Error('870 ');
        }
        I = T.instructions[++T.commandPointer];
        if (T.intOperands[T.commandPointer] === 1) {
            T.dotCommand = true;
        } else {
            T.dotCommand = false;
        }
        if (I === ClientScriptOpCode._return && T.gosubFrameCursor === 0) {
            if (U) {
                client.debugTopBar.member9654(T.script.getScriptID(), Date.now() - W);
            }
            return true;
        }
        if (I.execute === undefined) {
            return true;
        } else {
            if (U) {
                client.debugTopBar.member9655(I.opcode);
            }
            if (I.execute(T)) {
                T.commandPointer--;
                O[L++] = {
                    member9637: T,
                    member9638: V
                };
                if (U) {
                    client.debugTopBar.member9656(T.script.getScriptID());
                }
                return false;
            }
        }
    }
    return true;
};
