import type { Packet } from '../bytepacking/Packet';
import { mat4 } from '../glMatrix/mat4';
import { quat4 } from '../glMatrix/quat4';
import { vec3 } from '../glMatrix/vec3';

// 780 obf: bootstrap.gd
export class class_118 {
    readonly #field_1: number;
    readonly #field_2: {
        // 780 obf: bootstrap._nfa
        field_1124: Float32Array;
        // 780 obf: bootstrap._bcq
        field_1046: unknown;
    };
    readonly #field_3: {
        // 780 obf: bootstrap._nfa
        field_1124: Float32Array;
        // 780 obf: bootstrap._bcq
        field_1046: unknown;
    };
    readonly #field_4: {
        // 780 obf: bootstrap._nfa
        field_1124: Float32Array;
        // 780 obf: bootstrap._bcq
        field_1046: unknown;
    };
    readonly #field_5: number | undefined;

    // 780 obf: bootstrap.gd.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._nez
        emitterId?: number;
        // 780 obf: bootstrap._bpd
        vertexA?: unknown;
        // 780 obf: bootstrap._bpf
        vertexB?: unknown;
        // 780 obf: bootstrap._bpg
        vertexC?: unknown;
        // 780 obf: bootstrap._fvc
        batchGroupId?: number;
        // 780 obf: bootstrap._myr
        field_1071?: Packet;
    }) {
        if (arg0.emitterId === undefined || arg0.vertexA === undefined || arg0.vertexB === undefined || arg0.vertexC === undefined) {
            if (arg0.field_1071 === undefined) {
                throw new Error('1227 ');
            } else {
                this.#field_1 = arg0.field_1071.method_69();
                this.#field_2 = {
                    field_1124: new Float32Array([arg0.field_1071.method_20(), arg0.field_1071.method_20(), arg0.field_1071.method_20()]),
                    field_1046: arg0.field_1071.method_302()
                };
                this.#field_3 = {
                    field_1124: new Float32Array([arg0.field_1071.method_20(), arg0.field_1071.method_20(), arg0.field_1071.method_20()]),
                    field_1046: arg0.field_1071.method_302()
                };
                this.#field_4 = {
                    field_1124: new Float32Array([arg0.field_1071.method_20(), arg0.field_1071.method_20(), arg0.field_1071.method_20()]),
                    field_1046: arg0.field_1071.method_302()
                };
                this.#field_5 = arg0.field_1071.g4();
            }
        } else {
            this.#field_1 = arg0.emitterId;
            this.#field_2 = arg0.vertexA as {
                // 780 obf: bootstrap._nfa
                field_1124: Float32Array;
                // 780 obf: bootstrap._bcq
                field_1046: unknown;
            };
            this.#field_3 = arg0.vertexB as {
                // 780 obf: bootstrap._nfa
                field_1124: Float32Array;
                // 780 obf: bootstrap._bcq
                field_1046: unknown;
            };
            this.#field_4 = arg0.vertexC as {
                // 780 obf: bootstrap._nfa
                field_1124: Float32Array;
                // 780 obf: bootstrap._bcq
                field_1046: unknown;
            };
            this.#field_5 = arg0.batchGroupId;
        }
    }

    // 780 obf: bootstrap.gd._ner
    method_1012(): number {
        return this.#field_1;
    }

    // 780 obf: bootstrap.gd._nes
    method_1013(): { field_1124: Float32Array; field_1046: unknown } {
        return this.#field_2;
    }

    // 780 obf: bootstrap.gd._net
    method_1014(): { field_1124: Float32Array; field_1046: unknown } {
        return this.#field_3;
    }

    // 780 obf: bootstrap.gd._nev
    method_1015(): { field_1124: Float32Array; field_1046: unknown } {
        return this.#field_4;
    }

    // 780 obf: bootstrap.gd._nex
    method_1016(): number | undefined {
        return this.#field_5;
    }

    // 780 obf: bootstrap.gd._bcy
    serialize(): {
        emitterId: number;
        vertexA: { field_1124: Float32Array; field_1046: unknown };
        vertexB: { field_1124: Float32Array; field_1046: unknown };
        vertexC: { field_1124: Float32Array; field_1046: unknown };
        batchGroupId: number | undefined;
    } {
        return {
            emitterId: this.#field_1,
            vertexA: {
                field_1124: new Float32Array(this.#field_2.field_1124.buffer.slice(0)),
                field_1046: this.#field_2.field_1046
            },
            vertexB: {
                field_1124: new Float32Array(this.#field_3.field_1124.buffer.slice(0)),
                field_1046: this.#field_3.field_1046
            },
            vertexC: {
                field_1124: new Float32Array(this.#field_4.field_1124.buffer.slice(0)),
                field_1046: this.#field_4.field_1046
            },
            batchGroupId: this.#field_5
        };
    }

    // 780 obf: bootstrap.gd._fvq
    method_764(arg0: {
        // 780 obf: bootstrap._gcf
        method_288(arg0: unknown): void;

        // 780 obf: bootstrap._isz
        method_295(arg0: number): void;

        // 780 obf: bootstrap._isr
        method_290(arg0: number | undefined): void;
    }): void {
        arg0.method_288(this.#field_1);
        arg0.method_295(this.#field_2.field_1124[0]);
        arg0.method_295(this.#field_2.field_1124[1]);
        arg0.method_295(this.#field_2.field_1124[2]);
        arg0.method_288(this.#field_2.field_1046);
        arg0.method_295(this.#field_3.field_1124[0]);
        arg0.method_295(this.#field_3.field_1124[1]);
        arg0.method_295(this.#field_3.field_1124[2]);
        arg0.method_288(this.#field_3.field_1046);
        arg0.method_295(this.#field_4.field_1124[0]);
        arg0.method_295(this.#field_4.field_1124[1]);
        arg0.method_295(this.#field_4.field_1124[2]);
        arg0.method_288(this.#field_4.field_1046);
        arg0.method_290(this.#field_5);
    }

    // 780 obf: bootstrap.gd.transform
    transform(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        mat4.method_38(arg0, this.#field_2.field_1124);
        mat4.method_38(arg0, this.#field_3.field_1124);
        mat4.method_38(arg0, this.#field_4.field_1124);
    }

    // 780 obf: bootstrap.gd.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_2.field_1124,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_3.field_1124,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.#field_4.field_1124,
            arg0
        );
    }

    // 780 obf: bootstrap.gd.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_38(arg0, this.#field_2.field_1124);
        quat4.method_38(arg0, this.#field_3.field_1124);
        quat4.method_38(arg0, this.#field_4.field_1124);
    }
}
