import type { Packet } from '../../../../bytepacking/Packet';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 783 obf: e.elc
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 783 obf: e._bcf
        field_7416: number | undefined;
        // 783 obf: e._ned
        field_7432: Float32Array;
    };
    readonly #field_4: {
        // 783 obf: e._bcf
        field_7416: number | undefined;
        // 783 obf: e._ned
        field_7432: Float32Array;
    };
    readonly #field_5: {
        // 783 obf: e._bcf
        field_7416: number | undefined;
        // 783 obf: e._ned
        field_7432: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 783 obf: e.elc.<init>
    constructor(arg0: {
        // 783 obf: e._neb
        emitterId?: number;
        // 783 obf: e._box
        vertexA?: unknown;
        // 783 obf: e._boy
        vertexB?: unknown;
        // 783 obf: e._boz
        vertexC?: unknown;
        // 783 obf: e._fup
        batchGroupId?: number;
        // 783 obf: e._dax
        serialisedPacket?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('1672 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_7432: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7416: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_7432: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7416: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_7432: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7416: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_7416 === -1) {
                    this.#field_3.field_7416 = undefined;
                }
                if (this.#field_4.field_7416 === -1) {
                    this.#field_4.field_7416 = undefined;
                }
                if (this.#field_5.field_7416 === -1) {
                    this.#field_5.field_7416 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 783 obf: e._bcf
                field_7416: number | undefined;
                // 783 obf: e._ned
                field_7432: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 783 obf: e._bcf
                field_7416: number | undefined;
                // 783 obf: e._ned
                field_7432: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 783 obf: e._bcf
                field_7416: number | undefined;
                // 783 obf: e._ned
                field_7432: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 783 obf: e.elc._drs
    method_5759(): number {
        return this.#field_2;
    }

    // 783 obf: e.elc._dru
    method_5760(): { field_7416: number | undefined; field_7432: Float32Array } {
        return this.#field_3;
    }

    // 783 obf: e.elc._drw
    method_5761(): { field_7416: number | undefined; field_7432: Float32Array } {
        return this.#field_4;
    }

    // 783 obf: e.elc._drx
    method_5762(): { field_7416: number | undefined; field_7432: Float32Array } {
        return this.#field_5;
    }

    // 783 obf: e.elc._dry
    method_5763(): number | undefined {
        return this.#field_6;
    }

    // 783 obf: e.elc._rv
    serialize(): {
        emitterId: number;
        vertexA: { field_7432: Float32Array; field_7416: number | undefined };
        vertexB: { field_7432: Float32Array; field_7416: number | undefined };
        vertexC: { field_7432: Float32Array; field_7416: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_7432: new Float32Array(this.#field_3.field_7432.buffer.slice(0)),
                field_7416: this.#field_3.field_7416 === undefined ? -1 : this.#field_3.field_7416
            },
            vertexB: {
                field_7432: new Float32Array(this.#field_4.field_7432.buffer.slice(0)),
                field_7416: this.#field_4.field_7416 === undefined ? -1 : this.#field_4.field_7416
            },
            vertexC: {
                field_7432: new Float32Array(this.#field_5.field_7432.buffer.slice(0)),
                field_7416: this.#field_5.field_7416 === undefined ? -1 : this.#field_5.field_7416
            },
            batchGroupId: this.#field_6
        };
    }

    // 783 obf: e.elc._dsf
    serializeToPacket(arg0: {
        // 783 obf: e._lhi
        p2(arg0: number | undefined): void;

        // 783 obf: e._lpb
        pFloat(arg0: number): void;

        // 783 obf: e._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_7432[0]);
        arg0.pFloat(this.#field_3.field_7432[1]);
        arg0.pFloat(this.#field_3.field_7432[2]);
        arg0.p2(this.#field_3.field_7416 === undefined ? -1 : this.#field_3.field_7416);
        arg0.pFloat(this.#field_4.field_7432[0]);
        arg0.pFloat(this.#field_4.field_7432[1]);
        arg0.pFloat(this.#field_4.field_7432[2]);
        arg0.p2(this.#field_4.field_7416 === undefined ? -1 : this.#field_4.field_7416);
        arg0.pFloat(this.#field_5.field_7432[0]);
        arg0.pFloat(this.#field_5.field_7432[1]);
        arg0.pFloat(this.#field_5.field_7432[2]);
        arg0.p2(this.#field_5.field_7416 === undefined ? -1 : this.#field_5.field_7416);
        arg0.p4(this.#field_6);
    }

    // 783 obf: e.elc.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_7432);
        mat4_.multiplyVec3(arg0, this.#field_4.field_7432);
        mat4_.multiplyVec3(arg0, this.#field_5.field_7432);
    }

    // 783 obf: e.elc.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_7432, arg0);
        vec3.add(this.#field_4.field_7432, arg0);
        vec3.add(this.#field_5.field_7432, arg0);
    }

    // 783 obf: e.elc.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_7432);
        quat4.multiplyVec3(arg0, this.#field_4.field_7432);
        quat4.multiplyVec3(arg0, this.#field_5.field_7432);
    }

    // 783 obf: e.elc._fvr
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_7432[0];
        this.#field_1[2] = this.#field_3.field_7432[2];
        if (arg0 == 1) {
            this.#field_3.field_7432[0] = this.#field_1[2];
            this.#field_3.field_7432[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_7432[0] = -this.#field_1[0];
            this.#field_3.field_7432[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_7432[0] = -this.#field_1[2];
            this.#field_3.field_7432[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_7432[0];
        this.#field_1[2] = this.#field_4.field_7432[2];
        if (arg0 == 1) {
            this.#field_4.field_7432[0] = this.#field_1[2];
            this.#field_4.field_7432[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_7432[0] = -this.#field_1[0];
            this.#field_4.field_7432[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_7432[0] = -this.#field_1[2];
            this.#field_4.field_7432[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_7432[0];
        this.#field_1[2] = this.#field_5.field_7432[2];
        if (arg0 == 1) {
            this.#field_5.field_7432[0] = this.#field_1[2];
            this.#field_5.field_7432[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_7432[0] = -this.#field_1[0];
            this.#field_5.field_7432[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_7432[0] = -this.#field_1[2];
            this.#field_5.field_7432[2] = this.#field_1[0];
        }
    }
}
