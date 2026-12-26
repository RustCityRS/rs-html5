import type { Packet } from '../../../../bytepacking/Packet';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 858 obf: bootstrap.xn
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 858 obf: bootstrap._bcq
        field_370: number | undefined;
        // 858 obf: bootstrap._nyi
        field_453: Float32Array;
    };
    readonly #field_4: {
        // 858 obf: bootstrap._bcq
        field_370: number | undefined;
        // 858 obf: bootstrap._nyi
        field_453: Float32Array;
    };
    readonly #field_5: {
        // 858 obf: bootstrap._bcq
        field_370: number | undefined;
        // 858 obf: bootstrap._nyi
        field_453: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 858 obf: bootstrap.xn.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._nyg
        emitterId?: number;
        // 858 obf: bootstrap._bpw
        vertexA?: unknown;
        // 858 obf: bootstrap._bpy
        vertexB?: unknown;
        // 858 obf: bootstrap._bqa
        vertexC?: unknown;
        // 858 obf: bootstrap._fyh
        batchGroupId?: number;
        // 858 obf: bootstrap._nsb
        serialisedPacket?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('1492 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_453: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_370: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_453: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_370: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_453: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_370: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_370 === -1) {
                    this.#field_3.field_370 = undefined;
                }
                if (this.#field_4.field_370 === -1) {
                    this.#field_4.field_370 = undefined;
                }
                if (this.#field_5.field_370 === -1) {
                    this.#field_5.field_370 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 858 obf: bootstrap._bcq
                field_370: number | undefined;
                // 858 obf: bootstrap._nyi
                field_453: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 858 obf: bootstrap._bcq
                field_370: number | undefined;
                // 858 obf: bootstrap._nyi
                field_453: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 858 obf: bootstrap._bcq
                field_370: number | undefined;
                // 858 obf: bootstrap._nyi
                field_453: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 858 obf: bootstrap.xn._nxy
    method_351(): number {
        return this.#field_2;
    }

    // 858 obf: bootstrap.xn._nya
    method_352(): { field_370: number | undefined; field_453: Float32Array } {
        return this.#field_3;
    }

    // 858 obf: bootstrap.xn._nyb
    method_353(): { field_370: number | undefined; field_453: Float32Array } {
        return this.#field_4;
    }

    // 858 obf: bootstrap.xn._nyd
    method_354(): { field_370: number | undefined; field_453: Float32Array } {
        return this.#field_5;
    }

    // 858 obf: bootstrap.xn._nye
    method_355(): number | undefined {
        return this.#field_6;
    }

    // 858 obf: bootstrap.xn._bdb
    serialize(): {
        emitterId: number;
        vertexA: { field_453: Float32Array; field_370: number | undefined };
        vertexB: { field_453: Float32Array; field_370: number | undefined };
        vertexC: { field_453: Float32Array; field_370: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_453: new Float32Array(this.#field_3.field_453.buffer.slice(0)),
                field_370: this.#field_3.field_370 === undefined ? -1 : this.#field_3.field_370
            },
            vertexB: {
                field_453: new Float32Array(this.#field_4.field_453.buffer.slice(0)),
                field_370: this.#field_4.field_370 === undefined ? -1 : this.#field_4.field_370
            },
            vertexC: {
                field_453: new Float32Array(this.#field_5.field_453.buffer.slice(0)),
                field_370: this.#field_5.field_370 === undefined ? -1 : this.#field_5.field_370
            },
            batchGroupId: this.#field_6
        };
    }

    // 858 obf: bootstrap.xn._fyr
    serializeToPacket(arg0: {
        // 858 obf: bootstrap._ggs
        p2(arg0: number | undefined): void;

        // 858 obf: bootstrap._jdu
        pFloat(arg0: number): void;

        // 858 obf: bootstrap._jdn
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_453[0]);
        arg0.pFloat(this.#field_3.field_453[1]);
        arg0.pFloat(this.#field_3.field_453[2]);
        arg0.p2(this.#field_3.field_370 === undefined ? -1 : this.#field_3.field_370);
        arg0.pFloat(this.#field_4.field_453[0]);
        arg0.pFloat(this.#field_4.field_453[1]);
        arg0.pFloat(this.#field_4.field_453[2]);
        arg0.p2(this.#field_4.field_370 === undefined ? -1 : this.#field_4.field_370);
        arg0.pFloat(this.#field_5.field_453[0]);
        arg0.pFloat(this.#field_5.field_453[1]);
        arg0.pFloat(this.#field_5.field_453[2]);
        arg0.p2(this.#field_5.field_370 === undefined ? -1 : this.#field_5.field_370);
        arg0.p4(this.#field_6);
    }

    // 858 obf: bootstrap.xn.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4.multiplyVec3(arg0, this.#field_3.field_453);
        mat4.multiplyVec3(arg0, this.#field_4.field_453);
        mat4.multiplyVec3(arg0, this.#field_5.field_453);
    }

    // 858 obf: bootstrap.xn.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_453, arg0);
        vec3.add(this.#field_4.field_453, arg0);
        vec3.add(this.#field_5.field_453, arg0);
    }

    // 858 obf: bootstrap.xn.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_453);
        quat4.multiplyVec3(arg0, this.#field_4.field_453);
        quat4.multiplyVec3(arg0, this.#field_5.field_453);
    }

    // 858 obf: bootstrap.xn._fzg
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_453[0];
        this.#field_1[2] = this.#field_3.field_453[2];
        if (arg0 == 1) {
            this.#field_3.field_453[0] = this.#field_1[2];
            this.#field_3.field_453[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_453[0] = -this.#field_1[0];
            this.#field_3.field_453[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_453[0] = -this.#field_1[2];
            this.#field_3.field_453[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_453[0];
        this.#field_1[2] = this.#field_4.field_453[2];
        if (arg0 == 1) {
            this.#field_4.field_453[0] = this.#field_1[2];
            this.#field_4.field_453[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_453[0] = -this.#field_1[0];
            this.#field_4.field_453[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_453[0] = -this.#field_1[2];
            this.#field_4.field_453[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_453[0];
        this.#field_1[2] = this.#field_5.field_453[2];
        if (arg0 == 1) {
            this.#field_5.field_453[0] = this.#field_1[2];
            this.#field_5.field_453[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_453[0] = -this.#field_1[0];
            this.#field_5.field_453[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_453[0] = -this.#field_1[2];
            this.#field_5.field_453[2] = this.#field_1[0];
        }
    }
}
