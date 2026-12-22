// 858 f.dgn, g.ewi, bootstrap.ht (module 163)
import { AnimationConstants } from '../animation/AnimationConstants';
import { AlphaMode } from '../constants/AlphaMode';
import { TextureWrapMode } from '../../graphicutils/textureatlas/TextureWrapMode';
import { MaterialManager } from '../materials/MaterialManager';
import { TextureManager } from '../materials/textures/TextureManager';
import { vec3 } from '../../../glMatrix/vec3';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { DrawCommand } from '../renderer/DrawCommand';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandType } from '../renderer/DrawCommandType';
import { EffectManager } from '../effects/EffectManager';
import { EffectId } from '../effects/EffectId';
import { EffectType } from '../effects/EffectType';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
const h = new Float32Array(3);
const m = new Float32Array(4);
const boneTransforms = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (var e = 0; e < 16; e++) {
    boneTransforms[e] = AnimationConstants.boneMatrixBuffer[e];
}
const labelDeltas = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (var e = 0; e < 4; e++) {
    labelDeltas[e] = AnimationConstants.member365[e];
}
const billboardLabelTransforms = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.member366);
for (var e = 0; e < AnimationConstants.member366; e++) {
    billboardLabelTransforms[e] = AnimationConstants.member367[e];
}
let i = 0;
i += 4 * 4;
i += 4 * 1;
i += 4 * 4;
i += 4 * 1;
i += 1 * 1;
i += 3 * 1;
i += 4 * 1;
export class BillboardBatch {
    member1688: boolean = false;
    member1702: any[] = undefined;
    member1703: any[] = undefined;
    declare member1573: any;
    declare member1689: number;
    declare member1690: any[];
    declare member1691: number;
    declare member1692: any;
    declare member1693: number;
    declare member1694: any;
    declare member1695: number;
    declare member1696: any;
    declare alphaMode: any;
    declare member1381: any;
    declare blendMode: any;
    declare member1697: any;
    declare member1698: any;
    declare arrayBufferData: ArrayBuffer;
    declare member1571: any;
    declare indexBufferData: ArrayBuffer;
    declare member1701: any;
    declare arrayBufferId: any;
    declare indexBufferId: any;
    constructor(q, r, j, o, s?: any) {
        this.member1573 = {};
        this.init(q, r, j, o, s);
    }
    init(s, t, o, r, packet) {
        if (s !== undefined) {
            this.member1689 = 0;
            this.member1690 = new Array(0);
            this.member1691 = 1;
            this.member1692 = [];
            this.member1693 = 1;
            this.member1694 = [];
            this.member1695 = 1;
            this.member1696 = [];
            this.alphaMode = s.getAlphaMode();
            this.member1381 = s.member1418();
            this.blendMode = s.getBlendMode();
            this.member1697 = s.getRepeatS();
            this.member1698 = s.getRepeatT();
        } else if (o !== undefined) {
            this.member1689 = o.member1689;
            this.member1691 = o.member1691;
            this.member1692 = o.member1692;
            this.member1693 = o.member1693;
            this.member1694 = o.member1694;
            this.member1695 = o.member1695;
            this.member1696 = o.member1696;
            this.alphaMode = o.alphaMode;
            this.member1381 = o.member1381;
            this.blendMode = o.blendMode;
            this.member1697 = o.member1697;
            this.member1698 = o.member1698;
            this.arrayBufferData = o.arrayBufferData;
            this.member1571 = o.member1571;
            this.indexBufferData = o.indexBufferData;
            this.member1701 = o.member1701;
            this.member1703 = o.member1703;
        } else if (packet !== undefined) {
            this.member1689 = packet.g2();
            this.member1691 = packet.g2();
            this.member1692 = [];
            for (var j = 0; j < this.member1691 - 1; j++) {
                this.member1692[packet.g2()] = packet.g2();
            }
            this.member1693 = packet.g2();
            this.member1694 = [];
            for (var j = 0; j < this.member1693 - 1; j++) {
                this.member1694[packet.g2()] = packet.g2();
            }
            this.member1695 = packet.g2();
            this.member1696 = [];
            for (var j = 0; j < this.member1695 - 1; j++) {
                this.member1696[packet.g2()] = packet.g2();
            }
            this.alphaMode = packet.g1();
            this.member1381 = packet.g1();
            this.blendMode = packet.g1();
            this.member1697 = packet.g1();
            this.member1698 = packet.g1();
            const q = packet.g2();
            if (q > 0) {
                this.member1703 = new Array(q);
                for (var j = 0; j < this.member1703.length; j++) {
                    this.member1703[j] = {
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
        } else if (t !== undefined) {
            this.member1689 = 0;
            this.member1690 = new Array(0);
            this.member1691 = 1;
            this.member1692 = [];
            this.member1693 = 1;
            this.member1694 = [];
            this.member1695 = 1;
            this.member1696 = [];
            this.alphaMode = t.getAlphaMode();
            this.member1381 = t.member1418();
            this.blendMode = t.getBlendMode();
            this.member1697 = t.member1706();
            this.member1698 = t.member1707();
            this.member1702 = new Array(0);
            this.member1708(t, r);
        } else {
            throw new Error('1053 ');
        }
    }
    member1709() {
        return this.member1689;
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
    member1706() {
        return this.member1697;
    }
    member1707() {
        return this.member1698;
    }
    member1710() {
        return this.arrayBufferData;
    }
    member1711() {
        return this.indexBufferData;
    }
    member1708(j, o) {
        this.member1689 += j.member1709();
        if (this.member1702 === undefined) {
            this.member1702 = new Array(0);
        }
        this.member1702.push({
            member1712: j,
            member1704: o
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
            member1689: this.member1689,
            member1691: this.member1691,
            member1692: this.member1692,
            member1693: this.member1693,
            member1694: this.member1694,
            member1695: this.member1695,
            member1696: this.member1696,
            alphaMode: this.alphaMode,
            member1381: this.member1381,
            blendMode: this.blendMode,
            member1697: this.member1697,
            member1698: this.member1698,
            arrayBufferData: o,
            member1571: this.member1571,
            indexBufferData: j,
            member1701: this.member1701,
            member1703: this.member1703
        };
    }
    serializeToPacket(packet) {
        packet.p2(this.member1689);
        packet.p2(this.member1691);
        for (var j = 0; j < this.member1692.length; j++) {
            if (this.member1692[j] !== undefined) {
                packet.p2(j);
                packet.p2(this.member1692[j]);
            }
        }
        packet.p2(this.member1693);
        for (var j = 0; j < this.member1694.length; j++) {
            if (this.member1694[j] !== undefined) {
                packet.p2(j);
                packet.p2(this.member1694[j]);
            }
        }
        packet.p2(this.member1695);
        for (var j = 0; j < this.member1696.length; j++) {
            if (this.member1696[j] !== undefined) {
                packet.p2(j);
                packet.p2(this.member1696[j]);
            }
        }
        packet.p1(this.alphaMode);
        packet.p1(this.member1381);
        packet.p1(this.blendMode);
        packet.p1(this.member1697);
        packet.p1(this.member1698);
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
        if (this.member1691 > 1 || this.member1693 > 1 || this.member1695 > 1) {
            return true;
        } else {
            return false;
        }
    }
    member1714() {
        return this.member1571 + this.member1701;
    }
    member1715(j) {
        if (this.alphaMode !== j.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== j.getBlendMode()) {
            return false;
        }
        if (this.member1697 !== j.member1706()) {
            return false;
        }
        if (this.member1698 !== j.member1707()) {
            return false;
        }
        if ((this.member1689 + j.member1709()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.member1381 !== j.member1418()) {
            return false;
        }
        return true;
    }
    member1716() {
        this.member1702.sort(n);
        this.member1690 = new Array(this.member1689);
        this.arrayBufferData = new ArrayBuffer(this.member1689 * 4 * i);
        const z = new Uint8Array(this.arrayBufferData);
        let q = 0;
        this.indexBufferData = new ArrayBuffer(this.member1689 * 6 * 2);
        const t = new Uint16Array(this.indexBufferData);
        let r = 0;
        let u = r;
        let A = 0;
        for (let o = 0; o < this.member1702.length; o++) {
            const B = this.member1702[o].member1712;
            const y = this.member1702[o].member1704;
            const j = new Uint16Array(B.member1711());
            const v = q / i;
            if (y !== undefined && (o === 0 || this.member1702[o - 1].member1704 !== y)) {
                u = r;
                A = o;
            }
            for (var x = 0; x < j.length; x++) {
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
            for (var x = 0; x < s.length; x++) {
                z[q++] = s[x];
            }
        }
        this.member1691 = 1;
        this.member1692 = [];
        this.member1693 = 1;
        this.member1694 = [];
        this.member1695 = 1;
        this.member1696 = [];
        this.member1702 = undefined;
    }
    member1717(s, j, q, o, r) {
        if (j !== undefined) {
            if (this.blendMode !== j.getBlendMode()) {
                return false;
            }
            if (this.alphaMode !== j.getAlphaMode()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.member1381 !== j.member1418()) {
                return false;
            }
        }
        if (q !== undefined) {
            if (this.member1692[q] === undefined && this.member1691 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (o !== undefined) {
            if (this.member1694[o] === undefined && this.member1693 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (r !== undefined) {
            if (this.member1696[r] === undefined && this.member1695 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.member1690.push(s);
        this.member1689++;
        if (q !== undefined) {
            if (this.member1692[q] === undefined) {
                this.member1692[q] = this.member1691++;
            }
        }
        if (o !== undefined) {
            if (this.member1694[o] === undefined) {
                this.member1694[o] = this.member1693++;
            }
        }
        if (r !== undefined) {
            if (this.member1696[r] === undefined) {
                this.member1696[r] = this.member1695++;
            }
        }
        return true;
    }
    member1718(L, H, F) {
        this.arrayBufferData = new ArrayBuffer(this.member1690.length * 4 * i);
        let u = new Float32Array(this.arrayBufferData);
        let r = new Uint8Array(this.arrayBufferData);
        const indexCount = this.member1690.length * 6;
        this.indexBufferData = new ArrayBuffer(indexCount * 2);
        let indexBuffer = new Uint16Array(this.indexBufferData);
        const Q = this.member1697 === TextureWrapMode.CLAMP || this.member1697 === TextureWrapMode.member1454 ? 1 : 0;
        const M = this.member1697 === TextureWrapMode.REPEAT ? 1 : 0;
        const N = this.member1698 === TextureWrapMode.CLAMP || this.member1698 === TextureWrapMode.member1454 ? 1 : 0;
        const K = this.member1698 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let t = 0; t < this.member1690.length; t++) {
            const s = this.member1690[t];
            const G = s.member1719();
            const rgba = s.getRGBA();
            const materialID = G.getMaterialID();
            const material = MaterialManager.getMaterial(materialID);
            let textureAtlasType = 0;
            let textureSlotID = -1,
                textureSize = -1;
            if (L !== undefined && material.member1361()) {
                var textureAtlas;
                if (material.isHdr() && TextureManager.isTextureFloatSupported()) {
                    textureAtlas = L.getSecondaryTextureAtlas();
                    textureAtlasType = 1;
                } else {
                    textureAtlas = L.getPrimaryTextureAtlas();
                }
                textureSlotID = textureAtlas.getTextureSlotID(materialID);
                textureSize = textureAtlas.getTextureSize(materialID);
            }
            const B = G.member1680();
            const o = G.member1681();
            const v = s.member1720();
            for (let y = 0; y < 4; y++) {
                let q = (t * 4 + y) * i;
                let A = q / 4;
                u[A++] = v[0];
                u[A++] = v[1];
                u[A++] = v[2];
                u[A++] = s.member1721();
                u[A++] = B;
                u[A++] = o;
                u[A++] = textureSlotID;
                u[A++] = textureSize;
                q += 32;
                r[q++] = (rgba >> 24) & 255;
                r[q++] = (rgba >> 16) & 255;
                r[q++] = (rgba >> 8) & 255;
                r[q++] = rgba & 255;
                r[q++] = Q;
                r[q++] = N;
                r[q++] = M;
                r[q++] = K;
                r[q++] = textureAtlasType;
                if (s.member1722() !== undefined) {
                    r[q++] = this.member1692[s.member1722()];
                } else {
                    r[q++] = 0;
                }
                if (s.member1723() !== undefined) {
                    r[q++] = this.member1694[s.member1723()];
                } else {
                    r[q++] = 0;
                }
                if (s.member1724() !== undefined) {
                    r[q++] = this.member1696[s.member1724()] * 2;
                } else {
                    r[q++] = 0;
                }
                if (y === 0) {
                    r[q++] = 160;
                    r[q++] = 0;
                    r[q++] = 1;
                } else if (y === 1) {
                    r[q++] = 224;
                    r[q++] = 1;
                    r[q++] = 1;
                } else if (y === 2) {
                    r[q++] = 32;
                    r[q++] = 1;
                    r[q++] = 0;
                } else if (y === 3) {
                    r[q++] = 96;
                    r[q++] = 0;
                    r[q++] = 0;
                }
                r[q] = 0;
            }
            indexBuffer[t * 6 + 0] = t * 4 + 0;
            indexBuffer[t * 6 + 1] = t * 4 + 1;
            indexBuffer[t * 6 + 2] = t * 4 + 2;
            indexBuffer[t * 6 + 3] = t * 4 + 0;
            indexBuffer[t * 6 + 4] = t * 4 + 2;
            indexBuffer[t * 6 + 5] = t * 4 + 3;
            let I = Math.max(Math.abs(B), Math.abs(o));
            vec3.set(v, h);
            h[0] -= I;
            h[1] -= I;
            h[2] -= I;
            if (h[0] < H[0]) {
                H[0] = h[0];
            }
            if (h[1] < H[1]) {
                H[1] = h[1];
            }
            if (h[2] < H[2]) {
                H[2] = h[2];
            }
            I *= 2;
            h[0] += I;
            h[1] += I;
            h[2] += I;
            if (h[0] > F[0]) {
                F[0] = h[0];
            }
            if (h[1] > F[1]) {
                F[1] = h[1];
            }
            if (h[2] > F[2]) {
                F[2] = h[2];
            }
        }
        u = null;
        r = null;
        indexBuffer = null;
        this.member1690 = null;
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
    transform(j) {
        const r = this.member1689 * 4;
        const q = i / 4;
        const s = new Float32Array(this.arrayBufferData);
        for (let o = 0; o < r; o++) {
            h[0] = s[o * q + 0];
            h[1] = s[o * q + 1];
            h[2] = s[o * q + 2];
            mat4.multiplyVec3(j, h);
            s[o * q + 0] = h[0];
            s[o * q + 1] = h[1];
            s[o * q + 2] = h[2];
        }
    }
    translate(j) {
        const r = this.member1689 * 4;
        const q = i / 4;
        const s = new Float32Array(this.arrayBufferData);
        for (let o = 0; o < r; o++) {
            s[o * q + 0] += j[0];
            s[o * q + 1] += j[1];
            s[o * q + 2] += j[2];
        }
    }
    rotate(j) {
        const r = this.member1689 * 4;
        const q = i / 4;
        const s = new Float32Array(this.arrayBufferData);
        for (let o = 0; o < r; o++) {
            h[0] = s[o * q + 0];
            h[1] = s[o * q + 1];
            h[2] = s[o * q + 2];
            quat4.multiplyVec3(j, h);
            s[o * q + 0] = h[0];
            s[o * q + 1] = h[1];
            s[o * q + 2] = h[2];
        }
    }
    zoneAngle(q) {
        const r = this.member1689 * 4;
        const o = i / 4;
        const s = new Float32Array(this.arrayBufferData);
        for (let j = 0; j < r; j++) {
            h[0] = s[j * o + 0];
            h[2] = s[j * o + 2];
            if (q == 1) {
                s[j * o + 0] = h[2];
                s[j * o + 2] = -h[0];
            } else if (q == 2) {
                s[j * o + 0] = -h[0];
                s[j * o + 2] = -h[2];
            } else if (q == 3) {
                s[j * o + 0] = -h[2];
                s[j * o + 2] = h[0];
            }
        }
    }
    member1725(r, j, s, o, q, t, x) {
        const y = this.member1689 * 4;
        const z = i / 4;
        const v = new Float32Array(this.arrayBufferData);
        for (let u = 0; u < y; u++) {
            v[u * z + 1] = x(r, j, s, o, q, t, v[u * z + 0], v[u * z + 1], v[u * z + 2]);
        }
    }
    member1726(r) {
        const v = this.member1689 * 4;
        const x = i / 4;
        const q = new Uint8Array(this.arrayBufferData);
        const j = new Float32Array(this.arrayBufferData);
        for (let t = 0; t < v; t++) {
            const u = j[t * x + 6];
            const o = q[t * i + 40] === 1;
            var s;
            if (u === 0) {
                s = 0;
            } else if (!o) {
                s = r.primaryTextureInfoSlotIDs[u];
            } else {
                s = r.secondaryTextureInfoSlotIDs[u];
            }
            j[t * x + 6] = s;
        }
    }
    gatherDrawCommands(q, j, F, rt7Core, y, x, r, C, B, v, u, E, t) {
        const A = DrawCommandPool.allocate(DrawCommandType.member612, g);
        A.member1712 = this;
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const z = effect.member987();
        A.member864 = j;
        A.member866 = F;
        A.shaderTypeID = x.id;
        A.drawEyeDepth = q.drawEyeDepth;
        A.pointLightEffect = effect;
        A.member1727 = z;
        A.rt7Core = rt7Core;
        A.viewTransforms = y;
        A.member424 = x;
        A.member425 = r;
        A.member441 = C;
        A.member1610 = B;
        A.textureAtlasesInfo = v;
        A.member1612 = u;
        A.member1728 = E;
        A.member1729 = t;
        return A;
    }
    member1630(rt7Core, effectState, A, y, viewTransforms, modelMatrix, C, E, J, x) {
        const gl = rt7Core.gl;
        if (this.alphaMode === AlphaMode.TESTED) {
            y.enable(EffectType.ALPHA_ENABLED);
        }
        const program = ShaderManager.getShader(A.id, y);
        const effectList = program.getEffectList();
        if (y.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) && !effectList.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            return false;
        }
        const j = effectList.member303(y);
        y = effectList;
        const oesVaoExt = rt7Core.getOESVaoExt();
        let r = this.member1573[effectList];
        ShaderManager.bindShader(program, oesVaoExt === undefined || r === undefined);
        if (r !== undefined) {
            oesVaoExt.bindVertexArrayOES(r);
        } else {
            if (oesVaoExt !== undefined) {
                r = this.member1573[effectList] = oesVaoExt.createVertexArrayOES();
                oesVaoExt.bindVertexArrayOES(r);
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.aVertexPosition.id));
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member282.id));
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member265.id));
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member280.id));
                if (effectList.isEnabled(EffectType.member105) || effectList.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member267.id));
                }
            }
            gl.bindBuffer(gl.ARRAY_BUFFER, this.arrayBufferId);
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, gl.FLOAT, false, i, 0);
            gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, gl.FLOAT, false, i, 16);
            gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member265.id), 4, gl.UNSIGNED_BYTE, true, i, 32);
            gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member280.id), 1, gl.UNSIGNED_BYTE, false, i, 36);
            if (effectList.isEnabled(EffectType.member105) || effectList.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member267.id), 4, gl.UNSIGNED_BYTE, false, i, 40);
            }
            gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member282.id), 4, gl.UNSIGNED_BYTE, false, i, 44);
        }
        viewTransforms.member1631(program);
        program.setUniform(ShaderElement.uModelMatrix, modelMatrix);
        TextureAtlasManager.bindTextureAtlases(C, program);
        if (effectList.isEnabled(EffectType.member105)) {
            program.setUniform(ShaderElement.uBoneTransforms, J.member1733(this.member1692, -1, boneTransforms));
            program.setUniform(ShaderElement.uLabelDeltas, J.member1734(this.member1694, labelDeltas));
            program.setUniform(ShaderElement.uBillboardLabelTransforms, J.member1735(this.member1696, billboardLabelTransforms));
        }
        if (E !== undefined) {
            program.setUniform(ShaderElement.member230, E);
        } else {
            program.setUniform(ShaderElement.member230, m);
        }
        if (effectList.isEnabled(EffectType.DISTANCE_FOG)) {
            effectState.member1026(EffectId.member500, program);
        }
        if (effectList.isEnabled(EffectType.ALPHA_ENABLED)) {
            program.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.member1381 - 0.5) / 255);
        }
        if (x !== undefined && this.member1703 !== undefined) {
            let s = 0;
            let o = 0;
            for (let I = 0; I < this.member1703.length; I++) {
                const D = this.member1703[I];
                const q = x[D.member1704] === 0;
                if (!q) {
                    if (o > 0) {
                        gl.drawElements(rt7Core.polygonMode, D.member1579 - s, gl.UNSIGNED_SHORT, s * 2);
                        rt7Core.incrementActiveBatchesCount();
                        rt7Core.incrementTrianglesCount((D.member1579 - s) / 3);
                    }
                    s = D.member1705;
                    o = 0;
                } else if (q) {
                    if (I === this.member1703.length - 1) {
                        gl.drawElements(rt7Core.polygonMode, D.member1705 - s, gl.UNSIGNED_SHORT, s * 2);
                        rt7Core.incrementActiveBatchesCount();
                        rt7Core.incrementTrianglesCount((D.member1705 - s) / 3);
                    } else {
                        o++;
                    }
                }
            }
        } else {
            gl.drawElements(rt7Core.polygonMode, this.member1689 * 6, gl.UNSIGNED_SHORT, 0);
            rt7Core.incrementActiveBatchesCount();
            rt7Core.incrementTrianglesCount(this.member1689 * 2);
        }
        if (oesVaoExt !== undefined) {
            oesVaoExt.bindVertexArrayOES(null);
        }
        return j;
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
class BillboardBatchDrawCommand extends DrawCommand {
    declare member1712: any;
    declare pointLightEffect: any;
    declare member1727: any;
    declare rt7Core: any;
    declare viewTransforms: any;
    declare member424: any;
    declare member441: any;
    declare member1610: any;
    declare textureAtlasesInfo: any;
    declare member1612: any;
    declare member1728: any;
    declare member1729: any;
    constructor() {
        super();
        this.member1712 = undefined;
        this.pointLightEffect = undefined;
        this.member1727 = undefined;
        this.rt7Core = undefined;
        this.viewTransforms = undefined;
        this.member424 = undefined;
        this.member441 = undefined;
        this.member1610 = undefined;
        this.textureAtlasesInfo = undefined;
        this.member1612 = undefined;
        this.member1728 = undefined;
        this.member1729 = undefined;
    }
    execute() {
        this.pointLightEffect.member990(this.member1727);
        const blendState = this.rt7Core.getBlendState();
        const depthMask = this.rt7Core.getDepthMask();
        this.rt7Core.setBlendState(this.member864);
        this.rt7Core.setDepthMask(this.member866);
        this.member1712.member1630(
            this.rt7Core,
            this.viewTransforms,
            this.member424,
            this.member425,
            this.member441,
            this.member1610,
            this.textureAtlasesInfo,
            this.member1612,
            this.member1728,
            this.member1729
        );
        this.rt7Core.setDepthMask(depthMask);
        this.rt7Core.setBlendState(blendState);
        this.rt7Core.member587();
    }
}
var g = function () {
    return new BillboardBatchDrawCommand();
};
