// 858 bootstrap.yi (module 644)
import { quat4 } from '../../../glMatrix/quat4';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CameraState } from '../../../game/runetek5/camera/CameraState';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { AngleUtils } from '../../../math/AngleUtils';
import { MapConstants } from '../../../constants/MapConstants';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { CameraMovement } from '../../../game/runetek5/camera/CameraMovement';
import { LookatMode } from '../../../game/runetek5/camera/LookatMode';
import { PositionMode } from '../../../game/runetek5/camera/PositionMode';
import { vec3 } from '../../../glMatrix/vec3';
import { IntersectionTests } from '../../../math/IntersectionTests';
import { ShakeMode } from '../../../game/runetek5/camera/effects/ShakeMode';
import { Shake } from '../../../game/runetek5/camera/effects/Shake';
import { ZTilt } from '../../../game/runetek5/camera/effects/ZTilt';
import { CameraEffectType } from '../../../game/runetek5/camera/effects/CameraEffectType';
export const Camera = {} as { init: typeof c };
let client;
let q;
const c = function (s, t) {
    client = s;
    q = t;
};
Camera.init = c;
const j = new Float64Array(3);
const n = new Float64Array(3);
const m = new Float64Array(3);
const k = new Float64Array(3);
const e = quat4.create();
const d = [1, 0, 0];
const b = [0, 1, 0];
const r = [0, 0, 1];
const o = 1000;
ClientScriptOpCode._cam_modeisfollowplayer.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8954().member8874() === CameraState.member8863 ? 1 : 0;
};
ClientScriptOpCode._cam_forceangle.execute = function (state) {
    if (!client.getUserDetails()) {
        return true;
    }
    const t = client.mainLogicManager.member8953();
    if (!t.ready()) {
        return true;
    }
    state.intStackPointer -= 2;
    let u = state.intStack[state.intStackPointer + 1];
    let v = state.intStack[state.intStackPointer];
    if (t.member8804()) {
        v = Math.min(CameraHelpers.member4661, Math.max(CameraHelpers.member4660, v));
        u %= AngleUtils.member4431;
        if (u < 0) {
            u += AngleUtils.member4431;
        }
    }
    CameraHelpers.member4672(v, u, 0, e);
    t.member8810(e, v, u);
};
ClientScriptOpCode._cam_setfollowheight.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._cam_getfollowheight.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._cam_getangle_xa.execute = function (state) {
    if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
        return true;
    }
    client.mainLogicManager.member8953().member8809(e, j);
    state.intStack[state.intStackPointer++] = j[0];
};
ClientScriptOpCode._cam_getangle_ya.execute = function (state) {
    if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
        return true;
    }
    client.mainLogicManager.member8953().member8809(e, j);
    state.intStack[state.intStackPointer++] = j[1];
};
ClientScriptOpCode._cam_reset.execute = function (state) {
    client.mainLogicManager.member7727(q.getGraphicsDefaults().member7728());
};
ClientScriptOpCode._cam2_legacycam_ready.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8953().ready() ? 1 : 0;
};
ClientScriptOpCode._cam_moveto.execute = function (state) {
    if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
        return true;
    }
    state.intStackPointer -= 4;
    const B = state.intStack[state.intStackPointer];
    let C = state.intStack[state.intStackPointer + 1] << MapConstants.TILE_BITS_SCALE;
    const z = state.intStack[state.intStackPointer + 2];
    const A = state.intStack[state.intStackPointer + 3];
    const x = client.mainLogicManager.getWorldOrigin();
    const v = ((B >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const u = (B & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const s = client.mainLogicManager.member8967(v, u);
    if (s === -1) {
        state.intStackPointer += 4;
        return true;
    }
    C += s;
    const y = client.mainLogicManager.member8951();
    client.mainLogicManager.member8954().member3621(j);
    if (y) {
        client.mainLogicManager.member8955(false);
    }
    client.mainLogicManager.member8953().moveTo(v, u, C, z, A, true, j);
    if (y) {
        client.mainLogicManager.member8954().member8907(j);
        client.mainLogicManager.member8953().lookAt(j[0], j[2], j[1], z, CameraHelpers.member4669, true, j);
    }
};
ClientScriptOpCode._cam_lookat.execute = function (state) {
    if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
        return true;
    }
    state.intStackPointer -= 4;
    const B = state.intStack[state.intStackPointer];
    let C = state.intStack[state.intStackPointer + 1] << MapConstants.TILE_BITS_SCALE;
    const z = state.intStack[state.intStackPointer + 2];
    const A = state.intStack[state.intStackPointer + 3];
    const x = client.mainLogicManager.getWorldOrigin();
    const v = ((B >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const u = (B & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const s = client.mainLogicManager.member8967(v, u);
    if (s === -1) {
        state.intStackPointer += 4;
        return true;
    }
    C += s;
    const y = client.mainLogicManager.member8951();
    client.mainLogicManager.member8954().member8907(j);
    if (y) {
        client.mainLogicManager.member8955(false);
    }
    client.mainLogicManager.member8953().lookAt(v, u, C, z, A, true, j);
    if (y) {
        client.mainLogicManager.member8954().member3621(j);
        client.mainLogicManager.member8953().moveTo(j[0], j[2], j[1], z, CameraHelpers.member4669, true, j);
    }
};
ClientScriptOpCode._cam_followcoord.execute = function (state) {
    if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
        return true;
    }
    const t = state.intStack[--state.intStackPointer];
    const y = ((t >> 14) & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const v = (t & 16383) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const x = client.mainLogicManager.member8967(y, v);
    if (x === -1) {
        state.intStackPointer++;
        return true;
    }
    const s = CameraHelpers.member4676(y, v, x, client.sceneManager.getActiveWorld());
    if (q.getGraphicsDefaults().member7728()) {
        client.mainLogicManager.member8955(false);
    }
    client.mainLogicManager.member8953().member8936(s, client.gameStateManager.getGameCycle());
};
ClientScriptOpCode._movecoord.execute = function (state) {
    state.intStackPointer -= 4;
    let u = state.intStack[state.intStackPointer];
    const s = state.intStack[state.intStackPointer + 1];
    const x = state.intStack[state.intStackPointer + 2];
    const t = state.intStack[state.intStackPointer + 3];
    u += s << 14;
    u += x << 28;
    u += t;
    state.intStack[state.intStackPointer++] = u;
};
ClientScriptOpCode._cam_smoothreset.execute = function (state) {
    if (q.getGraphicsDefaults().member7728()) {
        client.mainLogicManager.member8957();
    } else {
        if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
            return true;
        }
        const userDetails = client.getUserDetails();
        if (userDetails !== undefined) {
            client.mainLogicManager.member8953().member8938(userDetails.getPlayer(), client.gameStateManager.getGameCycle());
        }
    }
};
ClientScriptOpCode._cam_removeroof.execute = function (state) {
    const s = state.intStack[--state.intStackPointer];
    client.mainLogicManager.member3930(s !== -1);
};
ClientScriptOpCode._spline_new.execute = function (state) {
    state.intStackPointer -= 2;
    const u = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    client.mainLogicManager.member8956().member8944(u, t);
};
ClientScriptOpCode._spline_addpoint.execute = function (state) {
    state.intStackPointer -= 7;
    const A = state.intStack[state.intStackPointer];
    const y = state.intStack[state.intStackPointer + 1];
    const s = state.intStack[state.intStackPointer + 2];
    const u = state.intStack[state.intStackPointer + 3];
    const x = state.intStack[state.intStackPointer + 4];
    const z = state.intStack[state.intStackPointer + 5];
    const t = AngleConversion.member4655(state.intStack[state.intStackPointer + 6]);
    j[0] = ((s >> 14) & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    j[1] = u << MapConstants.TILE_BITS_SCALE;
    j[2] = (s & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    n[0] = ((x >> 14) & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    n[1] = z << MapConstants.TILE_BITS_SCALE;
    n[2] = (x & (16383 + 0.5)) * MapConstants.FINE_PER_TILE;
    client.mainLogicManager.member8956().member8945(A, y, j, n, t);
};
ClientScriptOpCode._spline_length.execute = function (state) {
    const u = state.intStack[--state.intStackPointer];
    const s = client.mainLogicManager.member8956().member8946(u);
    state.intStack[state.intStackPointer++] = s;
};
ClientScriptOpCode._cam_movealong.execute = function (state) {
    if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
        return true;
    }
    state.intStackPointer -= 6;
    const v = client.mainLogicManager.member8956();
    const z = state.intStack[state.intStackPointer];
    let E = v.member8947(z);
    if (E === undefined) {
        throw new Error('1759 ');
    }
    const u = state.intStack[state.intStackPointer + 1];
    E = E.member8789(u, u + 1);
    const F = state.intStack[state.intStackPointer + 2];
    const C = state.intStack[state.intStackPointer + 3];
    const G = F / v.member8943;
    const A = C / v.member8943;
    const D = state.intStack[state.intStackPointer + 4];
    let B = v.member8947(D);
    if (B === undefined) {
        throw new Error('1760 ');
    }
    const y = state.intStack[state.intStackPointer + 5];
    B = B.member8789(y, y + 1);
    const x = F / v.member8943;
    const s = C / v.member8943;
    if (q.getGraphicsDefaults().member7728()) {
        client.mainLogicManager.member8955(false);
    }
    client.mainLogicManager.member8953().member8940(E, G, A, B, x, s);
};
ClientScriptOpCode._cam_inc_x.execute = function (state) {
    if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
        return true;
    }
    client.mainLogicManager.member8953().member8929();
};
ClientScriptOpCode._cam_dec_x.execute = function (state) {
    if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
        return true;
    }
    client.mainLogicManager.member8953().member8930();
};
ClientScriptOpCode._cam_inc_y.execute = function (state) {
    if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
        return true;
    }
    client.mainLogicManager.member8953().member8932();
};
ClientScriptOpCode._cam_dec_y.execute = function (state) {
    if (!client.getUserDetails() || !client.mainLogicManager.member8953().ready()) {
        return true;
    }
    client.mainLogicManager.member8953().member8931();
};
ClientScriptOpCode._viewport_setfov.execute = function (state) {
    state.intStackPointer -= 2;
    let u = state.intStack[state.intStackPointer];
    let s = state.intStack[state.intStackPointer + 1];
    u = (CameraHelpers.member4666 * 256) / u;
    s = (CameraHelpers.member4666 * 256) / s;
    client.mainLogicManager.member8953().member8896(u, s);
    client.mainLogicManager.member8952().member8896(u, s);
};
ClientScriptOpCode._viewport_setzoom.execute = function (state) {
    state.intStackPointer -= 2;
    client.mainLogicManager.member8953().member8926(state.intStack[state.intStackPointer], state.intStack[state.intStackPointer + 1]);
};
ClientScriptOpCode._viewport_clampfov.execute = function (state) {
    state.intStackPointer -= 4;
    let x = state.intStack[state.intStackPointer];
    if (x <= 0) {
        x = 0;
    } else {
        x = (CameraHelpers.member4666 * 256) / x;
    }
    let v = state.intStack[state.intStackPointer + 1];
    if (v <= 0) {
        v = 0;
    } else {
        v = (CameraHelpers.member4666 * 256) / v;
    }
    let t = state.intStack[state.intStackPointer + 2];
    if (t <= 0) {
        t = 0;
    } else {
        t = (CameraHelpers.member4667 * 256 * CameraHelpers.member4665) / t;
    }
    let s = state.intStack[state.intStackPointer + 3];
    if (s <= 0) {
        s = 0;
    } else {
        s = (CameraHelpers.member4667 * 256 * CameraHelpers.member4665) / s;
    }
    client.mainLogicManager.member8953().member8899(x, v, t, s);
    client.mainLogicManager.member8952().member8899(x, v, t, s);
};
ClientScriptOpCode._viewport_geteffectivesize.execute = function (state) {
    const s = client.interfaceManager.member7537();
    if (s !== undefined) {
        state.intStack[state.intStackPointer++] = s.getCurrentWidth();
        state.intStack[state.intStackPointer++] = s.getCurrentHeight();
    } else {
        state.intStack[state.intStackPointer++] = -1;
        state.intStack[state.intStackPointer++] = -1;
    }
};
ClientScriptOpCode._viewport_getfov.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8953().member8897();
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8953().member8898();
};
ClientScriptOpCode._viewport_getzoom.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8953().member8927();
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8953().member8928();
};
ClientScriptOpCode._cam2_isenabled.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8954().member8874() === CameraState.member8868 ? 1 : 0;
};
ClientScriptOpCode._cam2_enable.execute = function (state) {
    const s = state.intStack[--state.intStackPointer] === 1;
    client.mainLogicManager.member8955(s);
};
ClientScriptOpCode._cam2_setlookatmode.execute = function (state) {
    const s = state.intStack[--state.intStackPointer];
    client.mainLogicManager.member8952().member8882(s, false);
};
ClientScriptOpCode._cam2_setpositionmode.execute = function (state) {
    const s = state.intStack[--state.intStackPointer];
    client.mainLogicManager.member8952().member8884(s, false);
};
ClientScriptOpCode._cam2_setlookatacceleration.execute = function (state) {
    state.intStackPointer -= 2;
    let s = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    if (s === -1) {
        s = CameraMovement.member4747;
    }
    j[0] = s;
    j[1] = s;
    j[2] = s;
    client.mainLogicManager.member8952().member8913(j);
    client.mainLogicManager.member8952().member8911(t / o);
};
ClientScriptOpCode._cam2_setpositionacceleration.execute = function (state) {
    state.intStackPointer -= 2;
    let s = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    if (s === -1) {
        s = CameraMovement.member4747;
    }
    j[0] = s;
    j[1] = s;
    j[2] = s;
    client.mainLogicManager.member8952().member8914(j);
    client.mainLogicManager.member8952().member8912(t / o);
};
ClientScriptOpCode._cam2_setlookatmaxspeed.execute = function (state) {
    state.intStackPointer -= 2;
    const s = state.intStack[state.intStackPointer];
    j[0] = s;
    j[1] = s;
    j[2] = s;
    client.mainLogicManager.member8952().member8915(j);
};
ClientScriptOpCode._cam2_setpositionmaxspeed.execute = function (state) {
    state.intStackPointer -= 2;
    const s = state.intStack[state.intStackPointer];
    j[0] = s;
    j[1] = s;
    j[2] = s;
    client.mainLogicManager.member8952().member8916(j);
};
ClientScriptOpCode._cam2_setlookatpoint_point.execute = function (state) {
    const s = state.objectStack[--state.objectStackPointer];
    if (client.mainLogicManager.member8952().member8881() === LookatMode.member8854) {
        client.mainLogicManager.member8952().member8920(s);
    }
};
ClientScriptOpCode._cam2_setfieldofview.execute = function (state) {
    state.intStackPointer -= 2;
    let s = 2 * state.intStack[state.intStackPointer],
        t = 2 * state.intStack[state.intStackPointer + 1];
    s = AngleConversion.member4655(s);
    t = AngleConversion.member4655(t);
    if (s < 0) {
        s += 2 * Math.PI;
    }
    if (t < 0) {
        t += 2 * Math.PI;
    }
    client.mainLogicManager.member8952().member8901(t, s);
};
ClientScriptOpCode._cam2_setpositionpoint_point.execute = function (state) {
    const s = state.objectStack[--state.objectStackPointer];
    if (client.mainLogicManager.member8952().member8883() === PositionMode.member8854) {
        client.mainLogicManager.member8952().member8921(s);
    }
};
ClientScriptOpCode._cam2_getpositionpoint_point.execute = function (state) {
    if (client.mainLogicManager.member8952().member8883() === PositionMode.member8854) {
        state.objectStack[state.objectStackPointer++] = client.mainLogicManager.member8952().member7721();
    }
};
ClientScriptOpCode._cam2_setlookatspline_spline.execute = function (state) {
    if (client.mainLogicManager.member8952().member8881() === LookatMode.member8855) {
    }
};
ClientScriptOpCode._cam2_setpositionspline_spline.execute = function (state) {
    if (client.mainLogicManager.member8952().member8883() === PositionMode.member8855) {
    }
};
ClientScriptOpCode._cam2_getpositionentity_lookatangleoffsets.execute = function (state) {
    const s = state.intStack[--state.intStackPointer];
    if (
        client.mainLogicManager.member8952().member8881() === LookatMode.member7539 &&
        client.mainLogicManager.member8952().member8883() === PositionMode.member7539
    ) {
        const B = j;
        client.mainLogicManager.member8952().member8904(B);
        const v = vec3.set(B, n);
        v[1] += s;
        const y = m;
        client.mainLogicManager.member8952().member8907(y);
        const x = k;
        vec3.subtract(y, v, x);
        vec3.normalize(x);
        client.mainLogicManager.member8952().member8906(n);
        const A = vec3.length(n);
        const u = IntersectionTests.member1555(y, x, B, A);
        let C = undefined;
        if (u === undefined) {
            throw new Error('1761 ');
        } else if (u.member1557 === undefined) {
            C = vec3.set(u.member1556, k);
        } else if (vec3.length(vec3.subtract(y, u.member1556, k)) < vec3.length(vec3.subtract(y, u.member1557, k))) {
            C = vec3.set(u.member1557, k);
        } else {
            C = vec3.set(u.member1556, k);
        }
        const z = Math.atan2(B[0] - C[0], B[2] - C[2]);
        state.intStack[state.intStackPointer++] = 0;
        state.intStack[state.intStackPointer++] = AngleConversion.member4657(-z);
    } else {
        throw new Error('1762 ');
    }
};
ClientScriptOpCode._cam2_getpositionentity_lookatangle.execute = function (state) {
    if (
        client.mainLogicManager.member8952().member8881() === LookatMode.member7539 &&
        client.mainLogicManager.member8952().member8883() === PositionMode.member7539
    ) {
        const s = j;
        client.mainLogicManager.member8952().member8904(s);
        const t = n;
        client.mainLogicManager.member8952().member8908(n);
        vec3.subtract(s, t, m);
        const v = Math.atan2(m[0], m[2]);
        state.intStack[state.intStackPointer++] = AngleConversion.member4657(-v);
    } else {
        throw new Error('1763 ');
    }
};
ClientScriptOpCode._cam2_getpositionentity_lookatdistance.execute = function (state) {
    if (
        client.mainLogicManager.member8952().member8881() === LookatMode.member7539 &&
        client.mainLogicManager.member8952().member8883() === PositionMode.member7539
    ) {
        const s = j;
        client.mainLogicManager.member8952().member8904(j);
        const t = n;
        client.mainLogicManager.member8952().member8908(n);
        vec3.subtract(s, t, m);
        state.intStack[state.intStackPointer++] = vec3.length(m);
    } else {
        throw new Error('1764 ');
    }
};
ClientScriptOpCode._cam2_getpositionentity_angleoffsets.execute = function (state) {
    if (client.mainLogicManager.member8952().member8883() === PositionMode.member7539) {
        client.mainLogicManager.member8952().member8809(e);
        quat4.multiplyVec3(e, r, j);
        const v = Math.PI / 2 - Math.acos(j[1]);
        const x = Math.atan2(j[0], j[2]);
        const s = AngleConversion.member4657(v);
        const t = AngleConversion.member4657(x);
        state.intStack[state.intStackPointer++] = s;
        state.intStack[state.intStackPointer++] = t;
    } else {
        throw new Error('1765 ');
    }
};
ClientScriptOpCode._cam2_setpositionentity_player.execute = function (state) {
    if (client.mainLogicManager.member8952().member8883() !== PositionMode.member7539) {
        throw new Error('1766 ');
    }
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined && userDetails.getPlayer() !== undefined) {
        i(state, userDetails.getPlayer());
    }
};
ClientScriptOpCode._cam2_setpositionentity_npc.execute = function (state) {
    if (client.mainLogicManager.member8952().member8883() !== PositionMode.member7539) {
        throw new Error('1767 ');
    }
    i(state, state.activeEntity);
};
var i = function (state, x) {
    state.intStackPointer -= 7;
    const y = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    const A = state.intStack[state.intStackPointer + 2];
    const B = state.intStack[state.intStackPointer + 3];
    const z = state.intStack[state.intStackPointer + 4];
    const v = state.intStack[state.intStackPointer + 5] === 1;
    const u = state.intStack[state.intStackPointer + 6];
    client.mainLogicManager.member8952().member8813(x, y, t, A, B, z, v, u);
};
ClientScriptOpCode._cam2_setlookatentity_player.execute = function (state) {
    if (client.mainLogicManager.member8952().member8883() !== PositionMode.member7539) {
        throw new Error('1768 ');
    }
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined && userDetails.getPlayer() !== undefined) {
        g(state, userDetails.getPlayer());
    }
};
ClientScriptOpCode._cam2_setlookatentity_npc.execute = function (state) {
    if (client.mainLogicManager.member8952().member8883() !== PositionMode.member7539) {
        throw new Error('1769 ');
    }
    g(state, state.activeEntity);
};
var g = function (state, u) {
    state.intStackPointer -= 4;
    const s = state.intStack[state.intStackPointer];
    const y = state.intStack[state.intStackPointer + 1];
    const t = state.intStack[state.intStackPointer + 2];
    const x = state.intStack[state.intStackPointer + 3] === 1;
    client.mainLogicManager.member8952().member8741(u, s, y, t, x);
};
ClientScriptOpCode._cam2_setlinearmovementmode.execute = function (state) {
    const s = state.intStack[--state.intStackPointer];
    if (CameraMovement.member4746(s)) {
        client.mainLogicManager.member8952().member8892(s);
    }
};
ClientScriptOpCode._cam2_setlookatangularinterpolation.execute = function (state) {
    client.mainLogicManager.member8952().member8911(state.intStack[--state.intStackPointer] / 1000);
};
ClientScriptOpCode._cam2_setpositionangularinterpolation.execute = function (state) {
    client.mainLogicManager.member8952().member8912(state.intStack[--state.intStackPointer] / 1000);
};
ClientScriptOpCode._cam2_setspringproperties.execute = function (state) {
    state.intStackPointer -= 4;
    const v = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    const s = state.intStack[state.intStackPointer + 2];
    const u = state.intStack[state.intStackPointer + 3] / 1000;
    client.mainLogicManager.member8952().member8917([v, t, s], u);
};
ClientScriptOpCode._cam2_setlookatspringproperties.execute = function (state) {
    state.intStackPointer -= 4;
    const v = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    const s = state.intStack[state.intStackPointer + 2];
    const u = state.intStack[state.intStackPointer + 3] / 1000;
    client.mainLogicManager.member8952().member8918([v, t, s], u);
};
ClientScriptOpCode._cam2_setpositionspringproperties.execute = function (state) {
    state.intStackPointer -= 4;
    const v = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    const s = state.intStack[state.intStackPointer + 2];
    const u = state.intStack[state.intStackPointer + 3] / 1000;
    client.mainLogicManager.member8952().member8919([v, t, s], u);
};
ClientScriptOpCode._cam2_setlookatacceleration_axis.execute = function (state) {
    state.intStackPointer -= 4;
    const x = state.intStack[state.intStackPointer];
    const u = state.intStack[state.intStackPointer + 1];
    const t = state.intStack[state.intStackPointer + 2];
    const v = state.intStack[state.intStackPointer + 3];
    const s = [
        x === -1 ? CameraMovement.member4747 : x,
        u === -1 ? CameraMovement.member4747 : u,
        t === -1 ? CameraMovement.member4747 : t
    ];
    client.mainLogicManager.member8952().member8913(s);
    client.mainLogicManager.member8952().member8911(v / 1000);
};
ClientScriptOpCode._cam2_setpositionacceleration_axis.execute = function (state) {
    state.intStackPointer -= 4;
    const x = state.intStack[state.intStackPointer];
    const u = state.intStack[state.intStackPointer + 1];
    const t = state.intStack[state.intStackPointer + 2];
    const v = state.intStack[state.intStackPointer + 3];
    const s = [
        x === -1 ? CameraMovement.member4747 : x,
        u === -1 ? CameraMovement.member4747 : u,
        t === -1 ? CameraMovement.member4747 : t
    ];
    client.mainLogicManager.member8952().member8914(s);
    client.mainLogicManager.member8952().member8912(v / 1000);
};
ClientScriptOpCode._cam2_setlookatmaxspeed_axis.execute = function (state) {
    state.intStackPointer -= 4;
    const u = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    const s = state.intStack[state.intStackPointer + 2];
    client.mainLogicManager.member8952().member8915([u, t, s]);
};
ClientScriptOpCode._cam2_setpositionmaxspeed_axis.execute = function (state) {
    state.intStackPointer -= 4;
    const u = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1];
    const s = state.intStack[state.intStackPointer + 2];
    client.mainLogicManager.member8952().member8916([u, t, s]);
};
ClientScriptOpCode._cam2_getcontrolmode.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8952().member8876() ? 1 : 0;
};
ClientScriptOpCode._cam2_getlookatmode.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8952().member8881();
};
ClientScriptOpCode._cam2_getpositionmode.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.mainLogicManager.member8952().member8883();
};
ClientScriptOpCode._cam2_setcollisionmode.execute = function (state) {
    state.intStackPointer -= 2;
    const u = state.intStack[state.intStackPointer] == 1;
    const s = state.intStack[state.intStackPointer + 1] == 1;
    client.mainLogicManager.member8952().member8890(u, s);
};
ClientScriptOpCode._cam2_setpositionpointcollision.execute = function (state) {
    if (client.mainLogicManager.member8952().member8883() === PositionMode.member8854) {
        client.mainLogicManager
            .member8952()
            .member8880()
            .member8872(state.intStack[--state.intStackPointer] === 1);
    }
};
ClientScriptOpCode._cam2_setfieldofviewscreen.execute = function (state) {
    state.intStackPointer -= 3;
    const v = state.intStack[state.intStackPointer];
    const y = state.intStack[state.intStackPointer + 1];
    const x = state.intStack[state.intStackPointer + 2];
    const s = 4 * Math.atan(v / 2 / x);
    const t = 4 * Math.atan(y / 2 / x);
    client.mainLogicManager.member8952().member8901(t, s);
};
ClientScriptOpCode._cam2_settraildistance.execute = function (state) {
    state.intStackPointer -= 2;
    const u = state.intStack[state.intStackPointer];
    const t = state.intStack[state.intStackPointer + 1] / 1000;
    client.mainLogicManager.member8952().member8893(u, t);
};
ClientScriptOpCode._cam2_setdepthplanes.execute = function (state) {
    state.intStackPointer -= 2;
    const t = state.intStack[state.intStackPointer];
    client.mainLogicManager.member8952().member3627(t);
};
ClientScriptOpCode._cam2_setsnapdistances.execute = function (state) {
    state.intStackPointer -= 3;
    client.mainLogicManager
        .member8952()
        .member8894(
            state.intStack[state.intStackPointer],
            state.intStack[state.intStackPointer + 1],
            state.intStack[state.intStackPointer + 2]
        );
};
ClientScriptOpCode._cam2_resetsnapdistances.execute = function (state) {
    client.mainLogicManager.member8952().member8895();
};
ClientScriptOpCode._cam2_setlookatorientation_vector.execute = function (state) {
    state.intStackPointer -= 3;
    if (client.mainLogicManager.member8952().member8881() !== LookatMode.member8856) {
        throw new Error('1770 ');
    }
    client.mainLogicManager
        .member8952()
        .member8879()
        .member6095(
            state.intStack[state.intStackPointer],
            state.intStack[state.intStackPointer + 1],
            state.intStack[state.intStackPointer + 2]
        );
};
ClientScriptOpCode._cam2_setlookatorientation_yrotation.execute = function (state) {
    if (client.mainLogicManager.member8952().member8881() !== LookatMode.member8856) {
        throw new Error('1771 ');
    }
    client.mainLogicManager.member8952().member8879().member6093(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._cam2_setlookatorientation_xrotation.execute = function (state) {
    if (client.mainLogicManager.member8952().member8881() !== LookatMode.member8856) {
        throw new Error('1772 ');
    }
    client.mainLogicManager.member8952().member8879().member6094(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._cam2_setlookatorientation_xmovement.execute = function (state) {
    if (
        client.mainLogicManager.member8952().member8881() !== LookatMode.member8856 ||
        client.mainLogicManager.member8952().member8883() !== PositionMode.member8854
    ) {
        throw new Error('1773 ');
    }
    client.mainLogicManager.member8952().member8879().member6089(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._cam2_setlookatorientation_zmovement.execute = function (state) {
    if (
        client.mainLogicManager.member8952().member8881() !== LookatMode.member8856 ||
        client.mainLogicManager.member8952().member8883() !== PositionMode.member8854
    ) {
        throw new Error('1774 ');
    }
    client.mainLogicManager.member8952().member8879().member6090(state.intStack[--state.intStackPointer]);
};
ClientScriptOpCode._cam2_setlookatorientation_maxdistanceclamping.execute = function (state) {
    state.intStackPointer -= 6;
    const s = state.objectStack[--state.objectStackPointer];
    if (client.mainLogicManager.member8952().member8881() !== LookatMode.member8856) {
        throw new Error('1775 ');
    }
    client.mainLogicManager
        .member8952()
        .member8879()
        .member6096(
            s.position,
            state.intStack[state.intStackPointer],
            state.intStack[state.intStackPointer + 1],
            state.intStack[state.intStackPointer + 2],
            state.intStack[state.intStackPointer + 3],
            state.intStack[state.intStackPointer + 4],
            state.intStack[state.intStackPointer + 5]
        );
};
ClientScriptOpCode._cam2_addeffect_shake.execute = function (state) {
    state.intStackPointer -= 3;
    const y = client.mainLogicManager.member8952();
    const s = state.intStack[state.intStackPointer];
    let u = state.intStack[state.intStackPointer + 1];
    const t = state.intStack[state.intStackPointer + 2] / 1000;
    if (s === ShakeMode.member8845 || s === ShakeMode.member8846 || s === ShakeMode.member8847) {
        u = AngleConversion.member4655(u);
        if (u < 0) {
            u += 2 * Math.PI;
        }
    }
    const z = y.member8889();
    const x = Shake({
        member8852: z,
        member3672: s,
        member4620: u,
        member8853: t
    });
    y.member8886(x);
    state.intStack[state.intStackPointer++] = z;
};
ClientScriptOpCode._cam2_addeffect_ztilt.execute = function (state) {
    state.intStackPointer--;
    const v = client.mainLogicManager.member8952();
    const u = AngleConversion.member4655(state.intStack[state.intStackPointer]);
    const x = v.member8889();
    const t = ZTilt({
        member8852: x,
        member8871: u
    });
    v.member8886(t);
    state.intStack[state.intStackPointer++] = x;
};
ClientScriptOpCode._cam2_updateeffect_ztilt.execute = function (state) {
    state.intStackPointer -= 2;
    const v = client.mainLogicManager.member8952();
    const x = state.intStack[state.intStackPointer];
    const u = AngleConversion.member4655(state.intStack[state.intStackPointer + 1]);
    const effect = v.getEffect(x);
    if (effect === undefined) {
        throw new Error('1776 ');
    }
    if (effect.member8850() !== CameraEffectType.member8826) {
        throw new Error('1777 ');
    }
    effect.member8870(u);
};
ClientScriptOpCode._cam2_removeeffect.execute = function (state) {
    const t = state.intStack[--state.intStackPointer];
    client.mainLogicManager.member8952().member8887(t);
};
ClientScriptOpCode._cam2_removealleffects.execute = function (state) {
    client.mainLogicManager.member8952().member8888();
};
