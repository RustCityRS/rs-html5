import type { Packet } from '../../../../bytepacking/Packet';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

// 783 obf: bootstrap.biq
export class ModelParticleSource {
    readonly #field_1;
    readonly #field_2: number;
    readonly #field_3: {
        // 783 obf: bootstrap._ned
        field_1267: Float32Array;
        // 783 obf: bootstrap._bcf
        field_1268: unknown;
    };
    readonly #field_4: {
        // 783 obf: bootstrap._ned
        field_1267: Float32Array;
        // 783 obf: bootstrap._bcf
        field_1268: unknown;
    };
    readonly #field_5: {
        // 783 obf: bootstrap._ned
        field_1267: Float32Array;
        // 783 obf: bootstrap._bcf
        field_1268: unknown;
    };
    readonly #field_6: number | undefined;

    // 783 obf: bootstrap.biq.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._neb
        emitterId?: number;
        // 783 obf: bootstrap._box
        vertexA?: unknown;
        // 783 obf: bootstrap._boy
        vertexB?: unknown;
        // 783 obf: bootstrap._boz
        vertexC?: unknown;
        // 783 obf: bootstrap._fup
        batchGroupId?: number;
        // 783 obf: bootstrap._mxw
        field_1208?: Packet;
    }) {
        this.#field_1 = new Float32Array(3);
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.field_1208 === undefined) {
                throw new Error('1511 ');
            } else {
                this.#field_2 = arg0.field_1208.method_171();
                this.#field_3 = {
                    field_1267: new Float32Array([
                        arg0.field_1208.method_481(),
                        arg0.field_1208.method_481(),
                        arg0.field_1208.method_481()
                    ]),
                    field_1268: arg0.field_1208.method_188()
                };
                this.#field_4 = {
                    field_1267: new Float32Array([
                        arg0.field_1208.method_481(),
                        arg0.field_1208.method_481(),
                        arg0.field_1208.method_481()
                    ]),
                    field_1268: arg0.field_1208.method_188()
                };
                this.#field_5 = {
                    field_1267: new Float32Array([
                        arg0.field_1208.method_481(),
                        arg0.field_1208.method_481(),
                        arg0.field_1208.method_481()
                    ]),
                    field_1268: arg0.field_1208.method_188()
                };
                this.#field_6 = arg0.field_1208.g4();
            }
        } else {
            this.#field_2 = arg0.emitterId;
            this.#field_3 = arg0.vertexA as {
                // 783 obf: bootstrap._ned
                field_1267: Float32Array;
                // 783 obf: bootstrap._bcf
                field_1268: unknown;
            };
            this.#field_4 = arg0.vertexB as {
                // 783 obf: bootstrap._ned
                field_1267: Float32Array;
                // 783 obf: bootstrap._bcf
                field_1268: unknown;
            };
            this.#field_5 = arg0.vertexC as {
                // 783 obf: bootstrap._ned
                field_1267: Float32Array;
                // 783 obf: bootstrap._bcf
                field_1268: unknown;
            };
            this.#field_6 = arg0.batchGroupId;
        }
    }

    // 783 obf: bootstrap.biq._ndu
    method_1139(): number {
        return this.#field_2;
    }

    // 783 obf: bootstrap.biq._ndv
    method_1140(): { field_1267: Float32Array; field_1268: unknown } {
        return this.#field_3;
    }

    // 783 obf: bootstrap.biq._ndx
    method_1141(): { field_1267: Float32Array; field_1268: unknown } {
        return this.#field_4;
    }

    // 783 obf: bootstrap.biq._ndy
    method_1142(): { field_1267: Float32Array; field_1268: unknown } {
        return this.#field_5;
    }

    // 783 obf: bootstrap.biq._nea
    method_1143(): number | undefined {
        return this.#field_6;
    }

    // 783 obf: bootstrap.biq._bcp
    serialize(): {
        emitterId: number;
        vertexA: { field_1267: Float32Array; field_1268: unknown };
        vertexB: { field_1267: Float32Array; field_1268: unknown };
        vertexC: { field_1267: Float32Array; field_1268: unknown };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_2,
            vertexA: {
                field_1267: new Float32Array(this.#field_3.field_1267.buffer.slice(0)),
                field_1268: this.#field_3.field_1268
            },
            vertexB: {
                field_1267: new Float32Array(this.#field_4.field_1267.buffer.slice(0)),
                field_1268: this.#field_4.field_1268
            },
            vertexC: {
                field_1267: new Float32Array(this.#field_5.field_1267.buffer.slice(0)),
                field_1268: this.#field_5.field_1268
            },
            batchGroupId: this.#field_6
        };
    }

    // 783 obf: bootstrap.biq._fve
    method_798(arg0: {
        // 783 obf: bootstrap._gbz
        method_456(arg0: unknown): void;

        // 783 obf: bootstrap._isq
        method_463(arg0: number): void;

        // 783 obf: bootstrap._isk
        method_458(arg0: number | undefined): void;
    }): void {
        arg0.method_456(this.#field_2);
        arg0.method_463(this.#field_3.field_1267[0]);
        arg0.method_463(this.#field_3.field_1267[1]);
        arg0.method_463(this.#field_3.field_1267[2]);
        arg0.method_456(this.#field_3.field_1268);
        arg0.method_463(this.#field_4.field_1267[0]);
        arg0.method_463(this.#field_4.field_1267[1]);
        arg0.method_463(this.#field_4.field_1267[2]);
        arg0.method_456(this.#field_4.field_1268);
        arg0.method_463(this.#field_5.field_1267[0]);
        arg0.method_463(this.#field_5.field_1267[1]);
        arg0.method_463(this.#field_5.field_1267[2]);
        arg0.method_456(this.#field_5.field_1268);
        arg0.method_458(this.#field_6);
    }

    // 783 obf: bootstrap.biq.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4.method_594(arg0, this.#field_3.field_1267);
        mat4.method_594(arg0, this.#field_4.field_1267);
        mat4.method_594(arg0, this.#field_5.field_1267);
    }

    // 783 obf: bootstrap.biq.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_3.field_1267,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_4.field_1267,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_5.field_1267,
            arg0
        );
    }

    // 783 obf: bootstrap.biq.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_594(arg0, this.#field_3.field_1267);
        quat4.method_594(arg0, this.#field_4.field_1267);
        quat4.method_594(arg0, this.#field_5.field_1267);
    }

    // 783 obf: bootstrap.biq._fvr
    zoneAngle(arg0: number): void {
        this.#field_1[0] = this.#field_3.field_1267[0];
        this.#field_1[2] = this.#field_3.field_1267[2];
        if (arg0 == 1) {
            this.#field_3.field_1267[0] = this.#field_1[2];
            this.#field_3.field_1267[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_3.field_1267[0] = -this.#field_1[0];
            this.#field_3.field_1267[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_3.field_1267[0] = -this.#field_1[2];
            this.#field_3.field_1267[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_4.field_1267[0];
        this.#field_1[2] = this.#field_4.field_1267[2];
        if (arg0 == 1) {
            this.#field_4.field_1267[0] = this.#field_1[2];
            this.#field_4.field_1267[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_4.field_1267[0] = -this.#field_1[0];
            this.#field_4.field_1267[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_4.field_1267[0] = -this.#field_1[2];
            this.#field_4.field_1267[2] = this.#field_1[0];
        }

        this.#field_1[0] = this.#field_5.field_1267[0];
        this.#field_1[2] = this.#field_5.field_1267[2];
        if (arg0 == 1) {
            this.#field_5.field_1267[0] = this.#field_1[2];
            this.#field_5.field_1267[2] = -this.#field_1[0];
        } else if (arg0 == 2) {
            this.#field_5.field_1267[0] = -this.#field_1[0];
            this.#field_5.field_1267[2] = -this.#field_1[2];
        } else if (arg0 == 3) {
            this.#field_5.field_1267[0] = -this.#field_1[2];
            this.#field_5.field_1267[2] = this.#field_1[0];
        }
    }
}
