// 858 bootstrap.cad (module 654)
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import type { CombinedLocationSection } from '../../game/runetek5/scene/entities/CombinedLocationSection';
import type { Location } from '../../game/runetek5/scene/entities/Location';
import type { ObjStackEntity } from '../scene/entities/ObjStackEntity';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { ClientScript } from '../../game/runetek5/script/ClientScript';
import type { Component } from '../../game/runetek5/config/iftype/Component';
import './ops/AccountCreation';
import './ops/Audio';
import './ops/BugReporting';
import './ops/Camera';
import './ops/DetailOptions';
import './ops/Entities';
import './ops/InterfaceComponents';
import './ops/InterfaceCore';
import './ops/InterfaceHooks';
import './ops/InterfaceMisc';
import './ops/MiniMenuOps';
import './ops/Scene';
import './ops/Video';
import './ops/WorldMapOps';
import './ops/Maths';
import './ops/Chat';
import './ops/Clans';
import './ops/ClientStateOps';
import './ops/Core';
import './ops/ConfigEnums';
import './ops/ConfigMapElement';
import './ops/ConfigMisc';
import './ops/ConfigObjects';
import './ops/ConfigQuests';
import './ops/DateAndTime';
import './ops/Debug';
import './ops/FileSystem';
import './ops/Friends';
import './ops/FriendChat';
import './ops/Ignores';
import './ops/Inventories';
import './ops/Javascript';
import './ops/Login';
import './ops/MiscOps';
import './ops/PlayerGroups';
import './ops/Resume';
import './ops/Stats';
import './ops/Stockmarket';
import './ops/Strings';
import './ops/Telemetry';
import './ops/WebPageOps';
import './ops/WorldSwitcher';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { ClientScriptState } from './ClientScriptState';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import type { Client } from '../../../Client';
import { client, interfaces, initScriptContext } from './ScriptContext';

export class ScriptRunner {
    static init(gameClient: typeof Client) {
        initScriptContext(gameClient);
    }

    static mainLogic(): void {
        client.clientScriptHelpers.service();

        for (const { state, limit } of pendingScripts.drain()) {
            C(state, limit);
        }
        for (const id of pendingInterfaces.drain()) {
            ScriptRunner.runInterfaceOnLoad(id);
        }
        for (const { hook, limit } of pendingHooks.drain()) {
            o(hook, limit);
        }
        for (const { trigger, id, category } of pendingTriggers.drain()) {
            ScriptRunner.runTrigger(trigger, id, category);
        }
        for (const { trigger, id, category, mouseX, mouseY } of pendingMouseTriggers.drain()) {
            ScriptRunner.runMouseTrigger(trigger, id, category, mouseX, mouseY);
        }
    }

    static isPending(scriptId: number, triggerId: number): boolean {
        for (const { state } of pendingScripts.items) {
            if (state.script.getScriptID() === scriptId && state.triggerId === triggerId) {
                return true;
            }
            const request = state.hookRequest;
            if (request !== undefined && request.hook.scriptID === scriptId && request.getTriggerId() === triggerId) {
                return true;
            }
        }
        return pendingHooks.items.some(({ hook }) => hook.hook.scriptID === scriptId && hook.getTriggerId() === triggerId);
    }

    static member9159(T: HookRequest) {
        if (ScriptRunner.isPending(T.hook.scriptID, T.getTriggerId())) {
            return;
        }
        o(T, D);
    }

    static runInterfaceOnLoad(T: number) {
        const U = interfaces.getInterface(T, false, client.interfaceManager.requestInterfaceScript);
        if (U !== null) {
            ScriptRunner.runOnLoadHooks(U.getStaticComponents());
        } else {
            pendingInterfaces.items.push(T);
        }
    }

    static runOnLoadHooks(V: Component[]) {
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
    }

    static runMouseTrigger(Y: ClientTriggerType, U: number, T: number, X?: number, V?: number) {
        const byTrigger = client.clientScriptHelpers.getByTrigger(Y, U, T);
        if (byTrigger === undefined) {
            return;
        }
        if (byTrigger === null) {
            pendingMouseTriggers.items.push({ trigger: Y, id: U, category: T, mouseX: X, mouseY: V });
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
    }

    static member9507() {
        return b;
    }

    static member9147() {
        return pendingScripts.items.length;
    }

    static runTriggerPathingEntity(X: ClientTriggerType, V: number, T: number, U: NPCEntity | PlayerEntity, Y: number) {
        const byTrigger = client.clientScriptHelpers.getByTrigger(X, V, T);
        if (byTrigger === undefined) {
            return;
        }
        if (byTrigger === null || pendingScripts.items.length > 0) {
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

    static member9645(X: ClientTriggerType, U: number, T: number, V: Location | CombinedLocationSection) {
        const byTrigger = client.clientScriptHelpers.getByTrigger(X, U, T);
        if (byTrigger === undefined) {
            return;
        }
        if (byTrigger === null || pendingScripts.items.length > 0) {
            return;
        }
        const W = e(byTrigger);
        W.triggerId = V.getID();
        W.activeLocation = V;
        J(byTrigger, D, W);
    }

    static member9646(W: ClientTriggerType, U: number, T: number, Y: ObjStackEntity) {
        const byTrigger = client.clientScriptHelpers.getByTrigger(W, U, T);
        if (byTrigger === undefined) {
            return;
        }
        if (byTrigger === null || pendingScripts.items.length > 0) {
            return;
        }
        const V = e(byTrigger);
        V.triggerId = Y.member9478(0).objTypeID;
        V.activeObjStack = Y;
        J(byTrigger, D, V);
    }

    static runTrigger(W: ClientTriggerType, U: number, T: number) {
        const byTrigger = client.clientScriptHelpers.getByTrigger(W, U, T);
        if (byTrigger === undefined) {
            return;
        }
        if (byTrigger === null) {
            pendingTriggers.items.push({ trigger: W, id: U, category: T });
            return;
        }
        const V = e(byTrigger);
        V.triggerId = -1;
        J(byTrigger, D, V);
    }
}

const D = 200000;
const v = D * 10;
let b = 0;
let I: ClientScriptOpCode;
const H = new Array<ClientScriptState>(100);
let n = 0;

// A script can queue more work while it runs. Keep retries for the next tick.
class ScriptQueue<T> {
    items: T[] = [];

    private previous: T[] = [];

    drain(): T[] {
        const batch = this.items;
        this.items = this.previous;
        this.items.length = 0;
        this.previous = batch;
        return batch;
    }
}

interface PendingTrigger {
    trigger: ClientTriggerType;
    id: number;
    category: number;
}

interface PendingMouseTrigger extends PendingTrigger {
    mouseX?: number;
    mouseY?: number;
}

const pendingScripts = new ScriptQueue<{ state: ClientScriptState; limit: number }>();
const pendingInterfaces = new ScriptQueue<number>();
const pendingHooks = new ScriptQueue<{ hook: HookRequest; limit: number }>();
const pendingTriggers = new ScriptQueue<PendingTrigger>();
const pendingMouseTriggers = new ScriptQueue<PendingMouseTrigger>();

function o(ad: HookRequest, ac: number) {
    let X: Component | null;

    const Z = ad.hook;
    const byID = client.clientScriptHelpers.getByID(Z.scriptID);
    if (byID === undefined) {
        return;
    }
    if (byID === null || pendingScripts.items.length > 0) {
        pendingHooks.items.push({ hook: ad, limit: ac });
        return;
    }
    const T = e(byID);
    T.triggerId = ad.getTriggerId();
    let aa = 0;
    let Y = 0;
    let U = 0;
    for (const argument of Z.hookArguments) {
        if (argument.isInteger) {
            let V = argument.value;
            if (V === -2147483647) {
                V = ad.mouseX;
            }
            if (V === -2147483646) {
                V = ad.mouseY;
            }
            if (V === -2147483645) {
                X = ad.component;
                if (X === null) {
                    V = -1;
                } else {
                    V = X.getParentLayer$0();
                }
            }
            if (V === -2147483644) {
                V = ad.opIndex;
            }
            if (V === -2147483643) {
                X = ad.component;
                if (X === null) {
                    V = -1;
                } else {
                    V = X.getStaticID();
                }
            }
            if (V === -2147483642) {
                X = ad.dropTarget;
                if (X === null) {
                    V = -1;
                } else {
                    V = X.getParentLayer$0();
                }
            }
            if (V === -2147483641) {
                X = ad.dropTarget;
                if (X === null) {
                    V = -1;
                } else {
                    V = X.getStaticID();
                }
            }
            if (V === -2147483640) {
                V = ad.keyCode;
            }
            if (V === -2147483639) {
                V = ad.keyChar;
            }
            if (V === -2147483638) {
                V = ad.keyValue;
            }
            if (V === -2147483637) {
                V = ad.keyModifiers;
            }
            T.intLocals[aa++] = V;
        } else if (argument.isObject) {
            let V = argument.value;
            if (V === 'event_opbase') {
                V = ad.opBase;
            }
            T.stringLocals[Y++] = V;
        } else if (argument.isLong) {
            T.longLocals[U++] = argument.value;
        }
    }
    T.hookRequest = ad;
    T.hookDepth = ad.hookDepth;
    J(byID, ac, T);
}
function e(T: ClientScript) {
    if (n > 0) {
        const U = H[--n];
        delete H[n];
        U.intLocals.length = T.getIntLocalCount();
        U.stringLocals.length = T.getStringLocalCount();
        U.longLocals.length = T.getLongLocalCount();
        return U;
    } else {
        const clientScriptState = new ClientScriptState(client.interfaceManager, T);
        clientScriptState.recycle = () => {
            H[n++] = clientScriptState;
            clientScriptState.intLocals.length = 0;
            clientScriptState.stringLocals.length = 0;
            clientScriptState.longLocals.length = 0;
        };
        return clientScriptState;
    }
}
function J(U: ClientScript, V: number, state: ClientScriptState) {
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
            state.primaryVarDomains[VarDomainType.NPC.serialID] = state.activeEntity.getVarDomain();
        } else if (state.activeEntity.getEntityType() === EntityType.PLAYER) {
            state.secondaryVarDomains[VarDomainType.PLAYER.serialID] = state.activeEntity.getVarDomain();
        }
    }
    if (client.debugTopBar.member9651()) {
        client.debugTopBar.member9652(state.script.getScriptID(), state.script.getName());
    }
    C(state, V);
}
function C(W: ClientScriptState, Z: number) {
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
        const error = X as { member3463?: string } | null;
        const U: unknown = error?.member3463 ?? X;
        if (U !== undefined) {
            V += ': ' + U + '\n';
        }
        client.reportError(X, V);
    } finally {
        if (Y) {
            W.recycle();
        }
    }
}
function F(T: ClientScriptState, V: number) {
    let W: number;

    let U = false;
    U = client.debugTopBar.member9651();
    if (U) {
        W = Date.now();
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
                pendingScripts.items.push({ state: T, limit: V });
                if (U) {
                    client.debugTopBar.member9656(T.script.getScriptID());
                }
                return false;
            }
        }
    }
    return true;
}
