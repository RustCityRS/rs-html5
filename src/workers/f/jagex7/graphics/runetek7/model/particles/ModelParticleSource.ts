import type { Packet } from '../../../../bytepacking/Packet';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 858 obf: f.elc
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 858 obf: f._bif
        field_6004: number | undefined;
        // 858 obf: f._dsd
        field_6020: Float32Array;
    };
    readonly #field_4: {
        // 858 obf: f._bif
        field_6004: number | undefined;
        // 858 obf: f._dsd
        field_6020: Float32Array;
    };
    readonly #field_5: {
        // 858 obf: f._bif
        field_6004: number | undefined;
        // 858 obf: f._dsd
        field_6020: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 858 obf: f.elc.<init>
    constructor(arg0: {
        // 858 obf: f._drz
        emitterId?: number;
        // 858 obf: f._cbl
        vertexA?: unknown;
        // 858 obf: f._cbm
        vertexB?: unknown;
        // 858 obf: f._cbn
        vertexC?: unknown;
        // 858 obf: f._dsb
        batchGroupId?: number;
        // 858 obf: f._dax
        serialisedPacket?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('1672 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_6020: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_6004: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_6020: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_6004: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_6020: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_6004: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_6004 === -1) {
                    this.#field_3.field_6004 = undefined;
                }
                if (this.#field_4.field_6004 === -1) {
                    this.#field_4.field_6004 = undefined;
                }
                if (this.#field_5.field_6004 === -1) {
                    this.#field_5.field_6004 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 858 obf: f._bif
                field_6004: number | undefined;
                // 858 obf: f._dsd
                field_6020: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 858 obf: f._bif
                field_6004: number | undefined;
                // 858 obf: f._dsd
                field_6020: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 858 obf: f._bif
                field_6004: number | undefined;
                // 858 obf: f._dsd
                field_6020: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 858 obf: f.elc._drs
    method_4793(): number {
        return this.#field_2;
    }

    // 858 obf: f.elc._dru
    method_4794(): { field_6004: number | undefined; field_6020: Float32Array } {
        return this.#field_3;
    }

    // 858 obf: f.elc._drw
    method_4795(): { field_6004: number | undefined; field_6020: Float32Array } {
        return this.#field_4;
    }

    // 858 obf: f.elc._drx
    method_4796(): { field_6004: number | undefined; field_6020: Float32Array } {
        return this.#field_5;
    }

    // 858 obf: f.elc._dry
    method_4797(): number | undefined {
        return this.#field_6;
    }

    // 858 obf: f.elc._rv
    serialize(): {
        emitterId: number;
        vertexA: { field_6020: Float32Array; field_6004: number | undefined };
        vertexB: { field_6020: Float32Array; field_6004: number | undefined };
        vertexC: { field_6020: Float32Array; field_6004: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_6020: new Float32Array(this.#field_3.field_6020.buffer.slice(0)),
                field_6004: this.#field_3.field_6004 === undefined ? -1 : this.#field_3.field_6004
            },
            vertexB: {
                field_6020: new Float32Array(this.#field_4.field_6020.buffer.slice(0)),
                field_6004: this.#field_4.field_6004 === undefined ? -1 : this.#field_4.field_6004
            },
            vertexC: {
                field_6020: new Float32Array(this.#field_5.field_6020.buffer.slice(0)),
                field_6004: this.#field_5.field_6004 === undefined ? -1 : this.#field_5.field_6004
            },
            batchGroupId: this.#field_6
        };
    }

    // 858 obf: f.elc._dsf
    serializeToPacket(arg0: {
        // 858 obf: f._lhi
        p2(arg0: number | undefined): void;

        // 858 obf: f._lpb
        pFloat(arg0: number): void;

        // 858 obf: f._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_6020[0]);
        arg0.pFloat(this.#field_3.field_6020[1]);
        arg0.pFloat(this.#field_3.field_6020[2]);
        arg0.p2(this.#field_3.field_6004 === undefined ? -1 : this.#field_3.field_6004);
        arg0.pFloat(this.#field_4.field_6020[0]);
        arg0.pFloat(this.#field_4.field_6020[1]);
        arg0.pFloat(this.#field_4.field_6020[2]);
        arg0.p2(this.#field_4.field_6004 === undefined ? -1 : this.#field_4.field_6004);
        arg0.pFloat(this.#field_5.field_6020[0]);
        arg0.pFloat(this.#field_5.field_6020[1]);
        arg0.pFloat(this.#field_5.field_6020[2]);
        arg0.p2(this.#field_5.field_6004 === undefined ? -1 : this.#field_5.field_6004);
        arg0.p4(this.#field_6);
    }

    // 858 obf: f.elc.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_6020);
        mat4_.multiplyVec3(arg0, this.#field_4.field_6020);
        mat4_.multiplyVec3(arg0, this.#field_5.field_6020);
    }

    // 858 obf: f.elc.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_6020, arg0);
        vec3.add(this.#field_4.field_6020, arg0);
        vec3.add(this.#field_5.field_6020, arg0);
    }

    // 858 obf: f.elc.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_6020);
        quat4.multiplyVec3(arg0, this.#field_4.field_6020);
        quat4.multiplyVec3(arg0, this.#field_5.field_6020);
    }

    // 858 obf: f.elc._dsg
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_6020[0];
        this.#field_1[2] = this.#field_3.field_6020[2];
        if (arg0 == 1) {
            this.#field_3.field_6020[0] = this.#field_1[2];
            this.#field_3.field_6020[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_6020[0] = -this.#field_1[0];
            this.#field_3.field_6020[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_6020[0] = -this.#field_1[2];
            this.#field_3.field_6020[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_6020[0];
        this.#field_1[2] = this.#field_4.field_6020[2];
        if (arg0 == 1) {
            this.#field_4.field_6020[0] = this.#field_1[2];
            this.#field_4.field_6020[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_6020[0] = -this.#field_1[0];
            this.#field_4.field_6020[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_6020[0] = -this.#field_1[2];
            this.#field_4.field_6020[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_6020[0];
        this.#field_1[2] = this.#field_5.field_6020[2];
        if (arg0 == 1) {
            this.#field_5.field_6020[0] = this.#field_1[2];
            this.#field_5.field_6020[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_6020[0] = -this.#field_1[0];
            this.#field_5.field_6020[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_6020[0] = -this.#field_1[2];
            this.#field_5.field_6020[2] = this.#field_1[0];
        }
    }
}
