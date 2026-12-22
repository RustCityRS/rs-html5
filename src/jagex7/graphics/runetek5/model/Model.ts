// 858 f.dcr, g.fau, bootstrap.yl (module 192)
import { mat3 } from '../../../glMatrix/mat3';
import { HillChange } from '../../runetek7/model/HillChange';
import { vec3 } from '../../../glMatrix/vec3';
import { ColourUtils } from '../../../math/colour/ColourUtils';
import { Packet } from '../../../bytepacking/Packet';
import { SortUtils } from '../../../core/utils/SortUtils';
import { mat4 } from '../../../glMatrix/mat4';
import { Trig } from '../../../math/Trig';
let o = 0;
const C = -1;
const I = -1;
const x = 65535;
const F = 65535;
const J = 65535;
const t = 32766;
const i = 65535;
const h = new Float32Array(3);
const e = new Float32Array(3);
const c = new Float32Array(3);
const A = new Float32Array(3);
const z = new Float32Array(3);
const q = new Float32Array(3);
const v = new Float32Array(3);
const a = new Float32Array(3);
const d = new Float32Array(3);
const g = new Float32Array(3);
const E = mat3.create();
const B = mat3.create();
const b = mat3.create();
const s = 1;
const K = 3;
const H = 26;
export class Model {
    member2145: number = -1;
    declare member2146: any;
    declare member2147: any;
    declare modelVersion: number;
    declare vertexCount: number;
    declare vertexNormalCount: number;
    declare vertexX: Int32Array;
    declare vertexY: Int32Array;
    declare vertexZ: Int32Array;
    declare vertexLabels: any;
    declare labelVertices: any[];
    declare vertexSource: any;
    declare vertexTextureVertex: any;
    declare faceCount: number;
    declare faceVertex1: any;
    declare faceVertex2: any;
    declare faceVertex3: any;
    declare faceTypes: any;
    declare facePriority: any;
    declare modelPriority: number;
    declare faceMapping: any;
    declare faceColour: any;
    declare faceTrans: any;
    declare member2165: number;
    declare faceMaterials: any;
    declare faceLabels: any;
    declare faceSourceModel: any;
    declare faceTextureVertexOffset1: any;
    declare faceTextureVertexOffset2: any;
    declare faceTextureVertexOffset3: any;
    declare faceUVs: any;
    declare textureFaceCount: number;
    declare textureFaceType: any;
    declare textureFaceVertex1: any;
    declare textureFaceVertex2: any;
    declare textureFaceVertex3: any;
    declare textureFaceScaleX: any;
    declare textureFaceScaleY: any;
    declare textureFaceScaleZ: any;
    declare textureFaceSpeed: any;
    declare textureFaceTranslationU: any;
    declare textureFaceTranslationV: any;
    declare textureFaceRotation: any;
    declare textureFaceDirection: any;
    declare textureFaceCentroid: any;
    declare textureFaceMat3: any;
    declare textureVertexCount: number;
    declare u: any;
    declare v: any;
    declare particleEmitter: any[];
    declare particleEffector: any[];
    declare billboard: any[];
    constructor(O, U?: any, N?: any, packet?: any) {
        this.member2146 = HillChange.member1859;
        this.member2147 = undefined;
        this.modelVersion = 12;
        this.vertexCount = 0;
        this.vertexNormalCount = 0;
        ((this.vertexX = undefined), (this.vertexY = undefined), (this.vertexZ = undefined));
        this.vertexLabels = undefined;
        this.labelVertices = undefined;
        this.vertexSource = undefined;
        this.vertexTextureVertex = undefined;
        this.faceCount = 0;
        ((this.faceVertex1 = undefined), (this.faceVertex2 = undefined), (this.faceVertex3 = undefined));
        this.faceTypes = undefined;
        this.facePriority = undefined;
        this.modelPriority = 0;
        this.faceMapping = undefined;
        this.faceColour = undefined;
        this.faceTrans = undefined;
        this.member2165 = 127;
        this.faceMaterials = undefined;
        this.faceLabels = undefined;
        this.faceSourceModel = undefined;
        this.faceTextureVertexOffset1 = undefined;
        this.faceTextureVertexOffset2 = undefined;
        this.faceTextureVertexOffset3 = undefined;
        this.faceUVs = undefined;
        this.textureFaceCount = 0;
        this.textureFaceType = undefined;
        this.textureFaceVertex1 = undefined;
        this.textureFaceVertex2 = undefined;
        this.textureFaceVertex3 = undefined;
        this.textureFaceScaleX = undefined;
        this.textureFaceScaleY = undefined;
        this.textureFaceScaleZ = undefined;
        this.textureFaceSpeed = undefined;
        this.textureFaceTranslationU = undefined;
        this.textureFaceTranslationV = undefined;
        this.textureFaceRotation = undefined;
        this.textureFaceDirection = undefined;
        this.textureFaceCentroid = undefined;
        this.textureFaceMat3 = undefined;
        this.textureVertexCount = 0;
        this.u = undefined;
        this.v = undefined;
        this.particleEmitter = undefined;
        this.particleEffector = undefined;
        this.billboard = undefined;
        if (O !== undefined) {
            M.call(this, O);
            j.call(this);
            G.call(this);
        } else if (N !== undefined) {
            this.modelVersion = N.modelVersion;
            this.vertexCount = N.vertexCount;
            this.vertexNormalCount = N.vertexNormalCount;
            this.vertexX = N.vertexX;
            this.vertexY = N.vertexY;
            this.vertexZ = N.vertexZ;
            this.vertexLabels = N.vertexLabels;
            this.labelVertices = N.labelVertices;
            this.vertexSource = N.vertexSource;
            this.vertexTextureVertex = N.vertexTextureVertex;
            this.faceCount = N.faceCount;
            this.faceVertex1 = N.faceVertex1;
            this.faceVertex2 = N.faceVertex2;
            this.faceVertex3 = N.faceVertex3;
            this.faceTypes = N.faceTypes;
            this.facePriority = N.facePriority;
            this.modelPriority = N.modelPriority;
            this.faceMapping = N.faceMapping;
            this.faceColour = N.faceColour;
            this.faceTrans = N.faceTrans;
            this.member2165 = N.member2165;
            this.faceMaterials = N.faceMaterials;
            this.faceLabels = N.faceLabels;
            this.faceSourceModel = N.faceSourceModel;
            this.faceTextureVertexOffset1 = N.faceTextureVertexOffset1;
            this.faceTextureVertexOffset2 = N.faceTextureVertexOffset2;
            this.faceTextureVertexOffset3 = N.faceTextureVertexOffset3;
            this.faceUVs = N.faceUVs;
            this.textureFaceCount = N.textureFaceCount;
            this.textureFaceType = N.textureFaceType;
            this.textureFaceVertex1 = N.textureFaceVertex1;
            this.textureFaceVertex2 = N.textureFaceVertex2;
            this.textureFaceVertex3 = N.textureFaceVertex3;
            this.textureFaceScaleX = N.textureFaceScaleX;
            this.textureFaceScaleY = N.textureFaceScaleY;
            this.textureFaceScaleZ = N.textureFaceScaleZ;
            this.textureFaceSpeed = N.textureFaceSpeed;
            this.textureFaceTranslationU = N.textureFaceTranslationU;
            this.textureFaceTranslationV = N.textureFaceTranslationV;
            this.textureFaceRotation = N.textureFaceRotation;
            this.textureFaceDirection = N.textureFaceDirection;
            this.textureVertexCount = N.textureVertexCount;
            this.u = N.u;
            this.v = N.v;
            this.particleEmitter = N.particleEmitter;
            this.particleEffector = N.particleEffector;
            this.billboard = N.billboard;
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
            const X = packet.g2();
            if (X > 0) {
                this.labelVertices = new Array(X);
                for (var R = 0; R < X; R++) {
                    const Q = packet.g2();
                    const Z = packet.g4();
                    this.labelVertices[Q] = new Int32Array(Z / 4);
                    packet.gArrayBuffer(this.labelVertices[Q].buffer, 0, Z);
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
            const S = packet.g2();
            if (S > 0) {
                this.particleEmitter = new Array(S);
                for (var R = 0; R < this.particleEmitter.length; R++) {
                    this.particleEmitter[R] = {
                        member2190: packet.g2(),
                        member2191: packet.g2(),
                        vertexA: packet.g2(),
                        vertexB: packet.g2(),
                        vertexC: packet.g2(),
                        member2192: packet.g2()
                    };
                }
            }
            const P = packet.g2();
            if (P > 0) {
                this.particleEffector = new Array(P);
                for (var R = 0; R < this.particleEffector.length; R++) {
                    this.particleEffector[R] = {
                        member2193: packet.g2(),
                        member2194: packet.g2()
                    };
                }
            }
            const Y = packet.g2();
            if (Y > 0) {
                this.billboard = new Array(Y);
                for (var R = 0; R < this.billboard.length; R++) {
                    this.billboard[R] = {
                        member2070: packet.g2(),
                        member2195: packet.g2(),
                        member2196: packet.g2(),
                        member2071: packet.g2()
                    };
                }
            }
        } else if (U !== undefined) {
            k.call(this, U);
            j.call(this);
            G.call(this);
        } else {
            throw new Error('1186 ');
        }
        y.call(this);
    }
    member1886() {
        return HillChange.member1859;
    }
    member2197() {
        return this.modelVersion;
    }
    member2198() {
        return this.member2145;
    }
    getVertexCount() {
        return this.vertexCount;
    }
    member1862(N) {
        return this.vertexX[N];
    }
    member1863(N) {
        return this.vertexY[N];
    }
    member1864(N) {
        return this.vertexZ[N];
    }
    member1993(O, N) {
        N[0] = this.vertexX[O];
        N[1] = this.vertexY[O];
        N[2] = this.vertexZ[O];
        return N;
    }
    member1991() {
        return this.vertexLabels !== undefined;
    }
    member1722(N) {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else if (this.vertexLabels[N] === C) {
            return undefined;
        } else {
            return this.vertexLabels[N];
        }
    }
    member1867(N, O) {
        if (this.vertexLabels === undefined) {
            return undefined;
        } else {
            O[0] = this.vertexLabels[this.faceVertex1[N]] === C ? undefined : this.vertexLabels[this.faceVertex1[N]];
            O[1] = this.vertexLabels[this.faceVertex2[N]] === C ? undefined : this.vertexLabels[this.faceVertex2[N]];
            O[2] = this.vertexLabels[this.faceVertex3[N]] === C ? undefined : this.vertexLabels[this.faceVertex3[N]];
            return O;
        }
    }
    member1992(N) {
        return this.labelVertices[N];
    }
    getFaceCount() {
        return this.faceCount;
    }
    member1869(N, P) {
        let O;
        if (P === 0) {
            O = this.faceVertex1[N];
        } else if (P === 1) {
            O = this.faceVertex2[N];
        } else if (P === 2) {
            O = this.faceVertex3[N];
        }
        if (O === i) {
            O = undefined;
        }
        return O;
    }
    member1870(Q) {
        const V = this.faceVertex1[Q];
        const T = this.faceVertex3[Q];
        const S = this.faceVertex2[Q];
        const U = this.vertexX[V];
        const P = this.vertexY[V];
        const O = this.vertexZ[V];
        const N = new Float32Array(3);
        N[0] = U - this.vertexX[T];
        N[1] = P - this.vertexY[T];
        N[2] = O - this.vertexZ[T];
        g[0] = U - this.vertexX[S];
        g[1] = P - this.vertexY[S];
        g[2] = O - this.vertexZ[S];
        const R = N;
        vec3.cross(R, g);
        vec3.normalize(R);
        return R;
    }
    member2199() {
        return this.faceTypes !== undefined;
    }
    member2200(N) {
        return this.faceTypes[N];
    }
    member1889(N) {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[N] === 2) {
            return true;
        } else {
            return false;
        }
    }
    member1888(N) {
        if (this.faceTypes === undefined) {
            return false;
        } else if (this.faceTypes[N] === 1) {
            return true;
        } else {
            return false;
        }
    }
    member1891() {
        return this.facePriority !== undefined;
    }
    member1914(N) {
        if (this.facePriority === undefined) {
            return this.modelPriority;
        } else {
            return this.facePriority[N];
        }
    }
    member2201() {
        return this.modelPriority;
    }
    member2202() {
        return this.faceMapping !== undefined;
    }
    member1890(N) {
        if (this.faceMapping !== undefined) {
            if (this.faceMapping[N] === t || this.faceMapping[N] === J) {
                return undefined;
            } else {
                return this.faceMapping[N];
            }
        } else {
            return undefined;
        }
    }
    member2203(N) {
        return this.faceColour[N];
    }
    member2204() {
        return this.faceTrans !== undefined;
    }
    member2205(N) {
        return this.faceTrans[N];
    }
    member1887(O, Q) {
        const P = this.faceColour[O];
        let N = ColourUtils.member1441(P);
        if (Q !== undefined) {
            N = ColourUtils.applyOffsetToColour(N, this.member2165, Q.getSaturation(), Q.getLightness());
        }
        let R = N << 8;
        if (this.faceTrans !== undefined) {
            R |= 255 - this.faceTrans[O];
        } else {
            R |= 255;
        }
        return R;
    }
    member1866(N) {
        if (this.faceTrans === undefined) {
            return false;
        } else {
            return this.faceTrans[N] !== 0;
        }
    }
    hasFaceMaterials() {
        return this.faceMaterials !== undefined;
    }
    getFaceMaterial(N) {
        if (this.faceMaterials !== undefined) {
            return this.faceMaterials[N];
        } else {
            return undefined;
        }
    }
    member2206() {
        return this.faceLabels !== undefined;
    }
    member1723(N) {
        if (this.faceLabels !== undefined) {
            if (this.faceLabels[N] === I) {
                return undefined;
            } else {
                return this.faceLabels[N];
            }
        } else {
            return undefined;
        }
    }
    member1871(O, P) {
        if (this.faceUVs === undefined) {
            return undefined;
        }
        for (let N = 0; N < 6; N++) {
            P[N] = this.faceUVs[O * 6 + N];
        }
    }
    member2207() {
        return this.textureFaceCount;
    }
    member2208(N) {
        return this.textureFaceType[N];
    }
    member2209(N) {
        return this.textureFaceVertex1[N];
    }
    member2210(N) {
        return this.textureFaceVertex2[N];
    }
    member2211(N) {
        return this.textureFaceVertex3[N];
    }
    member2212(N) {
        return this.textureFaceScaleX[N];
    }
    member2213(N) {
        return this.textureFaceScaleY[N];
    }
    member2214(N) {
        return this.textureFaceScaleZ[N];
    }
    member2215(N) {
        return this.textureFaceSpeed[N];
    }
    member2216(N) {
        return this.textureFaceTranslationU[N];
    }
    member2217(N) {
        return this.textureFaceTranslationV[N];
    }
    member2218(N) {
        return this.textureFaceRotation[N];
    }
    member2219(N) {
        return this.textureFaceDirection[N];
    }
    member1892() {
        if (this.particleEmitter === undefined) {
            return 0;
        } else {
            return this.particleEmitter.length;
        }
    }
    member2116(N) {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else {
            return this.particleEmitter[N].member2190;
        }
    }
    member2220(N) {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else {
            return this.particleEmitter[N].member2192;
        }
    }
    member2117(N) {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else {
            return this.particleEmitter[N].member2191;
        }
    }
    member2221(N, O) {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else if (O === 0) {
            return this.particleEmitter[N].vertexA;
        } else if (O === 1) {
            return this.particleEmitter[N].vertexB;
        } else if (O === 2) {
            return this.particleEmitter[N].vertexC;
        }
    }
    member2118(O, P) {
        if (this.particleEmitter === undefined) {
            return undefined;
        } else {
            var N;
            if (P === 0) {
                N = this.particleEmitter[O].vertexA;
            } else if (P === 1) {
                N = this.particleEmitter[O].vertexB;
            } else if (P === 2) {
                N = this.particleEmitter[O].vertexC;
            }
            return new Float32Array([this.vertexX[N], this.vertexY[N], this.vertexZ[N]]);
        }
    }
    member2119(O, P) {
        if (this.particleEmitter === undefined || this.vertexLabels === undefined) {
            return undefined;
        } else {
            var N;
            if (P === 0) {
                N = this.particleEmitter[O].vertexA;
            } else if (P === 1) {
                N = this.particleEmitter[O].vertexB;
            } else if (P === 2) {
                N = this.particleEmitter[O].vertexC;
            }
            if (this.vertexLabels[N] === C) {
                return undefined;
            }
            return this.vertexLabels[N];
        }
    }
    member2222() {
        if (this.particleEffector === undefined) {
            return 0;
        } else {
            return this.particleEffector.length;
        }
    }
    member2223(N) {
        if (this.particleEffector === undefined) {
            return undefined;
        } else {
            return this.particleEffector[N].member2193;
        }
    }
    member2224(N) {
        if (this.particleEffector === undefined) {
            return undefined;
        } else {
            return this.particleEffector[N].member2194;
        }
    }
    member1709() {
        if (this.billboard === undefined) {
            return 0;
        } else {
            return this.billboard.length;
        }
    }
    member2109(N) {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            return this.billboard[N].member2070;
        }
    }
    member2110(N) {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            return this.billboard[N].member2195;
        }
    }
    member2114(P, Q) {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            const O = this.billboard[P].member2195;
            var N;
            if (Q === 0) {
                N = this.faceVertex1[O];
            } else if (Q === 1) {
                N = this.faceVertex2[O];
            } else if (Q === 2) {
                N = this.faceVertex3[O];
            }
            return new Float32Array([this.vertexX[N], this.vertexY[N], this.vertexZ[N]]);
        }
    }
    member2115(N) {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            return this.billboard[N].member2071;
        }
    }
    member2111(N) {
        if (this.billboard === undefined || this.vertexLabels === undefined) {
            return undefined;
        }
        const O = this.vertexLabels[this.faceVertex1[this.billboard[N].member2195]];
        if (O === C) {
            return undefined;
        } else {
            return O;
        }
    }
    member2112(O) {
        if (this.billboard === undefined || this.faceLabels === undefined) {
            return undefined;
        } else {
            const N = this.faceLabels[this.billboard[O].member2195];
            if (N === I) {
                return undefined;
            } else {
                return N;
            }
        }
    }
    member2113(N) {
        if (this.billboard === undefined) {
            return undefined;
        } else {
            return this.billboard[N].member2196;
        }
    }
    serialize(Q, O) {
        let R: Model = this;
        if (Q) {
            R = this.clone();
        }
        const P = {
            modelVersion: R.modelVersion,
            vertexCount: R.vertexCount,
            vertexNormalCount: R.vertexNormalCount,
            vertexX: R.vertexX,
            vertexY: R.vertexY,
            vertexZ: R.vertexZ,
            vertexLabels: R.vertexLabels,
            labelVertices: R.labelVertices,
            vertexSource: R.vertexSource,
            vertexTextureVertex: R.vertexTextureVertex,
            faceCount: R.faceCount,
            faceVertex1: R.faceVertex1,
            faceVertex2: R.faceVertex2,
            faceVertex3: R.faceVertex3,
            faceTypes: R.faceTypes,
            facePriority: R.facePriority,
            modelPriority: R.modelPriority,
            faceMapping: R.faceMapping,
            faceColour: R.faceColour,
            faceTrans: R.faceTrans,
            member2165: R.member2165,
            faceMaterials: R.faceMaterials,
            faceLabels: R.faceLabels,
            faceSourceModel: R.faceSourceModel,
            faceTextureVertexOffset1: R.faceTextureVertexOffset1,
            faceTextureVertexOffset2: R.faceTextureVertexOffset2,
            faceTextureVertexOffset3: R.faceTextureVertexOffset3,
            faceUVs: R.faceUVs,
            textureFaceCount: R.textureFaceCount,
            textureFaceType: R.textureFaceType,
            textureFaceVertex1: R.textureFaceVertex1,
            textureFaceVertex2: R.textureFaceVertex2,
            textureFaceVertex3: R.textureFaceVertex3,
            textureFaceScaleX: R.textureFaceScaleX,
            textureFaceScaleY: R.textureFaceScaleY,
            textureFaceScaleZ: R.textureFaceScaleZ,
            textureFaceSpeed: R.textureFaceSpeed,
            textureFaceTranslationU: R.textureFaceTranslationU,
            textureFaceTranslationV: R.textureFaceTranslationV,
            textureFaceRotation: R.textureFaceRotation,
            textureFaceDirection: R.textureFaceDirection,
            textureVertexCount: R.textureVertexCount,
            u: R.u,
            v: R.v,
            particleEmitter: R.particleEmitter,
            particleEffector: R.particleEffector,
            billboard: R.billboard
        };
        if (O !== undefined) {
            O.push(R.vertexX.buffer);
            O.push(R.vertexY.buffer);
            O.push(R.vertexZ.buffer);
            if (R.vertexLabels !== undefined) {
                O.push(R.vertexLabels.buffer);
            }
            if (R.labelVertices !== undefined) {
                for (let N = 0; N < R.labelVertices.length; N++) {
                    if (R.labelVertices[N] !== undefined) {
                        O.push(R.labelVertices[N].buffer);
                    }
                }
            }
            if (R.vertexSource !== undefined) {
                O.push(R.vertexSource.buffer);
            }
            if (R.faceVertex1 !== undefined) {
                O.push(R.faceVertex1.buffer);
            }
            if (R.faceVertex2 !== undefined) {
                O.push(R.faceVertex2.buffer);
            }
            if (R.faceVertex3 !== undefined) {
                O.push(R.faceVertex3.buffer);
            }
            if (R.faceTypes !== undefined) {
                O.push(R.faceTypes.buffer);
            }
            if (R.facePriority !== undefined) {
                O.push(R.facePriority.buffer);
            }
            if (R.faceMapping !== undefined) {
                O.push(R.faceMapping.buffer);
            }
            if (R.faceColour !== undefined) {
                O.push(R.faceColour.buffer);
            }
            if (R.faceTrans !== undefined) {
                O.push(R.faceTrans.buffer);
            }
            if (R.faceMaterials !== undefined) {
                O.push(R.faceMaterials.buffer);
            }
            if (R.faceLabels !== undefined) {
                O.push(R.faceLabels.buffer);
            }
            if (R.faceSourceModel !== undefined) {
                O.push(R.faceSourceModel.buffer);
            }
            if (R.textureFaceType !== undefined) {
                O.push(R.textureFaceType.buffer);
            }
            if (R.textureFaceVertex1 !== undefined) {
                O.push(R.textureFaceVertex1.buffer);
            }
            if (R.textureFaceVertex2 !== undefined) {
                O.push(R.textureFaceVertex2.buffer);
            }
            if (R.textureFaceVertex3 !== undefined) {
                O.push(R.textureFaceVertex3.buffer);
            }
            if (R.textureFaceScaleX !== undefined) {
                O.push(R.textureFaceScaleX.buffer);
            }
            if (R.textureFaceScaleY !== undefined) {
                O.push(R.textureFaceScaleY.buffer);
            }
            if (R.textureFaceScaleZ !== undefined) {
                O.push(R.textureFaceScaleZ.buffer);
            }
            if (R.textureFaceSpeed !== undefined) {
                O.push(R.textureFaceSpeed.buffer);
            }
            if (R.textureFaceTranslationU !== undefined) {
                O.push(R.textureFaceTranslationU.buffer);
            }
            if (R.textureFaceTranslationV !== undefined) {
                O.push(R.textureFaceTranslationV.buffer);
            }
            if (R.textureFaceRotation !== undefined) {
                O.push(R.textureFaceRotation.buffer);
            }
            if (R.textureFaceDirection !== undefined) {
                O.push(R.textureFaceDirection.buffer);
            }
            if (R.faceUVs !== undefined) {
                O.push(R.faceUVs.buffer);
            }
        }
        return P;
    }
    serializeToPacket(packet) {
        packet.p1(this.member2146);
        packet.p1(this.modelVersion);
        packet.p2(this.vertexCount);
        packet.p2(this.vertexNormalCount);
        packet.pArrayBuffer(this.vertexX.buffer, 0, this.vertexCount * 4);
        packet.pArrayBuffer(this.vertexY.buffer, 0, this.vertexCount * 4);
        packet.pArrayBuffer(this.vertexZ.buffer, 0, this.vertexCount * 4);
        this.member2225(packet, this.vertexLabels);
        if (this.labelVertices !== undefined) {
            const pos = packet.getPos();
            packet.setPos(pos + 2);
            let R = 0;
            for (var N = 0; N < this.labelVertices.length; N++) {
                if (this.labelVertices[N] !== undefined) {
                    packet.p2(N);
                    packet.p4(this.labelVertices[N].buffer.byteLength);
                    packet.pArrayBufffer(this.labelVertices[N].buffer, 0, this.labelVertices[N].buffer.byteLength);
                    R++;
                }
            }
            const O = packet.getPos();
            packet.setPos(pos);
            packet.p2(R);
            packet.setPos(O);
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
            for (var N = 0; N < this.particleEmitter.length; N++) {
                var T = this.particleEmitter[N];
                packet.p2(T.member2190);
                packet.p2(T.member2191);
                packet.p2(T.vertexA);
                packet.p2(T.vertexB);
                packet.p2(T.vertexC);
                packet.p2(T.member2192);
            }
        } else {
            packet.p2(0);
        }
        if (this.particleEffector !== undefined) {
            packet.p2(this.particleEffector.length);
            for (var N = 0; N < this.particleEffector.length; N++) {
                var T = this.particleEffector[N];
                packet.p2(T.member2193);
                packet.p2(T.member2194);
            }
        } else {
            packet.p2(0);
        }
        if (this.billboard !== undefined) {
            packet.p2(this.billboard.length);
            for (var N = 0; N < this.billboard.length; N++) {
                const S = this.billboard[N];
                packet.p2(S.member2070);
                packet.p2(S.member2195);
                packet.p2(S.member2196);
                packet.p2(S.member2071);
            }
        } else {
            packet.p2(0);
        }
    }
    member2225(packet, O) {
        if (O !== undefined) {
            packet.p1(1);
            packet.p4(O.buffer.byteLength);
            packet.pArrayBuffer(O.buffer, 0, O.buffer.byteLength);
        } else {
            packet.p1(0);
        }
    }
    member2188(packet, O) {
        const P = packet.g1() === 1;
        if (P) {
            const Q = new O(new ArrayBuffer(packet.g4()));
            packet.gArrayBuffer(Q.buffer, 0, Q.buffer.byteLength);
            return Q;
        } else {
            return undefined;
        }
    }
    clone() {
        let P;
        if (this.particleEmitter !== undefined) {
            P = new Array(this.particleEmitter.length);
            for (var O = 0; O < P.length; O++) {
                var R = this.particleEmitter[O];
                P[O] = {
                    member2190: R.member2190,
                    member2191: R.member2191,
                    vertexA: R.vertexA,
                    vertexB: R.vertexB,
                    vertexC: R.vertexC,
                    member2192: R.member2192
                };
            }
        }
        let T;
        if (this.particleEffector !== undefined) {
            T = new Array(this.particleEffector.length);
            for (var O = 0; O < T.length; O++) {
                var R = this.particleEffector[O];
                T[O] = {
                    member2193: R.member2193,
                    member2194: R.member2194
                };
            }
        }
        let N;
        if (this.billboard !== undefined) {
            N = new Array(this.billboard.length);
            for (var O = 0; O < N.length; O++) {
                const Q = this.billboard[O];
                N[O] = {
                    member2070: Q.member2070,
                    member2195: Q.member2195,
                    member2196: Q.member2196,
                    member2071: Q.member2071
                };
            }
        }
        let S;
        if (this.labelVertices !== undefined) {
            S = [];
            for (var O = 0; O < this.labelVertices.length; O++) {
                if (this.labelVertices[O] !== undefined) {
                    S[O] = new Int32Array(this.labelVertices[O].buffer.slice(0));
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
            labelVertices: S,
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
            particleEmitter: P,
            particleEffector: T,
            billboard: N
        });
    }
    member1885(P) {
        let Q = 0;
        const U = {} as Record<string, any>;
        const S = new Array(0);
        if (this.faceMaterials !== undefined) {
            for (let R = 0; R < this.faceCount; R++) {
                var O = this.faceMaterials[R];
                if (O !== F) {
                    if (U[O] === undefined) {
                        S[Q++] = O;
                        U[O] = 1;
                    }
                }
            }
        }
        if (this.billboard !== undefined) {
            for (let T = 0; T < this.billboard.length; T++) {
                const N = P.member1719(this.billboard[T].member2070);
                var O = N.getMaterialID();
                if (O !== undefined) {
                    if (U[O] === undefined) {
                        S[Q++] = O;
                        U[O] = 1;
                    }
                }
            }
        }
        return S;
    }
    translate(N) {
        if (N[0] === 0 && N[1] === 0 && N[2] === 0) {
            return;
        }
        for (let O = 0; O < this.vertexCount; O++) {
            this.vertexX[O] += N[0];
            this.vertexY[O] += N[1];
            this.vertexZ[O] += N[2];
        }
        y.call(this);
    }
    rotate(Q) {
        if (Q[2] != 0) {
            var P = Trig.sin(Q[2]);
            var N = Trig.cos(Q[2]);
            for (var R = 0; R < this.vertexCount; R++) {
                var O = (this.vertexX[R] * N - this.vertexY[R] * P) >> Trig.member610;
                this.vertexY[R] = (this.vertexY[R] * N + this.vertexX[R] * P) >> Trig.member610;
                this.vertexX[R] = O;
            }
        }
        if (Q[0] != 0) {
            var P = Trig.sin(Q[0]);
            var N = Trig.cos(Q[0]);
            for (var R = 0; R < this.vertexCount; R++) {
                var O = (this.vertexY[R] * N + this.vertexZ[R] * P) >> Trig.member610;
                this.vertexZ[R] = (this.vertexZ[R] * N - this.vertexY[R] * P) >> Trig.member610;
                this.vertexY[R] = O;
            }
        }
        if (Q[1] != 0) {
            var P = Trig.sin(Q[1]);
            var N = Trig.cos(Q[1]);
            for (var R = 0; R < this.vertexCount; R++) {
                var O = (this.vertexZ[R] * P + this.vertexX[R] * N) >> Trig.member610;
                this.vertexZ[R] = (this.vertexZ[R] * N - this.vertexX[R] * P) >> Trig.member610;
                this.vertexX[R] = O;
            }
        }
    }
    member2226(N) {
        if (N === 0) {
            return;
        }
        for (let P = 0; P < this.vertexCount; P++) {
            this.vertexX[P] <<= N;
            this.vertexY[P] <<= N;
            this.vertexZ[P] <<= N;
        }
        if (this.textureFaceCount > 0) {
            if (this.textureFaceScaleX !== undefined) {
                for (let O = 0; O < this.textureFaceScaleX.length; O++) {
                    this.textureFaceScaleX[O] <<= N;
                    this.textureFaceScaleY[O] <<= N;
                    if (this.textureFaceType[O] !== 1) {
                        this.textureFaceScaleZ[O] <<= N;
                    }
                }
            }
        }
        y.call(this);
    }
    scale(P, O, N) {
        if (P === 1 && O === 1 && N === 1) {
            return;
        }
        for (let R = 0; R < this.vertexCount; R++) {
            this.vertexX[R] *= P;
            this.vertexY[R] *= O;
            this.vertexZ[R] *= N;
        }
        if (this.textureFaceCount > 0) {
            if (this.textureFaceScaleX !== undefined) {
                for (let Q = 0; Q < this.textureFaceScaleX.length; Q++) {
                    this.textureFaceScaleX[Q] *= P;
                    this.textureFaceScaleY[Q] *= O;
                    if (this.textureFaceType[Q] !== 1) {
                        this.textureFaceScaleZ[Q] *= N;
                    }
                }
            }
        }
        y.call(this);
    }
    member2227() {
        for (let Q = 0; Q < this.vertexCount; Q++) {
            this.vertexZ[Q] = -this.vertexZ[Q];
        }
        const faceVertex3 = this.faceVertex2;
        this.faceVertex2 = this.faceVertex3;
        this.faceVertex3 = faceVertex3;
        if (this.faceUVs !== undefined) {
            for (let P = 0; P < this.faceCount; P++) {
                const O = this.faceUVs[P * 6 + 1];
                this.faceUVs[P * 6 + 1] = this.faceUVs[P * 6 + 2];
                this.faceUVs[P * 6 + 2] = O;
                const R = this.faceUVs[P * 6 + 4];
                this.faceUVs[P * 6 + 4] = this.faceUVs[P * 6 + 5];
                this.faceUVs[P * 6 + 5] = R;
            }
        }
        y.call(this);
    }
    member2228(S, N) {
        let Q = false;
        for (let P = 0; P < this.faceCount; P++) {
            const O = this.faceColour[P];
            for (let R = 0; R < S.length; R++) {
                if (O === S[R]) {
                    this.faceColour[P] = N[R];
                    Q = true;
                    break;
                }
            }
        }
        if (Q) {
            y.call(this);
        }
    }
    member2229(R, Q) {
        let P = false;
        for (let O = 0; O < this.faceCount; O++) {
            const N = this.faceColour[O];
            if (N === R) {
                this.faceColour[O] = Q;
                P = true;
            }
        }
        if (P) {
            y.call(this);
        }
    }
    member2230(P, O) {
        if (this.faceMaterials === undefined) {
            return;
        }
        let S = false;
        for (let R = 0; R < this.faceCount; R++) {
            const Q = this.faceMaterials[R];
            for (let N = 0; N < P.length; N++) {
                if (Q === P[N]) {
                    let T = O[N];
                    if (T === undefined) {
                        T = F;
                    }
                    this.faceMaterials[R] = T;
                    S = true;
                    break;
                }
            }
        }
        if (S) {
            y.call(this);
        }
    }
    member2231(N, S) {
        if (this.faceMaterials === undefined) {
            return;
        }
        let Q = false;
        for (let P = 0; P < this.faceCount; P++) {
            const O = this.faceMaterials[P];
            if (O === N) {
                let R = S;
                if (R === undefined) {
                    R = F;
                }
                this.faceMaterials[P] = R;
                Q = true;
            }
        }
        if (Q) {
            y.call(this);
        }
    }
    member2232(Q) {
        for (let P = 0; P < this.faceCount; P++) {
            const N = this.faceColour[P];
            let O = ((N & 127) * Q) >> 7;
            if (O < 0) {
                O = 0;
            } else if (O > 127) {
                O = 127;
            }
            this.faceColour[P] = (N & ~127) | O;
        }
        this.member2165 = Q;
        y.call(this);
    }
    member2233() {
        if (this.vertexLabels === undefined || this.labelVertices !== undefined) {
            return;
        }
        const O = new Array(400);
        let N = 0;
        const Q = this.vertexNormalCount;
        for (var R = 0; R < Q; R++) {
            var P = this.vertexLabels[R];
            if (P !== C) {
                if (O[P] === undefined) {
                    O[P] = 0;
                }
                O[P]++;
                if (P > N) {
                    N = P;
                }
            }
        }
        this.labelVertices = new Array(N + 1);
        for (R = 0; R <= N; R++) {
            if (O[R] !== undefined) {
                this.labelVertices[R] = new Int32Array(O[R]);
                O[R] = 0;
            }
        }
        for (R = 0; R < Q; R++) {
            var P = this.vertexLabels[R];
            if (P !== C) {
                this.labelVertices[P][O[P]++] = R;
            }
        }
    }
    member1865(N) {
        return undefined;
    }
}
var y = function () {
    this.member2145 = o++;
};
var M = function (ah) {
    var ab: any;
    const packet = new Packet(undefined, ah.getData());
    const U = new Packet(undefined, ah.getData());
    const S = new Packet(undefined, ah.getData());
    const R = new Packet(undefined, ah.getData());
    const Q = new Packet(undefined, ah.getData());
    const O = new Packet(undefined, ah.getData());
    const N = new Packet(undefined, ah.getData());
    const X = packet.g1();
    if (X !== HillChange.member1859) {
        throw new Error('1187 ' + X);
    }
    this.member2147 = packet.g1();
    this.modelVersion = packet.g1();
    packet.setPos(ah.getSize() - H);
    this.vertexCount = packet.g2();
    this.faceCount = packet.g2();
    this.textureFaceCount = packet.g2();
    const aj = packet.g1();
    const aw = (aj & 1) === 1;
    const bB = (aj & 2) === 2;
    const aq = (aj & 4) === 4;
    const aB = (aj & 16) === 16;
    const am = (aj & 32) === 32;
    const W = (aj & 64) === 64;
    const av = (aj & 128) === 128;
    const modelPriority = packet.g1();
    const an = packet.g1();
    const ao = packet.g1();
    const aC = packet.g1();
    const P = packet.g1();
    const a8 = packet.g2();
    const bh = packet.g2();
    const br = packet.g2();
    const aY = packet.g2();
    const a9 = packet.g2();
    let vertexCount = packet.g2();
    let a4 = packet.g2();
    if (!aB) {
        if (P === 1) {
            vertexCount = this.vertexCount;
        } else {
            vertexCount = 0;
        }
    }
    if (!am) {
        if (ao === 1) {
            a4 = this.faceCount;
        } else {
            a4 = 0;
        }
    }
    let a3 = 0,
        aE = 0,
        a2 = 0;
    if (this.textureFaceCount > 0) {
        this.textureFaceType = new Int8Array(this.textureFaceCount);
        packet.setPos(K);
        for (ab = 0; ab < this.textureFaceCount; ab++) {
            var aD: any = (this.textureFaceType[ab] = packet.g1s());
            if (aD === 0) {
                a3++;
            }
            if (aD >= 1 && aD <= 3) {
                aE++;
            }
            if (aD === 2) {
                a2++;
            }
        }
    }
    let ax = K + this.textureFaceCount;
    const aT = ax;
    ax += this.vertexCount;
    const ak = ax;
    if (aw) {
        ax += this.faceCount;
    }
    const aW = ax;
    ax += this.faceCount;
    const ai = ax;
    if (modelPriority === 255) {
        ax += this.faceCount;
    }
    const af = ax;
    ax += a4;
    const aL = ax;
    ax += vertexCount;
    const ag = ax;
    if (an === 1) {
        ax += this.faceCount;
    }
    const aX = ax;
    ax += aY;
    const ad = ax;
    if (aC === 1) {
        ax += this.faceCount * 2;
    }
    const ac = ax;
    ax += a9;
    const al = ax;
    ax += this.faceCount * 2;
    const aR = ax;
    ax += a8;
    const aP = ax;
    ax += bh;
    const aN = ax;
    ax += br;
    const bq = ax;
    ax += a3 * 6;
    const bo = ax;
    ax += aE * 6;
    let Y = 6;
    if (this.modelVersion === 14) {
        Y = 7;
    } else if (this.modelVersion >= 15) {
        Y = 9;
    }
    const bm = ax;
    ax += aE * Y;
    const bl = ax;
    ax += aE;
    const bj = ax;
    ax += aE;
    const be = ax;
    ax += aE + a2 * 2;
    const T = ax;
    let aV = ah.getSize();
    let aK = ah.getSize();
    let aI = ah.getSize();
    let aF = ah.getSize();
    if (av) {
        const bb = new Packet(undefined, ah.getData());
        bb.pos = ah.getSize() - H - 1;
        bb.pos -= bb.g1() - 1;
        this.textureVertexCount = bb.g2();
        const bH = bb.g2();
        const bG = bb.g2();
        aV = T + bH;
        aK = aV + bG;
        aI = aK + this.vertexCount;
        aF = aI + this.textureVertexCount * 2;
    }
    this.vertexX = new Int32Array(this.vertexCount);
    this.vertexY = new Int32Array(this.vertexCount);
    this.vertexZ = new Int32Array(this.vertexCount);
    this.faceVertex1 = new Int16Array(this.faceCount);
    this.faceVertex2 = new Int16Array(this.faceCount);
    this.faceVertex3 = new Int16Array(this.faceCount);
    if (P === 1) {
        this.vertexLabels = new Int32Array(this.vertexCount);
    }
    if (aw) {
        this.faceTypes = new Int8Array(this.faceCount);
    }
    if (modelPriority === 255) {
        this.facePriority = new Int8Array(this.faceCount);
    } else {
        this.modelPriority = modelPriority;
    }
    if (an) {
        this.faceTrans = new Int8Array(this.faceCount);
    }
    if (ao) {
        this.faceLabels = new Int32Array(this.faceCount);
    }
    if (aC === 1) {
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
        if (aE > 0) {
            this.textureFaceScaleX = new Int32Array(this.textureFaceCount);
            this.textureFaceScaleY = new Int32Array(this.textureFaceCount);
            this.textureFaceScaleZ = new Int32Array(this.textureFaceCount);
            this.textureFaceRotation = new Int8Array(this.textureFaceCount);
            this.textureFaceDirection = new Int8Array(this.textureFaceCount);
            this.textureFaceSpeed = new Int8Array(this.textureFaceCount);
        }
        if (a2 > 0) {
            this.textureFaceTranslationU = new Int8Array(this.textureFaceCount);
            this.textureFaceTranslationV = new Int8Array(this.textureFaceCount);
        }
    }
    packet.setPos(aT);
    U.setPos(aR);
    S.setPos(aP);
    R.setPos(aN);
    Q.setPos(aL);
    let a7 = 0,
        a6 = 0,
        a5 = 0;
    for (ab = 0; ab < this.vertexCount; ab++) {
        const a1 = packet.g1();
        let bF = 0;
        if ((a1 & 1) !== 0) {
            bF = U.gSmart1or2s();
        }
        let bE = 0;
        if ((a1 & 2) !== 0) {
            bE = -S.gSmart1or2s();
        }
        let bD = 0;
        if ((a1 & 4) !== 0) {
            bD = R.gSmart1or2s();
        }
        a7 = this.vertexX[ab] = a7 + bF;
        a6 = this.vertexY[ab] = a6 + bE;
        a5 = this.vertexZ[ab] = a5 + bD;
        if (P === 1) {
            if (aB) {
                this.vertexLabels[ab] = Q.gSmart1or2null();
            } else {
                this.vertexLabels[ab] = Q.g1();
                if (this.vertexLabels[ab] === 255) {
                    this.vertexLabels[ab] = C;
                }
            }
        }
    }
    if (this.textureVertexCount > 0) {
        packet.setPos(aK);
        U.setPos(aI);
        S.setPos(aF);
        this.vertexTextureVertex = new Uint16Array(this.vertexCount);
        for (var au = 0, at = 0; au < this.vertexCount; ++au) {
            this.vertexTextureVertex[au] = at;
            at += packet.g1();
        }
        this.faceTextureVertexOffset1 = new Uint8Array(this.faceCount);
        this.faceTextureVertexOffset2 = new Uint8Array(this.faceCount);
        this.faceTextureVertexOffset3 = new Uint8Array(this.faceCount);
        this.u = new Float32Array(this.textureVertexCount);
        this.v = new Float32Array(this.textureVertexCount);
        for (var au = 0; au < this.textureVertexCount; ++au) {
            this.u[au] = U.g2s() / 4096;
            this.v[au] = S.g2s() / 4096;
        }
    }
    packet.setPos(al);
    U.setPos(ak);
    S.setPos(ai);
    R.setPos(ag);
    Q.setPos(af);
    O.setPos(ad);
    N.setPos(ac);
    for (ab = 0; ab < this.faceCount; ab++) {
        this.faceColour[ab] = packet.g2();
        if (aw) {
            this.faceTypes[ab] = U.g1();
        }
        if (modelPriority === 255) {
            this.facePriority[ab] = S.g1();
        }
        if (an === 1) {
            this.faceTrans[ab] = R.g1();
        }
        if (ao === 1) {
            if (am) {
                this.faceLabels[ab] = Q.gSmart1or2null();
            } else {
                this.faceLabels[ab] = Q.g1();
                if (this.faceLabels[ab] === 255) {
                    this.faceLabels[ab] = -1;
                }
            }
        }
        if (aC === 1) {
            this.faceMaterials[ab] = O.g2() - 1;
        }
        if (this.faceMapping !== undefined) {
            if (this.faceMaterials[ab] !== F) {
                if (this.modelVersion >= 16) {
                    this.faceMapping[ab] = N.gSmart1or2() - 1;
                } else {
                    this.faceMapping[ab] = N.g1() - 1;
                }
            } else {
                this.faceMapping[ab] = J;
            }
        }
    }
    this.vertexNormalCount = -1;
    packet.setPos(aX);
    U.setPos(aW);
    S.setPos(aV);
    const bx = 0,
        bv = 0,
        bt = 0;
    let vertexNormalCount = 0,
        az = 0,
        ay = 0;
    let bC = 0;
    for (ab = 0; ab < this.faceCount; ab++) {
        var aD: any = U.g1();
        const ar = aD & 7;
        if (ar === 1) {
            vertexNormalCount = packet.gSmart1or2s() + bC;
            bC = vertexNormalCount;
            az = packet.gSmart1or2s() + bC;
            bC = az;
            ay = packet.gSmart1or2s() + bC;
            bC = ay;
            this.faceVertex1[ab] = vertexNormalCount;
            this.faceVertex2[ab] = az;
            this.faceVertex3[ab] = ay;
            if (vertexNormalCount > this.vertexNormalCount) {
                this.vertexNormalCount = vertexNormalCount;
            }
            if (az > this.vertexNormalCount) {
                this.vertexNormalCount = az;
            }
            if (ay > this.vertexNormalCount) {
                this.vertexNormalCount = ay;
            }
        } else if (ar === 2) {
            az = ay;
            ay = packet.gSmart1or2s() + bC;
            bC = ay;
            this.faceVertex1[ab] = vertexNormalCount;
            this.faceVertex2[ab] = az;
            this.faceVertex3[ab] = ay;
            if (ay > this.vertexNormalCount) {
                this.vertexNormalCount = ay;
            }
        } else if (ar === 3) {
            vertexNormalCount = ay;
            ay = packet.gSmart1or2s() + bC;
            bC = ay;
            this.faceVertex1[ab] = vertexNormalCount;
            this.faceVertex2[ab] = az;
            this.faceVertex3[ab] = ay;
            if (ay > this.vertexNormalCount) {
                this.vertexNormalCount = ay;
            }
        } else if (ar === 4) {
            const aH = vertexNormalCount;
            vertexNormalCount = az;
            az = aH;
            ay = packet.gSmart1or2s() + bC;
            bC = ay;
            this.faceVertex1[ab] = vertexNormalCount;
            this.faceVertex2[ab] = az;
            this.faceVertex3[ab] = ay;
            if (ay > this.vertexNormalCount) {
                this.vertexNormalCount = ay;
            }
        }
        if (this.textureVertexCount > 0) {
            if ((aD & 8) !== 0) {
                this.faceTextureVertexOffset1[ab] = S.g1();
                this.faceTextureVertexOffset2[ab] = S.g1();
                this.faceTextureVertexOffset3[ab] = S.g1();
            }
        }
    }
    this.vertexNormalCount++;
    packet.setPos(bq);
    U.setPos(bo);
    S.setPos(bm);
    R.setPos(bl);
    Q.setPos(bj);
    O.setPos(be);
    for (ab = 0; ab < this.textureFaceCount; ab++) {
        var aD: any = this.textureFaceType[ab];
        if (aD === 0) {
            this.textureFaceVertex1[ab] = packet.g2s();
            this.textureFaceVertex2[ab] = packet.g2s();
            this.textureFaceVertex3[ab] = packet.g2s();
        } else {
            this.textureFaceVertex1[ab] = U.g2s();
            this.textureFaceVertex2[ab] = U.g2s();
            this.textureFaceVertex3[ab] = U.g2s();
            if (this.modelVersion < 15) {
                this.textureFaceScaleX[ab] = S.g2();
                if (this.modelVersion < 14) {
                    this.textureFaceScaleY[ab] = S.g2();
                } else {
                    this.textureFaceScaleY[ab] = S.g3();
                }
                this.textureFaceScaleZ[ab] = S.g2();
            } else {
                this.textureFaceScaleX[ab] = S.g3();
                this.textureFaceScaleY[ab] = S.g3();
                this.textureFaceScaleZ[ab] = S.g3();
            }
            this.textureFaceRotation[ab] = R.g1();
            this.textureFaceDirection[ab] = Q.g1s();
            this.textureFaceSpeed[ab] = O.g1s();
            if (aD === 2) {
                this.textureFaceTranslationU[ab] = O.g1s();
                this.textureFaceTranslationV[ab] = O.g1s();
            }
        }
    }
    packet.setPos(T);
    if (bB) {
        const ap = packet.g1();
        if (ap > 0) {
            this.particleEmitter = new Array(ap);
            for (var ab: any = 0; ab < ap; ab++) {
                const aU = packet.g2();
                const aS = packet.g2();
                let aQ = modelPriority;
                if (modelPriority === 255) {
                    aQ = this.facePriority[aS];
                }
                this.particleEmitter[ab] = {
                    member2190: aU,
                    member2191: aS,
                    vertexA: this.faceVertex1[aS],
                    vertexB: this.faceVertex2[aS],
                    vertexC: this.faceVertex3[aS],
                    member2192: aQ
                };
            }
        }
        const Z = packet.g1();
        if (Z > 0) {
            this.particleEffector = new Array(Z);
            for (var ab: any = 0; ab < Z; ab++) {
                const aO = packet.g2();
                const aM = packet.g2();
                this.particleEffector[ab] = {
                    member2193: aO,
                    member2194: aM
                };
            }
        }
    }
    if (aq) {
        const ae = packet.g1();
        if (ae > 0) {
            this.billboard = new Array(ae);
            for (var ab: any = 0; ab < ae; ab++) {
                const a0 = packet.g2();
                const aJ = packet.g2();
                var aG;
                if (W) {
                    aG = packet.gSmart1or2null();
                    if (aG === -1) {
                        aG = undefined;
                    }
                } else {
                    aG = packet.g1();
                    if (aG === 255) {
                        aG = undefined;
                    }
                }
                const aZ = packet.g1s();
                this.billboard[ab] = {
                    member2070: a0,
                    member2195: aJ,
                    member2196: aG,
                    member2071: aZ
                };
            }
        }
    }
};
var k = function (ah) {
    let P = false,
        am = false,
        aw = false,
        O = false,
        U = false,
        ac = false;
    let ad = 0,
        aq = 0,
        at = 0;
    this.modelPriority = undefined;
    for (var R = 0; R < ah.length; R++) {
        var az = ah[R];
        if (az !== null && az !== undefined) {
            this.vertexCount += az.getVertexCount();
            this.faceCount += az.getFaceCount();
            this.textureFaceCount += az.member2207();
            this.textureVertexCount += az.textureVertexCount;
            ad += az.member1892();
            aq += az.member2222();
            at += az.member1709();
            P = az.member2199() || P;
            if (az.member1891()) {
                am = true;
            } else {
                if (this.modelPriority === undefined) {
                    this.modelPriority = az.member2201();
                }
                if (this.modelPriority !== az.member2201()) {
                    am = true;
                }
            }
            aw = az.member2204() || aw;
            O = az.member2202() || O;
            U = az.hasFaceMaterials() || U;
            ac = az.member2206() || ac;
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
    if (P) {
        this.faceTypes = new Int8Array(this.faceCount);
    }
    if (am) {
        this.facePriority = new Int8Array(this.faceCount);
    }
    if (aw) {
        this.faceTrans = new Int8Array(this.faceCount);
    }
    if (O) {
        this.faceMapping = new Uint16Array(this.faceCount);
    }
    this.faceColour = new Uint16Array(this.faceCount);
    if (U) {
        this.faceMaterials = new Uint16Array(this.faceCount);
    }
    if (ac) {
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
    if (at > 0) {
        this.billboard = new Array(at);
    }
    if (ad > 0) {
        this.particleEmitter = new Array(ad);
    }
    if (aq > 0) {
        this.particleEffector = new Array(aq);
    }
    if (this.textureVertexCount > 0) {
        this.u = new Float32Array(this.textureVertexCount);
        this.v = new Float32Array(this.textureVertexCount);
        this.vertexTextureVertex = new Uint16Array(this.vertexCount);
        this.faceTextureVertexOffset1 = new Uint8Array(this.faceCount);
        this.faceTextureVertexOffset2 = new Uint8Array(this.faceCount);
        this.faceTextureVertexOffset3 = new Uint8Array(this.faceCount);
    }
    const aE = new Uint8Array(this.vertexCount);
    const av = new Uint32Array(this.textureVertexCount);
    const S = new Uint16Array(this.vertexCount);
    const ak = new Uint8Array(this.vertexCount);
    const ap = new Uint16Array(3);
    this.vertexCount = 0;
    this.faceCount = 0;
    this.textureFaceCount = 0;
    this.textureVertexCount = 0;
    ad = 0;
    aq = 0;
    at = 0;
    for (R = 0; R < ah.length; R++) {
        var ae = 1 << R;
        az = ah[R];
        if (az !== null && az !== undefined) {
            const Q = new Uint8Array(az.vertexCount);
            const N = az.member1709();
            for (let aB = 0; aB < N; aB++) {
                this.billboard[at++] = {
                    member2070: az.member2109(aB),
                    member2195: az.member2110(aB) + this.faceCount,
                    member2196: az.member2113(aB),
                    member2071: az.member2115(aB)
                };
            }
            for (let ay = 0; ay < az.faceCount; ay++) {
                ap[0] = az.faceVertex1[ay];
                ap[1] = az.faceVertex2[ay];
                ap[2] = az.faceVertex3[ay];
                for (let au = 0; au < 3; au++) {
                    const Y = ap[au];
                    const al = az.vertexX[Y];
                    const aj = az.vertexY[Y];
                    const Z = az.vertexZ[Y];
                    var ag;
                    for (ag = 0; ag < this.vertexCount; ag++) {
                        if (al == this.vertexX[ag] && aj == this.vertexY[ag] && Z == this.vertexZ[ag]) {
                            this.vertexSource[ag] |= ae;
                            S[Y] = ag;
                            break;
                        }
                    }
                    if (az.textureVertexCount > 0 && Q[Y] === 0) {
                        const W =
                            (Y < az.vertexCount - 1 ? az.vertexTextureVertex[Y + 1] : az.textureVertexCount) - az.vertexTextureVertex[Y];
                        for (let ab = 0; ab < W; ++ab) {
                            this.u[this.textureVertexCount] = az.u[az.vertexTextureVertex[Y] + ab];
                            this.v[this.textureVertexCount] = az.v[az.vertexTextureVertex[Y] + ab];
                            av[this.textureVertexCount] = (ag << 16) | (aE[ag] + ab);
                            this.textureVertexCount++;
                        }
                        ak[Y] = aE[ag];
                        aE[ag] += W;
                        Q[Y] = 1;
                    }
                    if (ag >= this.vertexCount) {
                        this.vertexX[this.vertexCount] = al;
                        this.vertexY[this.vertexCount] = aj;
                        this.vertexZ[this.vertexCount] = Z;
                        this.vertexSource[this.vertexCount] = ae;
                        this.vertexLabels[this.vertexCount] = az.vertexLabels != null ? az.vertexLabels[Y] : C;
                        S[Y] = this.vertexCount;
                        this.vertexCount++;
                    }
                }
            }
            var ai = az.getFaceCount();
            for (var T = 0; T < ai; T++) {
                if (P) {
                    if (az.member2199()) {
                        this.faceTypes[this.faceCount] = az.member2200(T);
                    }
                }
                if (am) {
                    if (az.member1891()) {
                        this.facePriority[this.faceCount] = az.member1914(T);
                    } else {
                        this.facePriority[this.faceCount] = az.member2201();
                    }
                }
                if (aw) {
                    if (az.member2204()) {
                        this.faceTrans[this.faceCount] = az.member2205(T);
                    } else {
                        this.faceTrans[this.faceCount] = 0;
                    }
                }
                if (U) {
                    if (az.hasFaceMaterials() && az.getFaceMaterial(T) !== undefined) {
                        this.faceMaterials[this.faceCount] = az.getFaceMaterial(T);
                    } else {
                        this.faceMaterials[this.faceCount] = F;
                    }
                }
                if (ac) {
                    if (az.member2206() && az.member1723(T) !== undefined) {
                        this.faceLabels[this.faceCount] = az.member1723(T);
                    } else {
                        this.faceLabels[this.faceCount] = I;
                    }
                }
                if (az.textureVertexCount > 0) {
                    this.faceTextureVertexOffset1[this.faceCount] = az.faceTextureVertexOffset1[T] + ak[az.faceVertex1[T]];
                    this.faceTextureVertexOffset2[this.faceCount] = az.faceTextureVertexOffset2[T] + ak[az.faceVertex2[T]];
                    this.faceTextureVertexOffset3[this.faceCount] = az.faceTextureVertexOffset3[T] + ak[az.faceVertex3[T]];
                }
                this.faceVertex1[this.faceCount] = S[az.faceVertex1[T]];
                this.faceVertex2[this.faceCount] = S[az.faceVertex2[T]];
                this.faceVertex3[this.faceCount] = S[az.faceVertex3[T]];
                this.faceSourceModel[this.faceCount] = ae;
                this.faceColour[this.faceCount] = az.member2203(T);
                this.faceCount++;
            }
            const ar = az.member1892();
            for (let ax = 0; ax < ar; ax++) {
                this.particleEmitter[ad] = {
                    member2190: az.member2116(ax),
                    vertexA: S[az.member2221(ax, 0)],
                    vertexB: S[az.member2221(ax, 1)],
                    vertexC: S[az.member2221(ax, 2)],
                    member2192: az.member2220(ax)
                };
                ad++;
            }
            const X = az.member2222();
            for (let aA = 0; aA < X; aA++) {
                this.particleEffector[aq] = {
                    member2193: az.member2223(aA),
                    member2194: S[az.member2224(aA)]
                };
                aq++;
            }
        }
    }
    if (this.textureVertexCount > 0) {
        SortUtils.member1786(av, this.u, this.v, 0, this.textureVertexCount - 1);
        for (let ao = 0, an = 0; ao < this.vertexCount; ++ao) {
            this.vertexTextureVertex[ao] = an;
            an += aE[ao];
        }
    }
    let af = 0;
    this.vertexNormalCount = this.vertexCount;
    for (var R = 0; R < ah.length; R++) {
        var ae = 1 << R;
        var az = ah[R];
        if (az !== null && az !== undefined) {
            if (O) {
                var ai = az.getFaceCount();
                for (T = 0; T < ai; T++) {
                    const aD = az.member2202() ? az.faceMapping[T] : J;
                    this.faceMapping[af++] = aD !== t && aD !== J ? aD + this.textureFaceCount : aD;
                }
            }
            const V = az.member2207();
            for (let aa = 0; aa < V; aa++) {
                const aC = (this.textureFaceType[this.textureFaceCount] = az.member2208(aa));
                if (aC === 0) {
                    this.textureFaceVertex1[this.textureFaceCount] = n.call(this, az, az.member2209(aa), ae);
                    this.textureFaceVertex2[this.textureFaceCount] = n.call(this, az, az.member2210(aa), ae);
                    this.textureFaceVertex3[this.textureFaceCount] = n.call(this, az, az.member2211(aa), ae);
                }
                if (aC >= 1 && aC <= 3) {
                    this.textureFaceVertex1[this.textureFaceCount] = az.member2209(aa);
                    this.textureFaceVertex2[this.textureFaceCount] = az.member2210(aa);
                    this.textureFaceVertex3[this.textureFaceCount] = az.member2211(aa);
                    this.textureFaceScaleX[this.textureFaceCount] = az.member2212(aa);
                    this.textureFaceScaleY[this.textureFaceCount] = az.member2213(aa);
                    this.textureFaceScaleZ[this.textureFaceCount] = az.member2214(aa);
                    this.textureFaceRotation[this.textureFaceCount] = az.member2218(aa);
                    this.textureFaceDirection[this.textureFaceCount] = az.member2219(aa);
                    this.textureFaceSpeed[this.textureFaceCount] = az.member2215(aa);
                }
                if (aC === 2) {
                    this.textureFaceTranslationU[this.textureFaceCount] = az.member2216(aa);
                    this.textureFaceTranslationV[this.textureFaceCount] = az.member2217(aa);
                }
                this.textureFaceCount++;
            }
        }
    }
};
var n = function (S, P, R) {
    const N = S.member1862(P),
        U = S.member1863(P),
        T = S.member1864(P);
    for (let Q = 0; Q < this.vertexCount; Q++) {
        if (N === this.vertexX[Q] && U === this.vertexY[Q] && T === this.vertexZ[Q]) {
            this.vertexSource[Q] |= R;
            return Q;
        }
    }
    this.vertexX[this.vertexCount] = N;
    this.vertexY[this.vertexCount] = U;
    this.vertexZ[this.vertexCount] = T;
    this.vertexSource[this.vertexCount] = R;
    let O = S.member1722(P);
    if (O === undefined) {
        O = C;
    }
    this.vertexLabels[this.vertexCount] = O;
    return this.vertexCount++;
};
var j = function () {
    if (this.faceMapping !== undefined) {
        const V = new Array(this.textureFaceCount),
            U = new Array(this.textureFaceCount);
        const T = new Array(this.textureFaceCount),
            S = new Array(this.textureFaceCount);
        const R = new Array(this.textureFaceCount),
            Q = new Array(this.textureFaceCount);
        for (var ac = 0; ac < this.textureFaceCount; ac++) {
            V[ac] = Number.MAX_VALUE;
            U[ac] = -Number.MAX_VALUE;
            T[ac] = Number.MAX_VALUE;
            S[ac] = -Number.MAX_VALUE;
            R[ac] = Number.MAX_VALUE;
            Q[ac] = -Number.MAX_VALUE;
        }
        for (let aj = 0; aj < this.faceCount; aj++) {
            if (this.faceMapping[aj] !== t && this.faceMapping[aj] !== J) {
                const O = this.faceMapping[aj];
                for (let ag = 0; ag < 3; ag++) {
                    var ad;
                    if (ag === 0) {
                        ad = this.faceVertex1[aj];
                    } else if (ag === 1) {
                        ad = this.faceVertex2[aj];
                    } else {
                        ad = this.faceVertex3[aj];
                    }
                    const aa = this.vertexX[ad],
                        Y = -this.vertexY[ad],
                        X = this.vertexZ[ad];
                    if (aa < V[O]) {
                        V[O] = aa;
                    }
                    if (aa > U[O]) {
                        U[O] = aa;
                    }
                    if (Y < T[O]) {
                        T[O] = Y;
                    }
                    if (Y > S[O]) {
                        S[O] = Y;
                    }
                    if (X < R[O]) {
                        R[O] = X;
                    }
                    if (X > Q[O]) {
                        Q[O] = X;
                    }
                }
            }
        }
        this.textureFaceCentroid = new Array(this.textureFaceCount);
        this.textureFaceMat3 = new Array(this.textureFaceCount);
        for (var ac = 0; ac < this.textureFaceCount; ac++) {
            const ab = this.textureFaceType[ac];
            if (ab > 0) {
                this.textureFaceCentroid[ac] = new Float32Array([
                    Math.floor((V[ac] + U[ac]) / 2),
                    Math.floor((T[ac] + S[ac]) / 2),
                    Math.floor((R[ac] + Q[ac]) / 2)
                ]);
                if (ab === 1) {
                    const ai = this.textureFaceScaleX[ac];
                    if (ai === 0) {
                        a[0] = 1;
                        a[2] = 1;
                    } else if (ai > 0) {
                        a[0] = 1;
                        a[2] = ai / 1024;
                    } else {
                        a[2] = 1;
                        a[0] = -ai / 1024;
                    }
                    a[1] = 64 / this.textureFaceScaleY[ac];
                } else if (ab === 2) {
                    a[0] = 64 / this.textureFaceScaleX[ac];
                    a[1] = 64 / this.textureFaceScaleY[ac];
                    a[2] = 64 / this.textureFaceScaleZ[ac];
                } else {
                    a[0] = this.textureFaceScaleX[ac] / 1024;
                    a[1] = this.textureFaceScaleY[ac] / 1024;
                    a[2] = this.textureFaceScaleZ[ac] / 1024;
                }
                const af = (this.textureFaceRotation[ac] / 256) * (Math.PI * 2);
                let P = Math.cos(af);
                let N = Math.sin(af);
                B[0] = P;
                B[1] = 0;
                B[2] = N;
                B[3] = 0;
                B[4] = 1;
                B[5] = 0;
                B[6] = -N;
                B[7] = 0;
                B[8] = P;
                let Z = 1,
                    W = 0;
                P = this.textureFaceVertex2[ac] / 32767;
                N = -Math.sqrt(1 - P * P);
                const ae = 1 - P;
                const ah = Math.sqrt(
                    this.textureFaceVertex1[ac] * this.textureFaceVertex1[ac] + this.textureFaceVertex3[ac] * this.textureFaceVertex3[ac]
                );
                if (ah === 0 && P === 0) {
                    mat3.set(B, b);
                } else {
                    if (ah != 0) {
                        Z = -this.textureFaceVertex3[ac] / ah;
                        W = this.textureFaceVertex1[ac] / ah;
                    }
                    E[0] = P + Z * Z * ae;
                    E[1] = W * N;
                    E[2] = W * Z * ae;
                    E[3] = -W * N;
                    E[4] = P;
                    E[5] = Z * N;
                    E[6] = Z * W * ae;
                    E[7] = -Z * N;
                    E[8] = P + W * W * ae;
                    b[0] = B[0] * E[0] + B[1] * E[3] + B[2] * E[6];
                    b[1] = B[0] * E[1] + B[1] * E[4] + B[2] * E[7];
                    b[2] = B[0] * E[2] + B[1] * E[5] + B[2] * E[8];
                    b[3] = B[3] * E[0] + B[4] * E[3] + B[5] * E[6];
                    b[4] = B[3] * E[1] + B[4] * E[4] + B[5] * E[7];
                    b[5] = B[3] * E[2] + B[4] * E[5] + B[5] * E[8];
                    b[6] = B[6] * E[0] + B[7] * E[3] + B[8] * E[6];
                    b[7] = B[6] * E[1] + B[7] * E[4] + B[8] * E[7];
                    b[8] = B[6] * E[2] + B[7] * E[5] + B[8] * E[8];
                }
                b[0] *= a[0];
                b[1] *= a[0];
                b[2] *= a[0];
                b[3] *= a[1];
                b[4] *= a[1];
                b[5] *= a[1];
                b[6] *= a[2];
                b[7] *= a[2];
                b[8] *= a[2];
                mat3.transpose(b);
                this.textureFaceMat3[ac] = mat3.toMat4(b);
            }
        }
    }
};
var G = function () {
    this.faceUVs = new Float32Array(this.faceCount * 6);
    let az;
    for (let aM = 0; aM < this.faceCount; aM++) {
        let u1 = 0,
            v1 = 0,
            u2 = 0,
            v2 = 0,
            u3 = 0,
            v3 = 0;
        if (this.faceMaterials !== undefined && this.faceMaterials[aM] !== F) {
            let aO = J;
            if (this.faceMapping !== undefined) {
                aO = this.faceMapping[aM];
            }
            if (aO === J) {
                u1 = 0;
                v1 = 1;
                u2 = 1;
                v2 = 1;
                u3 = 0;
                v3 = 0;
            } else if (aO === t) {
                const at = this.vertexTextureVertex[this.faceVertex1[aM]] + this.faceTextureVertexOffset1[aM];
                const ar = this.vertexTextureVertex[this.faceVertex2[aM]] + this.faceTextureVertexOffset2[aM];
                const ap = this.vertexTextureVertex[this.faceVertex3[aM]] + this.faceTextureVertexOffset3[aM];
                u1 = this.u[at];
                v1 = this.v[at];
                u2 = this.u[ar];
                v2 = this.v[ar];
                u3 = this.u[ap];
                v3 = this.v[ap];
            } else {
                const aj = this.textureFaceType[aO];
                if (aj === 0) {
                    var ab = this.faceVertex1[aM],
                        Y = this.faceVertex2[aM],
                        aN = this.faceVertex3[aM];
                    const aA = this.textureFaceVertex1[aO],
                        ay = this.textureFaceVertex2[aO],
                        ax = this.textureFaceVertex3[aO];
                    const aK = this.vertexX[aA],
                        aq = this.vertexY[aA],
                        Z = this.vertexZ[aA];
                    const aJ = this.vertexX[ay] - aK,
                        ao = this.vertexY[ay] - aq,
                        W = this.vertexZ[ay] - Z;
                    const aI = this.vertexX[ax] - aK,
                        an = this.vertexY[ax] - aq,
                        U = this.vertexZ[ax] - Z;
                    const ai = this.vertexX[ab] - aK,
                        P = this.vertexY[ab] - aq,
                        aE = this.vertexZ[ab] - Z;
                    const ah = this.vertexX[Y] - aK,
                        O = this.vertexY[Y] - aq,
                        aC = this.vertexZ[Y] - Z;
                    const ag = this.vertexX[aN] - aK,
                        N = this.vertexY[aN] - aq,
                        aB = this.vertexZ[aN] - Z;
                    const X = ao * U - W * an;
                    const aL = W * aI - aJ * U;
                    const aw = aJ * an - ao * aI;
                    let S = an * aw - U * aL;
                    let R = U * X - aI * aw;
                    let Q = aI * aL - an * X;
                    let T = 1 / (S * aJ + R * ao + Q * W);
                    u1 = (S * ai + R * P + Q * aE) * T;
                    u2 = (S * ah + R * O + Q * aC) * T;
                    u3 = (S * ag + R * N + Q * aB) * T;
                    S = ao * aw - W * aL;
                    R = W * X - aJ * aw;
                    Q = aJ * aL - ao * X;
                    T = 1 / (S * aI + R * an + Q * U);
                    v1 = (S * ai + R * P + Q * aE) * T;
                    v2 = (S * ah + R * O + Q * aC) * T;
                    v3 = (S * ag + R * N + Q * aB) * T;
                } else {
                    var ab = this.faceVertex1[aM],
                        Y = this.faceVertex2[aM],
                        aN = this.faceVertex3[aM];
                    h[0] = this.vertexX[ab];
                    h[1] = -this.vertexY[ab];
                    h[2] = this.vertexZ[ab];
                    e[0] = this.vertexX[Y];
                    e[1] = -this.vertexY[Y];
                    e[2] = this.vertexZ[Y];
                    c[0] = this.vertexX[aN];
                    c[1] = -this.vertexY[aN];
                    c[2] = this.vertexZ[aN];
                    const aD = this.textureFaceCentroid[aO];
                    const av = this.textureFaceMat3[aO];
                    const ac = this.textureFaceDirection[aO];
                    const af = this.textureFaceSpeed[aO] / 256;
                    if (aj === 1) {
                        const au = this.textureFaceScaleZ[aO] / 1024;
                        az = u(h, aD, av, au, ac, af);
                        u1 = az.u;
                        v1 = az.v;
                        az = u(e, aD, av, au, ac, af);
                        u2 = az.u;
                        v2 = az.v;
                        az = u(c, aD, av, au, ac, af);
                        u3 = az.u;
                        v3 = az.v;
                        const V = au / 2;
                        if ((ac & 1) === 0) {
                            if (u2 - u1 > V) {
                                u2 -= au;
                            } else if (u1 - u2 > V) {
                                u2 += au;
                            }
                            if (u3 - u1 > V) {
                                u3 -= au;
                            } else if (u1 - u3 > V) {
                                u3 += au;
                            }
                        } else {
                            if (v2 - v1 > V) {
                                v2 -= au;
                            } else if (v1 - v2 > V) {
                                v2 += au;
                            }
                            if (v3 - v1 > V) {
                                v3 -= au;
                            } else if (v1 - v3 > V) {
                                v3 += au;
                            }
                        }
                    } else if (aj === 2) {
                        const ae = this.textureFaceTranslationU[aO] / 256;
                        const ad = this.textureFaceTranslationV[aO] / 256;
                        vec3.subtract(e, h, A);
                        vec3.subtract(c, h, z);
                        vec3.cross(z, A, q);
                        mat4.multiplyVec3(av, q, v);
                        a[0] = 1 / (64 / this.textureFaceScaleX[aO]);
                        a[1] = 1 / (64 / this.textureFaceScaleY[aO]);
                        a[2] = 1 / (64 / this.textureFaceScaleZ[aO]);
                        vec3.multiply(v, a);
                        const aa = D(v);
                        az = mapRectangular(h, aD, aa, av, ac, af, ae, ad);
                        u1 = az.u;
                        v1 = az.v;
                        az = mapRectangular(e, aD, aa, av, ac, af, ae, ad);
                        u2 = az.u;
                        v2 = az.v;
                        az = mapRectangular(c, aD, aa, av, ac, af, ae, ad);
                        u3 = az.u;
                        v3 = az.v;
                    } else if (aj === 3) {
                        az = mapSpherical(h, aD, av, ac, af);
                        u1 = az.u;
                        v1 = az.v;
                        az = mapSpherical(e, aD, av, ac, af);
                        u2 = az.u;
                        v2 = az.v;
                        az = mapSpherical(c, aD, av, ac, af);
                        u3 = az.u;
                        v3 = az.v;
                        if ((ac & 1) === 0) {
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
        this.faceUVs[aM * 6] = u1;
        this.faceUVs[aM * 6 + 1] = u2;
        this.faceUVs[aM * 6 + 2] = u3;
        this.faceUVs[aM * 6 + 3] = v1;
        this.faceUVs[aM * 6 + 4] = v2;
        this.faceUVs[aM * 6 + 5] = v3;
    }
};
var mapSpherical = function (N, T, P, R, S) {
    vec3.subtract(N, T);
    mat4.multiplyVec3(P, N);
    vec3.normalize(N);
    let Q = Math.atan2(N[0], N[2]) / (Math.PI * 2) + 0.5;
    let U = Math.asin(N[1]) / Math.PI + 0.5 + S;
    if (R === 1) {
        var O = Q;
        Q = -U;
        U = O;
    } else if (R === 2) {
        Q = -Q;
        U = -U;
    } else if (R === 3) {
        var O = Q;
        Q = U;
        U = -O;
    }
    return {
        u: Q,
        v: U
    };
};
var u = function (S, R, Q, O, N, P) {
    vec3.subtract(S, R);
    mat4.multiplyVec3(Q, S);
    let U = Math.atan2(S[0], S[2]) / (Math.PI * 2) + 0.5;
    if (O !== 1) {
        U *= O;
    }
    let V = S[1] + 0.5 + P;
    if (N === 1) {
        var T = U;
        U = -V;
        V = T;
    } else if (N === 2) {
        U = -U;
        V = -V;
    } else if (N === 3) {
        var T = U;
        U = V;
        V = -T;
    }
    return {
        u: U,
        v: V
    };
};
var D = function (Q) {
    const P = Q[0] < 0 ? -Q[0] : Q[0];
    const O = Q[1] < 0 ? -Q[1] : Q[1];
    const N = Q[2] < 0 ? -Q[2] : Q[2];
    if (O > P && O > N) {
        if (Q[1] < 0) {
            return 0;
        } else {
            return 1;
        }
    } else if (N > P && N > O) {
        if (Q[2] > 0) {
            return 2;
        } else {
            return 3;
        }
    } else if (Q[0] > 0) {
        return 4;
    } else {
        return 5;
    }
};
var mapRectangular = function (U, T, R, S, N, Q, P, O) {
    vec3.subtract(U, T);
    mat4.multiplyVec3(S, U);
    let W, X;
    if (R === 0) {
        W = U[0] + Q + 0.5;
        X = -U[2] + O + 0.5;
    } else if (R === 1) {
        W = U[0] + Q + 0.5;
        X = U[2] + O + 0.5;
    } else if (R === 2) {
        W = U[0] + Q + 0.5;
        X = -U[1] + P + 0.5;
    } else if (R === 3) {
        W = -U[0] + Q + 0.5;
        X = -U[1] + P + 0.5;
    } else if (R === 4) {
        W = -U[2] + O + 0.5;
        X = -U[1] + P + 0.5;
    } else {
        W = U[2] + O + 0.5;
        X = -U[1] + P + 0.5;
    }
    if (N === 1) {
        var V = W;
        W = -X;
        X = V;
    } else if (N === 2) {
        W = -W;
        X = -X;
    } else if (N == 3) {
        var V = W;
        W = X;
        X = -V;
    }
    return {
        u: W,
        v: X
    };
};
