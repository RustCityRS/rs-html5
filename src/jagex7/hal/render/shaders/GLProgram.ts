import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// Candidate method: _usw = getSetterForType
// Candidate method: _usy = isMatrixType
// Candidate method: _usz = setUniform

// 855 obf: bootstrap.bsh.b
const field_4571 = false;

// 855 obf: bootstrap.bsh
export class GLProgram {
    // 855 obf: bootstrap.bsh._bi
    field_129!: {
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
        method_394: () => void;
    };
    // 855 obf: bootstrap.bsh._khy
    effectList$0!: EffectList;
    // 855 obf: bootstrap.bsh._jlq
    vertexSource: unknown;
    // 855 obf: bootstrap.bsh.vertexShader
    vertexShader: unknown;
    // 855 obf: bootstrap.bsh._usp
    private field_728: unknown;
    // 855 obf: bootstrap.bsh.fragmentShader
    fragmentShader: unknown;
    // 855 obf: bootstrap.bsh._usr
    private field_729: unknown;
    // 855 obf: bootstrap.bsh._duc
    field_730: number;
    // 855 obf: bootstrap.bsh._urg
    private field_731: number;
    // 855 obf: bootstrap.bsh._uri
    private field_732: number;
    // 855 obf: bootstrap.bsh._ogc
    field_727!: number;
    // 855 obf: bootstrap.bsh._urj
    private readonly field_733: {
        uniformLocation: WebGLUniformLocation | null;
        field_734: { method_141: (arg0: undefined, arg1: unknown) => unknown; method_140: (arg0: undefined, arg1: unknown) => void };
        field_735: {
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
        field_736: boolean;
        field_737: undefined;
    }[];
    // 855 obf: bootstrap.bsh._bqo
    field_738: undefined;
    // 855 obf: bootstrap.bsh._urk
    private readonly field_739: number[];
    // 855 obf: bootstrap.bsh._urm
    private field_740: number;

    // 855 obf: bootstrap.bsh.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._ogc
        field_727: number;
        // 855 obf: bootstrap._bi
        field_129: unknown;
        // 855 obf: bootstrap._kp
        field_696: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_357: () => unknown };
        // 855 obf: bootstrap._kq
        field_697: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_357: () => unknown };
        // 855 obf: bootstrap._khy
        effectList$0: EffectList;
    }) {
        if (arg0.field_727 === undefined || arg0.field_129 === undefined || arg0.field_696 === undefined || arg0.field_697 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1597 ');
        }
        this.field_730 = 0;
        this.field_731 = 0;
        this.field_732 = 0;

        this.field_733 = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            field_734: { method_141: (arg0: undefined, arg1: unknown) => unknown; method_140: (arg0: undefined, arg1: unknown) => void };
            field_735: {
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
            field_736: boolean;
            field_737: undefined;
        }>(0);
        this.field_738 = undefined;
        this.field_739 = new Array<number>(0);
        this.field_740 = -1;

        this.method_1(arg0);
    }

    // 855 obf: bootstrap.bsh._bfd
    getID(): number {
        return this.field_727;
    }

    // 855 obf: bootstrap.bsh._urt
    method_395(): EffectList {
        return this.effectList$0;
    }

    // 855 obf: bootstrap.bsh._urv
    method_396(): unknown {
        return this.field_729;
    }

    // 855 obf: bootstrap.bsh._urx
    method_397(): unknown {
        return this.vertexSource;
    }

    // 855 obf: bootstrap.bsh._urz
    method_398(): unknown {
        return this.field_728;
    }

    // 855 obf: bootstrap.bsh._usa
    method_399(): void {
        this.field_730 = Date.now();
    }

    // 855 obf: bootstrap.bsh._usb
    method_400(arg0: number): void {
        this.field_730 = arg0;
    }

    // 855 obf: bootstrap.bsh._usc
    method_401(): number {
        return this.field_730;
    }

    // 855 obf: bootstrap.bsh._usd
    method_402(): void {
        this.field_731 = 0;
        this.field_732 = 0;
    }

    // 855 obf: bootstrap.bsh._usf
    method_403(): number {
        return this.field_731;
    }

    // 855 obf: bootstrap.bsh._ush
    method_404(): void {
        this.field_731++;
    }

    // 855 obf: bootstrap.bsh._usi
    method_405(): number {
        return this.field_732;
    }

    // 855 obf: bootstrap.bsh._usj
    method_406(): void {
        this.field_732++;
    }

    // 855 obf: bootstrap.bsh._usk
    method_407(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.field_733[arg0] === undefined) {
            return undefined;
        } else {
            return this.field_733[arg0].uniformLocation;
        }
    }

    // 855 obf: bootstrap.bsh._usl
    method_408(): number[] {
        return this.field_739;
    }

    // 855 obf: bootstrap.bsh._usm
    method_409(arg0: number): number {
        return this.field_739[arg0];
    }

    // 855 obf: bootstrap.bsh._uso
    method_410(): number {
        return this.field_740;
    }

    // 855 obf: bootstrap.bsh._bg
    method_1(arg0: {
        // 855 obf: bootstrap._ogc
        field_727: number;
        // 855 obf: bootstrap._bi
        field_129: unknown;
        // 855 obf: bootstrap._kp
        field_696: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_357: () => unknown };
        // 855 obf: bootstrap._kq
        field_697: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_357: () => unknown };
        // 855 obf: bootstrap._khy
        effectList$0: EffectList;
    }): void {
        this.field_727 = arg0.field_727;
        this.field_129 = arg0.field_129 as {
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
            method_394: () => void;
        };
        const var1 = arg0.field_696;
        const var2 = arg0.field_697;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_129.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_729 = var3.createProgram();
        var3.attachShader(this.field_729, var4);
        var3.attachShader(this.field_729, var6);
        var3.linkProgram(this.field_729);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 855 obf: bootstrap._dlp
                isAttribute: unknown;
                // 855 obf: bootstrap.name
                name: string;
                // 855 obf: bootstrap.id
                id: number;
                // 855 obf: bootstrap.type
                type: { method_139: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_729, var10.name);
                if (var11 === undefined) {
                    throw new Error('1601 ' + var10.name + '1601 ' + var1.method_357());
                }
                (this.field_733[var10.id] as
                    | NonNullable<typeof this.field_733>[number]
                    | {
                          uniformLocation: {} | null;
                          field_734: { method_139: () => unknown };
                          field_735: unknown;
                          field_736: boolean;
                          field_737: unknown;
                      }) = {
                    uniformLocation: var11,
                    field_734: var10.type,
                    field_735: this.method_411(var10),
                    field_736: this.method_412(var10),
                    field_737: var10.type !== undefined ? var10.type.method_139() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_729, var10.name);
                if (var12 === -1) {
                    throw new Error('1602 ' + var10.name + '1602 ' + var1.method_357());
                }
                this.field_739[var10.id] = var12;
                if (var12 > this.field_740) {
                    this.field_740 = var12;
                }
            }
        }
        const var13 = var2.getShaderConstants(this.effectList$0);
        for (let var14 = 0; var14 < var13.length; var14++) {
            const var15 = var13[var14] as {
                // 855 obf: bootstrap._dlp
                isAttribute: unknown;
                // 855 obf: bootstrap.name
                name: string;
                // 855 obf: bootstrap.id
                id: number;
                // 855 obf: bootstrap.type
                type: { method_139: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1603 ' + var14 + '1603 ' + var2.method_357());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_729, var15.name);
                if (var16 === undefined) {
                    throw new Error('1604 ' + var15.name + '1604 ' + var2.method_357());
                }
                (this.field_733[var15.id] as
                    | NonNullable<typeof this.field_733>[number]
                    | {
                          uniformLocation: {} | null;
                          field_734: { method_139: () => unknown };
                          field_735: unknown;
                          field_736: boolean;
                          field_737: unknown;
                      }) = {
                    uniformLocation: var16,
                    field_734: var15.type,
                    field_735: this.method_411(var15),
                    field_736: this.method_412(var15),
                    field_737: var15.type !== undefined ? var15.type.method_139() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1605 ' + var15.name + '1605 ' + var2.method_357());
            }
        }
    }

    // 855 obf: bootstrap.bsh._usw
    method_411(arg0: {
        // 855 obf: bootstrap.type
        type: { method_139: () => unknown };
    }): unknown {
        if (arg0.type === GLType.field_158 || arg0.type === GLType.field_159) {
            return this.field_129.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.field_160 || arg0.type === GLType.field_161) {
            return this.field_129.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.field_162) {
            return this.field_129.gl.uniform1f;
        }
        if (arg0.type === GLType.field_164) {
            return this.field_129.gl.uniform2fv;
        }
        if (arg0.type === GLType.field_165 || arg0.type === GLType.field_168) {
            return this.field_129.gl.uniform3fv;
        }
        if (arg0.type === GLType.field_166 || arg0.type === GLType.field_167) {
            return this.field_129.gl.uniform4fv;
        }
        if (arg0.type === GLType.field_169) {
            return this.field_129.gl.uniform1i;
        }
        if (arg0.type === GLType.field_170) {
            return this.field_129.gl.uniform1iv;
        }
    }

    // 855 obf: bootstrap.bsh._usy
    method_412(arg0: {
        // 855 obf: bootstrap.type
        type: { method_139: () => unknown };
    }): boolean {
        if (arg0.type === GLType.field_158 || arg0.type === GLType.field_160) {
            return true;
        }
        if (arg0.type === GLType.field_159 || arg0.type === GLType.field_161) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: bootstrap.bsh._usz
    method_413(
        arg0: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_733[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.field_734.method_141(var1.field_737, arg1)) {
            return;
        }
        if (var1.field_736) {
            var1.field_735.call(this.field_129.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_735.call(this.field_129.gl, var1.uniformLocation, arg1);
        }
        this.field_129.method_394();
    }

    // 855 obf: bootstrap.bsh._uta
    method_414(
        arg0: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_733[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.field_734.method_140(var1.field_737, arg1);
        if (var1.field_736) {
            var1.field_735.call(this.field_129.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_735.call(this.field_129.gl, var1.uniformLocation, arg1);
        }
        this.field_129.method_394();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
