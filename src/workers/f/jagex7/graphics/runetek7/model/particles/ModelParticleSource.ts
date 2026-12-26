import type { Packet } from '../../../../bytepacking/Packet';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 854 obf: f.elc
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 854 obf: f._bco
        field_7728: number | undefined;
        // 854 obf: f._nyi
        field_7744: Float32Array;
    };
    readonly #field_4: {
        // 854 obf: f._bco
        field_7728: number | undefined;
        // 854 obf: f._nyi
        field_7744: Float32Array;
    };
    readonly #field_5: {
        // 854 obf: f._bco
        field_7728: number | undefined;
        // 854 obf: f._nyi
        field_7744: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 854 obf: f.elc.<init>
    constructor(arg0: {
        // 854 obf: f._nyg
        emitterId?: number;
        // 854 obf: f._bpk
        vertexA?: unknown;
        // 854 obf: f._bpl
        vertexB?: unknown;
        // 854 obf: f._bpn
        vertexC?: unknown;
        // 854 obf: f._fyy
        batchGroupId?: number;
        // 854 obf: f._dax
        serialisedPacket?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('1672 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_7744: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7728: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_7744: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7728: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_7744: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7728: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_7728 === -1) {
                    this.#field_3.field_7728 = undefined;
                }
                if (this.#field_4.field_7728 === -1) {
                    this.#field_4.field_7728 = undefined;
                }
                if (this.#field_5.field_7728 === -1) {
                    this.#field_5.field_7728 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 854 obf: f._bco
                field_7728: number | undefined;
                // 854 obf: f._nyi
                field_7744: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 854 obf: f._bco
                field_7728: number | undefined;
                // 854 obf: f._nyi
                field_7744: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 854 obf: f._bco
                field_7728: number | undefined;
                // 854 obf: f._nyi
                field_7744: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 854 obf: f.elc._drs
    method_5976(): number {
        return this.#field_2;
    }

    // 854 obf: f.elc._dru
    method_5977(): { field_7728: number | undefined; field_7744: Float32Array } {
        return this.#field_3;
    }

    // 854 obf: f.elc._drw
    method_5978(): { field_7728: number | undefined; field_7744: Float32Array } {
        return this.#field_4;
    }

    // 854 obf: f.elc._drx
    method_5979(): { field_7728: number | undefined; field_7744: Float32Array } {
        return this.#field_5;
    }

    // 854 obf: f.elc._dry
    method_5980(): number | undefined {
        return this.#field_6;
    }

    // 854 obf: f.elc._rv
    serialize(): {
        emitterId: number;
        vertexA: { field_7744: Float32Array; field_7728: number | undefined };
        vertexB: { field_7744: Float32Array; field_7728: number | undefined };
        vertexC: { field_7744: Float32Array; field_7728: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_7744: new Float32Array(this.#field_3.field_7744.buffer.slice(0)),
                field_7728: this.#field_3.field_7728 === undefined ? -1 : this.#field_3.field_7728
            },
            vertexB: {
                field_7744: new Float32Array(this.#field_4.field_7744.buffer.slice(0)),
                field_7728: this.#field_4.field_7728 === undefined ? -1 : this.#field_4.field_7728
            },
            vertexC: {
                field_7744: new Float32Array(this.#field_5.field_7744.buffer.slice(0)),
                field_7728: this.#field_5.field_7728 === undefined ? -1 : this.#field_5.field_7728
            },
            batchGroupId: this.#field_6
        };
    }

    // 854 obf: f.elc._dsf
    serializeToPacket(arg0: {
        // 854 obf: f._lhi
        p2(arg0: number | undefined): void;

        // 854 obf: f._lpb
        pFloat(arg0: number): void;

        // 854 obf: f._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_7744[0]);
        arg0.pFloat(this.#field_3.field_7744[1]);
        arg0.pFloat(this.#field_3.field_7744[2]);
        arg0.p2(this.#field_3.field_7728 === undefined ? -1 : this.#field_3.field_7728);
        arg0.pFloat(this.#field_4.field_7744[0]);
        arg0.pFloat(this.#field_4.field_7744[1]);
        arg0.pFloat(this.#field_4.field_7744[2]);
        arg0.p2(this.#field_4.field_7728 === undefined ? -1 : this.#field_4.field_7728);
        arg0.pFloat(this.#field_5.field_7744[0]);
        arg0.pFloat(this.#field_5.field_7744[1]);
        arg0.pFloat(this.#field_5.field_7744[2]);
        arg0.p2(this.#field_5.field_7728 === undefined ? -1 : this.#field_5.field_7728);
        arg0.p4(this.#field_6);
    }

    // 854 obf: f.elc.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_7744);
        mat4_.multiplyVec3(arg0, this.#field_4.field_7744);
        mat4_.multiplyVec3(arg0, this.#field_5.field_7744);
    }

    // 854 obf: f.elc.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_7744, arg0);
        vec3.add(this.#field_4.field_7744, arg0);
        vec3.add(this.#field_5.field_7744, arg0);
    }

    // 854 obf: f.elc.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_7744);
        quat4.multiplyVec3(arg0, this.#field_4.field_7744);
        quat4.multiplyVec3(arg0, this.#field_5.field_7744);
    }

    // 854 obf: f.elc._fzz
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_7744[0];
        this.#field_1[2] = this.#field_3.field_7744[2];
        if (arg0 == 1) {
            this.#field_3.field_7744[0] = this.#field_1[2];
            this.#field_3.field_7744[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_7744[0] = -this.#field_1[0];
            this.#field_3.field_7744[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_7744[0] = -this.#field_1[2];
            this.#field_3.field_7744[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_7744[0];
        this.#field_1[2] = this.#field_4.field_7744[2];
        if (arg0 == 1) {
            this.#field_4.field_7744[0] = this.#field_1[2];
            this.#field_4.field_7744[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_7744[0] = -this.#field_1[0];
            this.#field_4.field_7744[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_7744[0] = -this.#field_1[2];
            this.#field_4.field_7744[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_7744[0];
        this.#field_1[2] = this.#field_5.field_7744[2];
        if (arg0 == 1) {
            this.#field_5.field_7744[0] = this.#field_1[2];
            this.#field_5.field_7744[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_7744[0] = -this.#field_1[0];
            this.#field_5.field_7744[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_7744[0] = -this.#field_1[2];
            this.#field_5.field_7744[2] = this.#field_1[0];
        }
    }
}
