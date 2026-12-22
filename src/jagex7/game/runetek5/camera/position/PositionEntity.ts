// 858 bootstrap.mg (module 566)
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraHelpers } from '../CameraHelpers';
import { MapConstants } from '../../../../constants/MapConstants';
import { AngleUtils } from '../../../../math/AngleUtils';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { CameraEntityType } from '../CameraEntityType';
export function PositionEntity() {
    const z = {} as {
        member8804: () => boolean;
        member8805: () => void;
        member8806: () => void;
        member8807: (D?: any) => void;
        member8808: (D?: any) => void;
        member8809: (E?: any, D?: any) => void;
        member8810: (E?: any, F?: any, D?: any) => void;
        member8811: (D?: any) => void;
        member8812: (D?: any) => void;
        member8813: (D?: any) => void;
        member8816: () => any;
        member8817: (E?: any) => any;
        getPosition: (D?: any) => void;
        member8819: (D?: any) => void;
        member7721: (D?: any) => void;
        member8820: (D?: any) => void;
        member8821: (E?: any, N?: any, J?: any, K?: any) => void;
        member8822: (D?: any) => number;
        member8823: () => number;
        ready: () => boolean;
        member6102: (F?: any, D?: any) => void;
        member8747: (D?: any) => void;
    };
    const j = quat4.create();
    const y = vec3.create();
    const h = vec3.create();
    const s = [1, 0, 0];
    const b = [0, 1, 0];
    const x = [0, 0, 1];
    let g = true;
    z.member8804 = function () {
        return g;
    };
    z.member8805 = function () {
        g = true;
    };
    z.member8806 = function () {
        g = false;
    };
    let player;
    let o = false;
    const r = vec3.create();
    z.member8807 = function (D) {
        vec3.set(r, D);
    };
    z.member8808 = function (D) {
        vec3.set(D, r);
    };
    const n = quat4.create();
    n[3] = 1;
    const d = new Float32Array(2);
    d[0] = undefined;
    d[1] = undefined;
    z.member8809 = function (E, D) {
        quat4.set(n, E);
        if (D !== undefined) {
            const F = CameraHelpers.member4673(E);
            D[0] = F.member4674;
            D[1] = F.member4675;
            if (!isNaN(d[0]) && !isNaN(d[1])) {
                if (Math.abs(D[0] - d[0]) < 3 && Math.abs(D[1] - d[1]) < 3) {
                    D[0] = d[0];
                    D[1] = d[1];
                } else {
                    d[0] = undefined;
                    d[1] = undefined;
                }
            }
        }
    };
    z.member8810 = function (E, F, D) {
        quat4.set(E, n);
        if (isNaN(F) || isNaN(D)) {
            d[0] = undefined;
            d[1] = undefined;
        } else {
            d[0] = F;
            d[1] = D;
        }
    };
    let v = false;
    let u = 200;
    const e = vec3.create();
    z.member8811 = function (D) {
        vec3.set(e, D);
    };
    z.member8812 = function (D) {
        vec3.set(D, e);
    };
    const t = vec3.create();
    let level = -1;
    const m = vec3.create();
    const c = quat4.create();
    c[3] = 1;
    z.member8813 = function (D) {
        if (
            D.entity === undefined ||
            D.member8742 === undefined ||
            D.member8814 === undefined ||
            D.member8743 === undefined ||
            D.member8815 === undefined
        ) {
            throw new Error('1027 ');
        }
        o = true;
        player = D.entity;
        vec3.set(D.member8742, r);
        quat4.set(D.member8814, n);
        v = D.member8743;
        u = D.member8815;
        level = player.member4081();
    };
    z.member8816 = function () {
        return player;
    };
    z.member8817 = function (E) {
        if (!k()) {
            return undefined;
        }
        if (v) {
            quat4.multiplyVec3(player.getNode().getRotationQuat(j), x, y);
            const D = Math.atan2(y[0], y[2]);
            quat4.fromAngleAxis(b, D, j);
            quat4.multiply(n, j, j);
        } else {
            quat4.set(n, j);
        }
        if (E !== undefined) {
            if (E === 1) {
                quat4.set(j, c);
            } else if (E > 0) {
                quat4.member1358(c, j, E);
            }
        } else {
            quat4.set(j, c);
        }
        player.getPosition(t);
        return {
            member7582: e,
            member8818: t,
            member8746: m
        };
    };
    z.getPosition = function (D) {
        quat4.multiplyVec3(c, r, D);
        vec3.add(D, e);
    };
    z.member8819 = function (D) {
        quat4.multiplyVec3(n, r, D);
        vec3.add(D, t);
    };
    const q = z.member8819;
    z.member7721 = function (D) {
        D.level = level;
        z.getPosition(D.position);
    };
    let B = null;
    z.member8820 = function (D) {
        quat4.multiply(D, n, j);
        B = CameraHelpers.member4673(j);
        if (!g || (B.member4674 >= CameraHelpers.member4660 && B.member4674 <= CameraHelpers.member4661)) {
            quat4.set(j, n);
            quat4.normalize(n);
        }
    };
    z.member8821 = function (E, N, J, K) {
        if (!k()) {
            return;
        }
        if (E === undefined) {
            return;
        }
        if (!J) {
            return;
        }
        level = player.member4081();
        const L = level === player.getLevel() && level < MapConstants.LEVELS - 1;
        let M = A(E, N, K, L);
        if (M === undefined) {
            return;
        }
        if (M > 0) {
            let D = Math.PI / 2;
            quat4.multiplyVec3(n, x, y);
            h[0] = y[0];
            h[1] = 0;
            h[2] = y[2];
            vec3.normalize(h);
            let H = vec3.dot(y, h);
            for (let I = 0; I < 10; I++) {
                const G = (D + H) / 2 - H;
                let F = G;
                if (M < 0) {
                    F *= -1;
                }
                if (vec3.dot(r, x) > 0) {
                    F *= -1;
                }
                quat4.multiplyVec3(n, s, y);
                quat4.fromAngleAxis(y, F, j);
                quat4.multiply(j, n, n);
                M = A(E, N, K, L);
                if (M === undefined) {
                    return;
                }
                if (M > 0) {
                    H += G;
                } else {
                    D -= G;
                }
            }
        }
    };
    var A = function (E, D, J, G) {
        player.getPosition(t);
        q(y);
        let I = level;
        if (G && D.isLinkBelow(y[0] >> MapConstants.TILE_BITS, y[2] >> MapConstants.TILE_BITS)) {
            I = level + 1;
        }
        let H = E.member4086(I, y[0], y[2], true, J);
        if (H === -1) {
            return undefined;
        }
        H += 2 * MapConstants.FINE_PER_TILE;
        const F = H - y[1];
        return F;
    };
    z.member8822 = function (D) {
        if (D !== undefined) {
            D[0] = d[0];
            D[1] = d[1];
        }
        quat4.multiplyVec3(c, r, y);
        return -AngleUtils.member4432(y[0], y[2]);
    };
    z.member8823 = function () {
        B = CameraHelpers.member4673(c);
        return AngleConversion.member4656(B.member4674);
    };
    z.ready = function () {
        return o && player !== undefined;
    };
    var k = z.ready;
    z.member6102 = function (packet, D) {
        const E = packet.g1();
        const G = packet.g2();
        if (E === CameraEntityType.PLAYER) {
            player = D.playerList.getPlayer(G);
        } else {
            player = D.npcList.getNPC(G);
        }
        packet.gFloatArray(r);
        packet.gFloatArray(n);
        v = packet.g1() === 1;
        u = packet.g2();
        o = true;
    };
    z.member8747 = function (client) {
        player = client.playerList.getPlayer(client.getUserDetails().getSlotID());
    };
    return z;
}
