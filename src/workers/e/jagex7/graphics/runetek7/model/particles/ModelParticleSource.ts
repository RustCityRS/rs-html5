import type { Packet } from '../../../../bytepacking/Packet';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 822 obf: e.elc
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 822 obf: e._bcv
        field_7748: number | undefined;
        // 822 obf: e._ntt
        field_7764: Float32Array;
    };
    readonly #field_4: {
        // 822 obf: e._bcv
        field_7748: number | undefined;
        // 822 obf: e._ntt
        field_7764: Float32Array;
    };
    readonly #field_5: {
        // 822 obf: e._bcv
        field_7748: number | undefined;
        // 822 obf: e._ntt
        field_7764: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 822 obf: e.elc.<init>
    constructor(arg0: {
        // 822 obf: e._ntr
        emitterId?: number;
        // 822 obf: e._bpd
        vertexA?: unknown;
        // 822 obf: e._bpf
        vertexB?: unknown;
        // 822 obf: e._bph
        vertexC?: unknown;
        // 822 obf: e._gal
        batchGroupId?: number;
        // 822 obf: e._dax
        serialisedPacket?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('1672 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_7764: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7748: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_7764: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7748: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_7764: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7748: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_7748 === -1) {
                    this.#field_3.field_7748 = undefined;
                }
                if (this.#field_4.field_7748 === -1) {
                    this.#field_4.field_7748 = undefined;
                }
                if (this.#field_5.field_7748 === -1) {
                    this.#field_5.field_7748 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 822 obf: e._bcv
                field_7748: number | undefined;
                // 822 obf: e._ntt
                field_7764: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 822 obf: e._bcv
                field_7748: number | undefined;
                // 822 obf: e._ntt
                field_7764: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 822 obf: e._bcv
                field_7748: number | undefined;
                // 822 obf: e._ntt
                field_7764: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 822 obf: e.elc._drs
    method_5994(): number {
        return this.#field_2;
    }

    // 822 obf: e.elc._dru
    method_5995(): { field_7748: number | undefined; field_7764: Float32Array } {
        return this.#field_3;
    }

    // 822 obf: e.elc._drw
    method_5996(): { field_7748: number | undefined; field_7764: Float32Array } {
        return this.#field_4;
    }

    // 822 obf: e.elc._drx
    method_5997(): { field_7748: number | undefined; field_7764: Float32Array } {
        return this.#field_5;
    }

    // 822 obf: e.elc._dry
    method_5998(): number | undefined {
        return this.#field_6;
    }

    // 822 obf: e.elc._rv
    serialize(): {
        emitterId: number;
        vertexA: { field_7764: Float32Array; field_7748: number | undefined };
        vertexB: { field_7764: Float32Array; field_7748: number | undefined };
        vertexC: { field_7764: Float32Array; field_7748: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_7764: new Float32Array(this.#field_3.field_7764.buffer.slice(0)),
                field_7748: this.#field_3.field_7748 === undefined ? -1 : this.#field_3.field_7748
            },
            vertexB: {
                field_7764: new Float32Array(this.#field_4.field_7764.buffer.slice(0)),
                field_7748: this.#field_4.field_7748 === undefined ? -1 : this.#field_4.field_7748
            },
            vertexC: {
                field_7764: new Float32Array(this.#field_5.field_7764.buffer.slice(0)),
                field_7748: this.#field_5.field_7748 === undefined ? -1 : this.#field_5.field_7748
            },
            batchGroupId: this.#field_6
        };
    }

    // 822 obf: e.elc._dsf
    serializeToPacket(arg0: {
        // 822 obf: e._lhi
        p2(arg0: number | undefined): void;

        // 822 obf: e._lpb
        pFloat(arg0: number): void;

        // 822 obf: e._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_7764[0]);
        arg0.pFloat(this.#field_3.field_7764[1]);
        arg0.pFloat(this.#field_3.field_7764[2]);
        arg0.p2(this.#field_3.field_7748 === undefined ? -1 : this.#field_3.field_7748);
        arg0.pFloat(this.#field_4.field_7764[0]);
        arg0.pFloat(this.#field_4.field_7764[1]);
        arg0.pFloat(this.#field_4.field_7764[2]);
        arg0.p2(this.#field_4.field_7748 === undefined ? -1 : this.#field_4.field_7748);
        arg0.pFloat(this.#field_5.field_7764[0]);
        arg0.pFloat(this.#field_5.field_7764[1]);
        arg0.pFloat(this.#field_5.field_7764[2]);
        arg0.p2(this.#field_5.field_7748 === undefined ? -1 : this.#field_5.field_7748);
        arg0.p4(this.#field_6);
    }

    // 822 obf: e.elc.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_7764);
        mat4_.multiplyVec3(arg0, this.#field_4.field_7764);
        mat4_.multiplyVec3(arg0, this.#field_5.field_7764);
    }

    // 822 obf: e.elc.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_7764, arg0);
        vec3.add(this.#field_4.field_7764, arg0);
        vec3.add(this.#field_5.field_7764, arg0);
    }

    // 822 obf: e.elc.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_7764);
        quat4.multiplyVec3(arg0, this.#field_4.field_7764);
        quat4.multiplyVec3(arg0, this.#field_5.field_7764);
    }

    // 822 obf: e.elc._gbm
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_7764[0];
        this.#field_1[2] = this.#field_3.field_7764[2];
        if (arg0 == 1) {
            this.#field_3.field_7764[0] = this.#field_1[2];
            this.#field_3.field_7764[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_7764[0] = -this.#field_1[0];
            this.#field_3.field_7764[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_7764[0] = -this.#field_1[2];
            this.#field_3.field_7764[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_7764[0];
        this.#field_1[2] = this.#field_4.field_7764[2];
        if (arg0 == 1) {
            this.#field_4.field_7764[0] = this.#field_1[2];
            this.#field_4.field_7764[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_7764[0] = -this.#field_1[0];
            this.#field_4.field_7764[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_7764[0] = -this.#field_1[2];
            this.#field_4.field_7764[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_7764[0];
        this.#field_1[2] = this.#field_5.field_7764[2];
        if (arg0 == 1) {
            this.#field_5.field_7764[0] = this.#field_1[2];
            this.#field_5.field_7764[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_7764[0] = -this.#field_1[0];
            this.#field_5.field_7764[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_7764[0] = -this.#field_1[2];
            this.#field_5.field_7764[2] = this.#field_1[0];
        }
    }
}
