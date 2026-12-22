// 858 bootstrap.xo (module 553)
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEntityType } from '../CameraEntityType';
export function LookatEntity() {
    const j = {} as {
        member8739: (o?: any) => void;
        member6091: (o?: any) => void;
        member8740: () => any;
        member8741: (o?: any) => void;
        member6097: () => any;
        member6098: (o?: any) => void;
        member6099: (o?: any) => void;
        member6100: (o?: any) => void;
        member6101: () => number;
        ready: () => boolean;
        member6102: (r?: any, o?: any) => void;
        member8747: (o?: any) => void;
    };
    const e = quat4.create();
    let player;
    let m = false;
    const b = vec3.create();
    j.member8739 = function (o) {
        vec3.set(b, o);
    };
    let i = false;
    const h = vec3.create();
    j.member6091 = function (o) {
        vec3.set(h, o);
    };
    const g = vec3.create();
    let level = -1;
    const c = vec3.create();
    j.member8740 = function () {
        return player;
    };
    j.member8741 = function (o) {
        m = true;
        player = o.entity;
        vec3.set(o.member8742, b);
        i = o.member8743;
        level = player.member4081();
    };
    j.member6097 = function () {
        if (!n()) {
            return undefined;
        }
        player.getPosition(g);
        return {
            member8744: h,
            member8745: g,
            member8746: c
        };
    };
    j.member6098 = function (o) {
        vec3.set(b, o);
        if (i) {
            player.getNode().getRotationQuat(e);
            quat4.multiplyVec3(e, o);
        }
        vec3.add(o, h);
    };
    j.member6099 = function (o) {
        vec3.set(b, o);
        if (i) {
            player.getNode().getRotationQuat(e);
            quat4.multiplyVec3(e, o);
        }
        vec3.add(o, g);
    };
    j.member6100 = function (o) {
        o.level = level;
        j.member6091(o.position);
    };
    j.member6101 = function () {
        return 0;
    };
    j.ready = function () {
        return m && player !== undefined;
    };
    var n = j.ready;
    j.member6102 = function (packet, o) {
        const q = packet.g1();
        const s = packet.g2();
        if (q === CameraEntityType.PLAYER) {
            player = o.playerList.getPlayer(s);
        } else {
            player = o.npcList.getNPC(s);
        }
        packet.gFloatArray(b);
        i = packet.g1() === 1;
        m = true;
    };
    j.member8747 = function (client) {
        player = client.playerList.getPlayer(client.getUserDetails().getSlotID());
    };
    return j;
}
