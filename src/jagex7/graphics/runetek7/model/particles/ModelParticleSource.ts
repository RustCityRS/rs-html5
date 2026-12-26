import type { Packet } from '../../../../bytepacking/Packet';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 854 obf: bootstrap.bgv
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 854 obf: bootstrap._bco
        field_879: number | undefined;
        // 854 obf: bootstrap._nyi
        field_881: Float32Array;
    };
    readonly #field_4: {
        // 854 obf: bootstrap._bco
        field_879: number | undefined;
        // 854 obf: bootstrap._nyi
        field_881: Float32Array;
    };
    readonly #field_5: {
        // 854 obf: bootstrap._bco
        field_879: number | undefined;
        // 854 obf: bootstrap._nyi
        field_881: Float32Array;
    };
    readonly #field_6: number | undefined;

    // 854 obf: bootstrap.bgv.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._nyg
        emitterId?: number;
        // 854 obf: bootstrap._bpk
        vertexA?: unknown;
        // 854 obf: bootstrap._bpl
        vertexB?: unknown;
        // 854 obf: bootstrap._bpn
        vertexC?: unknown;
        // 854 obf: bootstrap._fyy
        batchGroupId?: number;
        // 854 obf: bootstrap._nrx
        field_49?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.field_49 === undefined) {
                throw new Error('1628 ');
            } else {
                this.#field_2 = arg0.field_49.method_112();
                this.#field_3 = {
                    field_881: new Float32Array([arg0.field_49.method_20(), arg0.field_49.method_20(), arg0.field_49.method_20()]),
                    field_879: arg0.field_49.method_163()
                };
                this.#field_4 = {
                    field_881: new Float32Array([arg0.field_49.method_20(), arg0.field_49.method_20(), arg0.field_49.method_20()]),
                    field_879: arg0.field_49.method_163()
                };
                this.#field_5 = {
                    field_881: new Float32Array([arg0.field_49.method_20(), arg0.field_49.method_20(), arg0.field_49.method_20()]),
                    field_879: arg0.field_49.method_163()
                };
                if (this.#field_3.field_879 === -1) {
                    this.#field_3.field_879 = undefined;
                }
                if (this.#field_4.field_879 === -1) {
                    this.#field_4.field_879 = undefined;
                }
                if (this.#field_5.field_879 === -1) {
                    this.#field_5.field_879 = undefined;
                }
                this.#field_6 = arg0.field_49.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 854 obf: bootstrap._bco
                field_879: number | undefined;
                // 854 obf: bootstrap._nyi
                field_881: Float32Array;
            };
            this.#field_4 = arg0.vertexB as {
                // 854 obf: bootstrap._bco
                field_879: number | undefined;
                // 854 obf: bootstrap._nyi
                field_881: Float32Array;
            };
            this.#field_5 = arg0.vertexC as {
                // 854 obf: bootstrap._bco
                field_879: number | undefined;
                // 854 obf: bootstrap._nyi
                field_881: Float32Array;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 854 obf: bootstrap.bgv._nxy
    method_856(): number {
        return this.#field_2;
    }

    // 854 obf: bootstrap.bgv._nxz
    method_857(): { field_879: number | undefined; field_881: Float32Array } {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bgv._nya
    method_858(): { field_879: number | undefined; field_881: Float32Array } {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bgv._nyc
    method_859(): { field_879: number | undefined; field_881: Float32Array } {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bgv._nye
    method_860(): number | undefined {
        return this.#field_6;
    }

    // 854 obf: bootstrap.bgv._bcw
    serialize(): {
        emitterId: number;
        vertexA: { field_881: Float32Array; field_879: number | undefined };
        vertexB: { field_881: Float32Array; field_879: number | undefined };
        vertexC: { field_881: Float32Array; field_879: number | undefined };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_881: new Float32Array(this.#field_3.field_881.buffer.slice(0)),
                field_879: this.#field_3.field_879 === undefined ? -1 : this.#field_3.field_879
            },
            vertexB: {
                field_881: new Float32Array(this.#field_4.field_881.buffer.slice(0)),
                field_879: this.#field_4.field_879 === undefined ? -1 : this.#field_4.field_879
            },
            vertexC: {
                field_881: new Float32Array(this.#field_5.field_881.buffer.slice(0)),
                field_879: this.#field_5.field_879 === undefined ? -1 : this.#field_5.field_879
            },
            batchGroupId: this.#field_6
        };
    }

    // 854 obf: bootstrap.bgv._fzm
    method_63(arg0: {
        // 854 obf: bootstrap._gib
        method_151(arg0: number | undefined): void;

        // 854 obf: bootstrap._jdv
        method_61(arg0: number): void;

        // 854 obf: bootstrap._jdn
        method_153(arg0: number | undefined): void;
    }): void {
        arg0.method_151(this.#field_2);
        arg0.method_61(this.#field_3.field_881[0]);
        arg0.method_61(this.#field_3.field_881[1]);
        arg0.method_61(this.#field_3.field_881[2]);
        arg0.method_151(this.#field_3.field_879 === undefined ? -1 : this.#field_3.field_879);
        arg0.method_61(this.#field_4.field_881[0]);
        arg0.method_61(this.#field_4.field_881[1]);
        arg0.method_61(this.#field_4.field_881[2]);
        arg0.method_151(this.#field_4.field_879 === undefined ? -1 : this.#field_4.field_879);
        arg0.method_61(this.#field_5.field_881[0]);
        arg0.method_61(this.#field_5.field_881[1]);
        arg0.method_61(this.#field_5.field_881[2]);
        arg0.method_151(this.#field_5.field_879 === undefined ? -1 : this.#field_5.field_879);
        arg0.method_153(this.#field_6);
    }

    // 854 obf: bootstrap.bgv.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4.method_40(arg0, this.#field_3.field_881);
        mat4.method_40(arg0, this.#field_4.field_881);
        mat4.method_40(arg0, this.#field_5.field_881);
    }

    // 854 obf: bootstrap.bgv.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_3.field_881,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_4.field_881,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_5.field_881,
            arg0
        );
    }

    // 854 obf: bootstrap.bgv.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_40(arg0, this.#field_3.field_881);
        quat4.method_40(arg0, this.#field_4.field_881);
        quat4.method_40(arg0, this.#field_5.field_881);
    }

    // 854 obf: bootstrap.bgv._fzz
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_881[0];
        this.#field_1[2] = this.#field_3.field_881[2];
        if (arg0 == 1) {
            this.#field_3.field_881[0] = this.#field_1[2];
            this.#field_3.field_881[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_881[0] = -this.#field_1[0];
            this.#field_3.field_881[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_881[0] = -this.#field_1[2];
            this.#field_3.field_881[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_881[0];
        this.#field_1[2] = this.#field_4.field_881[2];
        if (arg0 == 1) {
            this.#field_4.field_881[0] = this.#field_1[2];
            this.#field_4.field_881[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_881[0] = -this.#field_1[0];
            this.#field_4.field_881[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_881[0] = -this.#field_1[2];
            this.#field_4.field_881[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_881[0];
        this.#field_1[2] = this.#field_5.field_881[2];
        if (arg0 == 1) {
            this.#field_5.field_881[0] = this.#field_1[2];
            this.#field_5.field_881[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_881[0] = -this.#field_1[0];
            this.#field_5.field_881[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_881[0] = -this.#field_1[2];
            this.#field_5.field_881[2] = this.#field_1[0];
        }
    }
}
