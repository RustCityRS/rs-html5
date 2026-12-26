import type { Packet } from '../../../../bytepacking/Packet';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 831 obf: bootstrap.bqj
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 831 obf: bootstrap._bdf
        field_1360: number | undefined;
        // 831 obf: bootstrap._nzg
        field_1361: Float32Array;
    };
    readonly #field_4: {
        // 831 obf: bootstrap._bdf
        field_1360: number | undefined;
        // 831 obf: bootstrap._nzg
        field_1361: Float32Array;
    };
    readonly #field_5: {
        // 831 obf: bootstrap._bdf
        field_1360: number | undefined;
        // 831 obf: bootstrap._nzg
        field_1361: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 831 obf: bootstrap.bqj.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._nzf
        emitterId?: number;
        // 831 obf: bootstrap._bqf
        vertexA?: unknown;
        // 831 obf: bootstrap._bqg
        vertexB?: unknown;
        // 831 obf: bootstrap._bqi
        vertexC?: unknown;
        // 831 obf: bootstrap._gbl
        batchGroupId?: number;
        // 831 obf: bootstrap._nti
        field_1331?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.field_1331 === undefined) {
                throw new Error('623 ');
            } else {
                this.#field_2 = arg0.field_1331.method_226();
                this.#field_3 = {
                    field_1361: new Float32Array([
                        arg0.field_1331.method_182(),
                        arg0.field_1331.method_182(),
                        arg0.field_1331.method_182()
                    ]),
                    field_1360: arg0.field_1331.method_227()
                };
                this.#field_4 = {
                    field_1361: new Float32Array([
                        arg0.field_1331.method_182(),
                        arg0.field_1331.method_182(),
                        arg0.field_1331.method_182()
                    ]),
                    field_1360: arg0.field_1331.method_227()
                };
                this.#field_5 = {
                    field_1361: new Float32Array([
                        arg0.field_1331.method_182(),
                        arg0.field_1331.method_182(),
                        arg0.field_1331.method_182()
                    ]),
                    field_1360: arg0.field_1331.method_227()
                };
                if (this.#field_3.field_1360 === -1) {
                    this.#field_3.field_1360 = undefined;
                }
                if (this.#field_4.field_1360 === -1) {
                    this.#field_4.field_1360 = undefined;
                }
                if (this.#field_5.field_1360 === -1) {
                    this.#field_5.field_1360 = undefined;
                }
                this.#field_6 = arg0.field_1331.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 831 obf: bootstrap._bdf
                field_1360: number | undefined;
                // 831 obf: bootstrap._nzg
                field_1361: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 831 obf: bootstrap._bdf
                field_1360: number | undefined;
                // 831 obf: bootstrap._nzg
                field_1361: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 831 obf: bootstrap._bdf
                field_1360: number | undefined;
                // 831 obf: bootstrap._nzg
                field_1361: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 831 obf: bootstrap.bqj._nyz
    method_862(): number {
        return this.#field_2;
    }

    // 831 obf: bootstrap.bqj._nza
    method_863(): { field_1360: number | undefined; field_1361: Float32Array } {
        return this.#field_3;
    }

    // 831 obf: bootstrap.bqj._nzb
    method_864(): { field_1360: number | undefined; field_1361: Float32Array } {
        return this.#field_4;
    }

    // 831 obf: bootstrap.bqj._nzc
    method_865(): { field_1360: number | undefined; field_1361: Float32Array } {
        return this.#field_5;
    }

    // 831 obf: bootstrap.bqj._nze
    method_866(): number | undefined {
        return this.#field_6;
    }

    // 831 obf: bootstrap.bqj._bdo
    serialize(): {
        emitterId: number;
        vertexA: { field_1361: Float32Array; field_1360: number | undefined };
        vertexB: { field_1361: Float32Array; field_1360: number | undefined };
        vertexC: { field_1361: Float32Array; field_1360: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_1361: new Float32Array(this.#field_3.field_1361.buffer.slice(0)),
                field_1360: this.#field_3.field_1360 === undefined ? -1 : this.#field_3.field_1360
            },
            vertexB: {
                field_1361: new Float32Array(this.#field_4.field_1361.buffer.slice(0)),
                field_1360: this.#field_4.field_1360 === undefined ? -1 : this.#field_4.field_1360
            },
            vertexC: {
                field_1361: new Float32Array(this.#field_5.field_1361.buffer.slice(0)),
                field_1360: this.#field_5.field_1360 === undefined ? -1 : this.#field_5.field_1360
            },
            batchGroupId: this.#field_6
        };
    }

    // 831 obf: bootstrap.bqj._gbx
    method_780(arg0: {
        // 831 obf: bootstrap._gjz
        method_212(arg0: number | undefined): void;

        // 831 obf: bootstrap._jge
        method_219(arg0: number): void;

        // 831 obf: bootstrap._jfw
        method_214(arg0: number | undefined): void;
    }): void {
        arg0.method_212(this.#field_2);
        arg0.method_219(this.#field_3.field_1361[0]);
        arg0.method_219(this.#field_3.field_1361[1]);
        arg0.method_219(this.#field_3.field_1361[2]);
        arg0.method_212(this.#field_3.field_1360 === undefined ? -1 : this.#field_3.field_1360);
        arg0.method_219(this.#field_4.field_1361[0]);
        arg0.method_219(this.#field_4.field_1361[1]);
        arg0.method_219(this.#field_4.field_1361[2]);
        arg0.method_212(this.#field_4.field_1360 === undefined ? -1 : this.#field_4.field_1360);
        arg0.method_219(this.#field_5.field_1361[0]);
        arg0.method_219(this.#field_5.field_1361[1]);
        arg0.method_219(this.#field_5.field_1361[2]);
        arg0.method_212(this.#field_5.field_1360 === undefined ? -1 : this.#field_5.field_1360);
        arg0.method_214(this.#field_6);
    }

    // 831 obf: bootstrap.bqj.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4.method_368(arg0, this.#field_3.field_1361);
        mat4.method_368(arg0, this.#field_4.field_1361);
        mat4.method_368(arg0, this.#field_5.field_1361);
    }

    // 831 obf: bootstrap.bqj.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_3.field_1361,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_4.field_1361,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_5.field_1361,
            arg0
        );
    }

    // 831 obf: bootstrap.bqj.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_368(arg0, this.#field_3.field_1361);
        quat4.method_368(arg0, this.#field_4.field_1361);
        quat4.method_368(arg0, this.#field_5.field_1361);
    }

    // 831 obf: bootstrap.bqj._gci
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_1361[0];
        this.#field_1[2] = this.#field_3.field_1361[2];
        if (arg0 == 1) {
            this.#field_3.field_1361[0] = this.#field_1[2];
            this.#field_3.field_1361[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_1361[0] = -this.#field_1[0];
            this.#field_3.field_1361[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_1361[0] = -this.#field_1[2];
            this.#field_3.field_1361[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_1361[0];
        this.#field_1[2] = this.#field_4.field_1361[2];
        if (arg0 == 1) {
            this.#field_4.field_1361[0] = this.#field_1[2];
            this.#field_4.field_1361[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_1361[0] = -this.#field_1[0];
            this.#field_4.field_1361[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_1361[0] = -this.#field_1[2];
            this.#field_4.field_1361[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_1361[0];
        this.#field_1[2] = this.#field_5.field_1361[2];
        if (arg0 == 1) {
            this.#field_5.field_1361[0] = this.#field_1[2];
            this.#field_5.field_1361[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_1361[0] = -this.#field_1[0];
            this.#field_5.field_1361[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_1361[0] = -this.#field_1[2];
            this.#field_5.field_1361[2] = this.#field_1[0];
        }
    }
}
