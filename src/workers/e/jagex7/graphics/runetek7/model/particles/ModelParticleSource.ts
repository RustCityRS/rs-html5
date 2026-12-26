import type { Packet } from '../../../../bytepacking/Packet';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 789 obf: e.elc
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 789 obf: e._bbz
        field_7524: number | undefined;
        // 789 obf: e._nma
        field_7540: Float32Array;
    };
    readonly #field_4: {
        // 789 obf: e._bbz
        field_7524: number | undefined;
        // 789 obf: e._nma
        field_7540: Float32Array;
    };
    readonly #field_5: {
        // 789 obf: e._bbz
        field_7524: number | undefined;
        // 789 obf: e._nma
        field_7540: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 789 obf: e.elc.<init>
    constructor(arg0: {
        // 789 obf: e._nlz
        emitterId?: number;
        // 789 obf: e._bpb
        vertexA?: unknown;
        // 789 obf: e._bpd
        vertexB?: unknown;
        // 789 obf: e._bpf
        vertexC?: unknown;
        // 789 obf: e._fxr
        batchGroupId?: number;
        // 789 obf: e._dax
        serialisedPacket?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('1672 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_7540: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7524: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_7540: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7524: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_7540: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7524: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_7524 === -1) {
                    this.#field_3.field_7524 = undefined;
                }
                if (this.#field_4.field_7524 === -1) {
                    this.#field_4.field_7524 = undefined;
                }
                if (this.#field_5.field_7524 === -1) {
                    this.#field_5.field_7524 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 789 obf: e._bbz
                field_7524: number | undefined;
                // 789 obf: e._nma
                field_7540: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 789 obf: e._bbz
                field_7524: number | undefined;
                // 789 obf: e._nma
                field_7540: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 789 obf: e._bbz
                field_7524: number | undefined;
                // 789 obf: e._nma
                field_7540: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 789 obf: e.elc._drs
    method_5840(): number {
        return this.#field_2;
    }

    // 789 obf: e.elc._dru
    method_5841(): { field_7524: number | undefined; field_7540: Float32Array } {
        return this.#field_3;
    }

    // 789 obf: e.elc._drw
    method_5842(): { field_7524: number | undefined; field_7540: Float32Array } {
        return this.#field_4;
    }

    // 789 obf: e.elc._drx
    method_5843(): { field_7524: number | undefined; field_7540: Float32Array } {
        return this.#field_5;
    }

    // 789 obf: e.elc._dry
    method_5844(): number | undefined {
        return this.#field_6;
    }

    // 789 obf: e.elc._rv
    serialize(): {
        emitterId: number;
        vertexA: { field_7540: Float32Array; field_7524: number | undefined };
        vertexB: { field_7540: Float32Array; field_7524: number | undefined };
        vertexC: { field_7540: Float32Array; field_7524: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_7540: new Float32Array(this.#field_3.field_7540.buffer.slice(0)),
                field_7524: this.#field_3.field_7524 === undefined ? -1 : this.#field_3.field_7524
            },
            vertexB: {
                field_7540: new Float32Array(this.#field_4.field_7540.buffer.slice(0)),
                field_7524: this.#field_4.field_7524 === undefined ? -1 : this.#field_4.field_7524
            },
            vertexC: {
                field_7540: new Float32Array(this.#field_5.field_7540.buffer.slice(0)),
                field_7524: this.#field_5.field_7524 === undefined ? -1 : this.#field_5.field_7524
            },
            batchGroupId: this.#field_6
        };
    }

    // 789 obf: e.elc._dsf
    serializeToPacket(arg0: {
        // 789 obf: e._lhi
        p2(arg0: number | undefined): void;

        // 789 obf: e._lpb
        pFloat(arg0: number): void;

        // 789 obf: e._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_7540[0]);
        arg0.pFloat(this.#field_3.field_7540[1]);
        arg0.pFloat(this.#field_3.field_7540[2]);
        arg0.p2(this.#field_3.field_7524 === undefined ? -1 : this.#field_3.field_7524);
        arg0.pFloat(this.#field_4.field_7540[0]);
        arg0.pFloat(this.#field_4.field_7540[1]);
        arg0.pFloat(this.#field_4.field_7540[2]);
        arg0.p2(this.#field_4.field_7524 === undefined ? -1 : this.#field_4.field_7524);
        arg0.pFloat(this.#field_5.field_7540[0]);
        arg0.pFloat(this.#field_5.field_7540[1]);
        arg0.pFloat(this.#field_5.field_7540[2]);
        arg0.p2(this.#field_5.field_7524 === undefined ? -1 : this.#field_5.field_7524);
        arg0.p4(this.#field_6);
    }

    // 789 obf: e.elc.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_7540);
        mat4_.multiplyVec3(arg0, this.#field_4.field_7540);
        mat4_.multiplyVec3(arg0, this.#field_5.field_7540);
    }

    // 789 obf: e.elc.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_7540, arg0);
        vec3.add(this.#field_4.field_7540, arg0);
        vec3.add(this.#field_5.field_7540, arg0);
    }

    // 789 obf: e.elc.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_7540);
        quat4.multiplyVec3(arg0, this.#field_4.field_7540);
        quat4.multiplyVec3(arg0, this.#field_5.field_7540);
    }

    // 789 obf: e.elc._fyt
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_7540[0];
        this.#field_1[2] = this.#field_3.field_7540[2];
        if (arg0 == 1) {
            this.#field_3.field_7540[0] = this.#field_1[2];
            this.#field_3.field_7540[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_7540[0] = -this.#field_1[0];
            this.#field_3.field_7540[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_7540[0] = -this.#field_1[2];
            this.#field_3.field_7540[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_7540[0];
        this.#field_1[2] = this.#field_4.field_7540[2];
        if (arg0 == 1) {
            this.#field_4.field_7540[0] = this.#field_1[2];
            this.#field_4.field_7540[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_7540[0] = -this.#field_1[0];
            this.#field_4.field_7540[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_7540[0] = -this.#field_1[2];
            this.#field_4.field_7540[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_7540[0];
        this.#field_1[2] = this.#field_5.field_7540[2];
        if (arg0 == 1) {
            this.#field_5.field_7540[0] = this.#field_1[2];
            this.#field_5.field_7540[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_7540[0] = -this.#field_1[0];
            this.#field_5.field_7540[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_7540[0] = -this.#field_1[2];
            this.#field_5.field_7540[2] = this.#field_1[0];
        }
    }
}
