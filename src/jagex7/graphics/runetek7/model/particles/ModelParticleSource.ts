// 858 f.elc, g.fff, bootstrap.xn (module 186)
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { quat4 } from '../../../../glMatrix/quat4';
export function ModelParticleSource(b) {
    const d = {} as {
        member2063: () => any;
        member2064: () => any;
        member2065: () => any;
        member2066: () => any;
        member2067: () => any;
        serialize: () => any;
        serializeToPacket: (j?: any) => void;
        transform: (j?: any) => void;
        translate: (j?: any) => void;
        rotate: (j?: any) => void;
        zoneAngle: (j?: any) => void;
    };
    const h = new Float32Array(3);
    let e;
    d.member2063 = function () {
        return e;
    };
    let i, g, a;
    d.member2064 = function () {
        return i;
    };
    d.member2065 = function () {
        return g;
    };
    d.member2066 = function () {
        return a;
    };
    let c = undefined;
    d.member2067 = function () {
        return c;
    };
    if (b.member2068 !== undefined && b.vertexA !== undefined && b.vertexB !== undefined && b.vertexC !== undefined) {
        e = b.member2068;
        i = b.vertexA;
        g = b.vertexB;
        a = b.vertexC;
        c = b.member1704;
    } else if (b.serialisedPacket !== undefined) {
        e = b.serialisedPacket.g2();
        i = {
            member2069: new Float32Array([b.serialisedPacket.gFloat(), b.serialisedPacket.gFloat(), b.serialisedPacket.gFloat()]),
            member2011: b.serialisedPacket.g2s()
        };
        g = {
            member2069: new Float32Array([b.serialisedPacket.gFloat(), b.serialisedPacket.gFloat(), b.serialisedPacket.gFloat()]),
            member2011: b.serialisedPacket.g2s()
        };
        a = {
            member2069: new Float32Array([b.serialisedPacket.gFloat(), b.serialisedPacket.gFloat(), b.serialisedPacket.gFloat()]),
            member2011: b.serialisedPacket.g2s()
        };
        if (i.member2011 === -1) {
            i.member2011 = undefined;
        }
        if (g.member2011 === -1) {
            g.member2011 = undefined;
        }
        if (a.member2011 === -1) {
            a.member2011 = undefined;
        }
        c = b.serialisedPacket.g4();
    } else {
        throw new Error('1492 ');
    }
    d.serialize = function () {
        return {
            member2068: e,
            vertexA: {
                member2069: new Float32Array(i.member2069.buffer.slice(0)),
                member2011: i.member2011 === undefined ? -1 : i.member2011
            },
            vertexB: {
                member2069: new Float32Array(g.member2069.buffer.slice(0)),
                member2011: g.member2011 === undefined ? -1 : g.member2011
            },
            vertexC: {
                member2069: new Float32Array(a.member2069.buffer.slice(0)),
                member2011: a.member2011 === undefined ? -1 : a.member2011
            },
            member1704: c
        };
    };
    d.serializeToPacket = function (packet) {
        packet.p2(e);
        packet.pFloat(i.member2069[0]);
        packet.pFloat(i.member2069[1]);
        packet.pFloat(i.member2069[2]);
        packet.p2(i.member2011 === undefined ? -1 : i.member2011);
        packet.pFloat(g.member2069[0]);
        packet.pFloat(g.member2069[1]);
        packet.pFloat(g.member2069[2]);
        packet.p2(g.member2011 === undefined ? -1 : g.member2011);
        packet.pFloat(a.member2069[0]);
        packet.pFloat(a.member2069[1]);
        packet.pFloat(a.member2069[2]);
        packet.p2(a.member2011 === undefined ? -1 : a.member2011);
        packet.p4(c);
    };
    d.transform = function (j) {
        mat4.multiplyVec3(j, i.member2069);
        mat4.multiplyVec3(j, g.member2069);
        mat4.multiplyVec3(j, a.member2069);
    };
    d.translate = function (j) {
        vec3.add(i.member2069, j);
        vec3.add(g.member2069, j);
        vec3.add(a.member2069, j);
    };
    d.rotate = function (j) {
        quat4.multiplyVec3(j, i.member2069);
        quat4.multiplyVec3(j, g.member2069);
        quat4.multiplyVec3(j, a.member2069);
    };
    d.zoneAngle = function (j) {
        h[0] = i.member2069[0];
        h[2] = i.member2069[2];
        if (j == 1) {
            i.member2069[0] = h[2];
            i.member2069[2] = -h[0];
        } else if (j == 2) {
            i.member2069[0] = -h[0];
            i.member2069[2] = -h[2];
        } else if (j == 3) {
            i.member2069[0] = -h[2];
            i.member2069[2] = h[0];
        }
        h[0] = g.member2069[0];
        h[2] = g.member2069[2];
        if (j == 1) {
            g.member2069[0] = h[2];
            g.member2069[2] = -h[0];
        } else if (j == 2) {
            g.member2069[0] = -h[0];
            g.member2069[2] = -h[2];
        } else if (j == 3) {
            g.member2069[0] = -h[2];
            g.member2069[2] = h[0];
        }
        h[0] = a.member2069[0];
        h[2] = a.member2069[2];
        if (j == 1) {
            a.member2069[0] = h[2];
            a.member2069[2] = -h[0];
        } else if (j == 2) {
            a.member2069[0] = -h[0];
            a.member2069[2] = -h[2];
        } else if (j == 3) {
            a.member2069[0] = -h[2];
            a.member2069[2] = h[0];
        }
    };
    b = undefined;
    return d;
}
