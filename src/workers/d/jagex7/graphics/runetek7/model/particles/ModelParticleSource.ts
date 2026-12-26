import type { Packet } from '../../../../bytepacking/Packet';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 831 obf: d.elc
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 831 obf: d._bdf
        field_7792: number | undefined;
        // 831 obf: d._nzg
        field_7808: Float32Array;
    };
    readonly #field_4: {
        // 831 obf: d._bdf
        field_7792: number | undefined;
        // 831 obf: d._nzg
        field_7808: Float32Array;
    };
    readonly #field_5: {
        // 831 obf: d._bdf
        field_7792: number | undefined;
        // 831 obf: d._nzg
        field_7808: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 831 obf: d.elc.<init>
    constructor(arg0: {
        // 831 obf: d._nzf
        emitterId?: number;
        // 831 obf: d._bqf
        vertexA?: unknown;
        // 831 obf: d._bqg
        vertexB?: unknown;
        // 831 obf: d._bqi
        vertexC?: unknown;
        // 831 obf: d._gbl
        batchGroupId?: number;
        // 831 obf: d._dax
        serialisedPacket?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('1672 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_7808: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7792: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_7808: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7792: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_7808: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7792: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_7792 === -1) {
                    this.#field_3.field_7792 = undefined;
                }
                if (this.#field_4.field_7792 === -1) {
                    this.#field_4.field_7792 = undefined;
                }
                if (this.#field_5.field_7792 === -1) {
                    this.#field_5.field_7792 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 831 obf: d._bdf
                field_7792: number | undefined;
                // 831 obf: d._nzg
                field_7808: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 831 obf: d._bdf
                field_7792: number | undefined;
                // 831 obf: d._nzg
                field_7808: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 831 obf: d._bdf
                field_7792: number | undefined;
                // 831 obf: d._nzg
                field_7808: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 831 obf: d.elc._drs
    method_5969(): number {
        return this.#field_2;
    }

    // 831 obf: d.elc._dru
    method_5970(): { field_7792: number | undefined; field_7808: Float32Array } {
        return this.#field_3;
    }

    // 831 obf: d.elc._drw
    method_5971(): { field_7792: number | undefined; field_7808: Float32Array } {
        return this.#field_4;
    }

    // 831 obf: d.elc._drx
    method_5972(): { field_7792: number | undefined; field_7808: Float32Array } {
        return this.#field_5;
    }

    // 831 obf: d.elc._dry
    method_5973(): number | undefined {
        return this.#field_6;
    }

    // 831 obf: d.elc._rv
    serialize(): {
        emitterId: number;
        vertexA: { field_7808: Float32Array; field_7792: number | undefined };
        vertexB: { field_7808: Float32Array; field_7792: number | undefined };
        vertexC: { field_7808: Float32Array; field_7792: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_7808: new Float32Array(this.#field_3.field_7808.buffer.slice(0)),
                field_7792: this.#field_3.field_7792 === undefined ? -1 : this.#field_3.field_7792
            },
            vertexB: {
                field_7808: new Float32Array(this.#field_4.field_7808.buffer.slice(0)),
                field_7792: this.#field_4.field_7792 === undefined ? -1 : this.#field_4.field_7792
            },
            vertexC: {
                field_7808: new Float32Array(this.#field_5.field_7808.buffer.slice(0)),
                field_7792: this.#field_5.field_7792 === undefined ? -1 : this.#field_5.field_7792
            },
            batchGroupId: this.#field_6
        };
    }

    // 831 obf: d.elc._dsf
    serializeToPacket(arg0: {
        // 831 obf: d._lhi
        p2(arg0: number | undefined): void;

        // 831 obf: d._lpb
        pFloat(arg0: number): void;

        // 831 obf: d._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_7808[0]);
        arg0.pFloat(this.#field_3.field_7808[1]);
        arg0.pFloat(this.#field_3.field_7808[2]);
        arg0.p2(this.#field_3.field_7792 === undefined ? -1 : this.#field_3.field_7792);
        arg0.pFloat(this.#field_4.field_7808[0]);
        arg0.pFloat(this.#field_4.field_7808[1]);
        arg0.pFloat(this.#field_4.field_7808[2]);
        arg0.p2(this.#field_4.field_7792 === undefined ? -1 : this.#field_4.field_7792);
        arg0.pFloat(this.#field_5.field_7808[0]);
        arg0.pFloat(this.#field_5.field_7808[1]);
        arg0.pFloat(this.#field_5.field_7808[2]);
        arg0.p2(this.#field_5.field_7792 === undefined ? -1 : this.#field_5.field_7792);
        arg0.p4(this.#field_6);
    }

    // 831 obf: d.elc.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_7808);
        mat4_.multiplyVec3(arg0, this.#field_4.field_7808);
        mat4_.multiplyVec3(arg0, this.#field_5.field_7808);
    }

    // 831 obf: d.elc.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_7808, arg0);
        vec3.add(this.#field_4.field_7808, arg0);
        vec3.add(this.#field_5.field_7808, arg0);
    }

    // 831 obf: d.elc.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_7808);
        quat4.multiplyVec3(arg0, this.#field_4.field_7808);
        quat4.multiplyVec3(arg0, this.#field_5.field_7808);
    }

    // 831 obf: d.elc._gci
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_7808[0];
        this.#field_1[2] = this.#field_3.field_7808[2];
        if (arg0 == 1) {
            this.#field_3.field_7808[0] = this.#field_1[2];
            this.#field_3.field_7808[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_7808[0] = -this.#field_1[0];
            this.#field_3.field_7808[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_7808[0] = -this.#field_1[2];
            this.#field_3.field_7808[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_7808[0];
        this.#field_1[2] = this.#field_4.field_7808[2];
        if (arg0 == 1) {
            this.#field_4.field_7808[0] = this.#field_1[2];
            this.#field_4.field_7808[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_7808[0] = -this.#field_1[0];
            this.#field_4.field_7808[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_7808[0] = -this.#field_1[2];
            this.#field_4.field_7808[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_7808[0];
        this.#field_1[2] = this.#field_5.field_7808[2];
        if (arg0 == 1) {
            this.#field_5.field_7808[0] = this.#field_1[2];
            this.#field_5.field_7808[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_7808[0] = -this.#field_1[0];
            this.#field_5.field_7808[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_7808[0] = -this.#field_1[2];
            this.#field_5.field_7808[2] = this.#field_1[0];
        }
    }
}
