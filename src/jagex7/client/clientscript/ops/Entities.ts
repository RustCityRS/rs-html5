// 858 bootstrap.sg (module 604)
import { vec3 } from '../../../glMatrix/vec3';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { InterfaceCore } from './InterfaceCore';
import { ScreenSpace } from '../../../game/runetek5/scene/ScreenSpace';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { quat4 } from '../../../glMatrix/quat4';
import { MapConstants } from '../../../constants/MapConstants';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
export class Entities {
    static init(n) {
        client = n;
    }
}
let client;
const j = new Float32Array(3);
const i = new Float32Array(4);
const c = vec3.create();
const coordGrid = new CoordGrid();
const coordFine = new CoordFine();
const d = InterfaceCore.member7332;
const h = function (state, o, n) {
    n[1] += state.intStack[--state.intStackPointer];
    ScreenSpace.member8220(n, o.getWorld(), true);
    const r = client.interfaceManager.member9097();
    state.intStack[state.intStackPointer++] = r.x + Math.floor(((n[0] + 1) * r.w) / 2);
    state.intStack[state.intStackPointer++] = r.y + Math.floor(((n[1] + 1) * r.h) / 2);
    state.intStack[state.intStackPointer++] = Math.floor(n[2]);
};
const m = function (state, n) {
    const o = n.member4066();
    let r = false;
    i[0] = i[1] = i[2] = i[3] = 0;
    if (o !== null) {
        r = n.member4068();
        if (r) {
            o.member4102(i);
        }
    }
    state.intStack[state.intStackPointer++] = r ? 1 : 0;
    state.intStack[state.intStackPointer++] = i[0];
    state.intStack[state.intStackPointer++] = i[1];
    state.intStack[state.intStackPointer++] = i[2];
    state.intStack[state.intStackPointer++] = i[3];
};
ClientScriptOpCode._get_entity_screen_position.execute = function (state) {
    quat4.set(state.activeEntity.getNode().getWorldTranslation(), j);
    h(state, state.activeEntity, j);
};
ClientScriptOpCode._get_loc_screen_position.execute = function (state) {
    quat4.set(state.activeLocation.getNode().getWorldTranslation(), j);
    h(state, state.activeLocation, j);
};
ClientScriptOpCode._get_obj_screen_position.execute = function (state) {
    quat4.set(state.activeObjStack.getNode().getWorldTranslation(), j);
    j[0] += MapConstants.FINE_PER_TILE / 2;
    j[2] += MapConstants.FINE_PER_TILE / 2;
    h(state, state.activeObjStack, j);
};
ClientScriptOpCode._get_entity_overlay_height.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeEntity.getOverlayHeight();
};
ClientScriptOpCode._get_loc_overlay_height.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeLocation.getOverlayHeight();
};
ClientScriptOpCode._get_obj_overlay_height.execute = function (state) {
    state.intStack[state.intStackPointer++] = state.activeObjStack.getOverlayHeight();
};
ClientScriptOpCode._get_entity_bounding_box.execute = function (state) {
    m(state, state.activeEntity);
};
ClientScriptOpCode._get_loc_bounding_box.execute = function (state) {
    m(state, state.activeLocation);
};
ClientScriptOpCode._get_obj_bounding_box.execute = function (state) {
    m(state, state.activeObjStack);
};
ClientScriptOpCode._is_targeted_entity.execute = function (state) {
    let q = 0;
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        q = userDetails.member7928() === state.activeEntity.getParentLayer$0() ? 1 : 0;
    }
    state.intStack[state.intStackPointer++] = q;
};
ClientScriptOpCode._get_entity_say.execute = function (state) {
    const o = state.activeEntity.member7692();
    if (o === undefined) {
        state.objectStack[state.objectStackPointer++] = '';
    } else {
        state.objectStack[state.objectStackPointer++] = o.member3608();
    }
};
ClientScriptOpCode._get_displayname_withextras.execute = function (state) {
    state.objectStack[state.objectStackPointer++] = state.activeEntity.member7674(true);
};
ClientScriptOpCode._movescripted.execute = function (state) {
    state.intStackPointer -= 2;
    const s = state.intStack[state.intStackPointer];
    if (state.intStack[state.intStackPointer + 1] === -1) {
        throw new Error('975 ');
    }
    const q = new CoordGrid(state.intStack[state.intStackPointer + 1]);
    if (s !== MoveSpeed.member6111 && s !== MoveSpeed.WALK && s !== MoveSpeed.member6113) {
        throw new Error('976 ' + s);
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.MOVE_SCRIPTED);
    message.packet.p1(s);
    message.packet.p2_alt3(q.z);
    message.packet.p2_alt1(q.x);
    connection.sendClientMessage(message);
};
const e = 0.35;
ClientScriptOpCode._getgridcoordrelativetocamera.execute = function (state) {
    let q = state.intStack[--state.intStackPointer];
    const u = q > 0;
    q = Math.abs(q);
    const y = client.mainLogicManager.member8954();
    if (y.member8880() === undefined) {
        state.intStack[state.intStackPointer++] = -1;
        return;
    }
    if (client.getUserDetails() !== undefined) {
        const player = client.getUserDetails().getPlayer();
        if (player !== undefined) {
            player.member7721(coordFine);
            if (coordFine.position[0] % MapConstants.FINE_PER_TILE === 0 && coordFine.position[2] % MapConstants.FINE_PER_TILE === 0) {
                state.intStack[state.intStackPointer++] = -1;
                return;
            }
            player.member7719(coordGrid);
            y.getViewMatrix(c);
            const A = c[0];
            const s = c[2];
            let t = Math.acos(A * Math.sqrt(A * A + s * s));
            if (s < 0) {
                t = Math.PI - t + Math.PI;
            }
            let v = -Math.sin(t) * q;
            let r = Math.cos(t) * q;
            let B = Math.round(v);
            let z = Math.round(r);
            v = Math.abs(v);
            r = Math.abs(r);
            if (v > 0 && r > 0) {
                const n = v > r ? r / v : v / r;
                if (n > e) {
                    B = B > 0 ? q : -q;
                    z = z > 0 ? q : -q;
                } else if (v > r) {
                    z = 0;
                } else if (v < r) {
                    B = 0;
                }
            }
            if (u) {
                coordGrid.x += B;
                coordGrid.z += z;
            } else {
                coordGrid.x -= B;
                coordGrid.z -= z;
            }
            state.intStack[state.intStackPointer++] = coordGrid.pack();
        }
    }
};
