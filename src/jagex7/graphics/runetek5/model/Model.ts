// 858 f.dcr, g.fau, bootstrap.yl (module 192)
import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import type { AssetTransferBuffer } from '../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import { mat3 } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Trig } from '../../../math/Trig';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import type { Material } from '../../runetek7/materials/Material';
import { HillChange } from '../../runetek7/model/HillChange';
import type { BillboardManager } from '../../runetek7/model/billboards/BillboardManager';

interface ModelEmitter {
    member2190: number;
    member2191?: number;
    vertexA: number;
    vertexB: number;
    vertexC: number;
    member2192: number;
}
interface ModelEffector {
    member2193: number;
    member2194: number;
}
interface ModelBillboard {
    member2070: number;
    member2195: number;
    member2196: number | undefined;
    member2071: number;
}

export interface SerializedModel {
    modelVersion: number;
    vertexCount: number;
    vertexNormalCount: number;
    vertexX: Int32Array<ArrayBuffer>;
    vertexY: Int32Array<ArrayBuffer>;
    vertexZ: Int32Array<ArrayBuffer>;
    vertexLabels?: Int32Array<ArrayBuffer>;
    labelVertices?: Int32Array<ArrayBuffer>[];
    vertexSource?: Int16Array<ArrayBuffer>;
    vertexTextureVertex?: Uint16Array<ArrayBuffer>;
    faceCount: number;
    faceVertex1?: Int16Array<ArrayBuffer>;
    faceVertex2?: Int16Array<ArrayBuffer>;
    faceVertex3?: Int16Array<ArrayBuffer>;
    faceTypes?: Int8Array<ArrayBuffer>;
    facePriority?: Int8Array<ArrayBuffer>;
    modelPriority: number | undefined;
    faceMapping?: Uint16Array<ArrayBuffer>;
    faceColour?: Uint16Array<ArrayBuffer>;
    faceTrans?: Int8Array<ArrayBuffer>;
    member2165: number;
    faceMaterials?: Uint16Array<ArrayBuffer>;
    faceLabels?: Int32Array<ArrayBuffer>;
    faceSourceModel?: Int16Array<ArrayBuffer>;
    faceTextureVertexOffset1?: Uint8Array<ArrayBuffer>;
    faceTextureVertexOffset2?: Uint8Array<ArrayBuffer>;
    faceTextureVertexOffset3?: Uint8Array<ArrayBuffer>;
    faceUVs?: Float32Array<ArrayBuffer>;
    textureFaceCount: number;
    textureFaceType?: Int8Array<ArrayBuffer>;
    textureFaceVertex1?: Int16Array<ArrayBuffer>;
    textureFaceVertex2?: Int16Array<ArrayBuffer>;
    textureFaceVertex3?: Int16Array<ArrayBuffer>;
    textureFaceScaleX?: Int32Array<ArrayBuffer>;
    textureFaceScaleY?: Int32Array<ArrayBuffer>;
    textureFaceScaleZ?: Int32Array<ArrayBuffer>;
    textureFaceSpeed?: Int8Array<ArrayBuffer>;
    textureFaceTranslationU?: Int8Array<ArrayBuffer>;
    textureFaceTranslationV?: Int8Array<ArrayBuffer>;
    textureFaceRotation?: Int8Array<ArrayBuffer>;
    textureFaceDirection?: Int8Array<ArrayBuffer>;
    textureVertexCount: number;
    u?: Float32Array<ArrayBuffer>;
    v?: Float32Array<ArrayBuffer>;
    particleEmitter?: ModelEmitter[];
    particleEffector?: ModelEffector[];
    billboard?: ModelBillboard[];
}
type ModelPacket = Packet | AssetTransferBuffer;

let nextModelId = 0;
const NO_VERTEX_LABEL = -1;
const NO_FACE_LABEL = -1;
const NO_MATERIAL = 65535;
const NO_MAPPING = 65535;
const EXPLICIT_UV = 32766;
const NO_VERTEX = 65535;
const pointA = new Float32Array(3);
const pointB = new Float32Array(3);
const pointC = new Float32Array(3);
const edgeAB = new Float32Array(3);
const edgeAC = new Float32Array(3);
const faceNormal = new Float32Array(3);
const projectedNormal = new Float32Array(3);
const projectionScale = new Float32Array(3);
const normalEdge = new Float32Array(3);
const axisRotation = mat3.create();
const textureRotation = mat3.create();
const textureMatrix = mat3.create();
const HEADER_SIZE = 3;
const FOOTER_SIZE = 26;

export class Model {
    member2145: number = -1;

    readonly member2146: number = HillChange.member1859;

    member2147: number | undefined;
    modelVersion: number = 12;
    vertexCount: number = 0;
    vertexNormalCount: number = 0;
    vertexX: Int32Array<ArrayBuffer>;
    vertexY: Int32Array<ArrayBuffer>;
    vertexZ: Int32Array<ArrayBuffer>;
    vertexLabels?: Int32Array<ArrayBuffer>;
    labelVertices?: Int32Array<ArrayBuffer>[];
    vertexSource?: Int16Array<ArrayBuffer>;
    vertexTextureVertex?: Uint16Array<ArrayBuffer>;
    faceCount: number = 0;
    faceVertex1?: Int16Array<ArrayBuffer>;
    faceVertex2?: Int16Array<ArrayBuffer>;
    faceVertex3?: Int16Array<ArrayBuffer>;
    faceTypes?: Int8Array<ArrayBuffer>;
    facePriority?: Int8Array<ArrayBuffer>;
    modelPriority: number | undefined = 0;
    faceMapping?: Uint16Array<ArrayBuffer>;
    faceColour?: Uint16Array<ArrayBuffer>;
    faceTrans?: Int8Array<ArrayBuffer>;
    member2165: number = 127;
    faceMaterials?: Uint16Array<ArrayBuffer>;
    faceLabels?: Int32Array<ArrayBuffer>;
    faceSourceModel?: Int16Array<ArrayBuffer>;
    faceTextureVertexOffset1?: Uint8Array<ArrayBuffer>;
    faceTextureVertexOffset2?: Uint8Array<ArrayBuffer>;
    faceTextureVertexOffset3?: Uint8Array<ArrayBuffer>;
    faceUVs?: Float32Array<ArrayBuffer>;
    textureFaceCount: number = 0;
    textureFaceType?: Int8Array<ArrayBuffer>;
    textureFaceVertex1?: Int16Array<ArrayBuffer>;
    textureFaceVertex2?: Int16Array<ArrayBuffer>;
    textureFaceVertex3?: Int16Array<ArrayBuffer>;
    textureFaceScaleX?: Int32Array<ArrayBuffer>;
    textureFaceScaleY?: Int32Array<ArrayBuffer>;
    textureFaceScaleZ?: Int32Array<ArrayBuffer>;
    textureFaceSpeed?: Int8Array<ArrayBuffer>;
    textureFaceTranslationU?: Int8Array<ArrayBuffer>;
    textureFaceTranslationV?: Int8Array<ArrayBuffer>;
    textureFaceRotation?: Int8Array<ArrayBuffer>;
    textureFaceDirection?: Int8Array<ArrayBuffer>;
    textureFaceCentroid?: Float32Array[];
    textureFaceMat3?: Float32Array[];
    textureVertexCount: number = 0;
    u?: Float32Array<ArrayBuffer>;
    v?: Float32Array<ArrayBuffer>;
    particleEmitter?: ModelEmitter[];
    particleEffector?: ModelEffector[];
    billboard?: ModelBillboard[];

    constructor(file?: Packet, parts?: readonly (Model | null | undefined)[], data?: SerializedModel, packet?: ModelPacket) {
        if (file !== undefined) {
            this.decode(file);
            this.buildTextureTransforms();
            this.buildFaceUVs();
        } else if (data !== undefined) {
            this.modelVersion = data.modelVersion;
            this.vertexCount = data.vertexCount;
            this.vertexNormalCount = data.vertexNormalCount;
            this.vertexX = data.vertexX;
            this.vertexY = data.vertexY;
            this.vertexZ = data.vertexZ;
            this.vertexLabels = data.vertexLabels;
            this.labelVertices = data.labelVertices;
            this.vertexSource = data.vertexSource;
            this.vertexTextureVertex = data.vertexTextureVertex;
            this.faceCount = data.faceCount;
            this.faceVertex1 = data.faceVertex1;
            this.faceVertex2 = data.faceVertex2;
            this.faceVertex3 = data.faceVertex3;
            this.faceTypes = data.faceTypes;
            this.facePriority = data.facePriority;
            this.modelPriority = data.modelPriority;
            this.faceMapping = data.faceMapping;
            this.faceColour = data.faceColour;
            this.faceTrans = data.faceTrans;
            this.member2165 = data.member2165;
            this.faceMaterials = data.faceMaterials;
            this.faceLabels = data.faceLabels;
            this.faceSourceModel = data.faceSourceModel;
            this.faceTextureVertexOffset1 = data.faceTextureVertexOffset1;
            this.faceTextureVertexOffset2 = data.faceTextureVertexOffset2;
            this.faceTextureVertexOffset3 = data.faceTextureVertexOffset3;
            this.faceUVs = data.faceUVs;
            this.textureFaceCount = data.textureFaceCount;
            this.textureFaceType = data.textureFaceType;
            this.textureFaceVertex1 = data.textureFaceVertex1;
            this.textureFaceVertex2 = data.textureFaceVertex2;
            this.textureFaceVertex3 = data.textureFaceVertex3;
            this.textureFaceScaleX = data.textureFaceScaleX;
            this.textureFaceScaleY = data.textureFaceScaleY;
            this.textureFaceScaleZ = data.textureFaceScaleZ;
            this.textureFaceSpeed = data.textureFaceSpeed;
            this.textureFaceTranslationU = data.textureFaceTranslationU;
            this.textureFaceTranslationV = data.textureFaceTranslationV;
            this.textureFaceRotation = data.textureFaceRotation;
            this.textureFaceDirection = data.textureFaceDirection;
            this.textureVertexCount = data.textureVertexCount;
            this.u = data.u;
            this.v = data.v;
            this.particleEmitter = data.particleEmitter;
            this.particleEffector = data.particleEffector;
            this.billboard = data.billboard;
        } else if (packet !== undefined) {
            this.member2146 = packet.g1();
            this.modelVersion = packet.g1();
            this.vertexCount = packet.g2();
            this.vertexNormalCount = packet.g2();
            this.vertexX = new Int32Array(this.vertexCount);
            packet.gArrayBuffer(this.vertexX.buffer, 0, this.vertexX.buffer.byteLength);
            this.vertexY = new Int32Array(this.vertexCount);
            packet.gArrayBuffer(this.vertexY.buffer, 0, this.vertexY.buffer.byteLength);
            this.vertexZ = new Int32Array(this.vertexCount);
            packet.gArrayBuffer(this.vertexZ.buffer, 0, this.vertexZ.buffer.byteLength);
            this.vertexLabels = this.member2188(packet, Int32Array);
            const labelCount = packet.g2();
            if (labelCount > 0) {
                this.labelVertices = new Array(labelCount);
                for (let index = 0; index < labelCount; index++) {
                    const label = packet.g2();
                    const byteLength = packet.g4();
                    this.labelVertices[label] = new Int32Array(byteLength / 4);
                    packet.gArrayBuffer(this.labelVertices[label].buffer, 0, byteLength);
                }
            }
            this.vertexSource = this.member2188(packet, Int16Array);
            this.vertexTextureVertex = this.member2188(packet, Uint16Array);
            this.faceCount = packet.g2();
            this.faceVertex1 = this.member2188(packet, Int16Array);
            this.faceVertex2 = this.member2188(packet, Int16Array);
            this.faceVertex3 = this.member2188(packet, Int16Array);
            this.faceTypes = this.member2188(packet, Int8Array);
            this.facePriority = this.member2188(packet, Int8Array);
            this.modelPriority = packet.g2s();
            this.faceMapping = this.member2188(packet, Uint16Array);
            this.faceColour = this.member2188(packet, Uint16Array);
            this.faceTrans = this.member2188(packet, Int8Array);
            this.member2165 = packet.g2();
            this.faceMaterials = this.member2188(packet, Uint16Array);
            this.faceLabels = this.member2188(packet, Int32Array);
            this.faceSourceModel = this.member2188(packet, Int16Array);
            this.faceTextureVertexOffset1 = this.member2188(packet, Uint8Array);
            this.faceTextureVertexOffset2 = this.member2188(packet, Uint8Array);
            this.faceTextureVertexOffset3 = this.member2188(packet, Uint8Array);
            this.faceUVs = this.member2188(packet, Float32Array);
            this.textureFaceCount = packet.g2();
            this.textureFaceType = this.member2188(packet, Int8Array);
            this.textureFaceVertex1 = this.member2188(packet, Int16Array);
            this.textureFaceVertex2 = this.member2188(packet, Int16Array);
            this.textureFaceVertex3 = this.member2188(packet, Int16Array);
            this.textureFaceScaleX = this.member2188(packet, Int32Array);
            this.textureFaceScaleY = this.member2188(packet, Int32Array);
            this.textureFaceScaleZ = this.member2188(packet, Int32Array);
            this.textureFaceSpeed = this.member2188(packet, Int8Array);
            this.textureFaceTranslationU = this.member2188(packet, Int8Array);
            this.textureFaceTranslationV = this.member2188(packet, Int8Array);
            this.textureFaceRotation = this.member2188(packet, Int8Array);
            this.textureFaceDirection = this.member2188(packet, Int8Array);
            this.textureVertexCount = packet.g2();
            this.u = this.member2188(packet, Float32Array);
            this.v = this.member2188(packet, Float32Array);
            const emitterCount = packet.g2();
            if (emitterCount > 0) {
                this.particleEmitter = new Array(emitterCount);
                for (let index = 0; index < this.particleEmitter.length; index++) {
                    this.particleEmitter[index] = {
                        member2190: packet.g2(),
                        member2191: packet.g2(),
                        vertexA: packet.g2(),
                        vertexB: packet.g2(),
                        vertexC: packet.g2(),
                        member2192: packet.g2()
                    };
                }
            }
            const effectorCount = packet.g2();
            if (effectorCount > 0) {
                this.particleEffector = new Array(effectorCount);
                for (let index = 0; index < this.particleEffector.length; index++) {
                    this.particleEffector[index] = {
                        member2193: packet.g2(),
                        member2194: packet.g2()
                    };
                }
            }
            const billboardCount = packet.g2();
            if (billboardCount > 0) {
                this.billboard = new Array(billboardCount);
                for (let index = 0; index < this.billboard.length; index++) {
                    this.billboard[index] = {
                        member2070: packet.g2(),
                        member2195: packet.g2(),
                        member2196: packet.g2(),
                        member2071: packet.g2()
                    };
                }
            }
        } else if (parts !== undefined) {
            this.combine(parts);
            this.buildTextureTransforms();
            this.buildFaceUVs();
        } else {
            throw new Error('1186 ');
        }
        this.markChanged();
    }

    getHillChangeMode() {
        return HillChange.member1859;
    }

    getModelVersion() {
        return this.modelVersion;
    }

    member2198() {
        return this.member2145;
    }

    getVertexCount() {
        return this.vertexCount;
    }

    getVertexX(vertex: number) {
        return this.vertexX[vertex];
    }

    getVertexY(vertex: number) {
        return this.vertexY[vertex];
    }

    getVertexZ(vertex: number) {
        return this.vertexZ[vertex];
    }

    member1993<T extends NumericArray>(vertex: number, dest: T): T {
        dest[0] = this.vertexX[vertex];
        dest[1] = this.vertexY[vertex];
        dest[2] = this.vertexZ[vertex];
        return dest;
    }

    hasVertexLabels() {
        return this.vertexLabels !== undefined;
    }

    member1722(vertex: number) {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else if (this.vertexLabels[vertex] === NO_VERTEX_LABEL) {
            return undefined;
        } else {
            return this.vertexLabels[vertex];
        }
    }

    member1867<T extends NumericArray>(face: number, dest: T): T | undefined {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else {
            dest[0] = this.vertexLabels[this.faceVertex1[face]] === NO_VERTEX_LABEL ? undefined : this.vertexLabels[this.faceVertex1[face]];
            dest[1] = this.vertexLabels[this.faceVertex2[face]] === NO_VERTEX_LABEL ? undefined : this.vertexLabels[this.faceVertex2[face]];
            dest[2] = this.vertexLabels[this.faceVertex3[face]] === NO_VERTEX_LABEL ? undefined : this.vertexLabels[this.faceVertex3[face]];
            return dest;
        }
    }

    getLabelVertices(label: number) {
        return this.labelVertices[label];
    }

    getFaceCount() {
        return this.faceCount;
    }

    getFaceVertexIndex(face: number, corner: number) {
        let vertex: number | undefined;
        if (corner === 0) {
            vertex = this.faceVertex1[face];
        } else if (corner === 1) {
            vertex = this.faceVertex2[face];
        } else if (corner === 2) {
            vertex = this.faceVertex3[face];
        }
        if (vertex === NO_VERTEX) {
            vertex = undefined;
        }
        return vertex;
    }

    member1870(face: number) {
        const vertexA = this.faceVertex1[face];
        const vertexC = this.faceVertex3[face];
        const vertexB = this.faceVertex2[face];
        const x = this.vertexX[vertexA];
        const y = this.vertexY[vertexA];
        const zPos = this.vertexZ[vertexA];
        const normal = new Float32Array(3);
        normal[0] = x - this.vertexX[vertexC];
        normal[1] = y - this.vertexY[vertexC];
        normal[2] = zPos - this.vertexZ[vertexC];
        normalEdge[0] = x - this.vertexX[vertexB];
        normalEdge[1] = y - this.vertexY[vertexB];
        normalEdge[2] = zPos - this.vertexZ[vertexB];
        vec3.cross(normal, normalEdge);
        vec3.normalize(normal);
        return normal;
    }

    hasFaceTypes() {
        return this.faceTypes !== undefined;
    }

    getFaceType(face: number) {
        return this.faceTypes[face];
    }

    member1889(face: number) {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[face] === 2) {
            return true;
        } else {
            return false;
        }
    }

    member1888(face: number) {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[face] === 1) {
            return true;
        } else {
            return false;
        }
    }

    hasFacePriority() {
        return this.facePriority !== undefined;
    }

    member1914(face: number) {
        if (this.facePriority === undefined) {
            return this.modelPriority;
        } else {
            return this.facePriority[face];
        }
    }

    getModelPriority() {
        return this.modelPriority;
    }

    hasFaceMapping() {
        return this.faceMapping !== undefined;
    }

    getFaceMapping(face: number) {
        if (this.faceMapping !== undefined) {
            if (this.faceMapping[face] === EXPLICIT_UV || this.faceMapping[face] === NO_MAPPING) {
                return undefined;
            } else {
                return this.faceMapping[face];
            }
        } else {
            return undefined;
        }
    }

    member2203(face: number) {
        return this.faceColour[face];
    }

    hasFaceTrans() {
        return this.faceTrans !== undefined;
    }

    member2205(face: number) {
        return this.faceTrans[face];
    }

    getFaceColour(face: number, material?: Pick<Material, 'getSaturation' | 'getLightness'>) {
        const colour = this.faceColour[face];
        let rgb = ColourUtils.member1441(colour);
        if (material !== undefined) {
            rgb = ColourUtils.applyOffsetToColour(rgb, this.member2165, material.getSaturation(), material.getLightness());
        }
        let rgba = rgb << 8;
        if (this.faceTrans !== undefined) {
            rgba |= 255 - this.faceTrans[face];
        } else {
            rgba |= 255;
        }
        return rgba;
    }

    member1866(face: number) {
        if (this.faceTrans === undefined) {
            return false;
        } else {
            return this.faceTrans[face] !== 0;
        }
    }

    hasFaceMaterials() {
        return this.faceMaterials !== undefined;
    }

    getFaceMaterial(face: number) {
        if (this.faceMaterials !== undefined) {
            return this.faceMaterials[face];
        } else {
            return undefined;
        }
    }

    member2206() {
        return this.faceLabels !== undefined;
    }

    member1723(face: number) {
        if (this.faceLabels !== undefined) {
            if (this.faceLabels[face] === NO_FACE_LABEL) {
                return undefined;
            } else {
                return this.faceLabels[face];
            }
        } else {
            return undefined;
        }
    }

    member1871(face: number, dest: NumericArray): void {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let index = 0; index < 6; index++) {
            dest[index] = this.faceUVs[face * 6 + index];
        }
    }

    getTextureFaceCount() {
        return this.textureFaceCount;
    }

    member2208(texture: number) {
        return this.textureFaceType[texture];
    }

    member2209(texture: number) {
        return this.textureFaceVertex1[texture];
    }

    member2210(texture: number) {
        return this.textureFaceVertex2[texture];
    }

    member2211(texture: number) {
        return this.textureFaceVertex3[texture];
    }

    member2212(texture: number) {
        return this.textureFaceScaleX[texture];
    }

    member2213(texture: number) {
        return this.textureFaceScaleY[texture];
    }

    member2214(texture: number) {
        return this.textureFaceScaleZ[texture];
    }

    member2215(texture: number) {
        return this.textureFaceSpeed[texture];
    }

    member2216(texture: number) {
        return this.textureFaceTranslationU[texture];
    }

    member2217(texture: number) {
        return this.textureFaceTranslationV[texture];
    }

    member2218(texture: number) {
        return this.textureFaceRotation[texture];
    }

    member2219(texture: number) {
        return this.textureFaceDirection[texture];
    }

    getParticleEmitterCount() {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }

    member2116(emitter: number) {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else {
            return this.particleEmitter[emitter].member2190;
        }
    }

    member2220(emitter: number) {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else {
            return this.particleEmitter[emitter].member2192;
        }
    }

    member2117(emitter: number) {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else {
            return this.particleEmitter[emitter].member2191;
        }
    }

    member2221(emitter: number, corner: number) {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else if (corner === 0) {
            return this.particleEmitter[emitter].vertexA;
        } else if (corner === 1) {
            return this.particleEmitter[emitter].vertexB;
        } else if (corner === 2) {
            return this.particleEmitter[emitter].vertexC;
        }
    }

    member2118(emitter: number, corner: number) {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else {
            let vertex: number;
            if (corner === 0) {
                vertex = this.particleEmitter[emitter].vertexA;
            } else if (corner === 1) {
                vertex = this.particleEmitter[emitter].vertexB;
            } else if (corner === 2) {
                vertex = this.particleEmitter[emitter].vertexC;
            }
            return new Float32Array([this.vertexX[vertex], this.vertexY[vertex], this.vertexZ[vertex]]);
        }
    }

    member2119(emitter: number, corner: number) {
        if (this.particleEmitter === undefined || this.vertexLabels === undefined) {
            return undefined;
        } else {
            let vertex: number;
            if (corner === 0) {
                vertex = this.particleEmitter[emitter].vertexA;
            } else if (corner === 1) {
                vertex = this.particleEmitter[emitter].vertexB;
            } else if (corner === 2) {
                vertex = this.particleEmitter[emitter].vertexC;
            }
            if (this.vertexLabels[vertex] === NO_VERTEX_LABEL) {
                return undefined;
            }
            return this.vertexLabels[vertex];
        }
    }

    member2222() {
        if (this.particleEffector === undefined) {
            return 0;
        } else {
            return this.particleEffector.length;
        }
    }

    member2223(effector: number) {
        if (this.particleEffector === undefined) {
            return undefined;
        } else {
            return this.particleEffector[effector].member2193;
        }
    }

    member2224(effector: number) {
        if (this.particleEffector === undefined) {
            return undefined;
        } else {
            return this.particleEffector[effector].member2194;
        }
    }

    member1709() {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }

    member2109(billboard: number) {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            return this.billboard[billboard].member2070;
        }
    }

    member2110(billboard: number) {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            return this.billboard[billboard].member2195;
        }
    }

    member2114(billboard: number, corner: number) {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const face = this.billboard[billboard].member2195;
            let vertex: number;
            if (corner === 0) {
                vertex = this.faceVertex1[face];
            } else if (corner === 1) {
                vertex = this.faceVertex2[face];
            } else if (corner === 2) {
                vertex = this.faceVertex3[face];
            }
            return new Float32Array([this.vertexX[vertex], this.vertexY[vertex], this.vertexZ[vertex]]);
        }
    }

    member2115(billboard: number) {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            return this.billboard[billboard].member2071;
        }
    }

    member2111(billboard: number) {
        if (this.billboard === undefined || this.vertexLabels === undefined) {
            return undefined;
        }
        const label = this.vertexLabels[this.faceVertex1[this.billboard[billboard].member2195]];
        if (label === NO_VERTEX_LABEL) {
            return undefined;
        } else {
            return label;
        }
    }

    member2112(billboard: number) {
        if (this.billboard === undefined || this.faceLabels === undefined) {
            return undefined;
        } else {
            const label = this.faceLabels[this.billboard[billboard].member2195];
            if (label === NO_FACE_LABEL) {
                return undefined;
            } else {
                return label;
            }
        }
    }

    member2113(billboard: number) {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            return this.billboard[billboard].member2196;
        }
    }

    serialize(copy?: boolean, transfer?: ArrayBuffer[]): SerializedModel {
        let source: Model = this;
        if (copy) {
            source = this.clone();
        }
        const data = {
            modelVersion: source.modelVersion,
            vertexCount: source.vertexCount,
            vertexNormalCount: source.vertexNormalCount,
            vertexX: source.vertexX,
            vertexY: source.vertexY,
            vertexZ: source.vertexZ,
            vertexLabels: source.vertexLabels,
            labelVertices: source.labelVertices,
            vertexSource: source.vertexSource,
            vertexTextureVertex: source.vertexTextureVertex,
            faceCount: source.faceCount,
            faceVertex1: source.faceVertex1,
            faceVertex2: source.faceVertex2,
            faceVertex3: source.faceVertex3,
            faceTypes: source.faceTypes,
            facePriority: source.facePriority,
            modelPriority: source.modelPriority,
            faceMapping: source.faceMapping,
            faceColour: source.faceColour,
            faceTrans: source.faceTrans,
            member2165: source.member2165,
            faceMaterials: source.faceMaterials,
            faceLabels: source.faceLabels,
            faceSourceModel: source.faceSourceModel,
            faceTextureVertexOffset1: source.faceTextureVertexOffset1,
            faceTextureVertexOffset2: source.faceTextureVertexOffset2,
            faceTextureVertexOffset3: source.faceTextureVertexOffset3,
            faceUVs: source.faceUVs,
            textureFaceCount: source.textureFaceCount,
            textureFaceType: source.textureFaceType,
            textureFaceVertex1: source.textureFaceVertex1,
            textureFaceVertex2: source.textureFaceVertex2,
            textureFaceVertex3: source.textureFaceVertex3,
            textureFaceScaleX: source.textureFaceScaleX,
            textureFaceScaleY: source.textureFaceScaleY,
            textureFaceScaleZ: source.textureFaceScaleZ,
            textureFaceSpeed: source.textureFaceSpeed,
            textureFaceTranslationU: source.textureFaceTranslationU,
            textureFaceTranslationV: source.textureFaceTranslationV,
            textureFaceRotation: source.textureFaceRotation,
            textureFaceDirection: source.textureFaceDirection,
            textureVertexCount: source.textureVertexCount,
            u: source.u,
            v: source.v,
            particleEmitter: source.particleEmitter,
            particleEffector: source.particleEffector,
            billboard: source.billboard
        };
        if (transfer !== undefined) {
            transfer.push(source.vertexX.buffer);
            transfer.push(source.vertexY.buffer);
            transfer.push(source.vertexZ.buffer);
            if (source.vertexLabels !== undefined) {
                transfer.push(source.vertexLabels.buffer);
            }
            if (source.labelVertices !== undefined) {
                for (let label = 0; label < source.labelVertices.length; label++) {
                    if (source.labelVertices[label] !== undefined) {
                        transfer.push(source.labelVertices[label].buffer);
                    }
                }
            }
            if (source.vertexSource !== undefined) {
                transfer.push(source.vertexSource.buffer);
            }
            if (source.faceVertex1 !== undefined) {
                transfer.push(source.faceVertex1.buffer);
            }
            if (source.faceVertex2 !== undefined) {
                transfer.push(source.faceVertex2.buffer);
            }
            if (source.faceVertex3 !== undefined) {
                transfer.push(source.faceVertex3.buffer);
            }
            if (source.faceTypes !== undefined) {
                transfer.push(source.faceTypes.buffer);
            }
            if (source.facePriority !== undefined) {
                transfer.push(source.facePriority.buffer);
            }
            if (source.faceMapping !== undefined) {
                transfer.push(source.faceMapping.buffer);
            }
            if (source.faceColour !== undefined) {
                transfer.push(source.faceColour.buffer);
            }
            if (source.faceTrans !== undefined) {
                transfer.push(source.faceTrans.buffer);
            }
            if (source.faceMaterials !== undefined) {
                transfer.push(source.faceMaterials.buffer);
            }
            if (source.faceLabels !== undefined) {
                transfer.push(source.faceLabels.buffer);
            }
            if (source.faceSourceModel !== undefined) {
                transfer.push(source.faceSourceModel.buffer);
            }
            if (source.textureFaceType !== undefined) {
                transfer.push(source.textureFaceType.buffer);
            }
            if (source.textureFaceVertex1 !== undefined) {
                transfer.push(source.textureFaceVertex1.buffer);
            }
            if (source.textureFaceVertex2 !== undefined) {
                transfer.push(source.textureFaceVertex2.buffer);
            }
            if (source.textureFaceVertex3 !== undefined) {
                transfer.push(source.textureFaceVertex3.buffer);
            }
            if (source.textureFaceScaleX !== undefined) {
                transfer.push(source.textureFaceScaleX.buffer);
            }
            if (source.textureFaceScaleY !== undefined) {
                transfer.push(source.textureFaceScaleY.buffer);
            }
            if (source.textureFaceScaleZ !== undefined) {
                transfer.push(source.textureFaceScaleZ.buffer);
            }
            if (source.textureFaceSpeed !== undefined) {
                transfer.push(source.textureFaceSpeed.buffer);
            }
            if (source.textureFaceTranslationU !== undefined) {
                transfer.push(source.textureFaceTranslationU.buffer);
            }
            if (source.textureFaceTranslationV !== undefined) {
                transfer.push(source.textureFaceTranslationV.buffer);
            }
            if (source.textureFaceRotation !== undefined) {
                transfer.push(source.textureFaceRotation.buffer);
            }
            if (source.textureFaceDirection !== undefined) {
                transfer.push(source.textureFaceDirection.buffer);
            }
            if (source.faceUVs !== undefined) {
                transfer.push(source.faceUVs.buffer);
            }
        }
        return data;
    }

    serializeToPacket(packet: ModelPacket): void {
        packet.p1(this.member2146);
        packet.p1(this.modelVersion);
        packet.p2(this.vertexCount);
        packet.p2(this.vertexNormalCount);
        packet.pArrayBuffer(this.vertexX.buffer, 0, this.vertexCount * 4);
        packet.pArrayBuffer(this.vertexY.buffer, 0, this.vertexCount * 4);
        packet.pArrayBuffer(this.vertexZ.buffer, 0, this.vertexCount * 4);
        this.member2225(packet, this.vertexLabels);
        if (this.labelVertices !== undefined) {
            const countPos = packet.getPos();
            packet.setPos(countPos + 2);
            let labelCount = 0;
            for (let label = 0; label < this.labelVertices.length; label++) {
                if (this.labelVertices[label] !== undefined) {
                    packet.p2(label);
                    packet.p4(this.labelVertices[label].buffer.byteLength);
                    packet.pArrayBuffer(this.labelVertices[label].buffer, 0, this.labelVertices[label].buffer.byteLength);
                    labelCount++;
                }
            }
            const endPos = packet.getPos();
            packet.setPos(countPos);
            packet.p2(labelCount);
            packet.setPos(endPos);
        } else {
            packet.p2(0);
        }
        this.member2225(packet, this.vertexSource);
        this.member2225(packet, this.vertexTextureVertex);
        packet.p2(this.faceCount);
        this.member2225(packet, this.faceVertex1);
        this.member2225(packet, this.faceVertex2);
        this.member2225(packet, this.faceVertex3);
        this.member2225(packet, this.faceTypes);
        this.member2225(packet, this.facePriority);
        packet.p2(this.modelPriority);
        this.member2225(packet, this.faceMapping);
        this.member2225(packet, this.faceColour);
        this.member2225(packet, this.faceTrans);
        packet.p2(this.member2165);
        this.member2225(packet, this.faceMaterials);
        this.member2225(packet, this.faceLabels);
        this.member2225(packet, this.faceSourceModel);
        this.member2225(packet, this.faceTextureVertexOffset1);
        this.member2225(packet, this.faceTextureVertexOffset2);
        this.member2225(packet, this.faceTextureVertexOffset3);
        this.member2225(packet, this.faceUVs);
        packet.p2(this.textureFaceCount);
        this.member2225(packet, this.textureFaceType);
        this.member2225(packet, this.textureFaceVertex1);
        this.member2225(packet, this.textureFaceVertex2);
        this.member2225(packet, this.textureFaceVertex3);
        this.member2225(packet, this.textureFaceScaleX);
        this.member2225(packet, this.textureFaceScaleY);
        this.member2225(packet, this.textureFaceScaleZ);
        this.member2225(packet, this.textureFaceSpeed);
        this.member2225(packet, this.textureFaceTranslationU);
        this.member2225(packet, this.textureFaceTranslationV);
        this.member2225(packet, this.textureFaceRotation);
        this.member2225(packet, this.textureFaceDirection);
        packet.p2(this.textureVertexCount);
        this.member2225(packet, this.u);
        this.member2225(packet, this.v);
        if (this.particleEmitter !== undefined) {
            packet.p2(this.particleEmitter.length);
            for (let index = 0; index < this.particleEmitter.length; index++) {
                const emitter = this.particleEmitter[index];
                packet.p2(emitter.member2190);
                packet.p2(emitter.member2191);
                packet.p2(emitter.vertexA);
                packet.p2(emitter.vertexB);
                packet.p2(emitter.vertexC);
                packet.p2(emitter.member2192);
            }
        } else {
            packet.p2(0);
        }
        if (this.particleEffector !== undefined) {
            packet.p2(this.particleEffector.length);
            for (let index = 0; index < this.particleEffector.length; index++) {
                const effector = this.particleEffector[index];
                packet.p2(effector.member2193);
                packet.p2(effector.member2194);
            }
        } else {
            packet.p2(0);
        }
        if (this.billboard !== undefined) {
            packet.p2(this.billboard.length);
            for (let index = 0; index < this.billboard.length; index++) {
                const billboard = this.billboard[index];
                packet.p2(billboard.member2070);
                packet.p2(billboard.member2195);
                packet.p2(billboard.member2196);
                packet.p2(billboard.member2071);
            }
        } else {
            packet.p2(0);
        }
    }

    member2225(packet: ModelPacket, array: ArrayBufferView<ArrayBuffer> | undefined): void {
        if (array !== undefined) {
            packet.p1(1);
            packet.p4(array.buffer.byteLength);
            packet.pArrayBuffer(array.buffer, 0, array.buffer.byteLength);
        } else {
            packet.p1(0);
        }
    }

    member2188<T extends ArrayBufferView<ArrayBuffer>>(packet: ModelPacket, ArrayType: new (buffer: ArrayBuffer) => T): T | undefined {
        if (packet.g1() !== 1) {
            return undefined;
        }
        const buffer = new ArrayBuffer(packet.g4());
        const array = new ArrayType(buffer);
        packet.gArrayBuffer(buffer, 0, buffer.byteLength);
        return array;
    }

    clone(): Model {
        let emitters: ModelEmitter[] | undefined;
        if (this.particleEmitter !== undefined) {
            emitters = new Array(this.particleEmitter.length);
            for (let index = 0; index < emitters.length; index++) {
                const emitter = this.particleEmitter[index];
                emitters[index] = {
                    member2190: emitter.member2190,
                    member2191: emitter.member2191,
                    vertexA: emitter.vertexA,
                    vertexB: emitter.vertexB,
                    vertexC: emitter.vertexC,
                    member2192: emitter.member2192
                };
            }
        }
        let effectors: ModelEffector[] | undefined;
        if (this.particleEffector !== undefined) {
            effectors = new Array(this.particleEffector.length);
            for (let index = 0; index < effectors.length; index++) {
                const effector = this.particleEffector[index];
                effectors[index] = {
                    member2193: effector.member2193,
                    member2194: effector.member2194
                };
            }
        }
        let billboards: ModelBillboard[] | undefined;
        if (this.billboard !== undefined) {
            billboards = new Array(this.billboard.length);
            for (let index = 0; index < billboards.length; index++) {
                const billboard = this.billboard[index];
                billboards[index] = {
                    member2070: billboard.member2070,
                    member2195: billboard.member2195,
                    member2196: billboard.member2196,
                    member2071: billboard.member2071
                };
            }
        }
        let labelVertices: Int32Array<ArrayBuffer>[] | undefined;
        if (this.labelVertices !== undefined) {
            labelVertices = [];
            for (let index = 0; index < this.labelVertices.length; index++) {
                if (this.labelVertices[index] !== undefined) {
                    labelVertices[index] = new Int32Array(this.labelVertices[index].buffer.slice(0));
                }
            }
        }
        return new Model(undefined, undefined, {
            modelVersion: this.modelVersion,
            vertexCount: this.vertexCount,
            vertexNormalCount: this.vertexNormalCount,
            vertexX: new Int32Array(this.vertexX.buffer.slice(0)),
            vertexY: new Int32Array(this.vertexY.buffer.slice(0)),
            vertexZ: new Int32Array(this.vertexZ.buffer.slice(0)),
            vertexLabels: this.vertexLabels === undefined ? undefined : new Int32Array(this.vertexLabels.buffer.slice(0)),
            labelVertices: labelVertices,
            vertexSource: this.vertexSource === undefined ? undefined : new Int16Array(this.vertexSource.buffer.slice(0)),
            vertexTextureVertex:
                this.vertexTextureVertex === undefined ? undefined : new Uint16Array(this.vertexTextureVertex.buffer.slice(0)),
            faceCount: this.faceCount,
            faceVertex1: this.faceVertex1 === undefined ? undefined : new Int16Array(this.faceVertex1.buffer.slice(0)),
            faceVertex2: this.faceVertex2 === undefined ? undefined : new Int16Array(this.faceVertex2.buffer.slice(0)),
            faceVertex3: this.faceVertex3 === undefined ? undefined : new Int16Array(this.faceVertex3.buffer.slice(0)),
            faceTypes: this.faceTypes === undefined ? undefined : new Int8Array(this.faceTypes.buffer.slice(0)),
            facePriority: this.facePriority === undefined ? undefined : new Int8Array(this.facePriority.buffer.slice(0)),
            modelPriority: this.modelPriority,
            faceMapping: this.faceMapping === undefined ? undefined : new Uint16Array(this.faceMapping.buffer.slice(0)),
            faceColour: this.faceColour === undefined ? undefined : new Uint16Array(this.faceColour.buffer.slice(0)),
            faceTrans: this.faceTrans === undefined ? undefined : new Int8Array(this.faceTrans.buffer.slice(0)),
            member2165: this.member2165,
            faceMaterials: this.faceMaterials === undefined ? undefined : new Uint16Array(this.faceMaterials.buffer.slice(0)),
            faceLabels: this.faceLabels === undefined ? undefined : new Int32Array(this.faceLabels.buffer.slice(0)),
            faceSourceModel: this.faceSourceModel === undefined ? undefined : new Int16Array(this.faceSourceModel.buffer.slice(0)),
            faceTextureVertexOffset1:
                this.faceTextureVertexOffset1 === undefined ? undefined : new Uint8Array(this.faceTextureVertexOffset1.buffer.slice(0)),
            faceTextureVertexOffset2:
                this.faceTextureVertexOffset2 === undefined ? undefined : new Uint8Array(this.faceTextureVertexOffset2.buffer.slice(0)),
            faceTextureVertexOffset3:
                this.faceTextureVertexOffset3 === undefined ? undefined : new Uint8Array(this.faceTextureVertexOffset3.buffer.slice(0)),
            faceUVs: this.faceUVs === undefined ? undefined : new Float32Array(this.faceUVs.buffer.slice(0)),
            textureFaceCount: this.textureFaceCount,
            textureFaceType: this.textureFaceType === undefined ? undefined : new Int8Array(this.textureFaceType.buffer.slice(0)),
            textureFaceVertex1: this.textureFaceVertex1 === undefined ? undefined : new Int16Array(this.textureFaceVertex1.buffer.slice(0)),
            textureFaceVertex2: this.textureFaceVertex2 === undefined ? undefined : new Int16Array(this.textureFaceVertex2.buffer.slice(0)),
            textureFaceVertex3: this.textureFaceVertex3 === undefined ? undefined : new Int16Array(this.textureFaceVertex3.buffer.slice(0)),
            textureFaceScaleX: this.textureFaceScaleX === undefined ? undefined : new Int32Array(this.textureFaceScaleX.buffer.slice(0)),
            textureFaceScaleY: this.textureFaceScaleY === undefined ? undefined : new Int32Array(this.textureFaceScaleY.buffer.slice(0)),
            textureFaceScaleZ: this.textureFaceScaleZ === undefined ? undefined : new Int32Array(this.textureFaceScaleZ.buffer.slice(0)),
            textureFaceSpeed: this.textureFaceSpeed === undefined ? undefined : new Int8Array(this.textureFaceSpeed.buffer.slice(0)),
            textureFaceTranslationU:
                this.textureFaceTranslationU === undefined ? undefined : new Int8Array(this.textureFaceTranslationU.buffer.slice(0)),
            textureFaceTranslationV:
                this.textureFaceTranslationV === undefined ? undefined : new Int8Array(this.textureFaceTranslationV.buffer.slice(0)),
            textureFaceRotation:
                this.textureFaceRotation === undefined ? undefined : new Int8Array(this.textureFaceRotation.buffer.slice(0)),
            textureFaceDirection:
                this.textureFaceDirection === undefined ? undefined : new Int8Array(this.textureFaceDirection.buffer.slice(0)),
            textureVertexCount: this.textureVertexCount,
            u: this.u === undefined ? undefined : new Float32Array(this.u.buffer.slice(0)),
            v: this.v === undefined ? undefined : new Float32Array(this.v.buffer.slice(0)),
            particleEmitter: emitters,
            particleEffector: effectors,
            billboard: billboards
        });
    }

    member1885(billboards: Pick<typeof BillboardManager, 'member1719'>): number[] {
        let count = 0;
        const seen: Record<number, number> = {};
        const materials: number[] = [];
        if (this.faceMaterials !== undefined) {
            for (let face = 0; face < this.faceCount; face++) {
                const material = this.faceMaterials[face];
                if (material !== NO_MATERIAL) {
                    if (seen[material] === undefined) {
                        materials[count++] = material;
                        seen[material] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let index = 0; index < this.billboard.length; index++) {
                const billboard = billboards.member1719(this.billboard[index].member2070);
                const material = billboard.getMaterialID();
                if (material !== undefined) {
                    if (seen[material] === undefined) {
                        materials[count++] = material;
                        seen[material] = 1;
                    }
                }
            }
        }
        return materials;
    }

    translate(offset: ArrayLike<number>): void {
        if (offset[0] === 0 && offset[1] === 0 && offset[2] === 0) {
            return;
        }
        for (let vertex = 0; vertex < this.vertexCount; vertex++) {
            this.vertexX[vertex] += offset[0];
            this.vertexY[vertex] += offset[1];
            this.vertexZ[vertex] += offset[2];
        }
        this.markChanged();
    }

    rotate(angles: ArrayLike<number>): void {
        if (angles[2] != 0) {
            const sin = Trig.sin(angles[2]);
            const cos = Trig.cos(angles[2]);
            for (let vertex = 0; vertex < this.vertexCount; vertex++) {
                const rotated = (this.vertexX[vertex] * cos - this.vertexY[vertex] * sin) >> Trig.member610;
                this.vertexY[vertex] = (this.vertexY[vertex] * cos + this.vertexX[vertex] * sin) >> Trig.member610;
                this.vertexX[vertex] = rotated;
            }
        }
        if (angles[0] != 0) {
            const sin = Trig.sin(angles[0]);
            const cos = Trig.cos(angles[0]);
            for (let vertex = 0; vertex < this.vertexCount; vertex++) {
                const rotated = (this.vertexY[vertex] * cos + this.vertexZ[vertex] * sin) >> Trig.member610;
                this.vertexZ[vertex] = (this.vertexZ[vertex] * cos - this.vertexY[vertex] * sin) >> Trig.member610;
                this.vertexY[vertex] = rotated;
            }
        }
        if (angles[1] != 0) {
            const sin = Trig.sin(angles[1]);
            const cos = Trig.cos(angles[1]);
            for (let vertex = 0; vertex < this.vertexCount; vertex++) {
                const rotated = (this.vertexZ[vertex] * sin + this.vertexX[vertex] * cos) >> Trig.member610;
                this.vertexZ[vertex] = (this.vertexZ[vertex] * cos - this.vertexX[vertex] * sin) >> Trig.member610;
                this.vertexX[vertex] = rotated;
            }
        }
    }

    scaleByPowerOfTwo(shift: number) {
        if (shift === 0) {
            return;
        }
        for (let vertex = 0; vertex < this.vertexCount; vertex++) {
            this.vertexX[vertex] <<= shift;
            this.vertexY[vertex] <<= shift;
            this.vertexZ[vertex] <<= shift;
        }
        if (this.textureFaceCount > 0) {
            if (this.textureFaceScaleX !== undefined) {
                for (let texture = 0; texture < this.textureFaceScaleX.length; texture++) {
                    this.textureFaceScaleX[texture] <<= shift;
                    this.textureFaceScaleY[texture] <<= shift;
                    if (this.textureFaceType[texture] !== 1) {
                        this.textureFaceScaleZ[texture] <<= shift;
                    }
                }
            }
        }
        this.markChanged();
    }

    scale(scaleX: number, scaleY: number, scaleZ: number) {
        if (scaleX === 1 && scaleY === 1 && scaleZ === 1) {
            return;
        }
        for (let vertex = 0; vertex < this.vertexCount; vertex++) {
            this.vertexX[vertex] *= scaleX;
            this.vertexY[vertex] *= scaleY;
            this.vertexZ[vertex] *= scaleZ;
        }
        if (this.textureFaceCount > 0) {
            if (this.textureFaceScaleX !== undefined) {
                for (let texture = 0; texture < this.textureFaceScaleX.length; texture++) {
                    this.textureFaceScaleX[texture] *= scaleX;
                    this.textureFaceScaleY[texture] *= scaleY;
                    if (this.textureFaceType[texture] !== 1) {
                        this.textureFaceScaleZ[texture] *= scaleZ;
                    }
                }
            }
        }
        this.markChanged();
    }

    mirrorZ() {
        for (let vertex = 0; vertex < this.vertexCount; vertex++) {
            this.vertexZ[vertex] = -this.vertexZ[vertex];
        }
        const faceVertex3 = this.faceVertex2;
        this.faceVertex2 = this.faceVertex3;
        this.faceVertex3 = faceVertex3;
        if (this.faceUVs !== undefined) {
            for (let face = 0; face < this.faceCount; face++) {
                const u = this.faceUVs[face * 6 + 1];
                this.faceUVs[face * 6 + 1] = this.faceUVs[face * 6 + 2];
                this.faceUVs[face * 6 + 2] = u;
                const vCoord = this.faceUVs[face * 6 + 4];
                this.faceUVs[face * 6 + 4] = this.faceUVs[face * 6 + 5];
                this.faceUVs[face * 6 + 5] = vCoord;
            }
        }
        this.markChanged();
    }

    recolourAll(source: ArrayLike<number>, dest: ArrayLike<number>): void {
        let changed = false;
        for (let face = 0; face < this.faceCount; face++) {
            const colour = this.faceColour[face];
            for (let index = 0; index < source.length; index++) {
                if (colour === source[index]) {
                    this.faceColour[face] = dest[index];
                    changed = true;
                    break;
                }
            }
        }
        if (changed) {
            this.markChanged();
        }
    }

    recolour(source: number, dest: number): void {
        let changed = false;
        for (let face = 0; face < this.faceCount; face++) {
            const colour = this.faceColour[face];
            if (colour === source) {
                this.faceColour[face] = dest;
                changed = true;
            }
        }
        if (changed) {
            this.markChanged();
        }
    }

    retextureAll(source: ArrayLike<number>, dest: ArrayLike<number | undefined>): void {
        if (this.faceMaterials === undefined) {
            return;
        }
        let changed = false;
        for (let face = 0; face < this.faceCount; face++) {
            const material = this.faceMaterials[face];
            for (let index = 0; index < source.length; index++) {
                if (material === source[index]) {
                    let replacement = dest[index];
                    if (replacement === undefined) {
                        replacement = NO_MATERIAL;
                    }
                    this.faceMaterials[face] = replacement;
                    changed = true;
                    break;
                }
            }
        }
        if (changed) {
            this.markChanged();
        }
    }

    retexture(source: number, dest?: number): void {
        if (this.faceMaterials === undefined) {
            return;
        }
        let changed = false;
        for (let face = 0; face < this.faceCount; face++) {
            const material = this.faceMaterials[face];
            if (material === source) {
                let replacement = dest;
                if (replacement === undefined) {
                    replacement = NO_MATERIAL;
                }
                this.faceMaterials[face] = replacement;
                changed = true;
            }
        }
        if (changed) {
            this.markChanged();
        }
    }

    applyAmbient(ambient: number) {
        for (let face = 0; face < this.faceCount; face++) {
            const colour = this.faceColour[face];
            let lightness = ((colour & 127) * ambient) >> 7;
            if (lightness < 0) {
                lightness = 0;
            } else if (lightness > 127) {
                lightness = 127;
            }
            this.faceColour[face] = (colour & ~127) | lightness;
        }
        this.member2165 = ambient;
        this.markChanged();
    }

    member2233() {
        if (this.vertexLabels === undefined || this.labelVertices !== undefined) {
            return;
        }
        const counts = new Array<number>(400);
        let maxLabel = 0;
        const count = this.vertexNormalCount;
        for (let index = 0; index < count; index++) {
            const label = this.vertexLabels[index];
            if (label !== NO_VERTEX_LABEL) {
                if (counts[label] === undefined) {
                    counts[label] = 0;
                }
                counts[label]++;
                if (label > maxLabel) {
                    maxLabel = label;
                }
            }
        }
        this.labelVertices = new Array(maxLabel + 1);
        for (let index = 0; index <= maxLabel; index++) {
            if (counts[index] !== undefined) {
                this.labelVertices[index] = new Int32Array(counts[index]);
                counts[index] = 0;
            }
        }
        for (let index = 0; index < count; index++) {
            const label = this.vertexLabels[index];
            if (label !== NO_VERTEX_LABEL) {
                this.labelVertices[label][counts[label]++] = index;
            }
        }
    }

    member1865(_vertex: number): undefined {
        return undefined;
    }

    private markChanged(): void {
        this.member2145 = nextModelId++;
    }

    private decode(file: Packet): void {
        const packet = new Packet(undefined, file.getData());
        const stream2 = new Packet(undefined, file.getData());
        const stream3 = new Packet(undefined, file.getData());
        const stream4 = new Packet(undefined, file.getData());
        const stream5 = new Packet(undefined, file.getData());
        const stream6 = new Packet(undefined, file.getData());
        const stream7 = new Packet(undefined, file.getData());
        const format = packet.g1();
        if (format !== HillChange.member1859) {
            throw new Error('1187 ' + format);
        }
        this.member2147 = packet.g1();
        this.modelVersion = packet.g1();
        packet.setPos(file.getSize() - FOOTER_SIZE);
        this.vertexCount = packet.g2();
        this.faceCount = packet.g2();
        this.textureFaceCount = packet.g2();
        const flags = packet.g1();
        const hasFaceTypes = (flags & 1) === 1;
        const hasParticles = (flags & 2) === 2;
        const hasBillboards = (flags & 4) === 4;
        const smartVertexLabels = (flags & 16) === 16;
        const smartFaceLabels = (flags & 32) === 32;
        const smartBillboardLabels = (flags & 64) === 64;
        const hasTextureVertices = (flags & 128) === 128;
        const modelPriority = packet.g1();
        const hasTransparency = packet.g1();
        const hasFaceLabels = packet.g1();
        const hasMaterials = packet.g1();
        const hasVertexLabels = packet.g1();
        const xLength = packet.g2();
        const yLength = packet.g2();
        const zLength = packet.g2();
        const faceIndexLength = packet.g2();
        const mappingLength = packet.g2();
        let vertexLabelLength = packet.g2();
        let faceLabelLength = packet.g2();
        if (!smartVertexLabels) {
            if (hasVertexLabels === 1) {
                vertexLabelLength = this.vertexCount;
            } else {
                vertexLabelLength = 0;
            }
        }
        if (!smartFaceLabels) {
            if (hasFaceLabels === 1) {
                faceLabelLength = this.faceCount;
            } else {
                faceLabelLength = 0;
            }
        }
        let simpleTextureCount = 0,
            complexTextureCount = 0,
            cubeTextureCount = 0;
        if (this.textureFaceCount > 0) {
            this.textureFaceType = new Int8Array(this.textureFaceCount);
            packet.setPos(HEADER_SIZE);
            for (let texture = 0; texture < this.textureFaceCount; texture++) {
                const type = (this.textureFaceType[texture] = packet.g1s());
                if (type === 0) {
                    simpleTextureCount++;
                }
                if (type >= 1 && type <= 3) {
                    complexTextureCount++;
                }
                if (type === 2) {
                    cubeTextureCount++;
                }
            }
        }
        let offset = HEADER_SIZE + this.textureFaceCount;
        const vertexFlagsOffset = offset;
        offset += this.vertexCount;
        const faceTypeOffset = offset;
        if (hasFaceTypes) {
            offset += this.faceCount;
        }
        const faceFlagsOffset = offset;
        offset += this.faceCount;
        const facePriorityOffset = offset;
        if (modelPriority === 255) {
            offset += this.faceCount;
        }
        const faceLabelOffset = offset;
        offset += faceLabelLength;
        const vertexLabelOffset = offset;
        offset += vertexLabelLength;
        const transparencyOffset = offset;
        if (hasTransparency === 1) {
            offset += this.faceCount;
        }
        const faceIndexOffset = offset;
        offset += faceIndexLength;
        const materialOffset = offset;
        if (hasMaterials === 1) {
            offset += this.faceCount * 2;
        }
        const mappingOffset = offset;
        offset += mappingLength;
        const faceColourOffset = offset;
        offset += this.faceCount * 2;
        const xOffset = offset;
        offset += xLength;
        const yOffset = offset;
        offset += yLength;
        const zOffset = offset;
        offset += zLength;
        const simpleTextureOffset = offset;
        offset += simpleTextureCount * 6;
        const complexTextureOffset = offset;
        offset += complexTextureCount * 6;
        let scaleSize = 6;
        if (this.modelVersion === 14) {
            scaleSize = 7;
        } else if (this.modelVersion >= 15) {
            scaleSize = 9;
        }
        const scaleOffset = offset;
        offset += complexTextureCount * scaleSize;
        const rotationOffset = offset;
        offset += complexTextureCount;
        const directionOffset = offset;
        offset += complexTextureCount;
        const speedOffset = offset;
        offset += complexTextureCount + cubeTextureCount * 2;
        const attachmentOffset = offset;
        let faceUVOffset = file.getSize();
        let vertexUVOffset = file.getSize();
        let uOffset = file.getSize();
        let vOffset = file.getSize();
        if (hasTextureVertices) {
            const uvHeader = new Packet(undefined, file.getData());
            uvHeader.pos = file.getSize() - FOOTER_SIZE - 1;
            uvHeader.pos -= uvHeader.g1() - 1;
            this.textureVertexCount = uvHeader.g2();
            const attachmentLength = uvHeader.g2();
            const faceUVLength = uvHeader.g2();
            faceUVOffset = attachmentOffset + attachmentLength;
            vertexUVOffset = faceUVOffset + faceUVLength;
            uOffset = vertexUVOffset + this.vertexCount;
            vOffset = uOffset + this.textureVertexCount * 2;
        }
        this.vertexX = new Int32Array(this.vertexCount);
        this.vertexY = new Int32Array(this.vertexCount);
        this.vertexZ = new Int32Array(this.vertexCount);
        this.faceVertex1 = new Int16Array(this.faceCount);
        this.faceVertex2 = new Int16Array(this.faceCount);
        this.faceVertex3 = new Int16Array(this.faceCount);
        if (hasVertexLabels === 1) {
            this.vertexLabels = new Int32Array(this.vertexCount);
        }
        if (hasFaceTypes) {
            this.faceTypes = new Int8Array(this.faceCount);
        }
        if (modelPriority === 255) {
            this.facePriority = new Int8Array(this.faceCount);
        } else {
            this.modelPriority = modelPriority;
        }
        if (hasTransparency) {
            this.faceTrans = new Int8Array(this.faceCount);
        }
        if (hasFaceLabels) {
            this.faceLabels = new Int32Array(this.faceCount);
        }
        if (hasMaterials === 1) {
            this.faceMaterials = new Uint16Array(this.faceCount);
            if (this.textureFaceCount > 0 || this.textureVertexCount > 0) {
                this.faceMapping = new Uint16Array(this.faceCount);
            }
        }
        this.faceColour = new Uint16Array(this.faceCount);
        if (this.textureFaceCount > 0) {
            this.textureFaceVertex1 = new Int16Array(this.textureFaceCount);
            this.textureFaceVertex2 = new Int16Array(this.textureFaceCount);
            this.textureFaceVertex3 = new Int16Array(this.textureFaceCount);
            if (complexTextureCount > 0) {
                this.textureFaceScaleX = new Int32Array(this.textureFaceCount);
                this.textureFaceScaleY = new Int32Array(this.textureFaceCount);
                this.textureFaceScaleZ = new Int32Array(this.textureFaceCount);
                this.textureFaceRotation = new Int8Array(this.textureFaceCount);
                this.textureFaceDirection = new Int8Array(this.textureFaceCount);
                this.textureFaceSpeed = new Int8Array(this.textureFaceCount);
            }
            if (cubeTextureCount > 0) {
                this.textureFaceTranslationU = new Int8Array(this.textureFaceCount);
                this.textureFaceTranslationV = new Int8Array(this.textureFaceCount);
            }
        }
        packet.setPos(vertexFlagsOffset);
        stream2.setPos(xOffset);
        stream3.setPos(yOffset);
        stream4.setPos(zOffset);
        stream5.setPos(vertexLabelOffset);
        let xPos = 0,
            yPos = 0,
            zPos = 0;
        for (let vertex = 0; vertex < this.vertexCount; vertex++) {
            const vertexFlags = packet.g1();
            let dx = 0;
            if ((vertexFlags & 1) !== 0) {
                dx = stream2.gSmart1or2s();
            }
            let dy = 0;
            if ((vertexFlags & 2) !== 0) {
                dy = -stream3.gSmart1or2s();
            }
            let dz = 0;
            if ((vertexFlags & 4) !== 0) {
                dz = stream4.gSmart1or2s();
            }
            xPos = this.vertexX[vertex] = xPos + dx;
            yPos = this.vertexY[vertex] = yPos + dy;
            zPos = this.vertexZ[vertex] = zPos + dz;
            if (hasVertexLabels === 1) {
                if (smartVertexLabels) {
                    this.vertexLabels[vertex] = stream5.gSmart1or2null();
                } else {
                    this.vertexLabels[vertex] = stream5.g1();
                    if (this.vertexLabels[vertex] === 255) {
                        this.vertexLabels[vertex] = NO_VERTEX_LABEL;
                    }
                }
            }
        }
        if (this.textureVertexCount > 0) {
            packet.setPos(vertexUVOffset);
            stream2.setPos(uOffset);
            stream3.setPos(vOffset);
            this.vertexTextureVertex = new Uint16Array(this.vertexCount);
            for (let index = 0, firstUV = 0; index < this.vertexCount; ++index) {
                this.vertexTextureVertex[index] = firstUV;
                firstUV += packet.g1();
            }
            this.faceTextureVertexOffset1 = new Uint8Array(this.faceCount);
            this.faceTextureVertexOffset2 = new Uint8Array(this.faceCount);
            this.faceTextureVertexOffset3 = new Uint8Array(this.faceCount);
            this.u = new Float32Array(this.textureVertexCount);
            this.v = new Float32Array(this.textureVertexCount);
            for (let index = 0; index < this.textureVertexCount; ++index) {
                this.u[index] = stream2.g2s() / 4096;
                this.v[index] = stream3.g2s() / 4096;
            }
        }
        packet.setPos(faceColourOffset);
        stream2.setPos(faceTypeOffset);
        stream3.setPos(facePriorityOffset);
        stream4.setPos(transparencyOffset);
        stream5.setPos(faceLabelOffset);
        stream6.setPos(materialOffset);
        stream7.setPos(mappingOffset);
        for (let face = 0; face < this.faceCount; face++) {
            this.faceColour[face] = packet.g2();
            if (hasFaceTypes) {
                this.faceTypes[face] = stream2.g1();
            }
            if (modelPriority === 255) {
                this.facePriority[face] = stream3.g1();
            }
            if (hasTransparency === 1) {
                this.faceTrans[face] = stream4.g1();
            }
            if (hasFaceLabels === 1) {
                if (smartFaceLabels) {
                    this.faceLabels[face] = stream5.gSmart1or2null();
                } else {
                    this.faceLabels[face] = stream5.g1();
                    if (this.faceLabels[face] === 255) {
                        this.faceLabels[face] = -1;
                    }
                }
            }
            if (hasMaterials === 1) {
                this.faceMaterials[face] = stream6.g2() - 1;
            }
            if (this.faceMapping !== undefined) {
                if (this.faceMaterials[face] !== NO_MATERIAL) {
                    if (this.modelVersion >= 16) {
                        this.faceMapping[face] = stream7.gSmart1or2() - 1;
                    } else {
                        this.faceMapping[face] = stream7.g1() - 1;
                    }
                } else {
                    this.faceMapping[face] = NO_MAPPING;
                }
            }
        }
        this.vertexNormalCount = -1;
        packet.setPos(faceIndexOffset);
        stream2.setPos(faceFlagsOffset);
        stream3.setPos(faceUVOffset);
        let vertexA = 0,
            vertexB = 0,
            vertexC = 0;
        let lastVertex = 0;
        for (let face = 0; face < this.faceCount; face++) {
            const faceFlags = stream2.g1();
            const triangleType = faceFlags & 7;
            if (triangleType === 1) {
                vertexA = packet.gSmart1or2s() + lastVertex;
                lastVertex = vertexA;
                vertexB = packet.gSmart1or2s() + lastVertex;
                lastVertex = vertexB;
                vertexC = packet.gSmart1or2s() + lastVertex;
                lastVertex = vertexC;
                this.faceVertex1[face] = vertexA;
                this.faceVertex2[face] = vertexB;
                this.faceVertex3[face] = vertexC;
                if (vertexA > this.vertexNormalCount) {
                    this.vertexNormalCount = vertexA;
                }
                if (vertexB > this.vertexNormalCount) {
                    this.vertexNormalCount = vertexB;
                }
                if (vertexC > this.vertexNormalCount) {
                    this.vertexNormalCount = vertexC;
                }
            } else if (triangleType === 2) {
                vertexB = vertexC;
                vertexC = packet.gSmart1or2s() + lastVertex;
                lastVertex = vertexC;
                this.faceVertex1[face] = vertexA;
                this.faceVertex2[face] = vertexB;
                this.faceVertex3[face] = vertexC;
                if (vertexC > this.vertexNormalCount) {
                    this.vertexNormalCount = vertexC;
                }
            } else if (triangleType === 3) {
                vertexA = vertexC;
                vertexC = packet.gSmart1or2s() + lastVertex;
                lastVertex = vertexC;
                this.faceVertex1[face] = vertexA;
                this.faceVertex2[face] = vertexB;
                this.faceVertex3[face] = vertexC;
                if (vertexC > this.vertexNormalCount) {
                    this.vertexNormalCount = vertexC;
                }
            } else if (triangleType === 4) {
                const previousA = vertexA;
                vertexA = vertexB;
                vertexB = previousA;
                vertexC = packet.gSmart1or2s() + lastVertex;
                lastVertex = vertexC;
                this.faceVertex1[face] = vertexA;
                this.faceVertex2[face] = vertexB;
                this.faceVertex3[face] = vertexC;
                if (vertexC > this.vertexNormalCount) {
                    this.vertexNormalCount = vertexC;
                }
            }
            if (this.textureVertexCount > 0) {
                if ((faceFlags & 8) !== 0) {
                    this.faceTextureVertexOffset1[face] = stream3.g1();
                    this.faceTextureVertexOffset2[face] = stream3.g1();
                    this.faceTextureVertexOffset3[face] = stream3.g1();
                }
            }
        }
        this.vertexNormalCount++;
        packet.setPos(simpleTextureOffset);
        stream2.setPos(complexTextureOffset);
        stream3.setPos(scaleOffset);
        stream4.setPos(rotationOffset);
        stream5.setPos(directionOffset);
        stream6.setPos(speedOffset);
        for (let texture = 0; texture < this.textureFaceCount; texture++) {
            const type = this.textureFaceType[texture];
            if (type === 0) {
                this.textureFaceVertex1[texture] = packet.g2s();
                this.textureFaceVertex2[texture] = packet.g2s();
                this.textureFaceVertex3[texture] = packet.g2s();
            } else {
                this.textureFaceVertex1[texture] = stream2.g2s();
                this.textureFaceVertex2[texture] = stream2.g2s();
                this.textureFaceVertex3[texture] = stream2.g2s();
                if (this.modelVersion < 15) {
                    this.textureFaceScaleX[texture] = stream3.g2();
                    if (this.modelVersion < 14) {
                        this.textureFaceScaleY[texture] = stream3.g2();
                    } else {
                        this.textureFaceScaleY[texture] = stream3.g3();
                    }
                    this.textureFaceScaleZ[texture] = stream3.g2();
                } else {
                    this.textureFaceScaleX[texture] = stream3.g3();
                    this.textureFaceScaleY[texture] = stream3.g3();
                    this.textureFaceScaleZ[texture] = stream3.g3();
                }
                this.textureFaceRotation[texture] = stream4.g1();
                this.textureFaceDirection[texture] = stream5.g1s();
                this.textureFaceSpeed[texture] = stream6.g1s();
                if (type === 2) {
                    this.textureFaceTranslationU[texture] = stream6.g1s();
                    this.textureFaceTranslationV[texture] = stream6.g1s();
                }
            }
        }
        packet.setPos(attachmentOffset);
        if (hasParticles) {
            const emitterCount = packet.g1();
            if (emitterCount > 0) {
                this.particleEmitter = new Array(emitterCount);
                for (let index = 0; index < emitterCount; index++) {
                    const emitterType = packet.g2();
                    const emitterFace = packet.g2();
                    let priority = modelPriority;
                    if (modelPriority === 255) {
                        priority = this.facePriority[emitterFace];
                    }
                    this.particleEmitter[index] = {
                        member2190: emitterType,
                        member2191: emitterFace,
                        vertexA: this.faceVertex1[emitterFace],
                        vertexB: this.faceVertex2[emitterFace],
                        vertexC: this.faceVertex3[emitterFace],
                        member2192: priority
                    };
                }
            }
            const effectorCount = packet.g1();
            if (effectorCount > 0) {
                this.particleEffector = new Array(effectorCount);
                for (let index = 0; index < effectorCount; index++) {
                    const effectorType = packet.g2();
                    const effectorVertex = packet.g2();
                    this.particleEffector[index] = {
                        member2193: effectorType,
                        member2194: effectorVertex
                    };
                }
            }
        }
        if (hasBillboards) {
            const billboardCount = packet.g1();
            if (billboardCount > 0) {
                this.billboard = new Array(billboardCount);
                for (let index = 0; index < billboardCount; index++) {
                    const billboardType = packet.g2();
                    const billboardFace = packet.g2();
                    let billboardLabel: number | undefined;
                    if (smartBillboardLabels) {
                        billboardLabel = packet.gSmart1or2null();
                        if (billboardLabel === -1) {
                            billboardLabel = undefined;
                        }
                    } else {
                        billboardLabel = packet.g1();
                        if (billboardLabel === 255) {
                            billboardLabel = undefined;
                        }
                    }
                    const billboardOffset = packet.g1s();
                    this.billboard[index] = {
                        member2070: billboardType,
                        member2195: billboardFace,
                        member2196: billboardLabel,
                        member2071: billboardOffset
                    };
                }
            }
        }
    }

    private combine(parts: readonly (Model | null | undefined)[]): void {
        let hasTypes = false,
            hasPriorities = false,
            hasTransparency = false,
            hasMapping = false,
            hasMaterials = false,
            hasLabels = false;
        let emitterCount = 0,
            effectorCount = 0,
            billboardCount = 0;
        this.modelPriority = undefined;
        for (let partIndex = 0; partIndex < parts.length; partIndex++) {
            const part = parts[partIndex];
            if (part !== null && part !== undefined) {
                this.vertexCount += part.getVertexCount();
                this.faceCount += part.getFaceCount();
                this.textureFaceCount += part.getTextureFaceCount();
                this.textureVertexCount += part.textureVertexCount;
                emitterCount += part.getParticleEmitterCount();
                effectorCount += part.member2222();
                billboardCount += part.member1709();
                hasTypes = part.hasFaceTypes() || hasTypes;
                if (part.hasFacePriority()) {
                    hasPriorities = true;
                } else {
                    if (this.modelPriority === undefined) {
                        this.modelPriority = part.getModelPriority();
                    }
                    if (this.modelPriority !== part.getModelPriority()) {
                        hasPriorities = true;
                    }
                }
                hasTransparency = part.hasFaceTrans() || hasTransparency;
                hasMapping = part.hasFaceMapping() || hasMapping;
                hasMaterials = part.hasFaceMaterials() || hasMaterials;
                hasLabels = part.member2206() || hasLabels;
            }
        }
        this.vertexX = new Int32Array(this.vertexCount);
        this.vertexY = new Int32Array(this.vertexCount);
        this.vertexZ = new Int32Array(this.vertexCount);
        this.vertexLabels = new Int32Array(this.vertexCount);
        this.vertexSource = new Int16Array(this.vertexCount);
        this.faceVertex1 = new Int16Array(this.faceCount);
        this.faceVertex2 = new Int16Array(this.faceCount);
        this.faceVertex3 = new Int16Array(this.faceCount);
        if (hasTypes) {
            this.faceTypes = new Int8Array(this.faceCount);
        }
        if (hasPriorities) {
            this.facePriority = new Int8Array(this.faceCount);
        }
        if (hasTransparency) {
            this.faceTrans = new Int8Array(this.faceCount);
        }
        if (hasMapping) {
            this.faceMapping = new Uint16Array(this.faceCount);
        }
        this.faceColour = new Uint16Array(this.faceCount);
        if (hasMaterials) {
            this.faceMaterials = new Uint16Array(this.faceCount);
        }
        if (hasLabels) {
            this.faceLabels = new Int32Array(this.faceCount);
        }
        this.faceSourceModel = new Int16Array(this.faceCount);
        if (this.textureFaceCount > 0) {
            this.textureFaceType = new Int8Array(this.textureFaceCount);
            this.textureFaceVertex1 = new Int16Array(this.textureFaceCount);
            this.textureFaceVertex2 = new Int16Array(this.textureFaceCount);
            this.textureFaceVertex3 = new Int16Array(this.textureFaceCount);
            this.textureFaceScaleX = new Int32Array(this.textureFaceCount);
            this.textureFaceScaleY = new Int32Array(this.textureFaceCount);
            this.textureFaceScaleZ = new Int32Array(this.textureFaceCount);
            this.textureFaceRotation = new Int8Array(this.textureFaceCount);
            this.textureFaceDirection = new Int8Array(this.textureFaceCount);
            this.textureFaceSpeed = new Int8Array(this.textureFaceCount);
            this.textureFaceTranslationU = new Int8Array(this.textureFaceCount);
            this.textureFaceTranslationV = new Int8Array(this.textureFaceCount);
        }
        if (billboardCount > 0) {
            this.billboard = new Array(billboardCount);
        }
        if (emitterCount > 0) {
            this.particleEmitter = new Array(emitterCount);
        }
        if (effectorCount > 0) {
            this.particleEffector = new Array(effectorCount);
        }
        if (this.textureVertexCount > 0) {
            this.u = new Float32Array(this.textureVertexCount);
            this.v = new Float32Array(this.textureVertexCount);
            this.vertexTextureVertex = new Uint16Array(this.vertexCount);
            this.faceTextureVertexOffset1 = new Uint8Array(this.faceCount);
            this.faceTextureVertexOffset2 = new Uint8Array(this.faceCount);
            this.faceTextureVertexOffset3 = new Uint8Array(this.faceCount);
        }
        const uvCounts = new Uint8Array(this.vertexCount);
        const uvSortKeys = new Uint32Array(this.textureVertexCount);
        const vertexMap = new Uint16Array(this.vertexCount);
        const uvBase = new Uint8Array(this.vertexCount);
        const faceVertices = new Uint16Array(3);
        this.vertexCount = 0;
        this.faceCount = 0;
        this.textureFaceCount = 0;
        this.textureVertexCount = 0;
        emitterCount = 0;
        effectorCount = 0;
        billboardCount = 0;
        for (let partIndex = 0; partIndex < parts.length; partIndex++) {
            const partMask = 1 << partIndex;
            const part = parts[partIndex];
            if (part !== null && part !== undefined) {
                const uvCopied = new Uint8Array(part.vertexCount);
                const partBillboardCount = part.member1709();
                for (let billboard = 0; billboard < partBillboardCount; billboard++) {
                    this.billboard[billboardCount++] = {
                        member2070: part.member2109(billboard),
                        member2195: part.member2110(billboard) + this.faceCount,
                        member2196: part.member2113(billboard),
                        member2071: part.member2115(billboard)
                    };
                }
                for (let sourceFace = 0; sourceFace < part.faceCount; sourceFace++) {
                    faceVertices[0] = part.faceVertex1[sourceFace];
                    faceVertices[1] = part.faceVertex2[sourceFace];
                    faceVertices[2] = part.faceVertex3[sourceFace];
                    for (let corner = 0; corner < 3; corner++) {
                        const vertex = faceVertices[corner];
                        const xPos = part.vertexX[vertex];
                        const yPos = part.vertexY[vertex];
                        const zPos = part.vertexZ[vertex];
                        let target: number;
                        for (target = 0; target < this.vertexCount; target++) {
                            if (xPos == this.vertexX[target] && yPos == this.vertexY[target] && zPos == this.vertexZ[target]) {
                                this.vertexSource[target] |= partMask;
                                vertexMap[vertex] = target;
                                break;
                            }
                        }
                        if (part.textureVertexCount > 0 && uvCopied[vertex] === 0) {
                            const uvCount =
                                (vertex < part.vertexCount - 1 ? part.vertexTextureVertex[vertex + 1] : part.textureVertexCount) -
                                part.vertexTextureVertex[vertex];
                            for (let uv = 0; uv < uvCount; ++uv) {
                                this.u[this.textureVertexCount] = part.u[part.vertexTextureVertex[vertex] + uv];
                                this.v[this.textureVertexCount] = part.v[part.vertexTextureVertex[vertex] + uv];
                                uvSortKeys[this.textureVertexCount] = (target << 16) | (uvCounts[target] + uv);
                                this.textureVertexCount++;
                            }
                            uvBase[vertex] = uvCounts[target];
                            uvCounts[target] += uvCount;
                            uvCopied[vertex] = 1;
                        }
                        if (target >= this.vertexCount) {
                            this.vertexX[this.vertexCount] = xPos;
                            this.vertexY[this.vertexCount] = yPos;
                            this.vertexZ[this.vertexCount] = zPos;
                            this.vertexSource[this.vertexCount] = partMask;
                            this.vertexLabels[this.vertexCount] = part.vertexLabels != null ? part.vertexLabels[vertex] : NO_VERTEX_LABEL;
                            vertexMap[vertex] = this.vertexCount;
                            this.vertexCount++;
                        }
                    }
                }
                const partFaceCount = part.getFaceCount();
                for (let face = 0; face < partFaceCount; face++) {
                    if (hasTypes) {
                        if (part.hasFaceTypes()) {
                            this.faceTypes[this.faceCount] = part.getFaceType(face);
                        }
                    }
                    if (hasPriorities) {
                        if (part.hasFacePriority()) {
                            this.facePriority[this.faceCount] = part.member1914(face);
                        } else {
                            this.facePriority[this.faceCount] = part.getModelPriority();
                        }
                    }
                    if (hasTransparency) {
                        if (part.hasFaceTrans()) {
                            this.faceTrans[this.faceCount] = part.member2205(face);
                        } else {
                            this.faceTrans[this.faceCount] = 0;
                        }
                    }
                    if (hasMaterials) {
                        if (part.hasFaceMaterials() && part.getFaceMaterial(face) !== undefined) {
                            this.faceMaterials[this.faceCount] = part.getFaceMaterial(face);
                        } else {
                            this.faceMaterials[this.faceCount] = NO_MATERIAL;
                        }
                    }
                    if (hasLabels) {
                        if (part.member2206() && part.member1723(face) !== undefined) {
                            this.faceLabels[this.faceCount] = part.member1723(face);
                        } else {
                            this.faceLabels[this.faceCount] = NO_FACE_LABEL;
                        }
                    }
                    if (part.textureVertexCount > 0) {
                        this.faceTextureVertexOffset1[this.faceCount] =
                            part.faceTextureVertexOffset1[face] + uvBase[part.faceVertex1[face]];
                        this.faceTextureVertexOffset2[this.faceCount] =
                            part.faceTextureVertexOffset2[face] + uvBase[part.faceVertex2[face]];
                        this.faceTextureVertexOffset3[this.faceCount] =
                            part.faceTextureVertexOffset3[face] + uvBase[part.faceVertex3[face]];
                    }
                    this.faceVertex1[this.faceCount] = vertexMap[part.faceVertex1[face]];
                    this.faceVertex2[this.faceCount] = vertexMap[part.faceVertex2[face]];
                    this.faceVertex3[this.faceCount] = vertexMap[part.faceVertex3[face]];
                    this.faceSourceModel[this.faceCount] = partMask;
                    this.faceColour[this.faceCount] = part.member2203(face);
                    this.faceCount++;
                }
                const partEmitterCount = part.getParticleEmitterCount();
                for (let emitter = 0; emitter < partEmitterCount; emitter++) {
                    this.particleEmitter[emitterCount] = {
                        member2190: part.member2116(emitter),
                        vertexA: vertexMap[part.member2221(emitter, 0)],
                        vertexB: vertexMap[part.member2221(emitter, 1)],
                        vertexC: vertexMap[part.member2221(emitter, 2)],
                        member2192: part.member2220(emitter)
                    };
                    emitterCount++;
                }
                const partEffectorCount = part.member2222();
                for (let effector = 0; effector < partEffectorCount; effector++) {
                    this.particleEffector[effectorCount] = {
                        member2193: part.member2223(effector),
                        member2194: vertexMap[part.member2224(effector)]
                    };
                    effectorCount++;
                }
            }
        }
        if (this.textureVertexCount > 0) {
            SortUtils.member1786(uvSortKeys, this.u, this.v, 0, this.textureVertexCount - 1);
            for (let vertex = 0, uvIndex = 0; vertex < this.vertexCount; ++vertex) {
                this.vertexTextureVertex[vertex] = uvIndex;
                uvIndex += uvCounts[vertex];
            }
        }
        let mappingIndex = 0;
        this.vertexNormalCount = this.vertexCount;
        for (let partIndex = 0; partIndex < parts.length; partIndex++) {
            const partMask = 1 << partIndex;
            const part = parts[partIndex];
            if (part !== null && part !== undefined) {
                if (hasMapping) {
                    const partFaceCount = part.getFaceCount();
                    for (let face = 0; face < partFaceCount; face++) {
                        const mapping = part.hasFaceMapping() ? part.faceMapping[face] : NO_MAPPING;
                        this.faceMapping[mappingIndex++] =
                            mapping !== EXPLICIT_UV && mapping !== NO_MAPPING ? mapping + this.textureFaceCount : mapping;
                    }
                }
                const partTextureCount = part.getTextureFaceCount();
                for (let texture = 0; texture < partTextureCount; texture++) {
                    const type = (this.textureFaceType[this.textureFaceCount] = part.member2208(texture));
                    if (type === 0) {
                        this.textureFaceVertex1[this.textureFaceCount] = this.addTextureVertex(part, part.member2209(texture), partMask);
                        this.textureFaceVertex2[this.textureFaceCount] = this.addTextureVertex(part, part.member2210(texture), partMask);
                        this.textureFaceVertex3[this.textureFaceCount] = this.addTextureVertex(part, part.member2211(texture), partMask);
                    }
                    if (type >= 1 && type <= 3) {
                        this.textureFaceVertex1[this.textureFaceCount] = part.member2209(texture);
                        this.textureFaceVertex2[this.textureFaceCount] = part.member2210(texture);
                        this.textureFaceVertex3[this.textureFaceCount] = part.member2211(texture);
                        this.textureFaceScaleX[this.textureFaceCount] = part.member2212(texture);
                        this.textureFaceScaleY[this.textureFaceCount] = part.member2213(texture);
                        this.textureFaceScaleZ[this.textureFaceCount] = part.member2214(texture);
                        this.textureFaceRotation[this.textureFaceCount] = part.member2218(texture);
                        this.textureFaceDirection[this.textureFaceCount] = part.member2219(texture);
                        this.textureFaceSpeed[this.textureFaceCount] = part.member2215(texture);
                    }
                    if (type === 2) {
                        this.textureFaceTranslationU[this.textureFaceCount] = part.member2216(texture);
                        this.textureFaceTranslationV[this.textureFaceCount] = part.member2217(texture);
                    }
                    this.textureFaceCount++;
                }
            }
        }
    }

    private addTextureVertex(source: Model, vertex: number, partMask: number): number {
        const xPos = source.getVertexX(vertex),
            yPos = source.getVertexY(vertex),
            zPos = source.getVertexZ(vertex);
        for (let index = 0; index < this.vertexCount; index++) {
            if (xPos === this.vertexX[index] && yPos === this.vertexY[index] && zPos === this.vertexZ[index]) {
                this.vertexSource[index] |= partMask;
                return index;
            }
        }
        this.vertexX[this.vertexCount] = xPos;
        this.vertexY[this.vertexCount] = yPos;
        this.vertexZ[this.vertexCount] = zPos;
        this.vertexSource[this.vertexCount] = partMask;
        let label = source.member1722(vertex);
        if (label === undefined) {
            label = NO_VERTEX_LABEL;
        }
        this.vertexLabels[this.vertexCount] = label;
        return this.vertexCount++;
    }

    private buildTextureTransforms(): void {
        if (this.faceMapping !== undefined) {
            const minX = new Array<number>(this.textureFaceCount),
                maxX = new Array<number>(this.textureFaceCount);
            const minY = new Array<number>(this.textureFaceCount),
                maxY = new Array<number>(this.textureFaceCount);
            const minZ = new Array<number>(this.textureFaceCount),
                maxZ = new Array<number>(this.textureFaceCount);
            for (let texture = 0; texture < this.textureFaceCount; texture++) {
                minX[texture] = Number.MAX_VALUE;
                maxX[texture] = -Number.MAX_VALUE;
                minY[texture] = Number.MAX_VALUE;
                maxY[texture] = -Number.MAX_VALUE;
                minZ[texture] = Number.MAX_VALUE;
                maxZ[texture] = -Number.MAX_VALUE;
            }
            for (let face = 0; face < this.faceCount; face++) {
                if (this.faceMapping[face] !== EXPLICIT_UV && this.faceMapping[face] !== NO_MAPPING) {
                    const mapping = this.faceMapping[face];
                    for (let corner = 0; corner < 3; corner++) {
                        let vertex: number;
                        if (corner === 0) {
                            vertex = this.faceVertex1[face];
                        } else if (corner === 1) {
                            vertex = this.faceVertex2[face];
                        } else {
                            vertex = this.faceVertex3[face];
                        }
                        const xPos = this.vertexX[vertex],
                            yPos = -this.vertexY[vertex],
                            zPos = this.vertexZ[vertex];
                        if (xPos < minX[mapping]) {
                            minX[mapping] = xPos;
                        }
                        if (xPos > maxX[mapping]) {
                            maxX[mapping] = xPos;
                        }
                        if (yPos < minY[mapping]) {
                            minY[mapping] = yPos;
                        }
                        if (yPos > maxY[mapping]) {
                            maxY[mapping] = yPos;
                        }
                        if (zPos < minZ[mapping]) {
                            minZ[mapping] = zPos;
                        }
                        if (zPos > maxZ[mapping]) {
                            maxZ[mapping] = zPos;
                        }
                    }
                }
            }
            this.textureFaceCentroid = new Array(this.textureFaceCount);
            this.textureFaceMat3 = new Array(this.textureFaceCount);
            for (let texture = 0; texture < this.textureFaceCount; texture++) {
                const type = this.textureFaceType[texture];
                if (type > 0) {
                    this.textureFaceCentroid[texture] = new Float32Array([
                        Math.floor((minX[texture] + maxX[texture]) / 2),
                        Math.floor((minY[texture] + maxY[texture]) / 2),
                        Math.floor((minZ[texture] + maxZ[texture]) / 2)
                    ]);
                    if (type === 1) {
                        const scaleX = this.textureFaceScaleX[texture];
                        if (scaleX === 0) {
                            projectionScale[0] = 1;
                            projectionScale[2] = 1;
                        } else if (scaleX > 0) {
                            projectionScale[0] = 1;
                            projectionScale[2] = scaleX / 1024;
                        } else {
                            projectionScale[2] = 1;
                            projectionScale[0] = -scaleX / 1024;
                        }
                        projectionScale[1] = 64 / this.textureFaceScaleY[texture];
                    } else if (type === 2) {
                        projectionScale[0] = 64 / this.textureFaceScaleX[texture];
                        projectionScale[1] = 64 / this.textureFaceScaleY[texture];
                        projectionScale[2] = 64 / this.textureFaceScaleZ[texture];
                    } else {
                        projectionScale[0] = this.textureFaceScaleX[texture] / 1024;
                        projectionScale[1] = this.textureFaceScaleY[texture] / 1024;
                        projectionScale[2] = this.textureFaceScaleZ[texture] / 1024;
                    }
                    const angle = (this.textureFaceRotation[texture] / 256) * (Math.PI * 2);
                    let cos = Math.cos(angle);
                    let sin = Math.sin(angle);
                    textureRotation[0] = cos;
                    textureRotation[1] = 0;
                    textureRotation[2] = sin;
                    textureRotation[3] = 0;
                    textureRotation[4] = 1;
                    textureRotation[5] = 0;
                    textureRotation[6] = -sin;
                    textureRotation[7] = 0;
                    textureRotation[8] = cos;
                    let axisX = 1,
                        axisZ = 0;
                    cos = this.textureFaceVertex2[texture] / 32767;
                    sin = -Math.sqrt(1 - cos * cos);
                    const oneMinusCos = 1 - cos;
                    const axisLength = Math.sqrt(
                        this.textureFaceVertex1[texture] * this.textureFaceVertex1[texture] +
                            this.textureFaceVertex3[texture] * this.textureFaceVertex3[texture]
                    );
                    if (axisLength === 0 && cos === 0) {
                        mat3.set(textureRotation, textureMatrix);
                    } else {
                        if (axisLength != 0) {
                            axisX = -this.textureFaceVertex3[texture] / axisLength;
                            axisZ = this.textureFaceVertex1[texture] / axisLength;
                        }
                        axisRotation[0] = cos + axisX * axisX * oneMinusCos;
                        axisRotation[1] = axisZ * sin;
                        axisRotation[2] = axisZ * axisX * oneMinusCos;
                        axisRotation[3] = -axisZ * sin;
                        axisRotation[4] = cos;
                        axisRotation[5] = axisX * sin;
                        axisRotation[6] = axisX * axisZ * oneMinusCos;
                        axisRotation[7] = -axisX * sin;
                        axisRotation[8] = cos + axisZ * axisZ * oneMinusCos;
                        textureMatrix[0] =
                            textureRotation[0] * axisRotation[0] +
                            textureRotation[1] * axisRotation[3] +
                            textureRotation[2] * axisRotation[6];
                        textureMatrix[1] =
                            textureRotation[0] * axisRotation[1] +
                            textureRotation[1] * axisRotation[4] +
                            textureRotation[2] * axisRotation[7];
                        textureMatrix[2] =
                            textureRotation[0] * axisRotation[2] +
                            textureRotation[1] * axisRotation[5] +
                            textureRotation[2] * axisRotation[8];
                        textureMatrix[3] =
                            textureRotation[3] * axisRotation[0] +
                            textureRotation[4] * axisRotation[3] +
                            textureRotation[5] * axisRotation[6];
                        textureMatrix[4] =
                            textureRotation[3] * axisRotation[1] +
                            textureRotation[4] * axisRotation[4] +
                            textureRotation[5] * axisRotation[7];
                        textureMatrix[5] =
                            textureRotation[3] * axisRotation[2] +
                            textureRotation[4] * axisRotation[5] +
                            textureRotation[5] * axisRotation[8];
                        textureMatrix[6] =
                            textureRotation[6] * axisRotation[0] +
                            textureRotation[7] * axisRotation[3] +
                            textureRotation[8] * axisRotation[6];
                        textureMatrix[7] =
                            textureRotation[6] * axisRotation[1] +
                            textureRotation[7] * axisRotation[4] +
                            textureRotation[8] * axisRotation[7];
                        textureMatrix[8] =
                            textureRotation[6] * axisRotation[2] +
                            textureRotation[7] * axisRotation[5] +
                            textureRotation[8] * axisRotation[8];
                    }
                    textureMatrix[0] *= projectionScale[0];
                    textureMatrix[1] *= projectionScale[0];
                    textureMatrix[2] *= projectionScale[0];
                    textureMatrix[3] *= projectionScale[1];
                    textureMatrix[4] *= projectionScale[1];
                    textureMatrix[5] *= projectionScale[1];
                    textureMatrix[6] *= projectionScale[2];
                    textureMatrix[7] *= projectionScale[2];
                    textureMatrix[8] *= projectionScale[2];
                    mat3.transpose(textureMatrix);
                    this.textureFaceMat3[texture] = mat3.toMat4(textureMatrix);
                }
            }
        }
    }

    private buildFaceUVs(): void {
        this.faceUVs = new Float32Array(this.faceCount * 6);
        let uv: { u: number; v: number };
        for (let face = 0; face < this.faceCount; face++) {
            let u1 = 0,
                v1 = 0,
                u2 = 0,
                v2 = 0,
                u3 = 0,
                v3 = 0;
            if (this.faceMaterials !== undefined && this.faceMaterials[face] !== NO_MATERIAL) {
                let mapping = NO_MAPPING;
                if (this.faceMapping !== undefined) {
                    mapping = this.faceMapping[face];
                }
                if (mapping === NO_MAPPING) {
                    u1 = 0;
                    v1 = 1;
                    u2 = 1;
                    v2 = 1;
                    u3 = 0;
                    v3 = 0;
                } else if (mapping === EXPLICIT_UV) {
                    const uvA = this.vertexTextureVertex[this.faceVertex1[face]] + this.faceTextureVertexOffset1[face];
                    const uvB = this.vertexTextureVertex[this.faceVertex2[face]] + this.faceTextureVertexOffset2[face];
                    const uvC = this.vertexTextureVertex[this.faceVertex3[face]] + this.faceTextureVertexOffset3[face];
                    u1 = this.u[uvA];
                    v1 = this.v[uvA];
                    u2 = this.u[uvB];
                    v2 = this.v[uvB];
                    u3 = this.u[uvC];
                    v3 = this.v[uvC];
                } else {
                    const type = this.textureFaceType[mapping];
                    if (type === 0) {
                        const vertexA = this.faceVertex1[face],
                            vertexB = this.faceVertex2[face],
                            vertexC = this.faceVertex3[face];
                        const textureA = this.textureFaceVertex1[mapping],
                            textureB = this.textureFaceVertex2[mapping],
                            textureC = this.textureFaceVertex3[mapping];
                        const originX = this.vertexX[textureA],
                            originY = this.vertexY[textureA],
                            originZ = this.vertexZ[textureA];
                        const uAxisX = this.vertexX[textureB] - originX,
                            uAxisY = this.vertexY[textureB] - originY,
                            uAxisZ = this.vertexZ[textureB] - originZ;
                        const vAxisX = this.vertexX[textureC] - originX,
                            vAxisY = this.vertexY[textureC] - originY,
                            vAxisZ = this.vertexZ[textureC] - originZ;
                        const ax = this.vertexX[vertexA] - originX,
                            ay = this.vertexY[vertexA] - originY,
                            az = this.vertexZ[vertexA] - originZ;
                        const bx = this.vertexX[vertexB] - originX,
                            by = this.vertexY[vertexB] - originY,
                            bz = this.vertexZ[vertexB] - originZ;
                        const cx = this.vertexX[vertexC] - originX,
                            cy = this.vertexY[vertexC] - originY,
                            cz = this.vertexZ[vertexC] - originZ;
                        const normalX = uAxisY * vAxisZ - uAxisZ * vAxisY;
                        const normalY = uAxisZ * vAxisX - uAxisX * vAxisZ;
                        const normalZ = uAxisX * vAxisY - uAxisY * vAxisX;
                        let basisX = vAxisY * normalZ - vAxisZ * normalY;
                        let basisY = vAxisZ * normalX - vAxisX * normalZ;
                        let basisZ = vAxisX * normalY - vAxisY * normalX;
                        let inverseDot = 1 / (basisX * uAxisX + basisY * uAxisY + basisZ * uAxisZ);
                        u1 = (basisX * ax + basisY * ay + basisZ * az) * inverseDot;
                        u2 = (basisX * bx + basisY * by + basisZ * bz) * inverseDot;
                        u3 = (basisX * cx + basisY * cy + basisZ * cz) * inverseDot;
                        basisX = uAxisY * normalZ - uAxisZ * normalY;
                        basisY = uAxisZ * normalX - uAxisX * normalZ;
                        basisZ = uAxisX * normalY - uAxisY * normalX;
                        inverseDot = 1 / (basisX * vAxisX + basisY * vAxisY + basisZ * vAxisZ);
                        v1 = (basisX * ax + basisY * ay + basisZ * az) * inverseDot;
                        v2 = (basisX * bx + basisY * by + basisZ * bz) * inverseDot;
                        v3 = (basisX * cx + basisY * cy + basisZ * cz) * inverseDot;
                    } else {
                        const vertexA = this.faceVertex1[face],
                            vertexB = this.faceVertex2[face],
                            vertexC = this.faceVertex3[face];
                        pointA[0] = this.vertexX[vertexA];
                        pointA[1] = -this.vertexY[vertexA];
                        pointA[2] = this.vertexZ[vertexA];
                        pointB[0] = this.vertexX[vertexB];
                        pointB[1] = -this.vertexY[vertexB];
                        pointB[2] = this.vertexZ[vertexB];
                        pointC[0] = this.vertexX[vertexC];
                        pointC[1] = -this.vertexY[vertexC];
                        pointC[2] = this.vertexZ[vertexC];
                        const centroid = this.textureFaceCentroid[mapping];
                        const transform = this.textureFaceMat3[mapping];
                        const direction = this.textureFaceDirection[mapping];
                        const speed = this.textureFaceSpeed[mapping] / 256;
                        if (type === 1) {
                            const scale = this.textureFaceScaleZ[mapping] / 1024;
                            uv = mapCylindrical(pointA, centroid, transform, scale, direction, speed);
                            u1 = uv.u;
                            v1 = uv.v;
                            uv = mapCylindrical(pointB, centroid, transform, scale, direction, speed);
                            u2 = uv.u;
                            v2 = uv.v;
                            uv = mapCylindrical(pointC, centroid, transform, scale, direction, speed);
                            u3 = uv.u;
                            v3 = uv.v;
                            const halfScale = scale / 2;
                            if ((direction & 1) === 0) {
                                if (u2 - u1 > halfScale) {
                                    u2 -= scale;
                                } else if (u1 - u2 > halfScale) {
                                    u2 += scale;
                                }
                                if (u3 - u1 > halfScale) {
                                    u3 -= scale;
                                } else if (u1 - u3 > halfScale) {
                                    u3 += scale;
                                }
                            } else {
                                if (v2 - v1 > halfScale) {
                                    v2 -= scale;
                                } else if (v1 - v2 > halfScale) {
                                    v2 += scale;
                                }
                                if (v3 - v1 > halfScale) {
                                    v3 -= scale;
                                } else if (v1 - v3 > halfScale) {
                                    v3 += scale;
                                }
                            }
                        } else if (type === 2) {
                            const translateU = this.textureFaceTranslationU[mapping] / 256;
                            const translateV = this.textureFaceTranslationV[mapping] / 256;
                            vec3.subtract(pointB, pointA, edgeAB);
                            vec3.subtract(pointC, pointA, edgeAC);
                            vec3.cross(edgeAC, edgeAB, faceNormal);
                            mat4.multiplyVec3(transform, faceNormal, projectedNormal);
                            projectionScale[0] = 1 / (64 / this.textureFaceScaleX[mapping]);
                            projectionScale[1] = 1 / (64 / this.textureFaceScaleY[mapping]);
                            projectionScale[2] = 1 / (64 / this.textureFaceScaleZ[mapping]);
                            vec3.multiply(projectedNormal, projectionScale);
                            const side = projectionSide(projectedNormal);
                            uv = mapRectangular(pointA, centroid, side, transform, direction, speed, translateU, translateV);
                            u1 = uv.u;
                            v1 = uv.v;
                            uv = mapRectangular(pointB, centroid, side, transform, direction, speed, translateU, translateV);
                            u2 = uv.u;
                            v2 = uv.v;
                            uv = mapRectangular(pointC, centroid, side, transform, direction, speed, translateU, translateV);
                            u3 = uv.u;
                            v3 = uv.v;
                        } else if (type === 3) {
                            uv = mapSpherical(pointA, centroid, transform, direction, speed);
                            u1 = uv.u;
                            v1 = uv.v;
                            uv = mapSpherical(pointB, centroid, transform, direction, speed);
                            u2 = uv.u;
                            v2 = uv.v;
                            uv = mapSpherical(pointC, centroid, transform, direction, speed);
                            u3 = uv.u;
                            v3 = uv.v;
                            if ((direction & 1) === 0) {
                                if (u2 - u1 > 0.5) {
                                    u2 -= 1;
                                } else if (u1 - u2 > 0.5) {
                                    u2 += 1;
                                }
                                if (u3 - u1 > 0.5) {
                                    u3 -= 1;
                                } else if (u1 - u3 > 0.5) {
                                    u3 += 1;
                                }
                            } else {
                                if (v2 - v1 > 0.5) {
                                    v2 -= 1;
                                } else if (v1 - v2 > 0.5) {
                                    v2 += 1;
                                }
                                if (v3 - v1 > 0.5) {
                                    v3 -= 1;
                                } else if (v1 - v3 > 0.5) {
                                    v3 += 1;
                                }
                            }
                        }
                    }
                }
            }
            this.faceUVs[face * 6] = u1;
            this.faceUVs[face * 6 + 1] = u2;
            this.faceUVs[face * 6 + 2] = u3;
            this.faceUVs[face * 6 + 3] = v1;
            this.faceUVs[face * 6 + 4] = v2;
            this.faceUVs[face * 6 + 5] = v3;
        }
    }
}

function mapSpherical(point: Float32Array, centroid: Float32Array, transform: Float32Array, direction: number, speed: number) {
    vec3.subtract(point, centroid);
    mat4.multiplyVec3(transform, point);
    vec3.normalize(point);
    let uCoord = Math.atan2(point[0], point[2]) / (Math.PI * 2) + 0.5;
    let vCoord = Math.asin(point[1]) / Math.PI + 0.5 + speed;
    if (direction === 1) {
        const prevU = uCoord;
        uCoord = -vCoord;
        vCoord = prevU;
    } else if (direction === 2) {
        uCoord = -uCoord;
        vCoord = -vCoord;
    } else if (direction === 3) {
        const prevU = uCoord;
        uCoord = vCoord;
        vCoord = -prevU;
    }
    return {
        u: uCoord,
        v: vCoord
    };
}

function mapCylindrical(
    point: Float32Array,
    centroid: Float32Array,
    transform: Float32Array,
    scale: number,
    direction: number,
    speed: number
) {
    vec3.subtract(point, centroid);
    mat4.multiplyVec3(transform, point);
    let uCoord = Math.atan2(point[0], point[2]) / (Math.PI * 2) + 0.5;
    if (scale !== 1) {
        uCoord *= scale;
    }
    let vCoord = point[1] + 0.5 + speed;
    if (direction === 1) {
        const prevU = uCoord;
        uCoord = -vCoord;
        vCoord = prevU;
    } else if (direction === 2) {
        uCoord = -uCoord;
        vCoord = -vCoord;
    } else if (direction === 3) {
        const prevU = uCoord;
        uCoord = vCoord;
        vCoord = -prevU;
    }
    return {
        u: uCoord,
        v: vCoord
    };
}

function projectionSide(normal: Float32Array): number {
    const absX = normal[0] < 0 ? -normal[0] : normal[0];
    const absY = normal[1] < 0 ? -normal[1] : normal[1];
    const absZ = normal[2] < 0 ? -normal[2] : normal[2];
    if (absY > absX && absY > absZ) {
        if (normal[1] < 0) {
            return 0;
        } else {
            return 1;
        }
    } else if (absZ > absX && absZ > absY) {
        if (normal[2] > 0) {
            return 2;
        } else {
            return 3;
        }
    } else if (normal[0] > 0) {
        return 4;
    } else {
        return 5;
    }
}

function mapRectangular(
    point: Float32Array,
    centroid: Float32Array,
    side: number,
    transform: Float32Array,
    direction: number,
    speed: number,
    translateU: number,
    translateV: number
) {
    vec3.subtract(point, centroid);
    mat4.multiplyVec3(transform, point);
    let uCoord: number, vCoord: number;
    if (side === 0) {
        uCoord = point[0] + speed + 0.5;
        vCoord = -point[2] + translateV + 0.5;
    } else if (side === 1) {
        uCoord = point[0] + speed + 0.5;
        vCoord = point[2] + translateV + 0.5;
    } else if (side === 2) {
        uCoord = point[0] + speed + 0.5;
        vCoord = -point[1] + translateU + 0.5;
    } else if (side === 3) {
        uCoord = -point[0] + speed + 0.5;
        vCoord = -point[1] + translateU + 0.5;
    } else if (side === 4) {
        uCoord = -point[2] + translateV + 0.5;
        vCoord = -point[1] + translateU + 0.5;
    } else {
        uCoord = point[2] + translateV + 0.5;
        vCoord = -point[1] + translateU + 0.5;
    }
    if (direction === 1) {
        const prevU = uCoord;
        uCoord = -vCoord;
        vCoord = prevU;
    } else if (direction === 2) {
        uCoord = -uCoord;
        vCoord = -vCoord;
    } else if (direction == 3) {
        const prevU = uCoord;
        uCoord = vCoord;
        vCoord = -prevU;
    }
    return {
        u: uCoord,
        v: vCoord
    };
}
