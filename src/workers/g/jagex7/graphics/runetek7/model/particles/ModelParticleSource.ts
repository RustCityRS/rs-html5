import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 822 obf: g.fff
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 822 obf: g._bif
        field_8908: number | undefined;
        // 822 obf: g._dsd
        field_8909: Float32Array;
    };
    readonly #field_4: {
        // 822 obf: g._bif
        field_8908: number | undefined;
        // 822 obf: g._dsd
        field_8909: Float32Array;
    };
    readonly #field_5: {
        // 822 obf: g._bif
        field_8908: number | undefined;
        // 822 obf: g._dsd
        field_8909: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 822 obf: g.fff.<init>
    constructor(arg0: {
        // 822 obf: g._drz
        field_8906?: number;
        // 822 obf: g._cbl
        vertexA?: unknown;
        // 822 obf: g._cbm
        vertexB?: unknown;
        // 822 obf: g._cbn
        vertexC?: unknown;
        // 822 obf: g._dsb
        field_8907?: number;
        // 822 obf: g._dax
        serialisedPacket?: AssetTransferBuffer;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.field_8906 === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('2396 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_8909: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8908: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_8909: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8908: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_8909: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8908: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_8908 === -1) {
                    this.#field_3.field_8908 = undefined;
                }
                if (this.#field_4.field_8908 === -1) {
                    this.#field_4.field_8908 = undefined;
                }
                if (this.#field_5.field_8908 === -1) {
                    this.#field_5.field_8908 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.field_8906;
            this.#field_3 = arg0.vertexA as {
                // 822 obf: g._bif
                field_8908: number | undefined;
                // 822 obf: g._dsd
                field_8909: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 822 obf: g._bif
                field_8908: number | undefined;
                // 822 obf: g._dsd
                field_8909: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 822 obf: g._bif
                field_8908: number | undefined;
                // 822 obf: g._dsd
                field_8909: Float32Array;
            };
            this.#field_6 = arg0.field_8907;
        }
    }

    // 822 obf: g.fff._drs
    method_6703(): number {
        return this.#field_2;
    }

    // 822 obf: g.fff._dru
    method_6704(): { field_8908: number | undefined; field_8909: Float32Array } {
        return this.#field_3;
    }

    // 822 obf: g.fff._drw
    method_6705(): { field_8908: number | undefined; field_8909: Float32Array } {
        return this.#field_4;
    }

    // 822 obf: g.fff._drx
    method_6706(): { field_8908: number | undefined; field_8909: Float32Array } {
        return this.#field_5;
    }

    // 822 obf: g.fff._dry
    method_6707(): number | undefined {
        return this.#field_6;
    }

    // 822 obf: g.fff._rv
    serialize(): {
        field_8906: number;
        vertexA: { field_8909: Float32Array; field_8908: number | undefined };
        vertexB: { field_8909: Float32Array; field_8908: number | undefined };
        vertexC: { field_8909: Float32Array; field_8908: number | undefined };
        field_8907: number | undefined;
    } {
        return {
            field_8906: this.#field_2,
            vertexA: {
                field_8909: new Float32Array(this.#field_3.field_8909.buffer.slice(0)),
                field_8908: this.#field_3.field_8908 === undefined ? -1 : this.#field_3.field_8908
            },
            vertexB: {
                field_8909: new Float32Array(this.#field_4.field_8909.buffer.slice(0)),
                field_8908: this.#field_4.field_8908 === undefined ? -1 : this.#field_4.field_8908
            },
            vertexC: {
                field_8909: new Float32Array(this.#field_5.field_8909.buffer.slice(0)),
                field_8908: this.#field_5.field_8908 === undefined ? -1 : this.#field_5.field_8908
            },
            field_8907: this.#field_6
        };
    }

    // 822 obf: g.fff._dsf
    serializeToPacket(arg0: {
        // 822 obf: g._lhi
        p2(arg0: number | undefined): void;

        // 822 obf: g._lpb
        pFloat(arg0: number): void;

        // 822 obf: g._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_8909[0]);
        arg0.pFloat(this.#field_3.field_8909[1]);
        arg0.pFloat(this.#field_3.field_8909[2]);
        arg0.p2(this.#field_3.field_8908 === undefined ? -1 : this.#field_3.field_8908);
        arg0.pFloat(this.#field_4.field_8909[0]);
        arg0.pFloat(this.#field_4.field_8909[1]);
        arg0.pFloat(this.#field_4.field_8909[2]);
        arg0.p2(this.#field_4.field_8908 === undefined ? -1 : this.#field_4.field_8908);
        arg0.pFloat(this.#field_5.field_8909[0]);
        arg0.pFloat(this.#field_5.field_8909[1]);
        arg0.pFloat(this.#field_5.field_8909[2]);
        arg0.p2(this.#field_5.field_8908 === undefined ? -1 : this.#field_5.field_8908);
        arg0.p4(this.#field_6);
    }

    // 822 obf: g.fff.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_8909);
        mat4_.multiplyVec3(arg0, this.#field_4.field_8909);
        mat4_.multiplyVec3(arg0, this.#field_5.field_8909);
    }

    // 822 obf: g.fff.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_8909, arg0);
        vec3.add(this.#field_4.field_8909, arg0);
        vec3.add(this.#field_5.field_8909, arg0);
    }

    // 822 obf: g.fff.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_8909);
        quat4.multiplyVec3(arg0, this.#field_4.field_8909);
        quat4.multiplyVec3(arg0, this.#field_5.field_8909);
    }

    // 822 obf: g.fff._dsg
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_8909[0];
        this.#field_1[2] = this.#field_3.field_8909[2];
        if (arg0 == 1) {
            this.#field_3.field_8909[0] = this.#field_1[2];
            this.#field_3.field_8909[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_8909[0] = -this.#field_1[0];
            this.#field_3.field_8909[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_8909[0] = -this.#field_1[2];
            this.#field_3.field_8909[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_8909[0];
        this.#field_1[2] = this.#field_4.field_8909[2];
        if (arg0 == 1) {
            this.#field_4.field_8909[0] = this.#field_1[2];
            this.#field_4.field_8909[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_8909[0] = -this.#field_1[0];
            this.#field_4.field_8909[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_8909[0] = -this.#field_1[2];
            this.#field_4.field_8909[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_8909[0];
        this.#field_1[2] = this.#field_5.field_8909[2];
        if (arg0 == 1) {
            this.#field_5.field_8909[0] = this.#field_1[2];
            this.#field_5.field_8909[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_8909[0] = -this.#field_1[0];
            this.#field_5.field_8909[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_8909[0] = -this.#field_1[2];
            this.#field_5.field_8909[2] = this.#field_1[0];
        }
    }
}
