// 858 f.eeb, bootstrap.no (module 190)
import { mat4 } from '../../../glMatrix/mat4';
import { Joint } from './Joint';
import { ModelRaw } from '../model/ModelRaw';
import { ModelRT7 } from '../model/ModelRT7';
import { CreateCube } from '../../graphicutils/createprimitive/CreateCube';
import { CreateQuad } from '../../graphicutils/createprimitive/CreateQuad';
const b = 1;
export function Skeleton(q) {
    const h = {} as { member1984: (r?: any) => any; member1982: () => number; member1983: () => void; member2133: (x?: any) => any };
    let g;
    const k = {} as Record<string, any>;
    h.member1984 = function (r) {
        return k[r];
    };
    let d = 0;
    let e = 0;
    h.member1982 = function () {
        return e;
    };
    var n = function (packet, t) {
        const u = mat4.identity();
        packet.gFloatArray(u, 0, 3);
        u[3] = 0;
        packet.gFloatArray(u, 4, 3);
        u[7] = 0;
        packet.gFloatArray(u, 8, 3);
        u[11] = 0;
        u[12] = packet.g2s();
        u[13] = packet.g2s();
        u[14] = packet.g2s();
        u[15] = 1;
        const v = Joint({
            member2011: e++,
            member2012: u,
            parent: t
        });
        if (t === undefined) {
            g[d++] = v;
        } else {
            t.addChild(v);
        }
        k[v.member1722()] = v;
        const s = packet.g1();
        for (let r = 0; r < s; r++) {
            n(packet, v);
        }
    };
    if (q.data !== undefined) {
        const i = q.data;
        const m = i.g1();
        if (m !== b) {
            throw new Error('1321 ' + m);
        }
        const o = i.g1();
        g = new Array(o);
        for (let j = 0; j < o; j++) {
            n(i, undefined);
        }
    } else {
        throw new Error('1322 ');
    }
    h.member1983 = function () {
        for (let r in k) {
            k[r].member2009(undefined);
        }
    };
    h.member2133 = function (x) {
        const u = new Array(0);
        for (let t = 0; t < g.length; t++) {
            c(g[t], u);
        }
        const v = new Array(u.length);
        for (let s = 0; s < u.length; s++) {
            v[s] = u[s].member2008().getDefinition();
        }
        const r = ModelRaw({
            member1876: v
        });
        return new ModelRT7(undefined, r, x);
    };
    var c = function (D, x) {
        const z = D.getParent();
        const s = D.member1986();
        const A = [s[12], s[13], s[14]];
        let v = 4278190335;
        if (z === undefined) {
            v = 65535;
        }
        const r = CreateCube({
            position: A,
            size: [20, 20, 20],
            rgba: v,
            member2007: D.member1722()
        });
        x.push(r);
        if (z !== undefined) {
            const u = z.member1986();
            const y = [u[12], u[13], u[14]];
            const C = CreateQuad({
                vertexA: [A[0], A[1] - 5, A[2]],
                vertexB: [A[0], A[1] + 5, A[2]],
                vertexC: [y[0], y[1] + 5, y[2]],
                vertexD: [y[0], y[1] - 5, y[2]],
                member2131: [D.member1722(), D.member1722(), z.member1722(), z.member1722()],
                rgba: 16711935,
                member2132: true
            });
            x.push(C);
        }
        const children = D.getChildren();
        if (children !== undefined) {
            for (let t = 0; t < children.length; t++) {
                c(children[t], x);
            }
        }
    };
    q = undefined;
    return h;
}
