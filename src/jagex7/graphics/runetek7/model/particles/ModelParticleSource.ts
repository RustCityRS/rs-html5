import type { Packet } from '../../../../bytepacking/Packet';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 789 obf: bootstrap.mq
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 789 obf: bootstrap._nma
        field_927: Float32Array;
        // 789 obf: bootstrap._bbz
        field_587: unknown;
    };
    readonly #field_4: {
        // 789 obf: bootstrap._nma
        field_927: Float32Array;
        // 789 obf: bootstrap._bbz
        field_587: unknown;
    };
    readonly #field_5: {
        // 789 obf: bootstrap._nma
        field_927: Float32Array;
        // 789 obf: bootstrap._bbz
        field_587: unknown;
    };
    readonly #field_6: number | undefined;

    // 789 obf: bootstrap.mq.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._nlz
        emitterId?: number;
        // 789 obf: bootstrap._bpb
        vertexA?: unknown;
        // 789 obf: bootstrap._bpd
        vertexB?: unknown;
        // 789 obf: bootstrap._bpf
        vertexC?: unknown;
        // 789 obf: bootstrap._fxr
        batchGroupId?: number;
        // 789 obf: bootstrap._nfv
        field_715?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.field_715 === undefined) {
                throw new Error('1051 ');
            } else {
                this.#field_2 = arg0.field_715.method_46();
                this.#field_3 = {
                    field_927: new Float32Array([arg0.field_715.method_47(), arg0.field_715.method_47(), arg0.field_715.method_47()]),
                    field_587: arg0.field_715.method_292()
                };
                this.#field_4 = {
                    field_927: new Float32Array([arg0.field_715.method_47(), arg0.field_715.method_47(), arg0.field_715.method_47()]),
                    field_587: arg0.field_715.method_292()
                };
                this.#field_5 = {
                    field_927: new Float32Array([arg0.field_715.method_47(), arg0.field_715.method_47(), arg0.field_715.method_47()]),
                    field_587: arg0.field_715.method_292()
                };
                this.#field_6 = arg0.field_715.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 789 obf: bootstrap._nma
                field_927: Float32Array;
                // 789 obf: bootstrap._bbz
                field_587: unknown;
            };
            this.#field_4 = arg0.vertexB as {
                // 789 obf: bootstrap._nma
                field_927: Float32Array;
                // 789 obf: bootstrap._bbz
                field_587: unknown;
            };
            this.#field_5 = arg0.vertexC as {
                // 789 obf: bootstrap._nma
                field_927: Float32Array;
                // 789 obf: bootstrap._bbz
                field_587: unknown;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 789 obf: bootstrap.mq._nlt
    method_919(): number {
        return this.#field_2;
    }

    // 789 obf: bootstrap.mq._nlu
    method_920(): { field_927: Float32Array; field_587: unknown } {
        return this.#field_3;
    }

    // 789 obf: bootstrap.mq._nlw
    method_921(): { field_927: Float32Array; field_587: unknown } {
        return this.#field_4;
    }

    // 789 obf: bootstrap.mq._nlx
    method_922(): { field_927: Float32Array; field_587: unknown } {
        return this.#field_5;
    }

    // 789 obf: bootstrap.mq._nly
    method_923(): number | undefined {
        return this.#field_6;
    }

    // 789 obf: bootstrap.mq._bch
    serialize(): {
        emitterId: number;
        vertexA: { field_927: Float32Array; field_587: unknown };
        vertexB: { field_927: Float32Array; field_587: unknown };
        vertexC: { field_927: Float32Array; field_587: unknown };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_927: new Float32Array(this.#field_3.field_927.buffer.slice(0)),
                field_587: this.#field_3.field_587
            },
            vertexB: {
                field_927: new Float32Array(this.#field_4.field_927.buffer.slice(0)),
                field_587: this.#field_4.field_587
            },
            vertexC: {
                field_927: new Float32Array(this.#field_5.field_927.buffer.slice(0)),
                field_587: this.#field_5.field_587
            },
            batchGroupId: this.#field_6
        };
    }

    // 789 obf: bootstrap.mq._fyf
    method_209(arg0: {
        // 789 obf: bootstrap._gfe
        method_186(arg0: unknown): void;

        // 789 obf: bootstrap._ivb
        method_285(arg0: number): void;

        // 789 obf: bootstrap._iuv
        method_196(arg0: number | undefined): void;
    }): void {
        arg0.method_186(this.#field_2);
        arg0.method_285(this.#field_3.field_927[0]);
        arg0.method_285(this.#field_3.field_927[1]);
        arg0.method_285(this.#field_3.field_927[2]);
        arg0.method_186(this.#field_3.field_587);
        arg0.method_285(this.#field_4.field_927[0]);
        arg0.method_285(this.#field_4.field_927[1]);
        arg0.method_285(this.#field_4.field_927[2]);
        arg0.method_186(this.#field_4.field_587);
        arg0.method_285(this.#field_5.field_927[0]);
        arg0.method_285(this.#field_5.field_927[1]);
        arg0.method_285(this.#field_5.field_927[2]);
        arg0.method_186(this.#field_5.field_587);
        arg0.method_196(this.#field_6);
    }

    // 789 obf: bootstrap.mq.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4.method_414(arg0, this.#field_3.field_927);
        mat4.method_414(arg0, this.#field_4.field_927);
        mat4.method_414(arg0, this.#field_5.field_927);
    }

    // 789 obf: bootstrap.mq.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_3.field_927,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_4.field_927,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_5.field_927,
            arg0
        );
    }

    // 789 obf: bootstrap.mq.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_414(arg0, this.#field_3.field_927);
        quat4.method_414(arg0, this.#field_4.field_927);
        quat4.method_414(arg0, this.#field_5.field_927);
    }

    // 789 obf: bootstrap.mq._fyt
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_927[0];
        this.#field_1[2] = this.#field_3.field_927[2];
        if (arg0 == 1) {
            this.#field_3.field_927[0] = this.#field_1[2];
            this.#field_3.field_927[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_927[0] = -this.#field_1[0];
            this.#field_3.field_927[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_927[0] = -this.#field_1[2];
            this.#field_3.field_927[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_927[0];
        this.#field_1[2] = this.#field_4.field_927[2];
        if (arg0 == 1) {
            this.#field_4.field_927[0] = this.#field_1[2];
            this.#field_4.field_927[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_927[0] = -this.#field_1[0];
            this.#field_4.field_927[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_927[0] = -this.#field_1[2];
            this.#field_4.field_927[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_927[0];
        this.#field_1[2] = this.#field_5.field_927[2];
        if (arg0 == 1) {
            this.#field_5.field_927[0] = this.#field_1[2];
            this.#field_5.field_927[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_927[0] = -this.#field_1[0];
            this.#field_5.field_927[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_927[0] = -this.#field_1[2];
            this.#field_5.field_927[2] = this.#field_1[0];
        }
    }
}
