// 858 f.dwa, g.erd, bootstrap.wu (module 175)
import type { Model } from '../../runetek5/model/Model';
import type { RT7Core } from '../RT7Core';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { PointLightList } from '../lighting/PointLightList';
import type { EffectState } from '../effects/EffectState';
import type { ShaderType } from '../materials/shaders/ShaderType';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import type { Material } from '../materials/Material';
import type { AssetTransferBuffer } from '../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { Packet } from '../../../bytepacking/Packet';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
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

import type { HeightSampler, HillTransform, BatchRange, MeshSource } from './ModelRT7';

export interface SerializedGeometryBatch {
    faceCount: number;
    member1902: number;
    member1905: number;
    member1906: number[];
    member1907: boolean;
    member1367: boolean;
    member1366: boolean;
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
    member1911: GeometryBatch;
}
interface VertexNormal {
    member1916: Float32Array;
    count: number;
}
interface GeometryVertex {
    u: number;
    v: number;
    member1918: number;
    member1919: number;
    member1920: number;
    member1921: number;
    member1922: number;
    member1923: number;
    member1924: number;
    member1925: number;
    member1926: number;
    member1927: number;
    member1928: number;
    member1929: number;
    member1930: number;
    member1931: number;
    member1932: number;
    member1933: number;
    member1934: number;
    member1935: number;
}

const e = new Float32Array(3);
const k = new Float32Array(4);
const m = new EffectList();
const b = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (let c = 0; c < 12; c++) {
    b[c] = AnimationConstants.boneMatrixBuffer[c];
}
const a = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (let c = 0; c < 4; c++) {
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
// Combined-location builders also probe this legacy flag on the source batch.
export interface GeometryBatch {
    member1937?: boolean;
}

export class GeometryBatch {
    faceCount: number = 0;
    member1901: number[] | undefined = [];
    member1902: number = 0;
    member1903: GeometryVertex[][] | undefined = [];
    member1691: number = 1;
    member1692: number[] & { member1904?: Int32Array } = [];
    member1904: Int32Array | undefined;
    member1905: number = 1;
    member1906: number[] = [];
    member1573: Record<string, WebGLVertexArrayObjectOES> = {};
    member1702: BatchSource[] | undefined;
    member1703: BatchRange[] | undefined;
    alphaMode: number;
    member1381: number | undefined;
    blendMode: number;
    member1907: boolean;
    member1367: boolean;
    member1366: boolean;
    arrayBufferData: ArrayBuffer | undefined;
    member1571: number;
    indexBufferData: ArrayBuffer | undefined;
    member1701: number;
    member1697: number | undefined;
    member1698: number | undefined;
    arrayBufferId: WebGLBuffer | undefined;
    indexBufferId: WebGLBuffer | undefined;

    constructor(
        material: Material,
        untextured: boolean,
        alphaMode: number,
        source?: GeometryBatch,
        serialized?: SerializedGeometryBatch,
        groupId?: number,
        packet?: Packet | AssetTransferBuffer
    ) {
        this.init(material, untextured, alphaMode, source, serialized, groupId, packet);
    }

    init(
        material: Material,
        untextured: boolean,
        alphaMode: number,
        source: GeometryBatch,
        serialized: SerializedGeometryBatch,
        groupId: number,
        packet: Packet | AssetTransferBuffer
    ) {
        if (material !== undefined) {
            if (alphaMode !== undefined) {
                this.alphaMode = alphaMode;
            } else {
                this.alphaMode = material.getAlphaMode();
            }
            this.member1381 = material.member1418();
            this.blendMode = material.getBlendMode();
            this.member1907 = material.member1412() > 0;
            this.member1367 = material.member1466();
            this.member1366 = material.member1465();
        } else if (untextured !== undefined) {
            if (alphaMode !== undefined) {
                this.alphaMode = alphaMode;
            }
            this.member1381 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.member1907 = false;
            this.member1367 = false;
            this.member1366 = false;
        } else if (serialized !== undefined) {
            this.faceCount = serialized.faceCount;
            this.member1902 = serialized.member1902;
            this.member1691 = serialized.member1691;
            this.member1692 = serialized.member1692;
            this.member1905 = serialized.member1905;
            this.member1906 = serialized.member1906;
            this.alphaMode = serialized.alphaMode;
            this.member1381 = serialized.member1381;
            this.blendMode = serialized.blendMode;
            this.member1907 = serialized.member1907;
            this.member1367 = serialized.member1367;
            this.member1366 = serialized.member1366;
            this.arrayBufferData = serialized.arrayBufferData;
            this.member1571 = serialized.member1571;
            this.indexBufferData = serialized.indexBufferData;
            this.member1701 = serialized.member1701;
            this.member1703 = serialized.member1703;
        } else if (packet !== undefined) {
            this.faceCount = packet.g2();
            this.member1902 = packet.g2();
            this.member1691 = packet.g2();
            this.member1692 = [];
            for (let q = 0; q < this.member1691 - 1; q++) {
                this.member1692[packet.g2()] = packet.g2();
            }
            this.member1905 = packet.g2();
            this.member1906 = [];
            for (let q = 0; q < this.member1905 - 1; q++) {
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
                for (let q = 0; q < this.member1703.length; q++) {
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
        } else {
            this.alphaMode = source.getAlphaMode();
            this.member1381 = source.member1418();
            this.blendMode = source.getBlendMode();
            this.member1907 = source.member1908();
            this.member1367 = source.member1466();
            this.member1366 = source.member1465();
            this.member1702 = [];
            this.member1708(source, groupId);
        }
    }

    getFaceCount() {
        return this.faceCount;
    }

    member1909(index: number) {
        return this.member1901[index];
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

    getArrayBufferData() {
        return this.arrayBufferData;
    }

    getIndexBufferData() {
        return this.indexBufferData;
    }

    member1708(batch: GeometryBatch, groupId: number) {
        this.faceCount += batch.getFaceCount();
        this.member1902 += batch.member1910();
        this.member1702.push({
            member1911: batch,
            member1704: groupId
        });
    }

    serialize(copyBuffers?: boolean, transfers?: ArrayBuffer[]): SerializedGeometryBatch {
        const o = copyBuffers ? this.arrayBufferData.slice(0) : this.arrayBufferData;
        const j = copyBuffers ? this.indexBufferData.slice(0) : this.indexBufferData;
        if (transfers !== undefined) {
            transfers.push(o);
            transfers.push(j);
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

    serializeToPacket(packet: Packet | AssetTransferBuffer) {
        packet.p2(this.faceCount);
        packet.p2(this.member1902);
        packet.p2(this.member1691);
        for (let j = 0; j < this.member1692.length; j++) {
            if (this.member1692[j] !== undefined) {
                packet.p2(j);
                packet.p2(this.member1692[j]);
            }
        }
        packet.p2(this.member1905);
        for (let j = 0; j < this.member1906.length; j++) {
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
        if (this.member1691 > 1 || this.member1905 > 1) {
            return true;
        } else {
            return false;
        }
    }

    member1714() {
        return this.member1571 + this.member1701;
    }

    member1715(batch: GeometryBatch) {
        if (this.alphaMode !== batch.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== batch.getBlendMode()) {
            return false;
        }
        if (this.member1907 !== batch.member1908()) {
            return false;
        }
        if (this.member1367 !== batch.member1466()) {
            return false;
        }
        if (this.member1366 !== batch.member1465()) {
            return false;
        }
        if ((this.faceCount + batch.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.member1381 !== batch.member1418()) {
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

        for (let o = 0; o < this.member1702.length; o++) {
            const B = this.member1702[o].member1911;
            const y = this.member1702[o].member1704;
            const j = new Uint16Array(B.getIndexBufferData());
            const v = q / g;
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
            z.set(s, q);
            q += s.length;
        }
        this.member1691 = 1;
        this.member1692 = [];
        this.member1905 = 1;
        this.member1906 = [];
        this.member1702 = undefined;
    }

    member1912(face: number, material: Material, boneIds: number[], labelId: number, alphaMode: number) {
        if (alphaMode !== undefined && this.alphaMode !== alphaMode) {
            return false;
        }
        if (material !== undefined) {
            if (this.blendMode !== material.getBlendMode()) {
                return false;
            }
            if (alphaMode === undefined && this.alphaMode !== material.getAlphaMode()) {
                return false;
            }
            if (this.member1907 !== material.member1412() > 0) {
                return false;
            }
            if (this.member1367 !== material.member1466()) {
                return false;
            }
            if (this.member1366 !== material.member1465()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.member1381 !== material.member1418()) {
                return false;
            }
        }
        if (boneIds !== undefined) {
            let s = 0;
            if (boneIds[0] !== undefined && this.member1692[boneIds[0]] === undefined) {
                s++;
            }
            if (boneIds[1] !== undefined && this.member1692[boneIds[1]] === undefined) {
                s++;
            }
            if (boneIds[2] !== undefined && this.member1692[boneIds[2]] === undefined) {
                s++;
            }
            if (this.member1691 + s > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (labelId !== undefined) {
            if (this.member1906[labelId] === undefined && this.member1905 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.member1901.push(face);
        this.faceCount++;
        if (boneIds !== undefined) {
            if (boneIds[0] !== undefined && this.member1692[boneIds[0]] === undefined) {
                this.member1692[boneIds[0]] = this.member1691++;
            }
            if (boneIds[1] !== undefined && this.member1692[boneIds[1]] === undefined) {
                this.member1692[boneIds[1]] = this.member1691++;
            }
            if (boneIds[2] !== undefined && this.member1692[boneIds[2]] === undefined) {
                this.member1692[boneIds[2]] = this.member1691++;
            }
        }
        if (labelId !== undefined) {
            if (this.member1906[labelId] === undefined) {
                this.member1906[labelId] = this.member1905++;
            }
        }
        return true;
    }

    sortFacesByPriority(mesh: MeshSource) {
        if (mesh.hasFacePriority()) {
            // Only the priority-bearing mesh format supplies a face priority table.
            const rankedMesh = mesh as Model;
            this.member1901.sort((first, second) => rankedMesh.member1914(first) - rankedMesh.member1914(second));
        }
    }

    member1915(mesh: MeshSource, faceNormals: Float32Array[], vertexNormals: VertexNormal[], atlases: TextureAtlasesInfo) {
        const M = this.member1901.length * 3;
        this.indexBufferData = new ArrayBuffer(M * 2);
        const N = new Uint16Array(this.indexBufferData);
        const Z = new Float32Array(6);
        let textureSize: number;
        for (let W = 0; W < this.member1901.length; W++) {
            const Q = this.member1901[W];
            const K = mesh.getFaceMapping(Q);
            const materialId = mesh.getFaceMaterial(Q);
            let material: Material | undefined;
            let r = 0;
            let q = 0;
            let textureSlotID = 0;
            let z = 0;
            let v = 0;
            if (materialId !== undefined) {
                material = MaterialManager.getMaterial(materialId);
                if (material !== undefined) {
                    r = material.member1404();
                    q = material.member1405();
                    if (atlases !== undefined) {
                        if (material.member1361()) {
                            if (material.isHdr() && TextureManager.isTextureFloatSupported()) {
                                textureSlotID = atlases.getSecondaryTextureAtlas().getTextureSlotID(materialId);
                                textureSize = atlases.getSecondaryTextureAtlas().getTextureSize(materialId);
                                z = 1;
                            } else {
                                textureSlotID = atlases.getPrimaryTextureAtlas().getTextureSlotID(materialId);
                                textureSize = atlases.getPrimaryTextureAtlas().getTextureSize(materialId);
                            }
                        }
                        if (material.member1362()) {
                            v = atlases.getPrimaryTextureAtlas().getTextureSlotID(materialId);
                            if (textureSize === undefined) {
                                textureSize = atlases.getPrimaryTextureAtlas().getTextureSize(materialId);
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
            let y: number;
            if (mesh.member1889(Q)) {
                y = 0;
            } else {
                y = mesh.getFaceColour(Q, material);
            }
            const Y = mesh.member1888(Q);
            faceNormals[Q] = mesh.member1870(Q);
            mesh.member1871(Q, Z);
            const F = mesh.member1723(Q);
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
                const T = mesh.getFaceVertexIndex(Q, O);
                if (vertexNormals[T] === undefined) {
                    vertexNormals[T] = {
                        member1916: vec3.create(faceNormals[Q]),
                        count: 1
                    };
                } else {
                    vec3.add(vertexNormals[T].member1916, faceNormals[Q]);
                    vertexNormals[T].count++;
                }
                const j = mesh.member1865(T);
                let U = 0.01,
                    S = 0.01;
                if (atlases !== undefined && P) {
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
                    this.member1903[T] = I = [];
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

    member1718(
        mesh: MeshSource,
        vertexNormals: VertexNormal[],
        faceNormals: Float32Array[],
        minPoint: Float32Array,
        maxPoint: Float32Array
    ) {
        this.arrayBufferData = new ArrayBuffer(this.member1902 * g);
        let u = new Float32Array(this.arrayBufferData);
        let C = new Uint16Array(this.arrayBufferData);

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
                const x = mesh.getVertexX(K);
                u[y++] = x;
                const v = mesh.getVertexY(K);
                u[y++] = v;
                const s = mesh.getVertexZ(K);
                u[y++] = s;
                let r: Float32Array;
                if (j.member1926 > -1) {
                    r = faceNormals[j.member1926];
                } else {
                    r = vertexNormals[K].member1916;
                }
                this.member1936(C, 2 * y++, r[0], r[1], r[2]);
                u[y++] = j.member1928;
                o = 4 * y++;
                let F: number;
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
                if (mesh.member1722(K) !== undefined) {
                    q[o++] = this.member1692[mesh.member1722(K)];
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
                if (x < minPoint[0]) {
                    minPoint[0] = x;
                }
                if (x > maxPoint[0]) {
                    maxPoint[0] = x;
                }
                if (v < minPoint[1]) {
                    minPoint[1] = v;
                }
                if (v > maxPoint[1]) {
                    maxPoint[1] = v;
                }
                if (s < minPoint[2]) {
                    minPoint[2] = s;
                }
                if (s > maxPoint[2]) {
                    maxPoint[2] = s;
                }
            }
        }
        u = undefined;
        C = undefined;

        q = undefined;
        this.member1901 = undefined;
        this.member1903 = undefined;
    }

    member1936(buffer: Uint16Array, offset: number, normalX: number, normalY: number, normalZ: number) {
        const o = Math.sqrt(normalX * normalX + normalY * normalY + normalZ * normalZ);
        const j = Math.sqrt((normalZ * 8) / o + 8);
        const v = normalX / (o * j) + 0.5;
        const u = normalY / (o * j) + 0.5;
        buffer[offset++] = v * 65535;
        buffer[offset++] = u * 65535;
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
        const r = g / 4;
        const j = new Float32Array(this.arrayBufferData);
        for (let q = 0; q < this.member1902; q++) {
            e[0] = j[q * r + 0];
            e[1] = j[q * r + 1];
            e[2] = j[q * r + 2];
            mat4.multiplyVec3(matrix, e);
            j[q * r + 0] = e[0];
            j[q * r + 1] = e[1];
            j[q * r + 2] = e[2];
        }
    }

    translate(offset: ArrayLike<number>) {
        const r = g / 4;
        const o = new Float32Array(this.arrayBufferData);
        for (let q = 0; q < this.member1902; q++) {
            o[q * r + 0] += offset[0];
            o[q * r + 1] += offset[1];
            o[q * r + 2] += offset[2];
        }
    }

    rotate(rotation: ArrayLike<number>, rotateNormals?: boolean) {
        const v = g / 4;
        const u = g / 2;
        const j = new Float32Array(this.arrayBufferData);
        let t: Uint16Array<ArrayBuffer>;
        if (rotateNormals) {
            t = new Uint16Array(this.arrayBufferData);
        }
        for (let q = 0; q < this.member1902; q++) {
            e[0] = j[q * v + 0];
            e[1] = j[q * v + 1];
            e[2] = j[q * v + 2];
            quat4.multiplyVec3(rotation, e);
            j[q * v + 0] = e[0];
            j[q * v + 1] = e[1];
            j[q * v + 2] = e[2];
            if (rotateNormals) {
                e[0] = t[q * u + 6] / 16384 - 2;
                e[1] = t[q * u + 7] / 16384 - 2;
                e[2] = 0;
                const o = vec3.dot(e, e);
                const s = Math.sqrt(1 - o / 4);
                e[0] *= s;
                e[1] *= s;
                e[2] = 1 - o / 2;
                quat4.multiplyVec3(rotation, e);
                this.member1936(t, q * u + 6, e[0], e[1], e[2]);
            }
        }
    }

    zoneAngle(quarterTurns: number, rotateNormals?: boolean) {
        const x = g / 4;
        const v = g / 2;
        const j = new Float32Array(this.arrayBufferData);
        let u: Uint16Array<ArrayBuffer>;
        if (rotateNormals) {
            u = new Uint16Array(this.arrayBufferData);
        }
        for (let s = 0; s < this.member1902; s++) {
            e[0] = j[s * x + 0];
            e[2] = j[s * x + 2];
            if (quarterTurns == 1) {
                j[s * x + 0] = e[2];
                j[s * x + 2] = -e[0];
            } else if (quarterTurns == 2) {
                j[s * x + 0] = -e[0];
                j[s * x + 2] = -e[2];
            } else if (quarterTurns == 3) {
                j[s * x + 0] = -e[2];
                j[s * x + 2] = e[0];
            }
            if (rotateNormals) {
                e[0] = u[s * v + 6] / 16384 - 2;
                e[1] = u[s * v + 7] / 16384 - 2;
                e[2] = 0;
                const o = vec3.dot(e, e);
                const t = Math.sqrt(1 - o / 4);
                e[0] *= t;
                e[1] *= t;
                e[2] = 1 - o / 2;
                if (quarterTurns == 1) {
                    const q = e[2];
                    e[2] = -e[0];
                    e[0] = q;
                } else if (quarterTurns == 2) {
                    e[0] = -e[0];
                    e[2] = -e[2];
                } else if (quarterTurns == 3) {
                    const q = -e[2];
                    e[2] = e[0];
                    e[0] = q;
                }
                this.member1936(u, s * v + 6, e[0], e[1], e[2]);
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
        const y = g / 4;
        const j = new Float32Array(this.arrayBufferData);
        for (let v = 0; v < this.member1902; v++) {
            j[v * y + 1] = transformHeight(mode, value, floorHeight, ceilingHeight, maxY, height, j[v * y + 0], j[v * y + 1], j[v * y + 2]);
        }
    }

    member1726(atlases: TextureAtlasesInfo) {
        const o = g / 2;
        const r = new Uint8Array(this.arrayBufferData);
        const j = new Uint16Array(this.arrayBufferData);
        for (let u = 0; u < this.member1902; u++) {
            const t = j[u * o + 16];
            const q = r[u * g + 44] === 1;
            let s: number;
            if (t === 0) {
                s = 0;
            } else if (!q) {
                s = atlases.primaryTextureInfoSlotIDs[t];
            } else {
                s = atlases.secondaryTextureInfoSlotIDs[t];
            }
            j[u * o + 16] = s;
        }
    }

    gatherDrawCommands(
        queue: DrawableQueueManager,
        rt7Core: typeof RT7Core,
        C: EffectState,
        shaderType: typeof ShaderType.MODEL_GEOMETRY,
        effects: EffectList,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        atlases: TextureAtlasesInfo,
        tint: Float32Array,
        time: number,
        blender: AnimationBlender,
        visibility: Readonly<Record<number, number>>
    ) {
        m.reset();
        effects.copyState(m);
        let x = false;
        let H = DrawCommandPriority.member925;
        if (
            (m.isEnabled(EffectType.member109) || m.isEnabled(EffectType.TEXTURE_ATLAS)) &&
            (this.alphaMode === AlphaMode.BLENDED ||
                m.isEnabled(EffectType.DISTANCE_FOG) ||
                (tint !== undefined && tint[3] < 0) ||
                (blender !== undefined && blender.isModifiesAlpha()))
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
        const shader = ShaderManager.getShader(shaderType.id, m);
        const effectList = shader.getEffectList();
        const q = DrawCommandPool.allocate(DrawCommandType.member611, d);
        const effectState = EffectManager.getEffectState();
        const effect = effectState.getEffect(EffectId.POINTLIGHT);
        const D = effect.member987();
        let y = -1;
        if (x) {
            y = queue.member1939();
        }
        q.member864 = x;
        q.member865 = y;
        q.shaderTypeID = shader.getID();
        q.member425 = effectList;
        q.drawEyeDepth = queue.drawEyeDepth;
        q.member1911 = this;
        q.pointLightEffect = effect;
        q.member1727 = D;
        q.member1616 = shader;
        q.member1937 = x;
        q.rt7Core = rt7Core;
        q.priority = H;
        q.viewTransforms = C;
        q.member424 = shaderType;
        q.member1381 = t;
        q.member441 = viewTransforms;
        q.member1610 = modelMatrix;
        q.member1611 = normalMatrix;
        q.textureAtlasesInfo = atlases;
        q.member1612 = tint;
        q.member1938 = time;
        q.animationBlender = blender;
        q.member1729 = visibility;
        return q;
    }

    member1630(
        rt7Core: typeof RT7Core,
        effectState: EffectState,
        shaderType: typeof ShaderType.MODEL_GEOMETRY,
        effects: EffectList,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        atlases: TextureAtlasesInfo,
        tint: Float32Array,
        time: number,
        blender: AnimationBlender,
        visibility: Readonly<Record<number, number>>
    ) {
        m.reset();
        effects.copyState(m);
        let C = false;
        if (
            (m.isEnabled(EffectType.member109) || m.isEnabled(EffectType.TEXTURE_ATLAS)) &&
            (this.alphaMode === AlphaMode.BLENDED ||
                m.isEnabled(EffectType.DISTANCE_FOG) ||
                (tint !== undefined && tint[3] < 0) ||
                (blender !== undefined && blender.isModifiesAlpha()))
        ) {
            C = true;
        }
        if (this.member1366 || !effectState.member1017()) {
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
                if (effectState.isEffectEnabled(EffectId.member501)) {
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
        const shader = ShaderManager.getShader(shaderType.id, m);
        const effectList = shader.getEffectList();
        const A = effectList.member303(m);
        this.member1618(
            shader,
            C,
            rt7Core,
            effectState,
            shaderType,
            effectList,
            B,
            viewTransforms,
            modelMatrix,
            normalMatrix,
            atlases,
            tint,
            time,
            blender,
            visibility
        );
        return A;
    }

    member1940() {
        let o = 0;
        for (let j = 0; j < this.member1692.length; j++) {
            if (this.member1692[j] !== undefined) {
                o++;
            }
        }
        this.member1904 = new Int32Array(o * 2);
        let q = 0;
        for (let j = 0; j < this.member1692.length; j++) {
            if (this.member1692[j] == undefined) {
                continue;
            }
            this.member1904[q++] = j;
            this.member1904[q++] = this.member1692[j];
        }
        this.member1692.member1904 = this.member1904;
    }

    member1941(program: GLProgram, enabledEffects: EffectList, effects: EffectState, viewport: ReturnType<typeof RT7Core.getViewportSize>) {
        if (enabledEffects.isEnabled(EffectType.member96)) {
        } else if (enabledEffects.isEnabled(EffectType.member117)) {
        } else if (enabledEffects.isEnabled(EffectType.member110)) {
        } else {
            if (
                (!enabledEffects.isEnabled(EffectType.ENVIRONMENT_CUBE) && enabledEffects.isEnabled(EffectType.member88)) ||
                enabledEffects.isEnabled(EffectType.member89)
            ) {
                effects.member943(program);
            }
            if (enabledEffects.isEnabled(EffectType.POINT_LIGHTING)) {
                effects.member1026(EffectId.POINTLIGHT, program);
            }
            if (enabledEffects.isEnabled(EffectType.SHADOW_MAP)) {
                const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
                program.setUniform(ShaderElement.uSunlightViewMatrix, effect.geSuntLightViewMatrix());
                effect.member982(program);
            }
            if (enabledEffects.isEnabled(EffectType.DISTANCE_FOG)) {
                effects.member1026(EffectId.member500, program);
            }
            if (enabledEffects.isEnabled(EffectType.member101)) {
                effects.member1026(EffectId.member504, program);
            }
            if (enabledEffects.isEnabled(EffectType.LIGHT_SCATTERING)) {
                effects.member1026(EffectId.LIGHT_SCATTERING, program);
            }
            if (enabledEffects.isEnabled(EffectType.member102)) {
                effects.member1026(EffectId.member102, program);
            }
            if (enabledEffects.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                effects.member1026(EffectId.member501, program);
            }
        }
        if (enabledEffects.isEnabled(EffectType.member106)) {
            program.setUniform(ShaderElement.member215, ReflectionManager.member1182());
        }
    }

    member1942(
        program: GLProgram,
        effects: EffectList,
        atlases: TextureAtlasesInfo,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        time: number,
        tint: Float32Array,
        _unused?: Float32Array
    ) {
        program.setUniform(ShaderElement.uModelMatrix, modelMatrix);
        if (
            effects.isEnabled(EffectType.member96) ||
            (!effects.isEnabled(EffectType.member117) &&
                !effects.isEnabled(EffectType.member110) &&
                (effects.isEnabled(EffectType.member88) ||
                    effects.isEnabled(EffectType.member89) ||
                    effects.isEnabled(EffectType.ENVIRONMENT_CUBE)))
        ) {
            program.setUniform(ShaderElement.member145, normalMatrix);
        }
        if (effects.isEnabled(EffectType.TEXTURE_ATLAS)) {
            TextureAtlasManager.bindTextureAtlases(atlases, program);
            program.setUniform(ShaderElement.member160, time / 50);
        }
        if (effects.isEnabled(EffectType.member109)) {
            if (tint !== undefined) {
                program.setUniform(ShaderElement.member230, tint);
            } else {
                program.setUniform(ShaderElement.member230, k);
            }
        }
    }

    member1943(program: GLProgram, effects: EffectList, blender: AnimationBlender) {
        if (effects.isEnabled(EffectType.member104)) {
            if (this.member1692 !== undefined && this.member1904 === undefined) {
                this.member1940();
            }
            if (this.member1691 > 1) {
                blender.member1733(this.member1692, -1, b);
            }
            program.setUniform(ShaderElement.uBoneTransforms, b);
            if (effects.isEnabled(EffectType.member109)) {
                if (this.member1905 > 1) {
                    blender.member1734(this.member1906, a);
                }
                program.setUniform(ShaderElement.uLabelDeltas, a);
            }
        }
    }

    member1944(program: GLProgram, effects: EffectList, threshold: number) {
        if (effects.isEnabled(EffectType.ALPHA_ENABLED)) {
            program.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, threshold - 0.5) / 255);
        }
    }

    member1618(
        program: GLProgram,
        blend: boolean,
        rt7Core: typeof RT7Core,
        effectState: EffectState,
        shaderType: typeof ShaderType.MODEL_GEOMETRY,
        effects: EffectList,
        alphaThreshold: number,
        viewTransforms: ViewTransforms,
        modelMatrix: Float32Array,
        normalMatrix: Float32Array,
        atlases: TextureAtlasesInfo,
        tint: Float32Array,
        time: number,
        blender: AnimationBlender,
        visibility: Readonly<Record<number, number>>
    ) {
        const gl = rt7Core.gl;
        rt7Core.setBlendState(blend);
        const oesVaoExt = rt7Core.getOESVaoExt();
        let u = this.member1573[String(effects)];
        ShaderManager.bindShader(program, oesVaoExt === undefined || u === undefined);
        if (u !== undefined) {
            oesVaoExt.bindVertexArrayOES(u);
        } else {
            if (oesVaoExt !== undefined) {
                u = this.member1573[String(effects)] = oesVaoExt.createVertexArrayOES();
                oesVaoExt.bindVertexArrayOES(u);
                rt7Core.incrementEnabledVAttAttrCount();
                gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (effects.isEnabled(EffectType.member96)) {
                    rt7Core.incrementEnabledVAttAttrCount();
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member264.id));
                } else if (effects.isEnabled(EffectType.member117)) {
                } else if (effects.isEnabled(EffectType.member110)) {
                } else if (
                    effects.isEnabled(EffectType.member88) ||
                    effects.isEnabled(EffectType.member89) ||
                    effects.isEnabled(EffectType.ENVIRONMENT_CUBE)
                ) {
                    rt7Core.incrementEnabledVAttAttrCount();
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member264.id));
                    if (effects.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        rt7Core.incrementEnabledVAttAttrCount();
                        gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member281.id));
                    }
                }
                if (effects.isEnabled(EffectType.member109)) {
                    rt7Core.incrementEnabledVAttAttrCount();
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member265.id));
                }
                if (effects.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    rt7Core.incrementEnabledVAttAttrCount();
                    rt7Core.incrementEnabledVAttAttrCount();
                    rt7Core.incrementEnabledVAttAttrCount();
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member269.id));
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member280.id));
                }
                if (effects.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || effects.isEnabled(EffectType.member104)) {
                    rt7Core.incrementEnabledVAttAttrCount();
                    gl.enableVertexAttribArray(program.getAttributeLocation(ShaderElement.member266.id));
                }
            }
            gl.bindBuffer(gl.ARRAY_BUFFER, this.arrayBufferId);
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, gl.FLOAT, false, g, 0);
            if (effects.isEnabled(EffectType.member104)) {
                gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member266.id), 4, gl.UNSIGNED_BYTE, false, g, 44);
            }
            if (effects.isEnabled(EffectType.member96)) {
                gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member264.id), 2, gl.UNSIGNED_SHORT, false, g, 12);
            } else if (effects.isEnabled(EffectType.member117)) {
            } else if (effects.isEnabled(EffectType.member110)) {
            } else if (
                effects.isEnabled(EffectType.member88) ||
                effects.isEnabled(EffectType.member89) ||
                effects.isEnabled(EffectType.ENVIRONMENT_CUBE)
            ) {
                gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member264.id), 2, gl.UNSIGNED_SHORT, false, g, 12);
                if (effects.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member281.id), 1, gl.FLOAT, false, g, 16);
                }
            }
            if (effects.isEnabled(EffectType.member109)) {
                gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member265.id), 4, gl.UNSIGNED_BYTE, true, g, 20);
            }
            if (effects.isEnabled(EffectType.TEXTURE_ATLAS)) {
                gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member269.id), 2, gl.FLOAT, false, g, 24);
                gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, gl.UNSIGNED_SHORT, false, g, 32);
                gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member280.id), 4, gl.UNSIGNED_BYTE, false, g, 40);
            }
            if (effects.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || effects.isEnabled(EffectType.member104)) {
                gl.vertexAttribPointer(program.getAttributeLocation(ShaderElement.member266.id), 4, gl.UNSIGNED_BYTE, false, g, 44);
            }
        }
        viewTransforms.member1631(program);
        this.member1941(program, effects, effectState, rt7Core.getViewportSize());
        this.member1942(program, effects, atlases, modelMatrix, normalMatrix, time, tint);
        this.member1943(program, effects, blender);
        this.member1944(program, effects, alphaThreshold);
        if (visibility !== undefined && this.member1703 !== undefined) {
            let t = 0;
            let o = 0;
            for (let K = 0; K < this.member1703.length; K++) {
                const F = this.member1703[K];
                const r = visibility[F.member1704] === 0;
                if (!r) {
                    if (o > 0) {
                        gl.drawElements(rt7Core.polygonMode, F.member1579 - t, gl.UNSIGNED_SHORT, t * 2);
                        rt7Core.incrementActiveBatchesCount();
                        rt7Core.incrementTrianglesCount((F.member1579 - t) / 3);
                    }
                    t = F.member1705;
                    o = 0;
                } else if (r) {
                    if (K === this.member1703.length - 1) {
                        gl.drawElements(rt7Core.polygonMode, F.member1705 - t, gl.UNSIGNED_SHORT, t * 2);
                        rt7Core.incrementActiveBatchesCount();
                        rt7Core.incrementTrianglesCount((F.member1705 - t) / 3);
                    } else {
                        o++;
                    }
                }
            }
        } else {
            gl.drawElements(rt7Core.polygonMode, this.faceCount * 3, gl.UNSIGNED_SHORT, 0);
            rt7Core.incrementActiveBatchesCount();
            rt7Core.incrementTrianglesCount(this.faceCount);
        }
        if (oesVaoExt !== undefined) {
            oesVaoExt.bindVertexArrayOES(null);
        }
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

class GeometryBatchDrawCommand extends DrawCommand {
    member1911: GeometryBatch | undefined;
    pointLightEffect: { member990(lights: PointLightList): void } | undefined;
    member1727: PointLightList | undefined;
    member1616: GLProgram | undefined;
    member1937: boolean | undefined;
    rt7Core: typeof RT7Core | undefined;
    viewTransforms: EffectState | undefined;
    member424: typeof ShaderType.MODEL_GEOMETRY | undefined;
    member1381: number | undefined;
    member441: ViewTransforms | undefined;
    member1610: Float32Array | undefined;
    member1611: Float32Array | undefined;
    textureAtlasesInfo: TextureAtlasesInfo | undefined;
    member1612: Float32Array | undefined;
    member1938: number | undefined;
    animationBlender: AnimationBlender | undefined;
    member1729: Readonly<Record<number, number>> | undefined;

    constructor() {
        super();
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
            this.animationBlender,
            this.member1729
        );
        this.rt7Core.member587();
    }
}
function d() {
    return new GeometryBatchDrawCommand();
}
