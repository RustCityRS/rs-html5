import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 831 obf: f.fff
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 831 obf: f._bif
        field_8951: number | undefined;
        // 831 obf: f._dsd
        field_8952: Float32Array;
    };
    readonly #field_4: {
        // 831 obf: f._bif
        field_8951: number | undefined;
        // 831 obf: f._dsd
        field_8952: Float32Array;
    };
    readonly #field_5: {
        // 831 obf: f._bif
        field_8951: number | undefined;
        // 831 obf: f._dsd
        field_8952: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 831 obf: f.fff.<init>
    constructor(arg0: {
        // 831 obf: f._drz
        field_8949?: number;
        // 831 obf: f._cbl
        vertexA?: unknown;
        // 831 obf: f._cbm
        vertexB?: unknown;
        // 831 obf: f._cbn
        vertexC?: unknown;
        // 831 obf: f._dsb
        field_8950?: number;
        // 831 obf: f._dax
        serialisedPacket?: AssetTransferBuffer;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.field_8949 === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('2396 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_8952: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8951: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_8952: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8951: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_8952: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8951: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_8951 === -1) {
                    this.#field_3.field_8951 = undefined;
                }
                if (this.#field_4.field_8951 === -1) {
                    this.#field_4.field_8951 = undefined;
                }
                if (this.#field_5.field_8951 === -1) {
                    this.#field_5.field_8951 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.field_8949;
            this.#field_3 = arg0.vertexA as {
                // 831 obf: f._bif
                field_8951: number | undefined;
                // 831 obf: f._dsd
                field_8952: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 831 obf: f._bif
                field_8951: number | undefined;
                // 831 obf: f._dsd
                field_8952: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 831 obf: f._bif
                field_8951: number | undefined;
                // 831 obf: f._dsd
                field_8952: Float32Array;
            };
            this.#field_6 = arg0.field_8950;
        }
    }

    // 831 obf: f.fff._drs
    method_6679(): number {
        return this.#field_2;
    }

    // 831 obf: f.fff._dru
    method_6680(): { field_8951: number | undefined; field_8952: Float32Array } {
        return this.#field_3;
    }

    // 831 obf: f.fff._drw
    method_6681(): { field_8951: number | undefined; field_8952: Float32Array } {
        return this.#field_4;
    }

    // 831 obf: f.fff._drx
    method_6682(): { field_8951: number | undefined; field_8952: Float32Array } {
        return this.#field_5;
    }

    // 831 obf: f.fff._dry
    method_6683(): number | undefined {
        return this.#field_6;
    }

    // 831 obf: f.fff._rv
    serialize(): {
        field_8949: number;
        vertexA: { field_8952: Float32Array; field_8951: number | undefined };
        vertexB: { field_8952: Float32Array; field_8951: number | undefined };
        vertexC: { field_8952: Float32Array; field_8951: number | undefined };
        field_8950: number | undefined;
    } {
        return {
            field_8949: this.#field_2,
            vertexA: {
                field_8952: new Float32Array(this.#field_3.field_8952.buffer.slice(0)),
                field_8951: this.#field_3.field_8951 === undefined ? -1 : this.#field_3.field_8951
            },
            vertexB: {
                field_8952: new Float32Array(this.#field_4.field_8952.buffer.slice(0)),
                field_8951: this.#field_4.field_8951 === undefined ? -1 : this.#field_4.field_8951
            },
            vertexC: {
                field_8952: new Float32Array(this.#field_5.field_8952.buffer.slice(0)),
                field_8951: this.#field_5.field_8951 === undefined ? -1 : this.#field_5.field_8951
            },
            field_8950: this.#field_6
        };
    }

    // 831 obf: f.fff._dsf
    serializeToPacket(arg0: {
        // 831 obf: f._lhi
        p2(arg0: number | undefined): void;

        // 831 obf: f._lpb
        pFloat(arg0: number): void;

        // 831 obf: f._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_8952[0]);
        arg0.pFloat(this.#field_3.field_8952[1]);
        arg0.pFloat(this.#field_3.field_8952[2]);
        arg0.p2(this.#field_3.field_8951 === undefined ? -1 : this.#field_3.field_8951);
        arg0.pFloat(this.#field_4.field_8952[0]);
        arg0.pFloat(this.#field_4.field_8952[1]);
        arg0.pFloat(this.#field_4.field_8952[2]);
        arg0.p2(this.#field_4.field_8951 === undefined ? -1 : this.#field_4.field_8951);
        arg0.pFloat(this.#field_5.field_8952[0]);
        arg0.pFloat(this.#field_5.field_8952[1]);
        arg0.pFloat(this.#field_5.field_8952[2]);
        arg0.p2(this.#field_5.field_8951 === undefined ? -1 : this.#field_5.field_8951);
        arg0.p4(this.#field_6);
    }

    // 831 obf: f.fff.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_8952);
        mat4_.multiplyVec3(arg0, this.#field_4.field_8952);
        mat4_.multiplyVec3(arg0, this.#field_5.field_8952);
    }

    // 831 obf: f.fff.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_8952, arg0);
        vec3.add(this.#field_4.field_8952, arg0);
        vec3.add(this.#field_5.field_8952, arg0);
    }

    // 831 obf: f.fff.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_8952);
        quat4.multiplyVec3(arg0, this.#field_4.field_8952);
        quat4.multiplyVec3(arg0, this.#field_5.field_8952);
    }

    // 831 obf: f.fff._dsg
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_8952[0];
        this.#field_1[2] = this.#field_3.field_8952[2];
        if (arg0 == 1) {
            this.#field_3.field_8952[0] = this.#field_1[2];
            this.#field_3.field_8952[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_8952[0] = -this.#field_1[0];
            this.#field_3.field_8952[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_8952[0] = -this.#field_1[2];
            this.#field_3.field_8952[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_8952[0];
        this.#field_1[2] = this.#field_4.field_8952[2];
        if (arg0 == 1) {
            this.#field_4.field_8952[0] = this.#field_1[2];
            this.#field_4.field_8952[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_8952[0] = -this.#field_1[0];
            this.#field_4.field_8952[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_8952[0] = -this.#field_1[2];
            this.#field_4.field_8952[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_8952[0];
        this.#field_1[2] = this.#field_5.field_8952[2];
        if (arg0 == 1) {
            this.#field_5.field_8952[0] = this.#field_1[2];
            this.#field_5.field_8952[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_8952[0] = -this.#field_1[0];
            this.#field_5.field_8952[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_8952[0] = -this.#field_1[2];
            this.#field_5.field_8952[2] = this.#field_1[0];
        }
    }
}
