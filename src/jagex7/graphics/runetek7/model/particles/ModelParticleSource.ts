import type { Packet } from '../../../../bytepacking/Packet';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 822 obf: bootstrap.bfg
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 822 obf: bootstrap._bcv
        field_826: number | undefined;
        // 822 obf: bootstrap._ntt
        field_827: Float32Array;
    };
    readonly #field_4: {
        // 822 obf: bootstrap._bcv
        field_826: number | undefined;
        // 822 obf: bootstrap._ntt
        field_827: Float32Array;
    };
    readonly #field_5: {
        // 822 obf: bootstrap._bcv
        field_826: number | undefined;
        // 822 obf: bootstrap._ntt
        field_827: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 822 obf: bootstrap.bfg.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._ntr
        emitterId?: number;
        // 822 obf: bootstrap._bpd
        vertexA?: unknown;
        // 822 obf: bootstrap._bpf
        vertexB?: unknown;
        // 822 obf: bootstrap._bph
        vertexC?: unknown;
        // 822 obf: bootstrap._gal
        batchGroupId?: number;
        // 822 obf: bootstrap._nng
        field_678?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.field_678 === undefined) {
                throw new Error('1360 ');
            } else {
                this.#field_2 = arg0.field_678.method_116();
                this.#field_3 = {
                    field_827: new Float32Array([arg0.field_678.method_130(), arg0.field_678.method_130(), arg0.field_678.method_130()]),
                    field_826: arg0.field_678.method_572()
                };
                this.#field_4 = {
                    field_827: new Float32Array([arg0.field_678.method_130(), arg0.field_678.method_130(), arg0.field_678.method_130()]),
                    field_826: arg0.field_678.method_572()
                };
                this.#field_5 = {
                    field_827: new Float32Array([arg0.field_678.method_130(), arg0.field_678.method_130(), arg0.field_678.method_130()]),
                    field_826: arg0.field_678.method_572()
                };
                if (this.#field_3.field_826 === -1) {
                    this.#field_3.field_826 = undefined;
                }
                if (this.#field_4.field_826 === -1) {
                    this.#field_4.field_826 = undefined;
                }
                if (this.#field_5.field_826 === -1) {
                    this.#field_5.field_826 = undefined;
                }
                this.#field_6 = arg0.field_678.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 822 obf: bootstrap._bcv
                field_826: number | undefined;
                // 822 obf: bootstrap._ntt
                field_827: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 822 obf: bootstrap._bcv
                field_826: number | undefined;
                // 822 obf: bootstrap._ntt
                field_827: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 822 obf: bootstrap._bcv
                field_826: number | undefined;
                // 822 obf: bootstrap._ntt
                field_827: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 822 obf: bootstrap.bfg._ntj
    method_755(): number {
        return this.#field_2;
    }

    // 822 obf: bootstrap.bfg._ntl
    method_756(): { field_826: number | undefined; field_827: Float32Array } {
        return this.#field_3;
    }

    // 822 obf: bootstrap.bfg._ntm
    method_757(): { field_826: number | undefined; field_827: Float32Array } {
        return this.#field_4;
    }

    // 822 obf: bootstrap.bfg._nto
    method_758(): { field_826: number | undefined; field_827: Float32Array } {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bfg._ntp
    method_759(): number | undefined {
        return this.#field_6;
    }

    // 822 obf: bootstrap.bfg._bdd
    serialize(): {
        emitterId: number;
        vertexA: { field_827: Float32Array; field_826: number | undefined };
        vertexB: { field_827: Float32Array; field_826: number | undefined };
        vertexC: { field_827: Float32Array; field_826: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_827: new Float32Array(this.#field_3.field_827.buffer.slice(0)),
                field_826: this.#field_3.field_826 === undefined ? -1 : this.#field_3.field_826
            },
            vertexB: {
                field_827: new Float32Array(this.#field_4.field_827.buffer.slice(0)),
                field_826: this.#field_4.field_826 === undefined ? -1 : this.#field_4.field_826
            },
            vertexC: {
                field_827: new Float32Array(this.#field_5.field_827.buffer.slice(0)),
                field_826: this.#field_5.field_826 === undefined ? -1 : this.#field_5.field_826
            },
            batchGroupId: this.#field_6
        };
    }

    // 822 obf: bootstrap.bfg._gay
    method_117(arg0: {
        // 822 obf: bootstrap._giy
        method_118(arg0: number | undefined): void;

        // 822 obf: bootstrap._jad
        method_621(arg0: number): void;

        // 822 obf: bootstrap._izy
        method_120(arg0: number | undefined): void;
    }): void {
        arg0.method_118(this.#field_2);
        arg0.method_621(this.#field_3.field_827[0]);
        arg0.method_621(this.#field_3.field_827[1]);
        arg0.method_621(this.#field_3.field_827[2]);
        arg0.method_118(this.#field_3.field_826 === undefined ? -1 : this.#field_3.field_826);
        arg0.method_621(this.#field_4.field_827[0]);
        arg0.method_621(this.#field_4.field_827[1]);
        arg0.method_621(this.#field_4.field_827[2]);
        arg0.method_118(this.#field_4.field_826 === undefined ? -1 : this.#field_4.field_826);
        arg0.method_621(this.#field_5.field_827[0]);
        arg0.method_621(this.#field_5.field_827[1]);
        arg0.method_621(this.#field_5.field_827[2]);
        arg0.method_118(this.#field_5.field_826 === undefined ? -1 : this.#field_5.field_826);
        arg0.method_120(this.#field_6);
    }

    // 822 obf: bootstrap.bfg.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4.method_243(arg0, this.#field_3.field_827);
        mat4.method_243(arg0, this.#field_4.field_827);
        mat4.method_243(arg0, this.#field_5.field_827);
    }

    // 822 obf: bootstrap.bfg.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_3.field_827,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_4.field_827,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_5.field_827,
            arg0
        );
    }

    // 822 obf: bootstrap.bfg.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_243(arg0, this.#field_3.field_827);
        quat4.method_243(arg0, this.#field_4.field_827);
        quat4.method_243(arg0, this.#field_5.field_827);
    }

    // 822 obf: bootstrap.bfg._gbm
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_827[0];
        this.#field_1[2] = this.#field_3.field_827[2];
        if (arg0 == 1) {
            this.#field_3.field_827[0] = this.#field_1[2];
            this.#field_3.field_827[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_827[0] = -this.#field_1[0];
            this.#field_3.field_827[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_827[0] = -this.#field_1[2];
            this.#field_3.field_827[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_827[0];
        this.#field_1[2] = this.#field_4.field_827[2];
        if (arg0 == 1) {
            this.#field_4.field_827[0] = this.#field_1[2];
            this.#field_4.field_827[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_827[0] = -this.#field_1[0];
            this.#field_4.field_827[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_827[0] = -this.#field_1[2];
            this.#field_4.field_827[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_827[0];
        this.#field_1[2] = this.#field_5.field_827[2];
        if (arg0 == 1) {
            this.#field_5.field_827[0] = this.#field_1[2];
            this.#field_5.field_827[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_827[0] = -this.#field_1[0];
            this.#field_5.field_827[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_827[0] = -this.#field_1[2];
            this.#field_5.field_827[2] = this.#field_1[0];
        }
    }
}
