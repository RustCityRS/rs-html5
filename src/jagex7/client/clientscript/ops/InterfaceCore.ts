// 858 bootstrap.qg (module 454)
import type { ActiveComponent } from '../../../game/runetek5/script/activepointers/ActiveComponent';
import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import { interfaces, client } from '../ScriptContext';
import type { ClientScriptState } from '../ClientScriptState';
import { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';

type ComponentHandler = (component: Component, itf: InterfaceDefinition, state: ClientScriptState) => boolean | void;
type HookHandler = (component: Component, hooks: HookProperties, state: ClientScriptState) => void;

function ensureHooks(component: Component): HookProperties {
    let hooks = component.getHooks();
    if (hooks === undefined) {
        hooks = new HookProperties();
        component.setHooks(hooks);
    }
    return hooks;
}

export class InterfaceCore {
    static withActiveComponent(state: ClientScriptState, run: ComponentHandler): true | void {
        const active = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
        if (run(active.getComponent(), active.getInterfaceDefinition(), state)) {
            return true;
        }
    }

    static withStaticComponent(state: ClientScriptState, run: ComponentHandler): true | void {
        const id = state.intStack[--state.intStackPointer];
        const component = interfaces.getStaticComponent(id);
        if (component === null) {
            state.intStackPointer++;
            return true;
        }
        const itf = interfaces.getInterface(id >> 16, true, client.interfaceManager.requestInterfaceScript);
        if (run(component, itf, state)) {
            state.intStackPointer++;
            return true;
        }
    }

    static popStaticComponent(state: ClientScriptState) {
        const id = state.intStack[--state.intStackPointer];
        const component = interfaces.getStaticComponent(id);
        if (component === null) {
            state.intStackPointer++;
        }
        return component;
    }

    static withActiveHooks(state: ClientScriptState, set: HookHandler): void {
        const active = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
        const component = active.getComponent();
        set(component, ensureHooks(component), state);
    }

    static withStaticHooks(state: ClientScriptState, set: HookHandler): true | void {
        const id = state.intStack[--state.intStackPointer];
        const component = interfaces.getStaticComponent(id);
        if (component === null) {
            state.intStackPointer++;
            return true;
        }
        interfaces.getInterface(id >> 16, true, client.interfaceManager.requestInterfaceScript);
        set(component, ensureHooks(component), state);
    }
}

function createChild(itf: InterfaceDefinition, layerID: number, type: number, subID: number, dot: boolean, state: ClientScriptState) {
    if (type === ComponentType.LAYER) {
        throw new Error('1139 ');
    }
    const layer = itf.getStaticComponents()[layerID];
    if (!layer.isLayer()) {
        return;
    }
    layer.member7329(subID, client.interfaceManager.member7315());
    const y = client.interfaceManager
        .member7315()
        .member6988(interfaces, itf.getInterfaceID(), layer.getParentLayerID(), layer.getParentLayerID(), subID, type);
    layer.member7330(subID, y);
    let F: ActiveComponent;
    if (dot) {
        F = state.dotActiveComponent;
    } else {
        F = state.activeComponent;
    }
    F.setInterfaceDefinition(itf);
    F.setComponent(y);
}

ClientScriptOpCode._cc_create.execute = (state) => {
    state.intStackPointer -= 3;
    const combinedID = state.intStack[state.intStackPointer];
    const type = state.intStack[state.intStackPointer + 1];
    const subID = state.intStack[state.intStackPointer + 2];
    const itf = interfaces.getInterface(combinedID >>> 16, false, client.interfaceManager.requestInterfaceScript);
    if (itf === null) {
        state.intStackPointer += 3;
        return true;
    }
    createChild(itf, combinedID & 65535, type, subID, state.dotCommand, state);
};
ClientScriptOpCode._cc_delete.execute = (state) => {
    const y = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    if (y.getComponent().getStaticID() === -1) {
        if (state.dotCommand) {
            throw new Error('1140 ');
        } else {
            throw new Error('1141 ');
        }
    }
    const z = y.getStaticComponent();
    if (z.isLayer()) {
        z.member7329(y.getComponent().getStaticID(), client.interfaceManager.member7315());
    }
};
ClientScriptOpCode._cc_deleteall.execute = (state) => {
    const staticComponent = interfaces.getStaticComponent(state.intStack[--state.intStackPointer]);
    if (staticComponent === null) {
        state.intStackPointer++;
        return true;
    }
    if (!staticComponent.isLayer()) {
        return;
    }
    staticComponent.member7336(client.interfaceManager.member7315());
};
ClientScriptOpCode._if_getnextsubid.execute = (state) => {
    const staticComponent = interfaces.getStaticComponent(state.intStack[--state.intStackPointer]);
    if (staticComponent === null) {
        state.intStackPointer++;
        return true;
    }
    if (!staticComponent.isLayer()) {
        state.intStack[state.intStackPointer++] = 0;
        return;
    }
    const B = staticComponent.member7328();
    if (B === null) {
        state.intStack[state.intStackPointer++] = 0;
        return;
    }
    let y = B.length;
    for (let A = 0; A < B.length; A++) {
        if (B[A] === undefined) {
            y = A;
            break;
        }
    }
    state.intStack[state.intStackPointer++] = y;
};
ClientScriptOpCode._cc_getid.execute = (state) => {
    const y = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    state.intStack[state.intStackPointer++] = y.getComponent().getStaticID();
};
ClientScriptOpCode._cc_find.execute = (state) => {
    state.intStackPointer -= 2;
    const A = state.intStack[state.intStackPointer];
    const x = state.intStack[state.intStackPointer + 1];
    let z: ActiveComponent;
    if (state.dotCommand) {
        z = state.dotActiveComponent;
    } else {
        z = state.activeComponent;
    }
    if (x === -1) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        const B = z.selectComponent(interfaces, A, x);
        if (B === null) {
        }
        state.intStack[state.intStackPointer++] = B ? 1 : 0;
    }
};
ClientScriptOpCode._if_find.execute = (state) => {
    const z = state.intStack[--state.intStackPointer];
    let y: ActiveComponent;
    if (state.dotCommand) {
        y = state.dotActiveComponent;
    } else {
        y = state.activeComponent;
    }
    const A = y.selectStaticComponent(interfaces, z);
    if (A === null) {
        state.intStackPointer++;
        return true;
    } else {
        state.intStack[state.intStackPointer++] = A ? 1 : 0;
    }
};
function j(z: Component, y: InterfaceDefinition, x: ClientScriptState) {
    reorderComponent(z, y, m);
}
function t(z: Component, y: InterfaceDefinition, x: ClientScriptState) {
    reorderComponent(z, y, d);
}
type ReorderComponent = (
    component: Component,
    index: number,
    children: Component[],
    order: Component[],
    parent: Component | InterfaceDefinition,
    setOrder: (order: Component[]) => void
) => void;

function reorderComponent(component: Component, itf: InterfaceDefinition, reorder: ReorderComponent) {
    if (component === null) {
        return;
    }

    const parent = itf.getStaticComponent(component.getLayerID());
    if (parent !== undefined) {
        if (!parent.isLayer()) {
            return;
        }
        const childId = component.getStaticID();
        if (childId !== -1) {
            reorder(component, childId, parent.member7328(), parent.getDynamicChildrenWithOptionalRenderOrder(), parent, parent.member7335);
        } else {
            const children = parent.getStaticChildrenWithOptionalRenderOrder();
            const index = children.indexOf(component);
            if (index !== -1) {
                reorder(component, index, parent.member7341(), children, parent, parent.member7342);
            }
        }
    } else {
        const children = itf.getTopLevelComponents();
        const index = children.indexOf(component);
        if (index !== -1) {
            reorder(component, index, itf.member7344(), children, itf, itf.setTopLevelComponents);
        }
    }
}
function m(D: Component, x: number, A: Component[], z: Component[], C: Component | InterfaceDefinition, B: (order: Component[]) => void) {
    if (A === z) {
        z = new Array();
        z = z.concat(A.slice(0, x));
        z = z.concat(A.slice(x + 1, A.length));
        z.push(D);
        B.call(C, z);
    } else {
        let y = 0;
        for (; y < z.length; y++) {
            if (z[y] === D) {
                break;
            }
        }
        if (y >= z.length) {
            return;
        }
        z.splice(y, 1);
        z.push(D);
    }
}
function d(D: Component, x: number, A: Component[], z: Component[], C: Component | InterfaceDefinition, B: (order: Component[]) => void) {
    if (A === z) {
        z = new Array();
        z.push(D);
        z = z.concat(A.slice(0, x));
        z = z.concat(A.slice(x + 1, A.length));
        B.call(C, z);
    } else {
        let y = 0;
        for (; y < z.length; y++) {
            if (z[y] === D) {
                break;
            }
        }
        if (y >= z.length) {
            return;
        }
        z.unshift(D);
        z.splice(y + 1, 1);
    }
}
ClientScriptOpCode._if_sendtofront.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, j);
};
ClientScriptOpCode._cc_sendtofront.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, j);
};
ClientScriptOpCode._if_sendtoback.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, t);
};
ClientScriptOpCode._cc_sendtoback.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, t);
};
ClientScriptOpCode._if_resume_pausebutton.execute = (state) => {
    const y = state.intStack[--state.intStackPointer];
    const staticComponent = interfaces.getStaticComponent(y);
    if (staticComponent === null) {
        state.intStackPointer++;
        return true;
    } else {
        cc_if_resume_pausebutton(staticComponent);
    }
};
ClientScriptOpCode._cc_resume_pausebutton.execute = (state) => {
    const y = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const z = y.getComponent();
    cc_if_resume_pausebutton(z);
};
function cc_if_resume_pausebutton(x: Component) {
    if (client.interfaceManager.member7346() === null) {
        client.interfaceManager.member7347(x);
        client.interfaceManager.resumePauseButton();
    }
}
ClientScriptOpCode._if_getlayer.execute = (state) => {
    const y = InterfaceCore.popStaticComponent(state);
    if (y === null) {
        return true;
    } else {
        state.intStack[state.intStackPointer++] = y.getCombinedID();
    }
};
ClientScriptOpCode._cc_getlayer.execute = (state) => {
    const y = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    state.intStack[state.intStackPointer++] = y.getComponent().getCombinedID();
};
function cc_if_getparentlayer(A: Component, z: InterfaceDefinition, state: ClientScriptState) {
    const x = client.interfaceManager.getParentLayer$1(A, z);
    if (x === null) {
        return true;
    }
    if (x === undefined) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = x.getParentLayer$0();
    }
}
ClientScriptOpCode._if_getparentlayer.execute = (state) => {
    return InterfaceCore.withStaticComponent(state, cc_if_getparentlayer);
};
ClientScriptOpCode._cc_getparentlayer.execute = (state) => {
    return InterfaceCore.withActiveComponent(state, cc_if_getparentlayer);
};
