import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// Candidate method: _trd = getSetterForType
// Candidate method: _trf = isMatrixType
// Candidate method: _trg = setUniform

// 789 obf: bootstrap.bdo.b
const field_4552 = false;

// 789 obf: bootstrap.bdo
export class GLProgram {
    // 789 obf: bootstrap.bdo._bj
    field_259!: {
        gl: {
            createShader: (arg0: unknown) => unknown;
            VERTEX_SHADER: unknown;
            shaderSource: (arg0: unknown, arg1: unknown) => void;
            compileShader: (arg0: unknown) => void;
            FRAGMENT_SHADER: unknown;
            createProgram: () => unknown;
            attachShader: (arg0: unknown, arg1: unknown) => void;
            linkProgram: (arg0: unknown) => void;
            deleteShader: (arg0: unknown) => void;
            getUniformLocation: (arg0: unknown, arg1: unknown) => WebGLUniformLocation | null;
            getAttribLocation: (arg0: unknown, arg1: unknown) => number;
            uniformMatrix3fv: unknown;
            uniformMatrix4fv: unknown;
            uniform1f: unknown;
            uniform2fv: unknown;
            uniform3fv: unknown;
            uniform4fv: unknown;
            uniform1i: unknown;
            uniform1iv: unknown;
        };
        method_475: () => void;
    };
    // 789 obf: bootstrap.bdo._jzk
    effectList$0!: EffectList;
    // 789 obf: bootstrap.bdo._jcy
    vertexSource: unknown;
    // 789 obf: bootstrap.bdo.vertexShader
    vertexShader: unknown;
    // 789 obf: bootstrap.bdo._tqw
    private field_689: unknown;
    // 789 obf: bootstrap.bdo.fragmentShader
    fragmentShader: unknown;
    // 789 obf: bootstrap.bdo._tqx
    private field_690: unknown;
    // 789 obf: bootstrap.bdo._dvm
    field_691: number;
    // 789 obf: bootstrap.bdo._tpi
    private field_692: number;
    // 789 obf: bootstrap.bdo._tpk
    private field_693: number;
    // 789 obf: bootstrap.bdo._nsk
    field_688!: number;
    // 789 obf: bootstrap.bdo._tpm
    private readonly field_694: {
        uniformLocation: WebGLUniformLocation | null;
        field_695: { method_243: (arg0: undefined, arg1: unknown) => unknown; method_242: (arg0: undefined, arg1: unknown) => void };
        field_696: {
            call: (
                arg0: {
                    createShader: unknown;
                    VERTEX_SHADER: unknown;
                    shaderSource: unknown;
                    compileShader: unknown;
                    FRAGMENT_SHADER: unknown;
                    createProgram: unknown;
                    attachShader: unknown;
                    linkProgram: unknown;
                    deleteShader: unknown;
                    getUniformLocation: unknown;
                    getAttribLocation: unknown;
                    uniformMatrix3fv: unknown;
                    uniformMatrix4fv: unknown;
                    uniform1f: unknown;
                    uniform2fv: unknown;
                    uniform3fv: unknown;
                    uniform4fv: unknown;
                    uniform1i: unknown;
                    uniform1iv: unknown;
                },
                arg1: unknown,
                arg2: unknown,
                arg3?: unknown
            ) => void;
        };
        field_697: boolean;
        field_698: undefined;
    }[];
    // 789 obf: bootstrap.bdo._bqo
    field_699: undefined;
    // 789 obf: bootstrap.bdo._tpo
    private readonly field_700: number[];
    // 789 obf: bootstrap.bdo._tpq
    private field_701: number;

    // 789 obf: bootstrap.bdo.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._nsk
        field_688: number;
        // 789 obf: bootstrap._bj
        field_259: unknown;
        // 789 obf: bootstrap._kj
        field_661: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_461: () => unknown };
        // 789 obf: bootstrap._kl
        field_662: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_461: () => unknown };
        // 789 obf: bootstrap._jzk
        effectList$0: EffectList;
    }) {
        if (arg0.field_688 === undefined || arg0.field_259 === undefined || arg0.field_661 === undefined || arg0.field_662 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1210 ');
        }
        this.field_691 = 0;
        this.field_692 = 0;
        this.field_693 = 0;

        this.field_694 = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            field_695: { method_243: (arg0: undefined, arg1: unknown) => unknown; method_242: (arg0: undefined, arg1: unknown) => void };
            field_696: {
                call: (
                    arg0: {
                        createShader: unknown;
                        VERTEX_SHADER: unknown;
                        shaderSource: unknown;
                        compileShader: unknown;
                        FRAGMENT_SHADER: unknown;
                        createProgram: unknown;
                        attachShader: unknown;
                        linkProgram: unknown;
                        deleteShader: unknown;
                        getUniformLocation: unknown;
                        getAttribLocation: unknown;
                        uniformMatrix3fv: unknown;
                        uniformMatrix4fv: unknown;
                        uniform1f: unknown;
                        uniform2fv: unknown;
                        uniform3fv: unknown;
                        uniform4fv: unknown;
                        uniform1i: unknown;
                        uniform1iv: unknown;
                    },
                    arg1: unknown,
                    arg2: unknown,
                    arg3?: unknown
                ) => void;
            };
            field_697: boolean;
            field_698: undefined;
        }>(0);
        this.field_699 = undefined;
        this.field_700 = new Array<number>(0);
        this.field_701 = -1;

        this.method_27(arg0);
    }

    // 789 obf: bootstrap.bdo._ber
    getID(): number {
        return this.field_688;
    }

    // 789 obf: bootstrap.bdo._tpw
    method_476(): EffectList {
        return this.effectList$0;
    }

    // 789 obf: bootstrap.bdo._tpy
    method_477(): unknown {
        return this.field_690;
    }

    // 789 obf: bootstrap.bdo._tqa
    method_478(): unknown {
        return this.vertexSource;
    }

    // 789 obf: bootstrap.bdo._tqb
    method_479(): unknown {
        return this.field_689;
    }

    // 789 obf: bootstrap.bdo._tqc
    method_480(): void {
        this.field_691 = Date.now();
    }

    // 789 obf: bootstrap.bdo._tqe
    method_481(arg0: number): void {
        this.field_691 = arg0;
    }

    // 789 obf: bootstrap.bdo._tqf
    method_482(): number {
        return this.field_691;
    }

    // 789 obf: bootstrap.bdo._tqh
    method_483(): void {
        this.field_692 = 0;
        this.field_693 = 0;
    }

    // 789 obf: bootstrap.bdo._tqj
    method_484(): number {
        return this.field_692;
    }

    // 789 obf: bootstrap.bdo._tqk
    method_485(): void {
        this.field_692++;
    }

    // 789 obf: bootstrap.bdo._tqm
    method_486(): number {
        return this.field_693;
    }

    // 789 obf: bootstrap.bdo._tqn
    method_487(): void {
        this.field_693++;
    }

    // 789 obf: bootstrap.bdo._tqo
    method_488(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.field_694[arg0] === undefined) {
            return undefined;
        } else {
            return this.field_694[arg0].uniformLocation;
        }
    }

    // 789 obf: bootstrap.bdo._tqq
    method_489(): number[] {
        return this.field_700;
    }

    // 789 obf: bootstrap.bdo._tqs
    method_490(arg0: number): number {
        return this.field_700[arg0];
    }

    // 789 obf: bootstrap.bdo._tqu
    method_491(): number {
        return this.field_701;
    }

    // 789 obf: bootstrap.bdo._bi
    method_27(arg0: {
        // 789 obf: bootstrap._nsk
        field_688: number;
        // 789 obf: bootstrap._bj
        field_259: unknown;
        // 789 obf: bootstrap._kj
        field_661: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_461: () => unknown };
        // 789 obf: bootstrap._kl
        field_662: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_461: () => unknown };
        // 789 obf: bootstrap._jzk
        effectList$0: EffectList;
    }): void {
        this.field_688 = arg0.field_688;
        this.field_259 = arg0.field_259 as {
            gl: {
                createShader: (arg0: unknown) => unknown;
                VERTEX_SHADER: unknown;
                shaderSource: (arg0: unknown, arg1: unknown) => void;
                compileShader: (arg0: unknown) => void;
                FRAGMENT_SHADER: unknown;
                createProgram: () => unknown;
                attachShader: (arg0: unknown, arg1: unknown) => void;
                linkProgram: (arg0: unknown) => void;
                deleteShader: (arg0: unknown) => void;
                getUniformLocation: (arg0: unknown, arg1: unknown) => WebGLUniformLocation | null;
                getAttribLocation: (arg0: unknown, arg1: unknown) => number;
                uniformMatrix3fv: unknown;
                uniformMatrix4fv: unknown;
                uniform1f: unknown;
                uniform2fv: unknown;
                uniform3fv: unknown;
                uniform4fv: unknown;
                uniform1i: unknown;
                uniform1iv: unknown;
            };
            method_475: () => void;
        };
        const var1 = arg0.field_661;
        const var2 = arg0.field_662;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_259.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_690 = var3.createProgram();
        var3.attachShader(this.field_690, var4);
        var3.attachShader(this.field_690, var6);
        var3.linkProgram(this.field_690);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 789 obf: bootstrap._dne
                isAttribute: unknown;
                // 789 obf: bootstrap.name
                name: string;
                // 789 obf: bootstrap.id
                id: number;
                // 789 obf: bootstrap.type
                type: { method_241: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_690, var10.name);
                if (var11 === undefined) {
                    throw new Error('1214 ' + var10.name + '1214 ' + var1.method_461());
                }
                (this.field_694[var10.id] as
                    | NonNullable<typeof this.field_694>[number]
                    | {
                          uniformLocation: {} | null;
                          field_695: { method_241: () => unknown };
                          field_696: unknown;
                          field_697: boolean;
                          field_698: unknown;
                      }) = {
                    uniformLocation: var11,
                    field_695: var10.type,
                    field_696: this.method_492(var10),
                    field_697: this.method_493(var10),
                    field_698: var10.type !== undefined ? var10.type.method_241() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_690, var10.name);
                if (var12 === -1) {
                    throw new Error('1215 ' + var10.name + '1215 ' + var1.method_461());
                }
                this.field_700[var10.id] = var12;
                if (var12 > this.field_701) {
                    this.field_701 = var12;
                }
            }
        }
        const var13 = var2.getShaderConstants(this.effectList$0);
        for (let var14 = 0; var14 < var13.length; var14++) {
            const var15 = var13[var14] as {
                // 789 obf: bootstrap._dne
                isAttribute: unknown;
                // 789 obf: bootstrap.name
                name: string;
                // 789 obf: bootstrap.id
                id: number;
                // 789 obf: bootstrap.type
                type: { method_241: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1216 ' + var14 + '1216 ' + var2.method_461());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_690, var15.name);
                if (var16 === undefined) {
                    throw new Error('1217 ' + var15.name + '1217 ' + var2.method_461());
                }
                (this.field_694[var15.id] as
                    | NonNullable<typeof this.field_694>[number]
                    | {
                          uniformLocation: {} | null;
                          field_695: { method_241: () => unknown };
                          field_696: unknown;
                          field_697: boolean;
                          field_698: unknown;
                      }) = {
                    uniformLocation: var16,
                    field_695: var15.type,
                    field_696: this.method_492(var15),
                    field_697: this.method_493(var15),
                    field_698: var15.type !== undefined ? var15.type.method_241() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1218 ' + var15.name + '1218 ' + var2.method_461());
            }
        }
    }

    // 789 obf: bootstrap.bdo._trd
    method_492(arg0: {
        // 789 obf: bootstrap.type
        type: { method_241: () => unknown };
    }): unknown {
        if (arg0.type === GLType.field_327 || arg0.type === GLType.field_328) {
            return this.field_259.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.field_329 || arg0.type === GLType.field_330) {
            return this.field_259.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.field_331) {
            return this.field_259.gl.uniform1f;
        }
        if (arg0.type === GLType.field_333) {
            return this.field_259.gl.uniform2fv;
        }
        if (arg0.type === GLType.field_334 || arg0.type === GLType.field_337) {
            return this.field_259.gl.uniform3fv;
        }
        if (arg0.type === GLType.field_335 || arg0.type === GLType.field_336) {
            return this.field_259.gl.uniform4fv;
        }
        if (arg0.type === GLType.field_338) {
            return this.field_259.gl.uniform1i;
        }
        if (arg0.type === GLType.field_339) {
            return this.field_259.gl.uniform1iv;
        }
    }

    // 789 obf: bootstrap.bdo._trf
    method_493(arg0: {
        // 789 obf: bootstrap.type
        type: { method_241: () => unknown };
    }): boolean {
        if (arg0.type === GLType.field_327 || arg0.type === GLType.field_329) {
            return true;
        }
        if (arg0.type === GLType.field_328 || arg0.type === GLType.field_330) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: bootstrap.bdo._trg
    method_494(
        arg0: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_694[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.field_695.method_243(var1.field_698, arg1)) {
            return;
        }
        if (var1.field_697) {
            var1.field_696.call(this.field_259.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_696.call(this.field_259.gl, var1.uniformLocation, arg1);
        }
        this.field_259.method_475();
    }

    // 789 obf: bootstrap.bdo._trh
    method_495(
        arg0: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_694[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.field_695.method_242(var1.field_698, arg1);
        if (var1.field_697) {
            var1.field_696.call(this.field_259.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_696.call(this.field_259.gl, var1.uniformLocation, arg1);
        }
        this.field_259.method_475();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
