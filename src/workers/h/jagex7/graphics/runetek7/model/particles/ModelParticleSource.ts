import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 855 obf: h.fff
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 855 obf: h._bif
        field_8881: number | undefined;
        // 855 obf: h._dsd
        field_8882: Float32Array;
    };
    readonly #field_4: {
        // 855 obf: h._bif
        field_8881: number | undefined;
        // 855 obf: h._dsd
        field_8882: Float32Array;
    };
    readonly #field_5: {
        // 855 obf: h._bif
        field_8881: number | undefined;
        // 855 obf: h._dsd
        field_8882: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 855 obf: h.fff.<init>
    constructor(arg0: {
        // 855 obf: h._drz
        field_8879?: number;
        // 855 obf: h._cbl
        vertexA?: unknown;
        // 855 obf: h._cbm
        vertexB?: unknown;
        // 855 obf: h._cbn
        vertexC?: unknown;
        // 855 obf: h._dsb
        field_8880?: number;
        // 855 obf: h._dax
        serialisedPacket?: AssetTransferBuffer;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.field_8879 === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('2396 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_8882: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8881: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_8882: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8881: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_8882: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8881: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_8881 === -1) {
                    this.#field_3.field_8881 = undefined;
                }
                if (this.#field_4.field_8881 === -1) {
                    this.#field_4.field_8881 = undefined;
                }
                if (this.#field_5.field_8881 === -1) {
                    this.#field_5.field_8881 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.field_8879;
            this.#field_3 = arg0.vertexA as {
                // 855 obf: h._bif
                field_8881: number | undefined;
                // 855 obf: h._dsd
                field_8882: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 855 obf: h._bif
                field_8881: number | undefined;
                // 855 obf: h._dsd
                field_8882: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 855 obf: h._bif
                field_8881: number | undefined;
                // 855 obf: h._dsd
                field_8882: Float32Array;
            };
            this.#field_6 = arg0.field_8880;
        }
    }

    // 855 obf: h.fff._drs
    method_6692(): number {
        return this.#field_2;
    }

    // 855 obf: h.fff._dru
    method_6693(): { field_8881: number | undefined; field_8882: Float32Array } {
        return this.#field_3;
    }

    // 855 obf: h.fff._drw
    method_6694(): { field_8881: number | undefined; field_8882: Float32Array } {
        return this.#field_4;
    }

    // 855 obf: h.fff._drx
    method_6695(): { field_8881: number | undefined; field_8882: Float32Array } {
        return this.#field_5;
    }

    // 855 obf: h.fff._dry
    method_6696(): number | undefined {
        return this.#field_6;
    }

    // 855 obf: h.fff._rv
    serialize(): {
        field_8879: number;
        vertexA: { field_8882: Float32Array; field_8881: number | undefined };
        vertexB: { field_8882: Float32Array; field_8881: number | undefined };
        vertexC: { field_8882: Float32Array; field_8881: number | undefined };
        field_8880: number | undefined;
    } {
        return {
            field_8879: this.#field_2,
            vertexA: {
                field_8882: new Float32Array(this.#field_3.field_8882.buffer.slice(0)),
                field_8881: this.#field_3.field_8881 === undefined ? -1 : this.#field_3.field_8881
            },
            vertexB: {
                field_8882: new Float32Array(this.#field_4.field_8882.buffer.slice(0)),
                field_8881: this.#field_4.field_8881 === undefined ? -1 : this.#field_4.field_8881
            },
            vertexC: {
                field_8882: new Float32Array(this.#field_5.field_8882.buffer.slice(0)),
                field_8881: this.#field_5.field_8881 === undefined ? -1 : this.#field_5.field_8881
            },
            field_8880: this.#field_6
        };
    }

    // 855 obf: h.fff._dsf
    serializeToPacket(arg0: {
        // 855 obf: h._lhi
        p2(arg0: number | undefined): void;

        // 855 obf: h._lpb
        pFloat(arg0: number): void;

        // 855 obf: h._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_8882[0]);
        arg0.pFloat(this.#field_3.field_8882[1]);
        arg0.pFloat(this.#field_3.field_8882[2]);
        arg0.p2(this.#field_3.field_8881 === undefined ? -1 : this.#field_3.field_8881);
        arg0.pFloat(this.#field_4.field_8882[0]);
        arg0.pFloat(this.#field_4.field_8882[1]);
        arg0.pFloat(this.#field_4.field_8882[2]);
        arg0.p2(this.#field_4.field_8881 === undefined ? -1 : this.#field_4.field_8881);
        arg0.pFloat(this.#field_5.field_8882[0]);
        arg0.pFloat(this.#field_5.field_8882[1]);
        arg0.pFloat(this.#field_5.field_8882[2]);
        arg0.p2(this.#field_5.field_8881 === undefined ? -1 : this.#field_5.field_8881);
        arg0.p4(this.#field_6);
    }

    // 855 obf: h.fff.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_8882);
        mat4_.multiplyVec3(arg0, this.#field_4.field_8882);
        mat4_.multiplyVec3(arg0, this.#field_5.field_8882);
    }

    // 855 obf: h.fff.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_8882, arg0);
        vec3.add(this.#field_4.field_8882, arg0);
        vec3.add(this.#field_5.field_8882, arg0);
    }

    // 855 obf: h.fff.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_8882);
        quat4.multiplyVec3(arg0, this.#field_4.field_8882);
        quat4.multiplyVec3(arg0, this.#field_5.field_8882);
    }

    // 855 obf: h.fff._dsg
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_8882[0];
        this.#field_1[2] = this.#field_3.field_8882[2];
        if (arg0 == 1) {
            this.#field_3.field_8882[0] = this.#field_1[2];
            this.#field_3.field_8882[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_8882[0] = -this.#field_1[0];
            this.#field_3.field_8882[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_8882[0] = -this.#field_1[2];
            this.#field_3.field_8882[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_8882[0];
        this.#field_1[2] = this.#field_4.field_8882[2];
        if (arg0 == 1) {
            this.#field_4.field_8882[0] = this.#field_1[2];
            this.#field_4.field_8882[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_8882[0] = -this.#field_1[0];
            this.#field_4.field_8882[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_8882[0] = -this.#field_1[2];
            this.#field_4.field_8882[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_8882[0];
        this.#field_1[2] = this.#field_5.field_8882[2];
        if (arg0 == 1) {
            this.#field_5.field_8882[0] = this.#field_1[2];
            this.#field_5.field_8882[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_8882[0] = -this.#field_1[0];
            this.#field_5.field_8882[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_8882[0] = -this.#field_1[2];
            this.#field_5.field_8882[2] = this.#field_1[0];
        }
    }
}
