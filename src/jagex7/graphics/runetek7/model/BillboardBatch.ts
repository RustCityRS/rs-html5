// 858 f.dgn, g.ewi, bootstrap.ht (module 163)
import type { RT7Core } from '../RT7Core';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { PointLightList } from '../lighting/PointLightList';
import type { EffectState } from '../effects/EffectState';
import type { EffectList } from '../effects/EffectList';
import type { ShaderType } from '../materials/shaders/ShaderType';
import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import type { Material } from '../materials/Material';
import type { AssetTransferBuffer } from '../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { Packet } from '../../../bytepacking/Packet';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { Billboard } from './billboards/Billboard';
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

import type { HeightSampler, HillTransform, BatchRange } from './ModelRT7';

export interface SerializedBillboardBatch {
    member1689: number;
    member1693: number;
    member1694: number[];
    member1695: number;
    member1696: number[];
    member1697: number;
    member1698: number;
    member1691: number;
    member1692: number[];
    alphaMode: number;
    member1381: number;
    blendMode: number;
    arrayBufferData: ArrayBuffer;
    member1571: number;
    indexBufferData: ArrayBuffer;
    member1701: number;
    member1703: BatchRange[] | undefined;
}

interface BatchSource {
    member1704: number;
    member1712: BillboardBatch;
}

const h = new Float32Array(3);
const m = new Float32Array(4);
const boneTransforms = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (let e = 0; e < 16; e++) {
    boneTransforms[e] = AnimationConstants.boneMatrixBuffer[e];
}
const labelDeltas = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (let e = 0; e < 4; e++) {
    labelDeltas[e] = AnimationConstants.member365[e];
}
const billboardLabelTransforms = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.member366);
for (let e = 0; e < AnimationConstants.member366; e++) {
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
    readonly member1688: boolean = false;

    member1702: BatchSource[] | undefined;
    member1703: BatchRange[] | undefined;
    member1573: Record<string, WebGLVertexArrayObjectOES> = {};
    member1689: number;
    member1690: Billboard[] | null;
    member1691: number;
    member1692: number[];
    member1693: number;
    member1694: number[];
    member1695: number;
    member1696: number[];
    alphaMode: number;
    member1381: number;
    blendMode: number;
    member1697: number;
    member1698: number;
    arrayBufferData: ArrayBuffer | undefined;
    member1571: number;
    indexBufferData: ArrayBuffer | undefined;
    member1701: number;
    arrayBufferId: WebGLBuffer | undefined;
    indexBufferId: WebGLBuffer | undefined;

    constructor(
        material: Material,
        source: BillboardBatch,
        serialized: SerializedBillboardBatch,
        groupId: number,
        packet?: Packet | AssetTransferBuffer
    ) {
        this.init(material, source, serialized, groupId, packet);
    }

    init(
        material: Material,
        source: BillboardBatch,
        serialized: SerializedBillboardBatch,
        groupId: number,
        packet: Packet | AssetTransferBuffer
    ) {
        if (material !== undefined) {
            this.member1689 = 0;
            this.member1690 = [];
            this.member1691 = 1;
            this.member1692 = [];
            this.member1693 = 1;
            this.member1694 = [];
            this.member1695 = 1;
            this.member1696 = [];
            this.alphaMode = material.getAlphaMode();
            this.member1381 = material.member1418();
            this.blendMode = material.getBlendMode();
            this.member1697 = material.getRepeatS();
            this.member1698 = material.getRepeatT();
        } else if (serialized !== undefined) {
            this.member1689 = serialized.member1689;
            this.member1691 = serialized.member1691;
            this.member1692 = serialized.member1692;
            this.member1693 = serialized.member1693;
            this.member1694 = serialized.member1694;
            this.member1695 = serialized.member1695;
            this.member1696 = serialized.member1696;
            this.alphaMode = serialized.alphaMode;
            this.member1381 = serialized.member1381;
            this.blendMode = serialized.blendMode;
            this.member1697 = serialized.member1697;
            this.member1698 = serialized.member1698;
            this.arrayBufferData = serialized.arrayBufferData;
            this.member1571 = serialized.member1571;
            this.indexBufferData = serialized.indexBufferData;
            this.member1701 = serialized.member1701;
            this.member1703 = serialized.member1703;
        } else if (packet !== undefined) {
            this.member1689 = packet.g2();
            this.member1691 = packet.g2();
            this.member1692 = [];
            for (let j = 0; j < this.member1691 - 1; j++) {
                this.member1692[packet.g2()] = packet.g2();
            }
            this.member1693 = packet.g2();
            this.member1694 = [];
            for (let j = 0; j < this.member1693 - 1; j++) {
                this.member1694[packet.g2()] = packet.g2();
            }
            this.member1695 = packet.g2();
            this.member1696 = [];
            for (let j = 0; j < this.member1695 - 1; j++) {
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
                for (let j = 0; j < this.member1703.length; j++) {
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
        } else {
            this.member1689 = 0;
            this.member1690 = [];
            this.member1691 = 1;
            this.member1692 = [];
            this.member1693 = 1;
            this.member1694 = [];
            this.member1695 = 1;
            this.member1696 = [];
            this.alphaMode = source.getAlphaMode();
            this.member1381 = source.member1418();
            this.blendMode = source.getBlendMode();
            this.member1697 = source.member1706();
            this.member1698 = source.member1707();
            this.member1702 = [];
            this.member1708(source, groupId);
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

    getArrayBufferData() {
        return this.arrayBufferData;
    }

    getIndexBufferData() {
        return this.indexBufferData;
    }

    member1708(batch: BillboardBatch, groupId: number) {
        this.member1689 += batch.member1709();
        if (this.member1702 === undefined) {
            this.member1702 = [];
        }
        this.member1702.push({
            member1712: batch,
            member1704: groupId
        });
    }

    serialize(copyBuffers?: boolean, transfers?: ArrayBuffer[]): SerializedBillboardBatch {
        const o = copyBuffers ? this.arrayBufferData.slice(0) : this.arrayBufferData;
        const j = copyBuffers ? this.indexBufferData.slice(0) : this.indexBufferData;
        if (transfers !== undefined) {
            transfers.push(o);
            transfers.push(j);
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

    serializeToPacket(packet: Packet | AssetTransferBuffer) {
        packet.p2(this.member1689);
        packet.p2(this.member1691);
        for (let j = 0; j < this.member1692.length; j++) {
            if (this.member1692[j] !== undefined) {
                packet.p2(j);
                packet.p2(this.member1692[j]);
            }
        }
        packet.p2(this.member1693);
        for (let j = 0; j < this.member1694.length; j++) {
            if (this.member1694[j] !== undefined) {
                packet.p2(j);
                packet.p2(this.member1694[j]);
            }
        }
        packet.p2(this.member1695);
        for (let j = 0; j < this.member1696.length; j++) {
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
            for (let j = 0; j < this.member1703.length; j++) {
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

    member1715(batch: BillboardBatch) {
        if (this.alphaMode !== batch.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== batch.getBlendMode()) {
            return false;
        }
        if (this.member1697 !== batch.member1706()) {
            return false;
        }
        if (this.member1698 !== batch.member1707()) {
            return false;
        }
        if ((this.member1689 + batch.member1709()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.member1381 !== batch.member1418()) {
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

        for (let o = 0; o < this.member1702.length; o++) {
            const B = this.member1702[o].member1712;
            const y = this.member1702[o].member1704;
            const j = new Uint16Array(B.getIndexBufferData());
            const v = q / i;
            if (y !== undefined && (o === 0 || this.member1702[o - 1].member1704 !== y)) {
                u = r;
            }
            for (let x = 0; x < j.length; x++) {
                t[r++] = j[x] + v;
            }
            if (y !== undefined && (o === this.member1702.length - 1 || this.member1702[o + 1].member1704 !== y)) {
                if (this.member1703 === undefined) {
                    this.member1703 = [];
                }
                this.member1703.push({
                    member1704: y,
                    member1579: u,
                    member1705: r
                });
            }
            const s = new Uint8Array(B.getArrayBufferData());
            for (let x = 0; x < s.length; x++) {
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

    member1717(billboard: Billboard, material: Material, boneId: number, labelId: number, billboardLabelId: number) {
        if (material !== undefined) {
            if (this.blendMode !== material.getBlendMode()) {
                return false;
            }
            if (this.alphaMode !== material.getAlphaMode()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.member1381 !== material.member1418()) {
                return false;
            }
        }
        if (boneId !== undefined) {
            if (this.member1692[boneId] === undefined && this.member1691 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (labelId !== undefined) {
            if (this.member1694[labelId] === undefined && this.member1693 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (billboardLabelId !== undefined) {
            if (this.member1696[billboardLabelId] === undefined && this.member1695 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.member1690.push(billboard);
        this.member1689++;
        if (boneId !== undefined) {
            if (this.member1692[boneId] === undefined) {
                this.member1692[boneId] = this.member1691++;
            }
        }
        if (labelId !== undefined) {
            if (this.member1694[labelId] === undefined) {
                this.member1694[labelId] = this.member1693++;
            }
        }
        if (billboardLabelId !== undefined) {
            if (this.member1696[billboardLabelId] === undefined) {
                this.member1696[billboardLabelId] = this.member1695++;
            }
        }
        return true;
    }

    member1718(atlases: TextureAtlasesInfo, minPoint: Float32Array, maxPoint: Float32Array) {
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
            if (atlases !== undefined && material.member1361()) {
                let textureAtlas: TextureAtlas | undefined;
                if (material.isHdr() && TextureManager.isTextureFloatSupported()) {
                    textureAtlas = atlases.getSecondaryTextureAtlas();
                    textureAtlasType = 1;
                } else {
                    textureAtlas = atlases.getPrimaryTextureAtlas();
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
            if (h[0] < minPoint[0]) {
                minPoint[0] = h[0];
            }
            if (h[1] < minPoint[1]) {
                minPoint[1] = h[1];
            }
            if (h[2] < minPoint[2]) {
                minPoint[2] = h[2];
            }
            I *= 2;
            h[0] += I;
            h[1] += I;
            h[2] += I;
            if (h[0] > maxPoint[0]) {
                maxPoint[0] = h[0];
            }
            if (h[1] > maxPoint[1]) {
                maxPoint[1] = h[1];
            }
            if (h[2] > maxPoint[2]) {
                maxPoint[2] = h[2];
            }
        }
        u = null;
        r = null;
        indexBuffer = null;
        this.member1690 = null;
    }

    uploadState(rt7Core: typeof RT7Core) {
        const gl = rt7Core.gl;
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

    destroy(rt7Core: typeof RT7Core) {
        if (rt7Core !== undefined) {
            const oesVaoExt = rt7Core.getOESVaoExt();
            if (oesVaoExt !== undefined) {
                for (const j in this.member1573) {
                    oesVaoExt.deleteVertexArrayOES(this.member1573[j]);
                }
                this.member1573 = {};
            }
        }
        if (this.arrayBufferData !== undefined) {
            this.arrayBufferData = undefined;
        }
        if (this.arrayBufferId !== undefined) {
            rt7Core.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = undefined;
        }
        if (this.indexBufferData !== undefined) {
            this.indexBufferData = undefined;
        }
        if (this.indexBufferId !== undefined) {
            rt7Core.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = undefined;
        }
    }

    transform(matrix: ArrayLike<number>) {
        const r = this.member1689 * 4;
        const q = i / 4;
        const s = new Float32Array(this.arrayBufferData);
        for (let o = 0; o < r; o++) {
            h[0] = s[o * q + 0];
            h[1] = s[o * q + 1];
            h[2] = s[o * q + 2];
            mat4.multiplyVec3(matrix, h);
            s[o * q + 0] = h[0];
            s[o * q + 1] = h[1];
            s[o * q + 2] = h[2];
        }
    }

    translate(offset: ArrayLike<number>) {
        const r = this.member1689 * 4;
        const q = i / 4;
        const s = new Float32Array(this.arrayBufferData);
        for (let o = 0; o < r; o++) {
            s[o * q + 0] += offset[0];
            s[o * q + 1] += offset[1];
            s[o * q + 2] += offset[2];
        }
    }

    rotate(rotation: ArrayLike<number>) {
        const r = this.member1689 * 4;
        const q = i / 4;
        const s = new Float32Array(this.arrayBufferData);
        for (let o = 0; o < r; o++) {
            h[0] = s[o * q + 0];
            h[1] = s[o * q + 1];
            h[2] = s[o * q + 2];
            quat4.multiplyVec3(rotation, h);
            s[o * q + 0] = h[0];
            s[o * q + 1] = h[1];
            s[o * q + 2] = h[2];
        }
    }

    zoneAngle(quarterTurns: number) {
        const r = this.member1689 * 4;
        const o = i / 4;
        const s = new Float32Array(this.arrayBufferData);
        for (let j = 0; j < r; j++) {
            h[0] = s[j * o + 0];
            h[2] = s[j * o + 2];
            if (quarterTurns == 1) {
                s[j * o + 0] = h[2];
                s[j * o + 2] = -h[0];
            } else if (quarterTurns == 2) {
                s[j * o + 0] = -h[0];
                s[j * o + 2] = -h[2];
            } else if (quarterTurns == 3) {
                s[j * o + 0] = -h[2];
                s[j * o + 2] = h[0];
            }
        }
    }

    member1725(
        mode: number,
        value: number,
        floorHeight: HeightSampler,
        ceilingHeight: HeightSampler,
        maxY: number,
        height: number,
        transformHeight: HillTransform
    ) {
        const y = this.member1689 * 4;
        const z = i / 4;
        const v = new Float32Array(this.arrayBufferData);
        for (let u = 0; u < y; u++) {
            v[u * z + 1] = transformHeight(mode, value, floorHeight, ceilingHeight, maxY, height, v[u * z + 0], v[u * z + 1], v[u * z + 2]);
        }
    }

    member1726(atlases: TextureAtlasesInfo) {
        const v = this.member1689 * 4;
        const x = i / 4;
        const q = new Uint8Array(this.arrayBufferData);
        const j = new Float32Array(this.arrayBufferData);
        for (let t = 0; t < v; t++) {
            const u = j[t * x + 6];
            const o = q[t * i + 40] === 1;
            let s: number;
            if (u === 0) {
                s = 0;
            } else if (!o) {
                s = atlases.primaryTextureInfoSlotIDs[u];
            } else {
                s = atlases.secondaryTextureInfoSlotIDs[u];
            }
            j[t * x + 6] = s;
        }
    }

    gatherDrawCommands(
        queue: DrawableQueueManager,
        blend: boolean,
        depthMask: boolean,
        rt7Core: typeof RT7Core,
        y: EffectState,
        shaderType: typeof ShaderType.MODEL_BILLBOARD,
        effects: EffectList,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        atlases: TextureAtlasesInfo,
        tint: Float32Array,
        blender: AnimationBlender,
        visibility: Readonly<Record<number, number>>
    ) {
        const A = DrawCommandPool.allocate(DrawCommandType.member612, g);
        A.member1712 = this;
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const z = effect.member987();
        A.member864 = blend;
        A.member866 = depthMask;
        A.shaderTypeID = shaderType.id;
        A.drawEyeDepth = queue.drawEyeDepth;
        A.pointLightEffect = effect;
        A.member1727 = z;
        A.rt7Core = rt7Core;
        A.viewTransforms = y;
        A.member424 = shaderType;
        A.member425 = effects;
        A.member441 = viewTransforms;
        A.member1610 = modelMatrix;
        A.textureAtlasesInfo = atlases;
        A.member1612 = tint;
        A.animationBlender = blender;
        A.member1729 = visibility;
        return A;
    }

    member1630(
        rt7Core: typeof RT7Core,
        effectState: EffectState,
        shaderType: typeof ShaderType.MODEL_BILLBOARD,
        effects: EffectList,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        atlases: TextureAtlasesInfo,
        tint: Float32Array,
        blender: AnimationBlender,
        visibility: Readonly<Record<number, number>>
    ) {
        const gl = rt7Core.gl;
        if (this.alphaMode === AlphaMode.TESTED) {
            effects.enable(EffectType.ALPHA_ENABLED);
        }
        const program = ShaderManager.getShader(shaderType.id, effects);
        const effectList = program.getEffectList();
        if (effects.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) && !effectList.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            return false;
        }
        const j = effectList.member303(effects);
        effects = effectList;
        const oesVaoExt = rt7Core.getOESVaoExt();
        let r = this.member1573[String(effectList)];
        ShaderManager.bindShader(program, oesVaoExt === undefined || r === undefined);
        if (r !== undefined) {
            oesVaoExt.bindVertexArrayOES(r);
        } else {
            if (oesVaoExt !== undefined) {
                r = this.member1573[String(effectList)] = oesVaoExt.createVertexArrayOES();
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
        TextureAtlasManager.bindTextureAtlases(atlases, program);
        if (effectList.isEnabled(EffectType.member105)) {
            program.setUniform(ShaderElement.uBoneTransforms, blender.member1733(this.member1692, -1, boneTransforms));
            program.setUniform(ShaderElement.uLabelDeltas, blender.member1734(this.member1694, labelDeltas));
            program.setUniform(ShaderElement.uBillboardLabelTransforms, blender.member1735(this.member1696, billboardLabelTransforms));
        }
        if (tint !== undefined) {
            program.setUniform(ShaderElement.member230, tint);
        } else {
            program.setUniform(ShaderElement.member230, m);
        }
        if (effectList.isEnabled(EffectType.DISTANCE_FOG)) {
            effectState.member1026(EffectId.member500, program);
        }
        if (effectList.isEnabled(EffectType.ALPHA_ENABLED)) {
            program.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.member1381 - 0.5) / 255);
        }
        if (visibility !== undefined && this.member1703 !== undefined) {
            let s = 0;
            let o = 0;
            for (let I = 0; I < this.member1703.length; I++) {
                const D = this.member1703[I];
                const q = visibility[D.member1704] === 0;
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
function n(o: BatchSource, j: BatchSource) {
    if (o.member1704 === undefined) {
        return -1;
    }
    if (j.member1704 === undefined) {
        return 1;
    }
    return o.member1704 - j.member1704;
}

class BillboardBatchDrawCommand extends DrawCommand {
    member1712: BillboardBatch | undefined;
    pointLightEffect: { member990(lights: PointLightList): void } | undefined;
    member1727: PointLightList | undefined;
    rt7Core: typeof RT7Core | undefined;
    viewTransforms: EffectState | undefined;
    member424: typeof ShaderType.MODEL_BILLBOARD | undefined;
    member441: ViewTransforms | undefined;
    member1610: Float32Array | undefined;
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    member1612: Float32Array | undefined;
    animationBlender: AnimationBlender | undefined;
    member1729: Readonly<Record<number, number>> | undefined;

    constructor() {
        super();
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
            this.animationBlender,
            this.member1729
        );
        this.rt7Core.setDepthMask(depthMask);
        this.rt7Core.setBlendState(blendState);
        this.rt7Core.member587();
    }
}
function g() {
    return new BillboardBatchDrawCommand();
}
