// 858 f.elc, g.fff, bootstrap.xn (module 186)
import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { Packet } from '../../../../bytepacking/Packet';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { quat4 } from '../../../../glMatrix/quat4';

export interface SerializedParticleSource {
    member2068: number;
    member1704: number | undefined;
    vertexA: EmitterVertex;
    vertexB: EmitterVertex;
    vertexC: EmitterVertex;
}

interface EmitterVertex {
    member2069: Float32Array;
    member2011: number | undefined;
}
interface ParticleSourceOptions {
    member2068?: number;
    member1704?: number;
    vertexA?: EmitterVertex;
    vertexB?: EmitterVertex;
    vertexC?: EmitterVertex;
    serialisedPacket?: Packet | AssetTransferBuffer;
}

export class ModelParticleSource {
    private readonly scratch = new Float32Array(3);
    private readonly emitterId: number;
    private readonly vertexA: EmitterVertex;
    private readonly vertexB: EmitterVertex;
    private readonly vertexC: EmitterVertex;
    private readonly groupId: number | undefined;

    constructor(options: ParticleSourceOptions | undefined) {
        if (
            options.member2068 !== undefined &&
            options.vertexA !== undefined &&
            options.vertexB !== undefined &&
            options.vertexC !== undefined
        ) {
            this.emitterId = options.member2068;
            this.vertexA = options.vertexA;
            this.vertexB = options.vertexB;
            this.vertexC = options.vertexC;
            this.groupId = options.member1704;
        } else if (options.serialisedPacket !== undefined) {
            this.emitterId = options.serialisedPacket.g2();
            this.vertexA = {
                member2069: new Float32Array([
                    options.serialisedPacket.gFloat(),
                    options.serialisedPacket.gFloat(),
                    options.serialisedPacket.gFloat()
                ]),
                member2011: options.serialisedPacket.g2s()
            };
            this.vertexB = {
                member2069: new Float32Array([
                    options.serialisedPacket.gFloat(),
                    options.serialisedPacket.gFloat(),
                    options.serialisedPacket.gFloat()
                ]),
                member2011: options.serialisedPacket.g2s()
            };
            this.vertexC = {
                member2069: new Float32Array([
                    options.serialisedPacket.gFloat(),
                    options.serialisedPacket.gFloat(),
                    options.serialisedPacket.gFloat()
                ]),
                member2011: options.serialisedPacket.g2s()
            };
            if (this.vertexA.member2011 === -1) {
                this.vertexA.member2011 = undefined;
            }
            if (this.vertexB.member2011 === -1) {
                this.vertexB.member2011 = undefined;
            }
            if (this.vertexC.member2011 === -1) {
                this.vertexC.member2011 = undefined;
            }
            this.groupId = options.serialisedPacket.g4();
        } else {
            throw new Error('1492 ');
        }
    }

    member2063() {
        return this.emitterId;
    }

    member2064() {
        return this.vertexA;
    }

    member2065() {
        return this.vertexB;
    }

    member2066() {
        return this.vertexC;
    }

    member2067() {
        return this.groupId;
    }

    serialize(): SerializedParticleSource {
        return {
            member2068: this.emitterId,
            vertexA: {
                member2069: new Float32Array(this.vertexA.member2069.buffer.slice(0)),
                member2011: this.vertexA.member2011 === undefined ? -1 : this.vertexA.member2011
            },
            vertexB: {
                member2069: new Float32Array(this.vertexB.member2069.buffer.slice(0)),
                member2011: this.vertexB.member2011 === undefined ? -1 : this.vertexB.member2011
            },
            vertexC: {
                member2069: new Float32Array(this.vertexC.member2069.buffer.slice(0)),
                member2011: this.vertexC.member2011 === undefined ? -1 : this.vertexC.member2011
            },
            member1704: this.groupId
        };
    }

    serializeToPacket(packet: Packet | AssetTransferBuffer) {
        packet.p2(this.emitterId);
        packet.pFloat(this.vertexA.member2069[0]);
        packet.pFloat(this.vertexA.member2069[1]);
        packet.pFloat(this.vertexA.member2069[2]);
        packet.p2(this.vertexA.member2011 === undefined ? -1 : this.vertexA.member2011);
        packet.pFloat(this.vertexB.member2069[0]);
        packet.pFloat(this.vertexB.member2069[1]);
        packet.pFloat(this.vertexB.member2069[2]);
        packet.p2(this.vertexB.member2011 === undefined ? -1 : this.vertexB.member2011);
        packet.pFloat(this.vertexC.member2069[0]);
        packet.pFloat(this.vertexC.member2069[1]);
        packet.pFloat(this.vertexC.member2069[2]);
        packet.p2(this.vertexC.member2011 === undefined ? -1 : this.vertexC.member2011);
        packet.p4(this.groupId);
    }

    transform(j: ArrayLike<number>) {
        mat4.multiplyVec3(j, this.vertexA.member2069);
        mat4.multiplyVec3(j, this.vertexB.member2069);
        mat4.multiplyVec3(j, this.vertexC.member2069);
    }

    translate(j: ArrayLike<number>) {
        vec3.add(this.vertexA.member2069, j);
        vec3.add(this.vertexB.member2069, j);
        vec3.add(this.vertexC.member2069, j);
    }

    rotate(j: ArrayLike<number>) {
        quat4.multiplyVec3(j, this.vertexA.member2069);
        quat4.multiplyVec3(j, this.vertexB.member2069);
        quat4.multiplyVec3(j, this.vertexC.member2069);
    }

    zoneAngle(j: number) {
        this.scratch[0] = this.vertexA.member2069[0];
        this.scratch[2] = this.vertexA.member2069[2];
        if (j == 1) {
            this.vertexA.member2069[0] = this.scratch[2];
            this.vertexA.member2069[2] = -this.scratch[0];
        } else if (j == 2) {
            this.vertexA.member2069[0] = -this.scratch[0];
            this.vertexA.member2069[2] = -this.scratch[2];
        } else if (j == 3) {
            this.vertexA.member2069[0] = -this.scratch[2];
            this.vertexA.member2069[2] = this.scratch[0];
        }
        this.scratch[0] = this.vertexB.member2069[0];
        this.scratch[2] = this.vertexB.member2069[2];
        if (j == 1) {
            this.vertexB.member2069[0] = this.scratch[2];
            this.vertexB.member2069[2] = -this.scratch[0];
        } else if (j == 2) {
            this.vertexB.member2069[0] = -this.scratch[0];
            this.vertexB.member2069[2] = -this.scratch[2];
        } else if (j == 3) {
            this.vertexB.member2069[0] = -this.scratch[2];
            this.vertexB.member2069[2] = this.scratch[0];
        }
        this.scratch[0] = this.vertexC.member2069[0];
        this.scratch[2] = this.vertexC.member2069[2];
        if (j == 1) {
            this.vertexC.member2069[0] = this.scratch[2];
            this.vertexC.member2069[2] = -this.scratch[0];
        } else if (j == 2) {
            this.vertexC.member2069[0] = -this.scratch[0];
            this.vertexC.member2069[2] = -this.scratch[2];
        } else if (j == 3) {
            this.vertexC.member2069[0] = -this.scratch[2];
            this.vertexC.member2069[2] = this.scratch[0];
        }
    }
}
