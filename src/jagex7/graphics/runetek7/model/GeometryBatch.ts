// 858 f.dwa, g.erd, bootstrap.wu (module 175)
import { EffectList } from '../effects/EffectList';
import { AnimationConstants } from '../animation/AnimationConstants';
import { BlendMode } from '../constants/BlendMode';
import { AlphaMode } from '../constants/AlphaMode';
import { MaterialManager } from '../materials/MaterialManager';
import { TextureManager } from '../materials/textures/TextureManager';
import { TextureWrapMode } from '../../graphicutils/textureatlas/TextureWrapMode';
import { vec3 } from '../../../glMatrix/vec3';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { DrawCommand } from '../renderer/DrawCommand';
import { DrawCommandPriority } from '../renderer/DrawCommandPriority';
import { EffectType } from '../effects/EffectType';
import { EffectId } from '../effects/EffectId';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandType } from '../renderer/DrawCommandType';
import { EffectManager } from '../effects/EffectManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ReflectionManager } from '../reflection/ReflectionManager';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
const e = new Float32Array(3);
const k = new Float32Array(4);
const m = new EffectList();
const b = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (var c = 0; c < 12; c++) {
    b[c] = AnimationConstants.boneMatrixBuffer[c];
}
const a = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (var c = 0; c < 4; c++) {
    a[c] = AnimationConstants.member365[c];
}
let g = 0;
g += 3 * 4;
g += 2 * 2;
g += 1 * 4;
g += 4 * 1;
g += 2 * 4;
g += 4 * 2;
g += 4 * 1;
g += 1 * 1;
g += 2 * 1;
g += 1;
export class GeometryBatch {
    faceCount: number = 0;
    member1901: any[] = new Array(0);
    member1902: number = 0;
    member1903: any[] = new Array(0);
    member1691: number = 1;
    member1692: number[] & { member1904?: Int32Array } = [];
    member1904: Int32Array = undefined;
    member1905: number = 1;
    member1906: any[] = new Array(0);
    declare member1573: any;
    declare member1702: any[];
    declare member1703: any[];
    declare alphaMode: any;
    declare member1381: number;
    declare blendMode: any;
    declare member1907: boolean;
    declare member1367: boolean;
    declare member1366: boolean;
    declare arrayBufferData: ArrayBuffer;
    declare member1571: any;
    declare indexBufferData: ArrayBuffer;
    declare member1701: any;
    declare member1697: any;
    declare member1698: any;
    declare arrayBufferId: any;
    declare indexBufferId: any;
    constructor(r, q, s, t?: any, j?: any, o?: any, u?: any) {
        this.member1573 = {};
        this.member1702 = undefined;
        this.member1703 = undefined;
        this.init(r, q, s, t, j, o, u);
    }
    init(t, u, alphaMode, s, o, v, packet) {
        if (t !== undefined) {
            if (alphaMode !== undefined) {
                this.alphaMode = alphaMode;
            } else {
                this.alphaMode = t.getAlphaMode();
            }
            this.member1381 = t.member1418();
            this.blendMode = t.getBlendMode();
            this.member1907 = t.member1412() > 0;
            this.member1367 = t.member1466();
            this.member1366 = t.member1465();
        } else if (u !== undefined) {
            if (alphaMode !== undefined) {
                this.alphaMode = alphaMode;
            }
            this.member1381 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.member1907 = false;
            this.member1367 = false;
            this.member1366 = false;
        } else if (o !== undefined) {
            this.faceCount = o.faceCount;
            this.member1902 = o.member1902;
            this.member1691 = o.member1691;
            this.member1692 = o.member1692;
            this.member1905 = o.member1905;
            this.member1906 = o.member1906;
            this.alphaMode = o.alphaMode;
            this.member1381 = o.member1381;
            this.blendMode = o.blendMode;
            this.member1907 = o.member1907;
            this.member1367 = o.member1367;
            this.member1366 = o.member1366;
            this.arrayBufferData = o.arrayBufferData;
            this.member1571 = o.member1571;
            this.indexBufferData = o.indexBufferData;
            this.member1701 = o.member1701;
            this.member1703 = o.member1703;
        } else if (packet !== undefined) {
            this.faceCount = packet.g2();
            this.member1902 = packet.g2();
            this.member1691 = packet.g2();
            this.member1692 = [];
            for (var q = 0; q < this.member1691 - 1; q++) {
                this.member1692[packet.g2()] = packet.g2();
            }
            this.member1905 = packet.g2();
            this.member1906 = [];
            for (var q = 0; q < this.member1905 - 1; q++) {
                this.member1906[packet.g2()] = packet.g2();
            }
            this.alphaMode = packet.g1();
            this.member1381 = packet.g1();
            this.blendMode = packet.g1();
            this.member1697 = packet.g1();
            this.member1698 = packet.g1();
            this.member1907 = packet.g1() === 1;
            this.member1367 = packet.g1() === 1;
            this.member1366 = packet.g1() === 1;
            const j = packet.g2();
            if (j > 0) {
                this.member1703 = new Array(j);
                for (var q = 0; q < this.member1703.length; q++) {
                    this.member1703[q] = {
                        member1704: packet.g4(),
                        member1579: packet.g4(),
                        member1705: packet.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(packet.g4());
            packet.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(packet.g4());
            packet.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (s !== undefined) {
            this.alphaMode = s.getAlphaMode();
            this.member1381 = s.member1418();
            this.blendMode = s.getBlendMode();
            this.member1907 = s.member1908();
            this.member1367 = s.member1466();
            this.member1366 = s.member1465();
            this.member1702 = new Array(0);
            this.member1708(s, v);
        } else {
            throw new Error('1820 ');
        }
    }
    getFaceCount() {
        return this.faceCount;
    }
    member1909(j) {
        return this.member1901[j];
    }
    member1910() {
        return this.member1902;
    }
    getAlphaMode() {
        return this.alphaMode;
    }
    member1418() {
        return this.member1381;
    }
    getBlendMode() {
        return this.blendMode;
    }
    member1908() {
        return this.member1907;
    }
    member1466() {
        return this.member1367;
    }
    member1465() {
        return this.member1366;
    }
    member1710() {
        return this.arrayBufferData;
    }
    member1711() {
        return this.indexBufferData;
    }
    member1708(model, j) {
        this.faceCount += model.getFaceCount();
        this.member1902 += model.member1910();
        this.member1702.push({
            member1911: model,
            member1704: j
        });
    }
    serialize(q, r) {
        const o = q ? this.arrayBufferData.slice(0) : this.arrayBufferData;
        const j = q ? this.indexBufferData.slice(0) : this.indexBufferData;
        if (r !== undefined) {
            r.push(o);
            r.push(j);
        }
        return {
            faceCount: this.faceCount,
            member1902: this.member1902,
            member1691: this.member1691,
            member1692: this.member1692,
            member1905: this.member1905,
            member1906: this.member1906,
            alphaMode: this.alphaMode,
            member1381: this.member1381,
            blendMode: this.blendMode,
            member1907: this.member1907,
            member1367: this.member1367,
            member1366: this.member1366,
            arrayBufferData: o,
            member1571: this.member1571,
            indexBufferData: j,
            member1701: this.member1701,
            member1703: this.member1703
        };
    }
    serializeToPacket(packet) {
        packet.p2(this.faceCount);
        packet.p2(this.member1902);
        packet.p2(this.member1691);
        for (var j = 0; j < this.member1692.length; j++) {
            if (this.member1692[j] !== undefined) {
                packet.p2(j);
                packet.p2(this.member1692[j]);
            }
        }
        packet.p2(this.member1905);
        for (var j = 0; j < this.member1906.length; j++) {
            if (this.member1906[j] !== undefined) {
                packet.p2(j);
                packet.p2(this.member1906[j]);
            }
        }
        packet.p1(this.alphaMode);
        packet.p1(this.member1381);
        packet.p1(this.blendMode);
        packet.p1(this.member1697);
        packet.p1(this.member1698);
        packet.p1(this.member1907 ? 1 : 0);
        packet.p1(this.member1367 ? 1 : 0);
        packet.p1(this.member1366 ? 1 : 0);
        if (this.member1703 !== undefined) {
            packet.p2(this.member1703.length);
            for (var j = 0; j < this.member1703.length; j++) {
                packet.p4(this.member1703[j].member1704);
                packet.p4(this.member1703[j].member1579);
                packet.p4(this.member1703[j].member1705);
            }
        } else {
            packet.p2(0);
        }
        packet.p4(this.arrayBufferData.byteLength);
        packet.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
        packet.p4(this.indexBufferData.byteLength);
        packet.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
    }
    member1713() {
        if (this.member1691 > 1 || this.member1905 > 1) {
            return true;
        } else {
            return false;
        }
    }
    member1714() {
        return this.member1571 + this.member1701;
    }
    member1715(model) {
        if (this.alphaMode !== model.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== model.getBlendMode()) {
            return false;
        }
        if (this.member1907 !== model.member1908()) {
            return false;
        }
        if (this.member1367 !== model.member1466()) {
            return false;
        }
        if (this.member1366 !== model.member1465()) {
            return false;
        }
        if ((this.faceCount + model.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.member1381 !== model.member1418()) {
            return false;
        }
        return true;
    }
    member1716() {
        this.member1702.sort(n);
        this.arrayBufferData = new ArrayBuffer(this.member1902 * g);
        const z = new Uint8Array(this.arrayBufferData);
        let q = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const t = new Uint16Array(this.indexBufferData);
        let r = 0;
        let u = r;
        let A = 0;
        for (let o = 0; o < this.member1702.length; o++) {
            const B = this.member1702[o].member1911;
            const y = this.member1702[o].member1704;
            const j = new Uint16Array(B.member1711());
            const v = q / g;
            if (y !== undefined && (o === 0 || this.member1702[o - 1].member1704 !== y)) {
                u = r;
                A = o;
            }
            for (let x = 0; x < j.length; x++) {
                t[r++] = j[x] + v;
            }
            if (y !== undefined && (o === this.member1702.length - 1 || this.member1702[o + 1].member1704 !== y)) {
                if (this.member1703 === undefined) {
                    this.member1703 = new Array(0);
                }
                this.member1703.push({
                    member1704: y,
                    member1579: u,
                    member1705: r
                });
            }
            const s = new Uint8Array(B.member1710());
            z.set(s, q);
            q += s.length;
        }
        this.member1691 = 1;
        this.member1692 = [];
        this.member1905 = 1;
        this.member1906 = [];
        this.member1702 = undefined;
    }
    member1912(j, o, q, t, r) {
        if (r !== undefined && this.alphaMode !== r) {
            return false;
        }
        if (o !== undefined) {
            if (this.blendMode !== o.getBlendMode()) {
                return false;
            }
            if (r === undefined && this.alphaMode !== o.getAlphaMode()) {
                return false;
            }
            if (this.member1907 !== o.member1412() > 0) {
                return false;
            }
            if (this.member1367 !== o.member1466()) {
                return false;
            }
            if (this.member1366 !== o.member1465()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.member1381 !== o.member1418()) {
                return false;
            }
        }
        if (q !== undefined) {
            let s = 0;
            if (q[0] !== undefined && this.member1692[q[0]] === undefined) {
                s++;
            }
            if (q[1] !== undefined && this.member1692[q[1]] === undefined) {
                s++;
            }
            if (q[2] !== undefined && this.member1692[q[2]] === undefined) {
                s++;
            }
            if (this.member1691 + s > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (t !== undefined) {
            if (this.member1906[t] === undefined && this.member1905 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.member1901.push(j);
        this.faceCount++;
        if (q !== undefined) {
            if (q[0] !== undefined && this.member1692[q[0]] === undefined) {
                this.member1692[q[0]] = this.member1691++;
            }
            if (q[1] !== undefined && this.member1692[q[1]] === undefined) {
                this.member1692[q[1]] = this.member1691++;
            }
            if (q[2] !== undefined && this.member1692[q[2]] === undefined) {
                this.member1692[q[2]] = this.member1691++;
            }
        }
        if (t !== undefined) {
            if (this.member1906[t] === undefined) {
                this.member1906[t] = this.member1905++;
            }
        }
        return true;
    }
    member1913(j) {
        if (j.member1891()) {
            this.member1901.sort(function (o, q) {
                return j.member1914(o) - j.member1914(q);
            });
        }
    }
    member1915(model, t, V, H) {
        const M = this.member1901.length * 3;
        this.indexBufferData = new ArrayBuffer(M * 2);
        const N = new Uint16Array(this.indexBufferData);
        const Z = new Float32Array(6);
        for (let W = 0; W < this.member1901.length; W++) {
            const Q = this.member1901[W];
            const K = model.member1890(Q);
            const materialId = model.getFaceMaterial(Q);
            var textureSize;
            let r = 0;
            let q = 0;
            let textureSlotID = 0;
            let z = 0;
            let v = 0;
            if (materialId !== undefined) {
                var material = MaterialManager.getMaterial(materialId);
                if (material !== undefined) {
                    r = material.member1404();
                    q = material.member1405();
                    if (H !== undefined) {
                        if (material.member1361()) {
                            if (material.isHdr() && TextureManager.isTextureFloatSupported()) {
                                textureSlotID = H.getSecondaryTextureAtlas().getTextureSlotID(materialId);
                                textureSize = H.getSecondaryTextureAtlas().getTextureSize(materialId);
                                z = 1;
                            } else {
                                textureSlotID = H.getPrimaryTextureAtlas().getTextureSlotID(materialId);
                                textureSize = H.getPrimaryTextureAtlas().getTextureSize(materialId);
                            }
                        }
                        if (material.member1362()) {
                            v = H.getPrimaryTextureAtlas().getTextureSlotID(materialId);
                            if (textureSize === undefined) {
                                textureSize = H.getPrimaryTextureAtlas().getTextureSize(materialId);
                            }
                        }
                    }
                }
            } else {
                material = undefined;
            }
            if (textureSize === undefined) {
                textureSize = 64;
            }
            const P = textureSlotID !== 0 || v !== 0;
            var y;
            if (model.member1889(Q)) {
                y = 0;
            } else {
                y = model.member1887(Q, material);
            }
            const Y = model.member1888(Q);
            t[Q] = model.member1870(Q);
            model.member1871(Q, Z);
            const F = model.member1723(Q);
            let E = 0,
                D = 0,
                C = 0,
                B = 0;
            let R = 0;
            if (material !== undefined) {
                E = material.getRepeatS() === TextureWrapMode.CLAMP || material.getRepeatS() === TextureWrapMode.member1454 ? 1 : 0;
                C = material.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                D = material.getRepeatT() === TextureWrapMode.CLAMP || material.getRepeatT() === TextureWrapMode.member1454 ? 1 : 0;
                B = material.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                R = material.member1412();
            }
            for (let O = 0; O < 3; O++) {
                const T = model.member1869(Q, O);
                if (V[T] === undefined) {
                    V[T] = {
                        member1916: vec3.create(t[Q]),
                        count: 1
                    };
                } else {
                    vec3.add(V[T].member1916, t[Q]);
                    V[T].count++;
                }
                const j = model.member1865(T);
                let U = 0.01,
                    S = 0.01;
                if (H !== undefined && P) {
                    U = Z[O];
                    S = Z[O + 3];
                }
                let o = undefined;
                if (Y === true) {
                    o = Q;
                }
                let L = undefined;
                let I = this.member1903[T];
                let X = false;
                if (I === undefined) {
                    this.member1903[T] = I = new Array(0);
                    L = this.member1902++;
                } else {
                    for (let ab = 0; ab < I.length; ab++) {
                        const x = I[ab];
                        if (
                            x.member1918 === K &&
                            x.member1919 === materialId &&
                            x.member1920 === E &&
                            x.member1921 === D &&
                            x.member1922 === C &&
                            x.member1923 === B &&
                            x.u === U &&
                            x.v === S &&
                            x.member1924 === y &&
                            x.member1925 === F &&
                            x.member1926 === o &&
                            x.member1927 === j &&
                            x.member1928 === R
                        ) {
                            L = x.member1929;
                            X = true;
                            break;
                        }
                    }
                    if (!X) {
                        L = this.member1902++;
                    }
                }
                if (!X) {
                    I.push({
                        member1929: L,
                        member1918: K,
                        member1919: materialId,
                        member1924: y,
                        member1925: F,
                        u: U,
                        v: S,
                        member1920: E,
                        member1921: D,
                        member1922: C,
                        member1923: B,
                        member1930: textureSlotID,
                        member1931: z,
                        member1932: v,
                        member1933: textureSize,
                        member1934: r,
                        member1935: q,
                        member1926: o,
                        member1927: j,
                        member1928: R
                    });
                }
                N[W * 3 + O] = L;
            }
        }
    }
    member1718(D, I, L, H, G) {
        this.arrayBufferData = new ArrayBuffer(this.member1902 * g);
        let u = new Float32Array(this.arrayBufferData);
        let C = new Uint16Array(this.arrayBufferData);
        let t = new Int16Array(this.arrayBufferData);
        let q = new Uint8Array(this.arrayBufferData);
        for (let K = 0; K < this.member1903.length; K++) {
            const J = this.member1903[K];
            if (J === undefined) {
                continue;
            }
            for (let z = 0; z < J.length; z++) {
                const j = J[z];
                let o = j.member1929 * g;
                let y = o / 4;
                const x = D.member1862(K);
                u[y++] = x;
                const v = D.member1863(K);
                u[y++] = v;
                const s = D.member1864(K);
                u[y++] = s;
                var r;
                if (j.member1926 > -1) {
                    r = L[j.member1926];
                } else {
                    r = I[K].member1916;
                }
                this.member1936(C, 2 * y++, r[0], r[1], r[2]);
                u[y++] = j.member1928;
                o = 4 * y++;
                var F;
                if (j.member1924 !== undefined) {
                    F = j.member1924;
                } else {
                    F = j.member1927;
                }
                q[o++] = (F >> 24) & 255;
                q[o++] = (F >> 16) & 255;
                q[o++] = (F >> 8) & 255;
                q[o++] = F & 255;
                u[y++] = j.u;
                u[y++] = j.v;
                let E = y * 2;
                C[E++] = j.member1930;
                C[E++] = j.member1933;
                let B = j.member1934 * 8192;
                B += 32768;
                let A = j.member1935 * 8192;
                A += 32768;
                C[E++] = B;
                C[E++] = A;
                o = E * 2;
                q[o++] = j.member1920;
                q[o++] = j.member1921;
                q[o++] = j.member1922;
                q[o++] = j.member1923;
                q[o++] = j.member1931;
                if (D.member1722(K) !== undefined) {
                    q[o++] = this.member1692[D.member1722(K)];
                } else {
                    q[o++] = 0;
                }
                if (j.member1925 !== undefined) {
                    q[o++] = this.member1906[j.member1925];
                } else {
                    q[o++] = 0;
                }
                o++;
                if (o % g !== 0) {
                    throw new Error('1821 ');
                }
                if (x < H[0]) {
                    H[0] = x;
                }
                if (x > G[0]) {
                    G[0] = x;
                }
                if (v < H[1]) {
                    H[1] = v;
                }
                if (v > G[1]) {
                    G[1] = v;
                }
                if (s < H[2]) {
                    H[2] = s;
                }
                if (s > G[2]) {
                    G[2] = s;
                }
            }
        }
        u = undefined;
        C = undefined;
        t = undefined;
        q = undefined;
        this.member1901 = undefined;
        this.member1903 = undefined;
    }
    member1936(x, s, t, r, q) {
        const o = Math.sqrt(t * t + r * r + q * q);
        const j = Math.sqrt((q * 8) / o + 8);
        const v = t / (o * j) + 0.5;
        const u = r / (o * j) + 0.5;
        x[s++] = v * 65535;
        x[s++] = u * 65535;
    }
    uploadState(o) {
        const gl = o.gl;
        this.arrayBufferId = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, this.arrayBufferId);
        gl.bufferData(gl.ARRAY_BUFFER, this.arrayBufferData, gl.DYNAMIC_DRAW);
        this.indexBufferId = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, this.indexBufferData, gl.DYNAMIC_DRAW);
        this.member1571 = this.arrayBufferData.byteLength;
        this.arrayBufferData = undefined;
        this.member1701 = this.indexBufferData.byteLength;
        this.indexBufferData = undefined;
    }
    destroy(q) {
        if (q !== undefined) {
            const oesVaoExt = q.getOESVaoExt();
            if (oesVaoExt !== undefined) {
                for (let j in this.member1573) {
                    oesVaoExt.deleteVertexArrayOES(this.member1573[j]);
                }
                this.member1573 = {};
            }
        }
        if (this.arrayBufferData !== undefined) {
            this.arrayBufferData = undefined;
        }
        if (this.arrayBufferId !== undefined) {
            q.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = undefined;
        }
        if (this.indexBufferData !== undefined) {
            this.indexBufferData = undefined;
        }
        if (this.indexBufferId !== undefined) {
            q.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = undefined;
        }
    }
    transform(o) {
        const r = g / 4;
        const j = new Float32Array(this.arrayBufferData);
        for (let q = 0; q < this.member1902; q++) {
            e[0] = j[q * r + 0];
            e[1] = j[q * r + 1];
            e[2] = j[q * r + 2];
            mat4.multiplyVec3(o, e);
            j[q * r + 0] = e[0];
            j[q * r + 1] = e[1];
            j[q * r + 2] = e[2];
        }
    }
    translate(j) {
        const r = g / 4;
        const o = new Float32Array(this.arrayBufferData);
        for (let q = 0; q < this.member1902; q++) {
            o[q * r + 0] += j[0];
            o[q * r + 1] += j[1];
            o[q * r + 2] += j[2];
        }
    }
    rotate(r, x) {
        const v = g / 4;
        const u = g / 2;
        const j = new Float32Array(this.arrayBufferData);
        let t;
        if (x) {
            t = new Uint16Array(this.arrayBufferData);
        }
        for (let q = 0; q < this.member1902; q++) {
            e[0] = j[q * v + 0];
            e[1] = j[q * v + 1];
            e[2] = j[q * v + 2];
            quat4.multiplyVec3(r, e);
            j[q * v + 0] = e[0];
            j[q * v + 1] = e[1];
            j[q * v + 2] = e[2];
            if (x) {
                e[0] = t[q * u + 6] / 16384 - 2;
                e[1] = t[q * u + 7] / 16384 - 2;
                e[2] = 0;
                const o = vec3.dot(e, e);
                const s = Math.sqrt(1 - o / 4);
                e[0] *= s;
                e[1] *= s;
                e[2] = 1 - o / 2;
                quat4.multiplyVec3(r, e);
                this.member1936(t, q * u + 6, e[0], e[1], e[2]);
            }
        }
    }
    zoneAngle(r, y) {
        const x = g / 4;
        const v = g / 2;
        const j = new Float32Array(this.arrayBufferData);
        let u;
        if (y) {
            u = new Uint16Array(this.arrayBufferData);
        }
        for (let s = 0; s < this.member1902; s++) {
            e[0] = j[s * x + 0];
            e[2] = j[s * x + 2];
            if (r == 1) {
                j[s * x + 0] = e[2];
                j[s * x + 2] = -e[0];
            } else if (r == 2) {
                j[s * x + 0] = -e[0];
                j[s * x + 2] = -e[2];
            } else if (r == 3) {
                j[s * x + 0] = -e[2];
                j[s * x + 2] = e[0];
            }
            if (y) {
                e[0] = u[s * v + 6] / 16384 - 2;
                e[1] = u[s * v + 7] / 16384 - 2;
                e[2] = 0;
                const o = vec3.dot(e, e);
                const t = Math.sqrt(1 - o / 4);
                e[0] *= t;
                e[1] *= t;
                e[2] = 1 - o / 2;
                if (r == 1) {
                    var q = e[2];
                    e[2] = -e[0];
                    e[0] = q;
                } else if (r == 2) {
                    e[0] = -e[0];
                    e[2] = -e[2];
                } else if (r == 3) {
                    var q = -e[2];
                    e[2] = e[0];
                    e[0] = q;
                }
                this.member1936(u, s * v + 6, e[0], e[1], e[2]);
            }
        }
    }
    member1725(s, o, t, q, r, u, x) {
        const y = g / 4;
        const j = new Float32Array(this.arrayBufferData);
        for (let v = 0; v < this.member1902; v++) {
            j[v * y + 1] = x(s, o, t, q, r, u, j[v * y + 0], j[v * y + 1], j[v * y + 2]);
        }
    }
    member1726(v) {
        const o = g / 2;
        const r = new Uint8Array(this.arrayBufferData);
        const j = new Uint16Array(this.arrayBufferData);
        for (let u = 0; u < this.member1902; u++) {
            const t = j[u * o + 16];
            const q = r[u * g + 44] === 1;
            var s;
            if (t === 0) {
                s = 0;
            } else if (!q) {
                s = v.primaryTextureInfoSlotIDs[t];
            } else {
                s = v.secondaryTextureInfoSlotIDs[t];
            }
            j[u * o + 16] = s;
        }
    }
    gatherDrawCommands(r, rt7Core, C, E, o, K, J, I, F, G, u, L, B) {
        m.reset();
        o.copyState(m);
        let x = false;
        let H = DrawCommandPriority.member925;
        if (
            (m.isEnabled(EffectType.member109) || m.isEnabled(EffectType.TEXTURE_ATLAS)) &&
            (this.alphaMode === AlphaMode.BLENDED ||
                m.isEnabled(EffectType.DISTANCE_FOG) ||
                (G !== undefined && G[3] < 0) ||
                (L !== undefined && L.isModifiesAlpha()))
        ) {
            x = true;
            H = DrawCommandPriority.member926;
        }
        if (this.member1366 || !C.member1017()) {
            m.disable(EffectType.member88);
            m.disable(EffectType.member89);
            m.disable(EffectType.SPECULAR_LIGHTING);
            m.disable(EffectType.POINT_LIGHTING);
            m.disable(EffectType.SHADOW_MAP);
            m.enable(EffectType.member92);
        }
        if (
            (m.isEnabled(EffectType.member109) || m.isEnabled(EffectType.TEXTURE_ATLAS)) &&
            m.isDisabled(EffectType.member117) &&
            m.isDisabled(EffectType.member110)
        ) {
            if (this.member1907 === true) {
                if (m.isEnabled(EffectType.member89)) {
                    m.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    m.enable(EffectType.member123);
                }
            }
            if (this.member1367) {
                if (C.isEffectEnabled(EffectId.member501)) {
                    m.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    m.enable(EffectType.member123);
                }
            }
        }
        const t = this.member1381;
        if (this.alphaMode === AlphaMode.TESTED) {
            m.enable(EffectType.ALPHA_ENABLED);
        } else if (x) {
            m.enable(EffectType.member122);
        }
        const shader = ShaderManager.getShader(E.id, m);
        const effectList = shader.getEffectList();
        const q = DrawCommandPool.allocate(DrawCommandType.member611, d);
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const D = effect.member987();
        let y = -1;
        if (x) {
            y = r.member1939();
        }
        q.member864 = x;
        q.member865 = y;
        q.shaderTypeID = shader.getID();
        q.member425 = effectList;
        q.drawEyeDepth = r.drawEyeDepth;
        q.member1911 = this;
        q.pointLightEffect = effect;
        q.member1727 = D;
        q.member1616 = shader;
        q.member1937 = x;
        q.rt7Core = rt7Core;
        q.priority = H;
        q.viewTransforms = C;
        q.member424 = E;
        q.member1381 = t;
        q.member441 = K;
        q.member1610 = J;
        q.member1611 = I;
        q.textureAtlasesInfo = F;
        q.member1612 = G;
        q.member1938 = u;
        q.member1728 = L;
        q.member1729 = B;
        return q;
    }
    member1630(o, x, t, j, z, y, u, s, r, E, D, q) {
        m.reset();
        j.copyState(m);
        let C = false;
        if (
            (m.isEnabled(EffectType.member109) || m.isEnabled(EffectType.TEXTURE_ATLAS)) &&
            (this.alphaMode === AlphaMode.BLENDED ||
                m.isEnabled(EffectType.DISTANCE_FOG) ||
                (r !== undefined && r[3] < 0) ||
                (D !== undefined && D.isModifiesAlpha()))
        ) {
            C = true;
        }
        if (this.member1366 || !x.member1017()) {
            m.disable(EffectType.member88);
            m.disable(EffectType.member89);
            m.disable(EffectType.SPECULAR_LIGHTING);
            m.disable(EffectType.POINT_LIGHTING);
            m.disable(EffectType.SHADOW_MAP);
            m.enable(EffectType.member92);
        }
        if (
            (m.isEnabled(EffectType.member109) || m.isEnabled(EffectType.TEXTURE_ATLAS)) &&
            m.isDisabled(EffectType.member110) &&
            m.isDisabled(EffectType.member117)
        ) {
            if (this.member1907 === true) {
                if (m.isEnabled(EffectType.member89)) {
                    m.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    m.enable(EffectType.member123);
                }
            }
            if (this.member1367) {
                if (x.isEffectEnabled(EffectId.member501)) {
                    m.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    m.enable(EffectType.member123);
                }
            }
        }
        const B = this.member1381;
        if (this.alphaMode === AlphaMode.TESTED) {
            m.enable(EffectType.ALPHA_ENABLED);
        } else if (C) {
            m.enable(EffectType.member122);
        }
        const shader = ShaderManager.getShader(t.id, m);
        const effectList = shader.getEffectList();
        const A = effectList.member303(m);
        this.member1618(shader, C, o, x, t, effectList, B, z, y, u, s, r, E, D, q);
        return A;
    }
    member1940() {
        let o = 0;
        for (var j = 0; j < this.member1692.length; j++) {
            if (this.member1692[j] !== undefined) {
                o++;
            }
        }
        this.member1904 = new Int32Array(o * 2);
        let q = 0;
        for (var j = 0; j < this.member1692.length; j++) {
            if (this.member1692[j] == undefined) {
                continue;
            }
            this.member1904[q++] = j;
            this.member1904[q++] = this.member1692[j];
        }
        this.member1692.member1904 = this.member1904;
    }
    member1941(s, o, effects, r) {
        if (o.isEnabled(EffectType.member96)) {
        } else if (o.isEnabled(EffectType.member117)) {
        } else if (o.isEnabled(EffectType.member110)) {
        } else {
            if ((!o.isEnabled(EffectType.ENVIRONMENT_CUBE) && o.isEnabled(EffectType.member88)) || o.isEnabled(EffectType.member89)) {
                effects.member943(s);
            }
            if (o.isEnabled(EffectType.POINT_LIGHTING)) {
                effects.member1026(EffectId.POINTLIGHT, s);
            }
            if (o.isEnabled(EffectType.SHADOW_MAP)) {
                const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
                s.setUniform(ShaderElement.uSunlightViewMatrix, effect.geSuntLightViewMatrix());
                effect.member982(s);
            }
            if (o.isEnabled(EffectType.DISTANCE_FOG)) {
                effects.member1026(EffectId.member500, s);
            }
            if (o.isEnabled(EffectType.member101)) {
                effects.member1026(EffectId.member504, s);
            }
            if (o.isEnabled(EffectType.LIGHT_SCATTERING)) {
                effects.member1026(EffectId.LIGHT_SCATTERING, s);
            }
            if (o.isEnabled(EffectType.member102)) {
                effects.member1026(EffectId.member102, s);
            }
            if (o.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                effects.member1026(EffectId.member501, s);
            }
        }
        if (o.isEnabled(EffectType.member106)) {
            s.setUniform(ShaderElement.member215, ReflectionManager.member1182());
        }
    }
    member1942(v, j, u, t, r, s, o, q?: any) {
        v.setUniform(ShaderElement.uModelMatrix, t);
        if (
            j.isEnabled(EffectType.member96) ||
            (!j.isEnabled(EffectType.member117) &&
                !j.isEnabled(EffectType.member110) &&
                (j.isEnabled(EffectType.member88) || j.isEnabled(EffectType.member89) || j.isEnabled(EffectType.ENVIRONMENT_CUBE)))
        ) {
            v.setUniform(ShaderElement.member145, r);
        }
        if (j.isEnabled(EffectType.TEXTURE_ATLAS)) {
            TextureAtlasManager.bindTextureAtlases(u, v);
            v.setUniform(ShaderElement.member160, s / 50);
        }
        if (j.isEnabled(EffectType.member109)) {
            if (o !== undefined) {
                v.setUniform(ShaderElement.member230, o);
            } else {
                v.setUniform(ShaderElement.member230, k);
            }
        }
    }
    member1943(q, j, o) {
        if (j.isEnabled(EffectType.member104)) {
            if (this.member1692 !== undefined && this.member1904 === undefined) {
                this.member1940();
            }
            if (this.member1691 > 1) {
                o.member1733(this.member1692, -1, b);
            }
            q.setUniform(ShaderElement.uBoneTransforms, b);
            if (j.isEnabled(EffectType.member109)) {
                if (this.member1905 > 1) {
                    o.member1734(this.member1906, a);
                }
                q.setUniform(ShaderElement.uLabelDeltas, a);
            }
        }
    }
    member1944(o, j, q) {
        if (j.isEnabled(EffectType.ALPHA_ENABLED)) {
            o.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, q - 0.5) / 255);
        }
    }
    member1618(x, s, v, B, C, A, j, J, I, H, E, G, q, L, z) {
        const gl = v.gl;
        v.setBlendState(s);
        const oesVaoExt = v.getOESVaoExt();
        let u = this.member1573[A];
        ShaderManager.bindShader(x, oesVaoExt === undefined || u === undefined);
        if (u !== undefined) {
            oesVaoExt.bindVertexArrayOES(u);
        } else {
            if (oesVaoExt !== undefined) {
                u = this.member1573[A] = oesVaoExt.createVertexArrayOES();
                oesVaoExt.bindVertexArrayOES(u);
                v.incrementEnabledVAttAttrCount();
                gl.enableVertexAttribArray(x.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (A.isEnabled(EffectType.member96)) {
                    v.incrementEnabledVAttAttrCount();
                    gl.enableVertexAttribArray(x.getAttributeLocation(ShaderElement.member264.id));
                } else if (A.isEnabled(EffectType.member117)) {
                } else if (A.isEnabled(EffectType.member110)) {
                } else if (
                    A.isEnabled(EffectType.member88) ||
                    A.isEnabled(EffectType.member89) ||
                    A.isEnabled(EffectType.ENVIRONMENT_CUBE)
                ) {
                    v.incrementEnabledVAttAttrCount();
                    gl.enableVertexAttribArray(x.getAttributeLocation(ShaderElement.member264.id));
                    if (A.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        v.incrementEnabledVAttAttrCount();
                        gl.enableVertexAttribArray(x.getAttributeLocation(ShaderElement.member281.id));
                    }
                }
                if (A.isEnabled(EffectType.member109)) {
                    v.incrementEnabledVAttAttrCount();
                    gl.enableVertexAttribArray(x.getAttributeLocation(ShaderElement.member265.id));
                }
                if (A.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    v.incrementEnabledVAttAttrCount();
                    v.incrementEnabledVAttAttrCount();
                    v.incrementEnabledVAttAttrCount();
                    gl.enableVertexAttribArray(x.getAttributeLocation(ShaderElement.member269.id));
                    gl.enableVertexAttribArray(x.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    gl.enableVertexAttribArray(x.getAttributeLocation(ShaderElement.member280.id));
                }
                if (A.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || A.isEnabled(EffectType.member104)) {
                    v.incrementEnabledVAttAttrCount();
                    gl.enableVertexAttribArray(x.getAttributeLocation(ShaderElement.member266.id));
                }
            }
            gl.bindBuffer(gl.ARRAY_BUFFER, this.arrayBufferId);
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            gl.vertexAttribPointer(x.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, gl.FLOAT, false, g, 0);
            if (A.isEnabled(EffectType.member104)) {
                gl.vertexAttribPointer(x.getAttributeLocation(ShaderElement.member266.id), 4, gl.UNSIGNED_BYTE, false, g, 44);
            }
            if (A.isEnabled(EffectType.member96)) {
                gl.vertexAttribPointer(x.getAttributeLocation(ShaderElement.member264.id), 2, gl.UNSIGNED_SHORT, false, g, 12);
            } else if (A.isEnabled(EffectType.member117)) {
            } else if (A.isEnabled(EffectType.member110)) {
            } else if (A.isEnabled(EffectType.member88) || A.isEnabled(EffectType.member89) || A.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                gl.vertexAttribPointer(x.getAttributeLocation(ShaderElement.member264.id), 2, gl.UNSIGNED_SHORT, false, g, 12);
                if (A.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    gl.vertexAttribPointer(x.getAttributeLocation(ShaderElement.member281.id), 1, gl.FLOAT, false, g, 16);
                }
            }
            if (A.isEnabled(EffectType.member109)) {
                gl.vertexAttribPointer(x.getAttributeLocation(ShaderElement.member265.id), 4, gl.UNSIGNED_BYTE, true, g, 20);
            }
            if (A.isEnabled(EffectType.TEXTURE_ATLAS)) {
                gl.vertexAttribPointer(x.getAttributeLocation(ShaderElement.member269.id), 2, gl.FLOAT, false, g, 24);
                gl.vertexAttribPointer(x.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, gl.UNSIGNED_SHORT, false, g, 32);
                gl.vertexAttribPointer(x.getAttributeLocation(ShaderElement.member280.id), 4, gl.UNSIGNED_BYTE, false, g, 40);
            }
            if (A.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || A.isEnabled(EffectType.member104)) {
                gl.vertexAttribPointer(x.getAttributeLocation(ShaderElement.member266.id), 4, gl.UNSIGNED_BYTE, false, g, 44);
            }
        }
        J.member1631(x, A);
        this.member1941(x, A, B, v.getViewportSize());
        this.member1942(x, A, E, I, H, q, G);
        this.member1943(x, A, L);
        this.member1944(x, A, j);
        if (z !== undefined && this.member1703 !== undefined) {
            let t = 0;
            let o = 0;
            for (let K = 0; K < this.member1703.length; K++) {
                const F = this.member1703[K];
                const r = z[F.member1704] === 0;
                if (!r) {
                    if (o > 0) {
                        gl.drawElements(v.polygonMode, F.member1579 - t, gl.UNSIGNED_SHORT, t * 2);
                        v.incrementActiveBatchesCount();
                        v.incrementTrianglesCount((F.member1579 - t) / 3);
                    }
                    t = F.member1705;
                    o = 0;
                } else if (r) {
                    if (K === this.member1703.length - 1) {
                        gl.drawElements(v.polygonMode, F.member1705 - t, gl.UNSIGNED_SHORT, t * 2);
                        v.incrementActiveBatchesCount();
                        v.incrementTrianglesCount((F.member1705 - t) / 3);
                    } else {
                        o++;
                    }
                }
            }
        } else {
            gl.drawElements(v.polygonMode, this.faceCount * 3, gl.UNSIGNED_SHORT, 0);
            v.incrementActiveBatchesCount();
            v.incrementTrianglesCount(this.faceCount);
        }
        if (oesVaoExt !== undefined) {
            oesVaoExt.bindVertexArrayOES(null);
        }
    }
}
var n = function (o, j) {
    if (o.member1704 === undefined) {
        return -1;
    }
    if (j.member1704 === undefined) {
        return 1;
    }
    return o.member1704 - j.member1704;
};
class GeometryBatchDrawCommand extends DrawCommand {
    declare member1911: any;
    declare pointLightEffect: any;
    declare member1727: any;
    declare member1616: any;
    declare member1937: any;
    declare rt7Core: any;
    declare viewTransforms: any;
    declare member424: any;
    declare member1381: any;
    declare member441: any;
    declare member1610: any;
    declare member1611: any;
    declare textureAtlasesInfo: any;
    declare member1612: any;
    declare member1938: any;
    declare member1728: any;
    declare member1729: any;
    constructor() {
        super();
        this.member1911 = undefined;
        this.pointLightEffect = undefined;
        this.member1727 = undefined;
        this.member1616 = undefined;
        this.member1937 = undefined;
        this.rt7Core = undefined;
        this.viewTransforms = undefined;
        this.member424 = undefined;
        this.member1381 = undefined;
        this.member441 = undefined;
        this.member1610 = undefined;
        this.member1611 = undefined;
        this.textureAtlasesInfo = undefined;
        this.member1612 = undefined;
        this.member1938 = undefined;
        this.member1728 = undefined;
        this.member1729 = undefined;
    }
    execute() {
        this.pointLightEffect.member990(this.member1727);
        this.member1911.member1618(
            this.member1616,
            this.member1937,
            this.rt7Core,
            this.viewTransforms,
            this.member424,
            this.member425,
            this.member1381,
            this.member441,
            this.member1610,
            this.member1611,
            this.textureAtlasesInfo,
            this.member1612,
            this.member1938,
            this.member1728,
            this.member1729
        );
        this.rt7Core.member587();
    }
}
var d = function () {
    return new GeometryBatchDrawCommand();
};
