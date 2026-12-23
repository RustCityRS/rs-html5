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
    position: Float32Array;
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
                position: new Float32Array([
                    options.serialisedPacket.gFloat(),
                    options.serialisedPacket.gFloat(),
                    options.serialisedPacket.gFloat()
                ]),
                member2011: options.serialisedPacket.g2s()
            };
            this.vertexB = {
                position: new Float32Array([
                    options.serialisedPacket.gFloat(),
                    options.serialisedPacket.gFloat(),
                    options.serialisedPacket.gFloat()
                ]),
                member2011: options.serialisedPacket.g2s()
            };
            this.vertexC = {
                position: new Float32Array([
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

    getEmitterId() {
        return this.emitterId;
    }

    getVertexA() {
        return this.vertexA;
    }

    getVertexB() {
        return this.vertexB;
    }

    getVertexC() {
        return this.vertexC;
    }

    getGroupId() {
        return this.groupId;
    }

    serialize(): SerializedParticleSource {
        return {
            member2068: this.emitterId,
            vertexA: {
                position: new Float32Array(this.vertexA.position.buffer.slice(0)),
                member2011: this.vertexA.member2011 === undefined ? -1 : this.vertexA.member2011
            },
            vertexB: {
                position: new Float32Array(this.vertexB.position.buffer.slice(0)),
                member2011: this.vertexB.member2011 === undefined ? -1 : this.vertexB.member2011
            },
            vertexC: {
                position: new Float32Array(this.vertexC.position.buffer.slice(0)),
                member2011: this.vertexC.member2011 === undefined ? -1 : this.vertexC.member2011
            },
            member1704: this.groupId
        };
    }

    serializeToPacket(packet: Packet | AssetTransferBuffer) {
        packet.p2(this.emitterId);
        packet.pFloat(this.vertexA.position[0]);
        packet.pFloat(this.vertexA.position[1]);
        packet.pFloat(this.vertexA.position[2]);
        packet.p2(this.vertexA.member2011 === undefined ? -1 : this.vertexA.member2011);
        packet.pFloat(this.vertexB.position[0]);
        packet.pFloat(this.vertexB.position[1]);
        packet.pFloat(this.vertexB.position[2]);
        packet.p2(this.vertexB.member2011 === undefined ? -1 : this.vertexB.member2011);
        packet.pFloat(this.vertexC.position[0]);
        packet.pFloat(this.vertexC.position[1]);
        packet.pFloat(this.vertexC.position[2]);
        packet.p2(this.vertexC.member2011 === undefined ? -1 : this.vertexC.member2011);
        packet.p4(this.groupId);
    }

    transform(j: ArrayLike<number>) {
        mat4.multiplyVec3(j, this.vertexA.position);
        mat4.multiplyVec3(j, this.vertexB.position);
        mat4.multiplyVec3(j, this.vertexC.position);
    }

    translate(j: ArrayLike<number>) {
        vec3.add(this.vertexA.position, j);
        vec3.add(this.vertexB.position, j);
        vec3.add(this.vertexC.position, j);
    }

    rotate(j: ArrayLike<number>) {
        quat4.multiplyVec3(j, this.vertexA.position);
        quat4.multiplyVec3(j, this.vertexB.position);
        quat4.multiplyVec3(j, this.vertexC.position);
    }

    zoneAngle(j: number) {
        this.scratch[0] = this.vertexA.position[0];
        this.scratch[2] = this.vertexA.position[2];
        if (j == 1) {
            this.vertexA.position[0] = this.scratch[2];
            this.vertexA.position[2] = -this.scratch[0];
        } else if (j == 2) {
            this.vertexA.position[0] = -this.scratch[0];
            this.vertexA.position[2] = -this.scratch[2];
        } else if (j == 3) {
            this.vertexA.position[0] = -this.scratch[2];
            this.vertexA.position[2] = this.scratch[0];
        }
        this.scratch[0] = this.vertexB.position[0];
        this.scratch[2] = this.vertexB.position[2];
        if (j == 1) {
            this.vertexB.position[0] = this.scratch[2];
            this.vertexB.position[2] = -this.scratch[0];
        } else if (j == 2) {
            this.vertexB.position[0] = -this.scratch[0];
            this.vertexB.position[2] = -this.scratch[2];
        } else if (j == 3) {
            this.vertexB.position[0] = -this.scratch[2];
            this.vertexB.position[2] = this.scratch[0];
        }
        this.scratch[0] = this.vertexC.position[0];
        this.scratch[2] = this.vertexC.position[2];
        if (j == 1) {
            this.vertexC.position[0] = this.scratch[2];
            this.vertexC.position[2] = -this.scratch[0];
        } else if (j == 2) {
            this.vertexC.position[0] = -this.scratch[0];
            this.vertexC.position[2] = -this.scratch[2];
        } else if (j == 3) {
            this.vertexC.position[0] = -this.scratch[2];
            this.vertexC.position[2] = this.scratch[0];
        }
    }
}
