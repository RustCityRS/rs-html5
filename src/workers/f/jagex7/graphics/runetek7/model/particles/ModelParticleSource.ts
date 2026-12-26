import type { Packet } from '../../../../bytepacking/Packet';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 855 obf: f.elc
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 855 obf: f._bck
        field_7721: number | undefined;
        // 855 obf: f._nyp
        field_7736: Float32Array;
    };
    readonly #field_4: {
        // 855 obf: f._bck
        field_7721: number | undefined;
        // 855 obf: f._nyp
        field_7736: Float32Array;
    };
    readonly #field_5: {
        // 855 obf: f._bck
        field_7721: number | undefined;
        // 855 obf: f._nyp
        field_7736: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 855 obf: f.elc.<init>
    constructor(arg0: {
        // 855 obf: f._nyn
        emitterId?: number;
        // 855 obf: f._bpd
        vertexA?: unknown;
        // 855 obf: f._bpg
        vertexB?: unknown;
        // 855 obf: f._bph
        vertexC?: unknown;
        // 855 obf: f._fzb
        batchGroupId?: number;
        // 855 obf: f._dax
        serialisedPacket?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('1672 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_7736: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7721: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_7736: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7721: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_7736: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_7721: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_7721 === -1) {
                    this.#field_3.field_7721 = undefined;
                }
                if (this.#field_4.field_7721 === -1) {
                    this.#field_4.field_7721 = undefined;
                }
                if (this.#field_5.field_7721 === -1) {
                    this.#field_5.field_7721 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 855 obf: f._bck
                field_7721: number | undefined;
                // 855 obf: f._nyp
                field_7736: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 855 obf: f._bck
                field_7721: number | undefined;
                // 855 obf: f._nyp
                field_7736: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 855 obf: f._bck
                field_7721: number | undefined;
                // 855 obf: f._nyp
                field_7736: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 855 obf: f.elc._drs
    method_5984(): number {
        return this.#field_2;
    }

    // 855 obf: f.elc._dru
    method_5985(): { field_7721: number | undefined; field_7736: Float32Array } {
        return this.#field_3;
    }

    // 855 obf: f.elc._drw
    method_5986(): { field_7721: number | undefined; field_7736: Float32Array } {
        return this.#field_4;
    }

    // 855 obf: f.elc._drx
    method_5987(): { field_7721: number | undefined; field_7736: Float32Array } {
        return this.#field_5;
    }

    // 855 obf: f.elc._dry
    method_5988(): number | undefined {
        return this.#field_6;
    }

    // 855 obf: f.elc._rv
    serialize(): {
        emitterId: number;
        vertexA: { field_7736: Float32Array; field_7721: number | undefined };
        vertexB: { field_7736: Float32Array; field_7721: number | undefined };
        vertexC: { field_7736: Float32Array; field_7721: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_7736: new Float32Array(this.#field_3.field_7736.buffer.slice(0)),
                field_7721: this.#field_3.field_7721 === undefined ? -1 : this.#field_3.field_7721
            },
            vertexB: {
                field_7736: new Float32Array(this.#field_4.field_7736.buffer.slice(0)),
                field_7721: this.#field_4.field_7721 === undefined ? -1 : this.#field_4.field_7721
            },
            vertexC: {
                field_7736: new Float32Array(this.#field_5.field_7736.buffer.slice(0)),
                field_7721: this.#field_5.field_7721 === undefined ? -1 : this.#field_5.field_7721
            },
            batchGroupId: this.#field_6
        };
    }

    // 855 obf: f.elc._dsf
    serializeToPacket(arg0: {
        // 855 obf: f._lhi
        p2(arg0: number | undefined): void;

        // 855 obf: f._lpb
        pFloat(arg0: number): void;

        // 855 obf: f._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_7736[0]);
        arg0.pFloat(this.#field_3.field_7736[1]);
        arg0.pFloat(this.#field_3.field_7736[2]);
        arg0.p2(this.#field_3.field_7721 === undefined ? -1 : this.#field_3.field_7721);
        arg0.pFloat(this.#field_4.field_7736[0]);
        arg0.pFloat(this.#field_4.field_7736[1]);
        arg0.pFloat(this.#field_4.field_7736[2]);
        arg0.p2(this.#field_4.field_7721 === undefined ? -1 : this.#field_4.field_7721);
        arg0.pFloat(this.#field_5.field_7736[0]);
        arg0.pFloat(this.#field_5.field_7736[1]);
        arg0.pFloat(this.#field_5.field_7736[2]);
        arg0.p2(this.#field_5.field_7721 === undefined ? -1 : this.#field_5.field_7721);
        arg0.p4(this.#field_6);
    }

    // 855 obf: f.elc.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_7736);
        mat4_.multiplyVec3(arg0, this.#field_4.field_7736);
        mat4_.multiplyVec3(arg0, this.#field_5.field_7736);
    }

    // 855 obf: f.elc.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_7736, arg0);
        vec3.add(this.#field_4.field_7736, arg0);
        vec3.add(this.#field_5.field_7736, arg0);
    }

    // 855 obf: f.elc.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_7736);
        quat4.multiplyVec3(arg0, this.#field_4.field_7736);
        quat4.multiplyVec3(arg0, this.#field_5.field_7736);
    }

    // 855 obf: f.elc._gaa
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_7736[0];
        this.#field_1[2] = this.#field_3.field_7736[2];
        if (arg0 == 1) {
            this.#field_3.field_7736[0] = this.#field_1[2];
            this.#field_3.field_7736[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_7736[0] = -this.#field_1[0];
            this.#field_3.field_7736[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_7736[0] = -this.#field_1[2];
            this.#field_3.field_7736[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_7736[0];
        this.#field_1[2] = this.#field_4.field_7736[2];
        if (arg0 == 1) {
            this.#field_4.field_7736[0] = this.#field_1[2];
            this.#field_4.field_7736[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_7736[0] = -this.#field_1[0];
            this.#field_4.field_7736[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_7736[0] = -this.#field_1[2];
            this.#field_4.field_7736[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_7736[0];
        this.#field_1[2] = this.#field_5.field_7736[2];
        if (arg0 == 1) {
            this.#field_5.field_7736[0] = this.#field_1[2];
            this.#field_5.field_7736[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_7736[0] = -this.#field_1[0];
            this.#field_5.field_7736[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_7736[0] = -this.#field_1[2];
            this.#field_5.field_7736[2] = this.#field_1[0];
        }
    }
}
