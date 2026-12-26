import type { Packet } from '../../../../bytepacking/Packet';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 855 obf: bootstrap.bmk
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 855 obf: bootstrap._bck
        field_864: number | undefined;
        // 855 obf: bootstrap._nyp
        field_999: Float32Array;
    };
    readonly #field_4: {
        // 855 obf: bootstrap._bck
        field_864: number | undefined;
        // 855 obf: bootstrap._nyp
        field_999: Float32Array;
    };
    readonly #field_5: {
        // 855 obf: bootstrap._bck
        field_864: number | undefined;
        // 855 obf: bootstrap._nyp
        field_999: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 855 obf: bootstrap.bmk.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._nyn
        emitterId?: number;
        // 855 obf: bootstrap._bpd
        vertexA?: unknown;
        // 855 obf: bootstrap._bpg
        vertexB?: unknown;
        // 855 obf: bootstrap._bph
        vertexC?: unknown;
        // 855 obf: bootstrap._fzb
        batchGroupId?: number;
        // 855 obf: bootstrap._nsg
        field_870?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.field_870 === undefined) {
                throw new Error('1419 ');
            } else {
                this.#field_2 = arg0.field_870.method_142();
                this.#field_3 = {
                    field_999: new Float32Array([arg0.field_870.method_144(), arg0.field_870.method_144(), arg0.field_870.method_144()]),
                    field_864: arg0.field_870.method_647()
                };
                this.#field_4 = {
                    field_999: new Float32Array([arg0.field_870.method_144(), arg0.field_870.method_144(), arg0.field_870.method_144()]),
                    field_864: arg0.field_870.method_647()
                };
                this.#field_5 = {
                    field_999: new Float32Array([arg0.field_870.method_144(), arg0.field_870.method_144(), arg0.field_870.method_144()]),
                    field_864: arg0.field_870.method_647()
                };
                if (this.#field_3.field_864 === -1) {
                    this.#field_3.field_864 = undefined;
                }
                if (this.#field_4.field_864 === -1) {
                    this.#field_4.field_864 = undefined;
                }
                if (this.#field_5.field_864 === -1) {
                    this.#field_5.field_864 = undefined;
                }
                this.#field_6 = arg0.field_870.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 855 obf: bootstrap._bck
                field_864: number | undefined;
                // 855 obf: bootstrap._nyp
                field_999: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 855 obf: bootstrap._bck
                field_864: number | undefined;
                // 855 obf: bootstrap._nyp
                field_999: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 855 obf: bootstrap._bck
                field_864: number | undefined;
                // 855 obf: bootstrap._nyp
                field_999: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 855 obf: bootstrap.bmk._nyg
    method_918(): number {
        return this.#field_2;
    }

    // 855 obf: bootstrap.bmk._nyi
    method_919(): { field_864: number | undefined; field_999: Float32Array } {
        return this.#field_3;
    }

    // 855 obf: bootstrap.bmk._nyj
    method_920(): { field_864: number | undefined; field_999: Float32Array } {
        return this.#field_4;
    }

    // 855 obf: bootstrap.bmk._nyl
    method_921(): { field_864: number | undefined; field_999: Float32Array } {
        return this.#field_5;
    }

    // 855 obf: bootstrap.bmk._nym
    method_922(): number | undefined {
        return this.#field_6;
    }

    // 855 obf: bootstrap.bmk._bcq
    serialize(): {
        emitterId: number;
        vertexA: { field_999: Float32Array; field_864: number | undefined };
        vertexB: { field_999: Float32Array; field_864: number | undefined };
        vertexC: { field_999: Float32Array; field_864: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_999: new Float32Array(this.#field_3.field_999.buffer.slice(0)),
                field_864: this.#field_3.field_864 === undefined ? -1 : this.#field_3.field_864
            },
            vertexB: {
                field_999: new Float32Array(this.#field_4.field_999.buffer.slice(0)),
                field_864: this.#field_4.field_864 === undefined ? -1 : this.#field_4.field_864
            },
            vertexC: {
                field_999: new Float32Array(this.#field_5.field_999.buffer.slice(0)),
                field_864: this.#field_5.field_864 === undefined ? -1 : this.#field_5.field_864
            },
            batchGroupId: this.#field_6
        };
    }

    // 855 obf: bootstrap.bmk._fzm
    method_201(arg0: {
        // 855 obf: bootstrap._ghs
        method_178(arg0: number | undefined): void;

        // 855 obf: bootstrap._jdw
        method_641(arg0: number): void;

        // 855 obf: bootstrap._jdn
        method_188(arg0: number | undefined): void;
    }): void {
        arg0.method_178(this.#field_2);
        arg0.method_641(this.#field_3.field_999[0]);
        arg0.method_641(this.#field_3.field_999[1]);
        arg0.method_641(this.#field_3.field_999[2]);
        arg0.method_178(this.#field_3.field_864 === undefined ? -1 : this.#field_3.field_864);
        arg0.method_641(this.#field_4.field_999[0]);
        arg0.method_641(this.#field_4.field_999[1]);
        arg0.method_641(this.#field_4.field_999[2]);
        arg0.method_178(this.#field_4.field_864 === undefined ? -1 : this.#field_4.field_864);
        arg0.method_641(this.#field_5.field_999[0]);
        arg0.method_641(this.#field_5.field_999[1]);
        arg0.method_641(this.#field_5.field_999[2]);
        arg0.method_178(this.#field_5.field_864 === undefined ? -1 : this.#field_5.field_864);
        arg0.method_188(this.#field_6);
    }

    // 855 obf: bootstrap.bmk.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4.method_322(arg0, this.#field_3.field_999);
        mat4.method_322(arg0, this.#field_4.field_999);
        mat4.method_322(arg0, this.#field_5.field_999);
    }

    // 855 obf: bootstrap.bmk.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_3.field_999,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_4.field_999,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_5.field_999,
            arg0
        );
    }

    // 855 obf: bootstrap.bmk.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_322(arg0, this.#field_3.field_999);
        quat4.method_322(arg0, this.#field_4.field_999);
        quat4.method_322(arg0, this.#field_5.field_999);
    }

    // 855 obf: bootstrap.bmk._gaa
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_999[0];
        this.#field_1[2] = this.#field_3.field_999[2];
        if (arg0 == 1) {
            this.#field_3.field_999[0] = this.#field_1[2];
            this.#field_3.field_999[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_999[0] = -this.#field_1[0];
            this.#field_3.field_999[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_999[0] = -this.#field_1[2];
            this.#field_3.field_999[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_999[0];
        this.#field_1[2] = this.#field_4.field_999[2];
        if (arg0 == 1) {
            this.#field_4.field_999[0] = this.#field_1[2];
            this.#field_4.field_999[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_999[0] = -this.#field_1[0];
            this.#field_4.field_999[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_999[0] = -this.#field_1[2];
            this.#field_4.field_999[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_999[0];
        this.#field_1[2] = this.#field_5.field_999[2];
        if (arg0 == 1) {
            this.#field_5.field_999[0] = this.#field_1[2];
            this.#field_5.field_999[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_999[0] = -this.#field_1[0];
            this.#field_5.field_999[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_999[0] = -this.#field_1[2];
            this.#field_5.field_999[2] = this.#field_1[0];
        }
    }
}
