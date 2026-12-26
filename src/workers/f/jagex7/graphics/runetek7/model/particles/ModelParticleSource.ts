import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import { mat4_ } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 789 obf: f.fff
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 789 obf: f._bif
        field_8679: number | undefined;
        // 789 obf: f._dsd
        field_8680: Float32Array;
    };
    readonly #field_4: {
        // 789 obf: f._bif
        field_8679: number | undefined;
        // 789 obf: f._dsd
        field_8680: Float32Array;
    };
    readonly #field_5: {
        // 789 obf: f._bif
        field_8679: number | undefined;
        // 789 obf: f._dsd
        field_8680: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 789 obf: f.fff.<init>
    constructor(arg0: {
        // 789 obf: f._drz
        field_8677?: number;
        // 789 obf: f._cbl
        vertexA?: unknown;
        // 789 obf: f._cbm
        vertexB?: unknown;
        // 789 obf: f._cbn
        vertexC?: unknown;
        // 789 obf: f._dsb
        field_8678?: number;
        // 789 obf: f._dax
        serialisedPacket?: AssetTransferBuffer;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.field_8677 === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.serialisedPacket === undefined) {
                throw new Error('2396 ');
            } else {
                this.#field_2 = arg0.serialisedPacket.g2();
                this.#field_3 = {
                    field_8680: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8679: arg0.serialisedPacket.g2s()
                };
                this.#field_4 = {
                    field_8680: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8679: arg0.serialisedPacket.g2s()
                };
                this.#field_5 = {
                    field_8680: new Float32Array([
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat(),
                        arg0.serialisedPacket.gFloat()
                    ]),
                    field_8679: arg0.serialisedPacket.g2s()
                };
                if (this.#field_3.field_8679 === -1) {
                    this.#field_3.field_8679 = undefined;
                }
                if (this.#field_4.field_8679 === -1) {
                    this.#field_4.field_8679 = undefined;
                }
                if (this.#field_5.field_8679 === -1) {
                    this.#field_5.field_8679 = undefined;
                }
                this.#field_6 = arg0.serialisedPacket.g4();
            }
        } else {
            this.#field_2 = arg0.field_8677;
            this.#field_3 = arg0.vertexA as {
                // 789 obf: f._bif
                field_8679: number | undefined;
                // 789 obf: f._dsd
                field_8680: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 789 obf: f._bif
                field_8679: number | undefined;
                // 789 obf: f._dsd
                field_8680: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 789 obf: f._bif
                field_8679: number | undefined;
                // 789 obf: f._dsd
                field_8680: Float32Array;
            };
            this.#field_6 = arg0.field_8678;
        }
    }

    // 789 obf: f.fff._drs
    method_6548(): number {
        return this.#field_2;
    }

    // 789 obf: f.fff._dru
    method_6549(): { field_8679: number | undefined; field_8680: Float32Array } {
        return this.#field_3;
    }

    // 789 obf: f.fff._drw
    method_6550(): { field_8679: number | undefined; field_8680: Float32Array } {
        return this.#field_4;
    }

    // 789 obf: f.fff._drx
    method_6551(): { field_8679: number | undefined; field_8680: Float32Array } {
        return this.#field_5;
    }

    // 789 obf: f.fff._dry
    method_6552(): number | undefined {
        return this.#field_6;
    }

    // 789 obf: f.fff._rv
    serialize(): {
        field_8677: number;
        vertexA: { field_8680: Float32Array; field_8679: number | undefined };
        vertexB: { field_8680: Float32Array; field_8679: number | undefined };
        vertexC: { field_8680: Float32Array; field_8679: number | undefined };
        field_8678: number | undefined;
    } {
        return {
            field_8677: this.#field_2,
            vertexA: {
                field_8680: new Float32Array(this.#field_3.field_8680.buffer.slice(0)),
                field_8679: this.#field_3.field_8679 === undefined ? -1 : this.#field_3.field_8679
            },
            vertexB: {
                field_8680: new Float32Array(this.#field_4.field_8680.buffer.slice(0)),
                field_8679: this.#field_4.field_8679 === undefined ? -1 : this.#field_4.field_8679
            },
            vertexC: {
                field_8680: new Float32Array(this.#field_5.field_8680.buffer.slice(0)),
                field_8679: this.#field_5.field_8679 === undefined ? -1 : this.#field_5.field_8679
            },
            field_8678: this.#field_6
        };
    }

    // 789 obf: f.fff._dsf
    serializeToPacket(arg0: {
        // 789 obf: f._lhi
        p2(arg0: number | undefined): void;

        // 789 obf: f._lpb
        pFloat(arg0: number): void;

        // 789 obf: f._loz
        p4(arg0: number | undefined): void;
    }): void {
        arg0.p2(this.#field_2);
        arg0.pFloat(this.#field_3.field_8680[0]);
        arg0.pFloat(this.#field_3.field_8680[1]);
        arg0.pFloat(this.#field_3.field_8680[2]);
        arg0.p2(this.#field_3.field_8679 === undefined ? -1 : this.#field_3.field_8679);
        arg0.pFloat(this.#field_4.field_8680[0]);
        arg0.pFloat(this.#field_4.field_8680[1]);
        arg0.pFloat(this.#field_4.field_8680[2]);
        arg0.p2(this.#field_4.field_8679 === undefined ? -1 : this.#field_4.field_8679);
        arg0.pFloat(this.#field_5.field_8680[0]);
        arg0.pFloat(this.#field_5.field_8680[1]);
        arg0.pFloat(this.#field_5.field_8680[2]);
        arg0.p2(this.#field_5.field_8679 === undefined ? -1 : this.#field_5.field_8679);
        arg0.p4(this.#field_6);
    }

    // 789 obf: f.fff.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4_.multiplyVec3(arg0, this.#field_3.field_8680);
        mat4_.multiplyVec3(arg0, this.#field_4.field_8680);
        mat4_.multiplyVec3(arg0, this.#field_5.field_8680);
    }

    // 789 obf: f.fff.translate
    translate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.add(this.#field_3.field_8680, arg0);
        vec3.add(this.#field_4.field_8680, arg0);
        vec3.add(this.#field_5.field_8680, arg0);
    }

    // 789 obf: f.fff.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiplyVec3(arg0, this.#field_3.field_8680);
        quat4.multiplyVec3(arg0, this.#field_4.field_8680);
        quat4.multiplyVec3(arg0, this.#field_5.field_8680);
    }

    // 789 obf: f.fff._dsg
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_8680[0];
        this.#field_1[2] = this.#field_3.field_8680[2];
        if (arg0 == 1) {
            this.#field_3.field_8680[0] = this.#field_1[2];
            this.#field_3.field_8680[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_8680[0] = -this.#field_1[0];
            this.#field_3.field_8680[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_8680[0] = -this.#field_1[2];
            this.#field_3.field_8680[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_8680[0];
        this.#field_1[2] = this.#field_4.field_8680[2];
        if (arg0 == 1) {
            this.#field_4.field_8680[0] = this.#field_1[2];
            this.#field_4.field_8680[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_8680[0] = -this.#field_1[0];
            this.#field_4.field_8680[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_8680[0] = -this.#field_1[2];
            this.#field_4.field_8680[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_8680[0];
        this.#field_1[2] = this.#field_5.field_8680[2];
        if (arg0 == 1) {
            this.#field_5.field_8680[0] = this.#field_1[2];
            this.#field_5.field_8680[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_8680[0] = -this.#field_1[0];
            this.#field_5.field_8680[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_8680[0] = -this.#field_1[2];
            this.#field_5.field_8680[2] = this.#field_1[0];
        }
    }
}
