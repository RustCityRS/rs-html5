// 858 f.ecm, g.ezy, bootstrap.bse (module 171)
import type { Material } from '../materials/Material';
import type { BillboardManager } from './billboards/BillboardManager';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import { HillChange } from './HillChange';
import { vec3 } from '../../../glMatrix/vec3';
import { Packet } from '../../../bytepacking/Packet';

const a = 1;
const b = new Float32Array(3);
interface RawGeometry {
    faceVertices?: number[][];
    faceMaterials?: NumericArray;
    faceUVs?: number[][] | Float32Array;
    vertexPositions?: Float32Array[];
    vertexRGBAs?: number[];
    vertexUVs?: Float32Array[][];
    vertexBoneIDs?: number[];
}
export interface ModelPart extends RawGeometry {
    getVertexCount(): number;
    getFaceCount(): number;
    vertexCount?: number;
}
interface ModelPrimitive {
    getVertices(): NumericArray[];
    getBoneIds(): number[];
    getFaces(): number[][];
    getRGBA(): number;
    getVertexColours(): number[] | undefined;
}
interface ModelDefinition extends RawGeometry {
    data?: Pick<Packet, 'getData'>;
    member680?: object;
    member1876?: ModelPart[];
    member1880?: ModelPrimitive;
}

export class ModelRaw {
    private readonly h: number = 0;
    private readonly ap: NumericArray[] | undefined;
    private readonly J: number[] | undefined;
    private readonly g: (Float32Array[] | Float32Array)[] | undefined;
    private readonly s: number[] | undefined;
    private readonly aw: number = 0;
    private readonly vertexIndices: number[][] | undefined;
    private readonly ax: number[][] | undefined;
    private readonly aC: number[] | undefined;

    constructor(definition: ModelDefinition) {
        let ak: number;
        let ab: ModelPart;
        if (definition.data !== undefined) {
            const y = definition.data;
            const packet = new Packet(undefined, y.getData());
            const aE = new Packet(undefined, y.getData());
            const aB = new Packet(undefined, y.getData());
            const aA = new Packet(undefined, y.getData());
            const az = new Packet(undefined, y.getData());
            const at = new Packet(undefined, y.getData());
            const m = new Packet(undefined, y.getData());
            const X = new Packet(undefined, y.getData());
            const faceIndexPacket = new Packet(undefined, y.getData());
            const ao = new Packet(undefined, y.getData());
            const ar = new Packet(undefined, y.getData());
            this.ap = new Array(0);
            this.J = new Array(0);
            this.g = new Array(0);
            this.s = new Array(0);
            this.vertexIndices = new Array(0);
            this.ax = new Array(0);
            this.aC = new Array(0);
            const n = packet.g1();
            if (n !== HillChange.member1860) {
                throw new Error('1570 ' + n);
            }
            const C = packet.g1();
            if (C > a) {
                throw new Error('1571 ' + C);
            }
            const K = packet.g3();
            const aG = packet.g3();
            const q = packet.g3();
            const A = packet.g3();
            const av = packet.g3();
            const v = packet.g3();
            const E = packet.g3();
            const z = packet.g3();
            const F = packet.g3();
            const ah = packet.g3();
            const Y = packet.g1();
            for (let Z = 0; Z < Y; Z++) {
                const af = packet.g2();
                const c = packet.g2();
                const k = packet.g2s();
                aE.setPos(K + packet.gSmart2or4null());
                aB.setPos(aG + packet.gSmart2or4null());
                aA.setPos(q + packet.gSmart2or4null());
                az.setPos(A + packet.gSmart2or4null());
                at.setPos(av + packet.gSmart2or4null());
                X.setPos(v + packet.gSmart2or4null());
                m.setPos(E + packet.gSmart2or4null());
                faceIndexPacket.setPos(z + packet.gSmart2or4null());
                ao.setPos(F + packet.gSmart2or4null());
                ar.setPos(ah + packet.gSmart2or4null());
                const ag = new Float32Array(3);
                let e = 0;
                const aM = new Array<Float32Array>(af);
                const ai = new Array<number>(af);
                const aq = new Array<Float32Array[]>(af);
                const r = new Array<number>(af);
                for (let aj = 0; aj < af; aj++) {
                    const i = aE.g1();
                    let aK = 0;
                    if ((i & 1) === 1) {
                        aK = aB.gSmart1or2s();
                    }
                    let aJ = 0;
                    if ((i & 2) === 2) {
                        aJ = aA.gSmart1or2s();
                    }
                    let aI = 0;
                    if ((i & 4) === 4) {
                        aI = az.gSmart1or2s();
                    }
                    let o = 0;
                    if ((i & 8) === 8) {
                        o = at.g4s();
                    }
                    ag[0] += aK;
                    ag[1] += aJ;
                    ag[2] += aI;
                    e += o;
                    aM[aj] = new Float32Array([ag[0], ag[1], ag[2]]);
                    ai[aj] = e;
                    const an = m.g1();
                    aq[aj] = new Array(an);
                    for (let H = 0; H < an; H++) {
                        const G = 1 - X.g2s() / (32767 / 8);
                        ak = 1 - X.g2s() / (32767 / 8);
                        aq[aj][H] = new Float32Array([G, ak]);
                    }
                    r[aj] = -1;
                }
                this.ap = this.ap.concat(aM);
                this.J = this.J.concat(ai);
                this.g = this.g.concat(aq);
                this.s = this.s.concat(r);
                const am = new Array<number[]>(c);
                const j = new Array<number[]>(c);
                const D = new Array<number>(c);
                let P = 0,
                    N = 0,
                    M = 0;
                let T = 0,
                    Q = 0,
                    O = 0;
                let aH = 0;
                for (let d = 0; d < c; d++) {
                    const S = ao.g1();
                    if (S === 1) {
                        P = faceIndexPacket.gSmart1or2s() + aH;
                        aH = P;
                        T = ar.g1();
                        N = faceIndexPacket.gSmart1or2s() + aH;
                        aH = N;
                        Q = ar.g1();
                        M = faceIndexPacket.gSmart1or2s() + aH;
                        aH = M;
                        O = ar.g1();
                    } else if (S === 2) {
                        N = M;
                        M = faceIndexPacket.gSmart1or2s() + aH;
                        aH = M;
                        Q = O;
                        O = ar.g1();
                    } else if (S === 3) {
                        P = M;
                        M = faceIndexPacket.gSmart1or2s() + aH;
                        aH = M;
                        T = O;
                        O = ar.g1();
                    } else if (S === 4) {
                        let ad = P;
                        P = N;
                        N = ad;
                        M = faceIndexPacket.gSmart1or2s() + aH;
                        aH = M;
                        ad = T;
                        T = Q;
                        Q = ad;
                        O = ar.g1();
                    }
                    am[d] = [P + this.h, N + this.h, M + this.h];
                    D[d] = k;
                    j[d] = [T, Q, O];
                    for (let au = 0; au < 3; au++) {}
                }
                this.vertexIndices = this.vertexIndices.concat(am);
                this.aC = this.aC.concat(D);
                this.ax = this.ax.concat(j);
                this.h += af;
                this.aw += c;
            }
        } else if (definition.member680 !== undefined) {
        } else if (definition.member1876 !== undefined) {
            for (let aF = 0; aF < definition.member1876.length; aF++) {
                ab = definition.member1876[aF];
                this.h += ab.getVertexCount();
                this.aw += ab.getFaceCount();
            }
            this.ap = new Array(this.h);
            this.J = new Array(this.h);
            this.g = new Array(this.h);
            this.s = new Array(this.h);
            this.vertexIndices = new Array(this.aw);
            this.ax = new Array(this.aw);
            this.aC = new Array(this.aw);
            let I = 0;
            let ay = 0;
            for (let aF = 0; aF < definition.member1876.length; aF++) {
                ab = definition.member1876[aF];
                for (let d = 0; d < ab.getFaceCount(); d++) {
                    definition.faceVertices[ay] = [ab.faceVertices[d][0] + I, ab.faceVertices[d][1] + I, ab.faceVertices[d][2] + I];
                    definition.faceMaterials[ay] = ab.faceMaterials[d];
                    const indices = ab.faceUVs[d];
                    if (typeof indices === 'number') {
                        throw new TypeError('Raw model parts require indexed face UVs');
                    }
                    definition.faceUVs[ay] = [indices[0], indices[1], indices[2]];
                    ay++;
                }
                for (let aj = 0; aj < ab.vertexCount; aj++) {
                    definition.vertexPositions[I] = new Float32Array([
                        ab.vertexPositions[aj][0],
                        ab.vertexPositions[aj][1],
                        ab.vertexPositions[aj][2]
                    ]);
                    definition.vertexRGBAs[I] = ab.vertexRGBAs[aj];
                    definition.vertexUVs[I] = new Array(ab.vertexUVs.length);
                    for (let H = 0; H < ab.vertexUVs[aj].length; H++) {
                        definition.vertexUVs[I][H] = new Float32Array([ab.vertexUVs[aj][H][0], ab.vertexUVs[aj][H][1]]);
                    }
                    definition.vertexBoneIDs[I] = ab.vertexBoneIDs[aj];
                    I++;
                }
            }
        } else if (definition.member1880 !== undefined) {
            const t = definition.member1880.getVertices();
            const V = definition.member1880.getBoneIds();
            const B = definition.member1880.getFaces();
            const rgba = definition.member1880.getRGBA();
            const x = definition.member1880.getVertexColours();
            const al = new Float32Array([0, 0]);
            const R = [0, 0, 0];
            this.h = t.length;
            this.ap = t;
            this.s = V;
            this.J = new Array(this.h);
            this.g = new Array(this.h);
            for (ak = 0; ak < this.h; ak++) {
                if (x !== undefined) {
                    this.J[ak] = x[ak];
                } else {
                    this.J[ak] = rgba;
                }
                this.g[ak] = al;
            }
            this.aw = B.length;
            this.vertexIndices = B;
            this.ax = new Array(this.aw);
            this.aC = new Array(this.aw);
            for (let L = 0; L < this.aw; L++) {
                this.ax[L] = R;
                this.aC[L] = -1;
            }
        } else {
            throw new Error('1572 ');
        }
    }

    getVertexCount() {
        return this.h;
    }

    getVertexX(u: number) {
        return this.ap[u][0];
    }

    getVertexY(u: number) {
        return this.ap[u][1];
    }

    getVertexZ(u: number) {
        return this.ap[u][2];
    }

    member1865(u: number) {
        if (this.J === undefined) {
            return 0;
        } else {
            return this.J[u];
        }
    }

    member1866(u: number) {
        if (this.J === undefined) {
            return false;
        }
        if ((this.J[this.vertexIndices[u][0]] & 255) !== 255) {
            return true;
        }
        if ((this.J[this.vertexIndices[u][1]] & 255) !== 255) {
            return true;
        }
        if ((this.J[this.vertexIndices[u][2]] & 255) !== 255) {
            return true;
        }
        return false;
    }

    member1722(u: number) {
        if (this.s === undefined) {
            return undefined;
        } else {
            return this.s[u];
        }
    }

    member1867<T extends NumericArray>(u: number, aO: T): T | undefined {
        if (this.s === undefined) {
            return undefined;
        } else {
            aO[0] = this.s[this.vertexIndices[u][0]];
            aO[1] = this.s[this.vertexIndices[u][1]];
            aO[2] = this.s[this.vertexIndices[u][2]];
            return aO;
        }
    }

    getFaceCount() {
        return this.aw;
    }

    getFaceVertexIndex(u: number, aO: number) {
        return this.vertexIndices[u][aO];
    }

    member1870(aO: number) {
        const u = this.vertexIndices[aO][0];
        const aU = this.vertexIndices[aO][1];
        const aT = this.vertexIndices[aO][2];
        const aP = this.ap[u][0];
        const aQ = this.ap[u][1];
        const aS = this.ap[u][2];
        b[0] = aP - this.ap[aU][0];
        b[1] = aQ - this.ap[aU][1];
        b[2] = aS - this.ap[aU][2];
        b[0] = aP - this.ap[aT][0];
        b[1] = aQ - this.ap[aT][1];
        b[2] = aS - this.ap[aT][2];
        const aR = b;
        vec3.cross(aR, b);
        vec3.normalize(aR);
        return aR;
    }

    member1871(u: number, _dest?: NumericArray) {
        const readUV = (corner: number, channel: number) => {
            const uv = this.g[this.vertexIndices[u][corner]][this.ax[u][corner]];
            return typeof uv === 'number' ? undefined : uv[channel];
        };
        if (this.ax === undefined) {
            return undefined;
        } else {
            return {
                u: [readUV(0, 0), readUV(1, 0), readUV(2, 0)],
                v: [readUV(0, 1), readUV(1, 1), readUV(2, 1)]
            };
        }
    }

    hasFaceMaterials() {
        return this.aC !== undefined;
    }

    getFaceMaterial(u: number) {
        if (this.aC !== undefined) {
            return this.aC[u];
        } else {
            return undefined;
        }
    }

    member1885(_billboards?: Pick<typeof BillboardManager, 'member1719'>) {
        let aP = 0;
        const aS: Record<number, number> = {};
        const aR: number[] = [];
        if (this.aC !== undefined) {
            for (let aQ = 0; aQ < this.aw; aQ++) {
                const u = this.aC[aQ];
                if (u !== -1) {
                    if (aS[u] === undefined) {
                        aR[aP++] = u;
                        aS[u] = 1;
                    }
                }
            }
        }
        return aR;
    }

    getHillChangeMode() {
        return HillChange.member1860;
    }

    getFaceColour(u: number, _material?: Material): undefined {
        return undefined;
    }

    member1888(u: number) {
        return false;
    }

    member1889(u: number) {
        return false;
    }

    getFaceMapping(u: number) {
        return 0;
    }

    hasFacePriority() {
        return false;
    }

    member1723(u: number): undefined {
        return undefined;
    }

    member1709() {
        return 0;
    }

    getParticleEmitterCount() {
        return 0;
    }
}
