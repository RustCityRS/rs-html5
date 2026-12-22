// 858 bootstrap.qg (module 454)
import { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
export const InterfaceCore = {} as {
    init: typeof s;
    member7319: typeof b;
    member7320: typeof g;
    member7324: typeof a;
    member7325: typeof e;
    member7326: typeof v;
    member7332: typeof u;
};
let h;
let k;
let n;
let componentPool;
const s = function (z, y, x) {
    h = z;
    k = y;
    n = x;
    componentPool = n.member7315();
};
InterfaceCore.init = s;
const b = function (state, A) {
    const y = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const B = y.member6988();
    const z = y.member6989();
    if (A(B, z, state)) {
        return true;
    }
};
InterfaceCore.member7319 = b;
const g = function (state, B) {
    const z = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const C = z.member6988();
    const A = z.member6989();
    let hooks = C.getHooks();
    if (hooks === undefined) {
        hooks = new HookProperties();
        C.setHooks(hooks);
    }
    if (B(C, hooks, A, state)) {
        return true;
    }
};
InterfaceCore.member7320 = g;
const a = function (state, A) {
    const y = state.intStack[--state.intStackPointer];
    const staticComponent = k.getStaticComponent(y);
    if (staticComponent === null) {
        state.intStackPointer++;
        return true;
    } else {
        const z = k.getInterface(y >> 16, true, n.member7323);
        if (A(staticComponent, z, state)) {
            state.intStackPointer++;
            return true;
        }
    }
};
InterfaceCore.member7324 = a;
const e = function (state, B) {
    const z = state.intStack[--state.intStackPointer];
    const staticComponent = k.getStaticComponent(z);
    if (staticComponent === null) {
        state.intStackPointer++;
        return true;
    } else {
        const A = k.getInterface(z >> 16, true, n.member7323);
        let hooks = staticComponent.getHooks();
        if (hooks === undefined) {
            hooks = new HookProperties();
            staticComponent.setHooks(hooks);
        }
        if (B(staticComponent, hooks, A, state)) {
            state.intStackPointer++;
            return true;
        }
    }
};
InterfaceCore.member7325 = e;
const v = function (state) {
    const y = state.intStack[--state.intStackPointer];
    const staticComponent = k.getStaticComponent(y);
    if (staticComponent === null) {
        state.intStackPointer++;
        return null;
    } else {
        return staticComponent;
    }
};
InterfaceCore.member7326 = v;
const u = function (itf, layerID, type, subID, dot, scriptSTate) {
    if (type === ComponentType.LAYER) {
        throw new Error('1139 ');
    }
    const layer = itf.member7327()[layerID];
    if (layer.member7328 === undefined) {
        return;
    }
    layer.member7329(subID, componentPool);
    const y = componentPool.member6988(k, itf.getInterfaceID(), layer.getParentLayerID(), layer.getParentLayerID(), subID, type);
    layer.member7330(subID, y);
    let F;
    if (dot) {
        F = scriptSTate.dotActiveComponent;
    } else {
        F = scriptSTate.activeComponent;
    }
    F.member7331(itf);
    F.member6990(y);
};
InterfaceCore.member7332 = u;
ClientScriptOpCode._cc_create.execute = function (state) {
    state.intStackPointer -= 3;
    const combinedID = state.intStack[state.intStackPointer];
    const type = state.intStack[state.intStackPointer + 1];
    const subID = state.intStack[state.intStackPointer + 2];
    const itf = k.getInterface(combinedID >>> 16, false, n.member7323);
    if (itf === null) {
        state.intStackPointer += 3;
        return true;
    }
    u(itf, combinedID & 65535, type, subID, state.dotCommand, state);
};
ClientScriptOpCode._cc_delete.execute = function (state) {
    const y = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    if (y.member6988().getStaticID() === -1) {
        if (state.dotCommand) {
            throw new Error('1140 ');
        } else {
            throw new Error('1141 ');
        }
    }
    const z = y.member7333();
    z.member7329(y.member6988().getStaticID(), componentPool);
};
ClientScriptOpCode._cc_deleteall.execute = function (state) {
    const staticComponent = k.getStaticComponent(state.intStack[--state.intStackPointer]);
    if (staticComponent === null) {
        state.intStackPointer++;
        return true;
    }
    if (staticComponent.member7334 === undefined || staticComponent.member7335 === undefined) {
        return;
    }
    staticComponent.member7336(componentPool);
};
ClientScriptOpCode._if_getnextsubid.execute = function (state) {
    const staticComponent = k.getStaticComponent(state.intStack[--state.intStackPointer]);
    if (staticComponent === null) {
        state.intStackPointer++;
        return true;
    }
    if (staticComponent.member7328 === undefined) {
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
ClientScriptOpCode._cc_getid.execute = function (state) {
    const y = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    state.intStack[state.intStackPointer++] = y.member6988().getStaticID();
};
ClientScriptOpCode._cc_find.execute = function (state) {
    state.intStackPointer -= 2;
    const A = state.intStack[state.intStackPointer];
    const x = state.intStack[state.intStackPointer + 1];
    let z;
    if (state.dotCommand) {
        z = state.dotActiveComponent;
    } else {
        z = state.activeComponent;
    }
    if (x === -1) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        const B = z.member7337(k, A, x);
        if (B === null) {
        }
        state.intStack[state.intStackPointer++] = B ? 1 : 0;
    }
};
ClientScriptOpCode._if_find.execute = function (state) {
    const z = state.intStack[--state.intStackPointer];
    let y;
    if (state.dotCommand) {
        y = state.dotActiveComponent;
    } else {
        y = state.activeComponent;
    }
    const A = y.member7338(k, z);
    if (A === null) {
        state.intStackPointer++;
        return true;
    } else {
        state.intStack[state.intStackPointer++] = A ? 1 : 0;
    }
};
const j = function (z, y, x) {
    q(z, y, m);
};
const t = function (z, y, x) {
    q(z, y, d);
};
var q = function (C, B, A) {
    if (C !== null) {
        const staticComponent = B.getStaticComponent(C.getLayerID());
        if (C.getStaticID() !== -1) {
            A(
                C,
                C.getStaticID(),
                staticComponent.member7328(),
                staticComponent.getDynamicChildrenWithOptionalRenderOrder(),
                staticComponent,
                staticComponent.member7335
            );
        } else if (staticComponent !== undefined) {
            var x = 0;
            var z = staticComponent.getStaticChildrenWithOptionalRenderOrder();
            for (; x < z.length; x++) {
                if (z[x] === C) {
                    break;
                }
            }
            if (x >= z.length) {
                return;
            }
            A(C, x, staticComponent.member7341(), z, staticComponent, staticComponent.member7342);
        } else {
            var x = 0;
            var z = B.getTopLevelComponents();
            for (; x < z.length; x++) {
                if (z[x] === C) {
                    break;
                }
            }
            if (x >= z.length) {
                return;
            }
            A(C, x, B.member7344(), z, B, B.setTopLevelComponents);
        }
    }
};
var m = function (D, x, A, z, C, B) {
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
};
var d = function (D, x, A, z, C, B) {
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
};
ClientScriptOpCode._if_sendtofront.execute = function (state) {
    return a(state, j);
};
ClientScriptOpCode._cc_sendtofront.execute = function (state) {
    return b(state, j);
};
ClientScriptOpCode._if_sendtoback.execute = function (state) {
    return a(state, t);
};
ClientScriptOpCode._cc_sendtoback.execute = function (state) {
    return b(state, t);
};
ClientScriptOpCode._if_resume_pausebutton.execute = function (state) {
    const y = state.intStack[--state.intStackPointer];
    const staticComponent = k.getStaticComponent(y);
    if (staticComponent === null) {
        state.intStackPointer++;
        return true;
    } else {
        cc_if_resume_pausebutton(staticComponent);
    }
};
ClientScriptOpCode._cc_resume_pausebutton.execute = function (state) {
    const y = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    const z = y.member6988();
    cc_if_resume_pausebutton(z);
};
var cc_if_resume_pausebutton = function (x) {
    if (n.member7346() === null) {
        n.member7347(x);
        n.resumePauseButton();
    }
};
ClientScriptOpCode._if_getlayer.execute = function (state) {
    const y = v(state);
    if (y === null) {
        return true;
    } else {
        state.intStack[state.intStackPointer++] = y.getCombinedID();
    }
};
ClientScriptOpCode._cc_getlayer.execute = function (state) {
    const y = state.dotCommand ? state.dotActiveComponent : state.activeComponent;
    state.intStack[state.intStackPointer++] = y.member6988().getCombinedID();
};
const cc_if_getparentlayer = function (A, z, state) {
    const x = n.getParentLayer$1(A, z);
    if (x === null) {
        return true;
    }
    if (x === undefined) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = x.getParentLayer$0();
    }
};
ClientScriptOpCode._if_getparentlayer.execute = function (state) {
    return a(state, cc_if_getparentlayer);
};
ClientScriptOpCode._cc_getparentlayer.execute = function (state) {
    return b(state, cc_if_getparentlayer);
};
