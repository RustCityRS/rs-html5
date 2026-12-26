import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// Candidate method: _ufz = getSetterForType
// Candidate method: _uga = isMatrixType
// Candidate method: _ugc = setUniform

// 822 obf: bootstrap.og.b
const field_4503 = false;

// 822 obf: bootstrap.og
export class GLProgram {
    // 822 obf: bootstrap.og._bi
    field_236!: {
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
        method_298: () => void;
    };
    // 822 obf: bootstrap.og._kdw
    effectList$0!: EffectList;
    // 822 obf: bootstrap.og._jic
    vertexSource: unknown;
    // 822 obf: bootstrap.og.vertexShader
    vertexShader: unknown;
    // 822 obf: bootstrap.og._uft
    private field_486: unknown;
    // 822 obf: bootstrap.og.fragmentShader
    fragmentShader: unknown;
    // 822 obf: bootstrap.og._ufu
    private field_487: unknown;
    // 822 obf: bootstrap.og._dxg
    field_481: number;
    // 822 obf: bootstrap.og._ueh
    private field_488: number;
    // 822 obf: bootstrap.og._uej
    private field_489: number;
    // 822 obf: bootstrap.og._oae
    field_485!: number;
    // 822 obf: bootstrap.og._uek
    private readonly field_490: {
        uniformLocation: WebGLUniformLocation | null;
        field_491: { method_141: (arg0: undefined, arg1: unknown) => unknown; method_140: (arg0: undefined, arg1: unknown) => void };
        field_492: {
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
        field_493: boolean;
        field_494: undefined;
    }[];
    // 822 obf: bootstrap.og._bqo
    field_495: undefined;
    // 822 obf: bootstrap.og._uel
    private readonly field_496: number[];
    // 822 obf: bootstrap.og._uen
    private field_497: number;

    // 822 obf: bootstrap.og.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._oae
        field_485: number;
        // 822 obf: bootstrap._bi
        field_236: unknown;
        // 822 obf: bootstrap._kp
        field_452: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_214: () => unknown };
        // 822 obf: bootstrap._kq
        field_453: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_214: () => unknown };
        // 822 obf: bootstrap._kdw
        effectList$0: EffectList;
    }) {
        if (arg0.field_485 === undefined || arg0.field_236 === undefined || arg0.field_452 === undefined || arg0.field_453 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1527 ');
        }
        this.field_481 = 0;
        this.field_488 = 0;
        this.field_489 = 0;

        this.field_490 = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            field_491: { method_141: (arg0: undefined, arg1: unknown) => unknown; method_140: (arg0: undefined, arg1: unknown) => void };
            field_492: {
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
            field_493: boolean;
            field_494: undefined;
        }>(0);
        this.field_495 = undefined;
        this.field_496 = new Array<number>(0);
        this.field_497 = -1;

        this.method_1(arg0);
    }

    // 822 obf: bootstrap.og._bfm
    getID(): number {
        return this.field_485;
    }

    // 822 obf: bootstrap.og._ueu
    method_198(): EffectList {
        return this.effectList$0;
    }

    // 822 obf: bootstrap.og._uev
    method_299(): unknown {
        return this.field_487;
    }

    // 822 obf: bootstrap.og._uex
    method_300(): unknown {
        return this.vertexSource;
    }

    // 822 obf: bootstrap.og._uey
    method_301(): unknown {
        return this.field_486;
    }

    // 822 obf: bootstrap.og._ufa
    method_302(): void {
        this.field_481 = Date.now();
    }

    // 822 obf: bootstrap.og._ufb
    method_303(arg0: number): void {
        this.field_481 = arg0;
    }

    // 822 obf: bootstrap.og._ufd
    method_304(): number {
        return this.field_481;
    }

    // 822 obf: bootstrap.og._ufe
    method_305(): void {
        this.field_488 = 0;
        this.field_489 = 0;
    }

    // 822 obf: bootstrap.og._ufg
    method_306(): number {
        return this.field_488;
    }

    // 822 obf: bootstrap.og._ufh
    method_307(): void {
        this.field_488++;
    }

    // 822 obf: bootstrap.og._ufi
    method_308(): number {
        return this.field_489;
    }

    // 822 obf: bootstrap.og._ufj
    method_309(): void {
        this.field_489++;
    }

    // 822 obf: bootstrap.og._ufl
    method_310(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.field_490[arg0] === undefined) {
            return undefined;
        } else {
            return this.field_490[arg0].uniformLocation;
        }
    }

    // 822 obf: bootstrap.og._ufn
    method_311(): number[] {
        return this.field_496;
    }

    // 822 obf: bootstrap.og._ufp
    method_312(arg0: number): number {
        return this.field_496[arg0];
    }

    // 822 obf: bootstrap.og._ufr
    method_313(): number {
        return this.field_497;
    }

    // 822 obf: bootstrap.og._bg
    method_1(arg0: {
        // 822 obf: bootstrap._oae
        field_485: number;
        // 822 obf: bootstrap._bi
        field_236: unknown;
        // 822 obf: bootstrap._kp
        field_452: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_214: () => unknown };
        // 822 obf: bootstrap._kq
        field_453: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_214: () => unknown };
        // 822 obf: bootstrap._kdw
        effectList$0: EffectList;
    }): void {
        this.field_485 = arg0.field_485;
        this.field_236 = arg0.field_236 as {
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
            method_298: () => void;
        };
        const var1 = arg0.field_452;
        const var2 = arg0.field_453;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_236.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_487 = var3.createProgram();
        var3.attachShader(this.field_487, var4);
        var3.attachShader(this.field_487, var6);
        var3.linkProgram(this.field_487);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 822 obf: bootstrap._dos
                isAttribute: unknown;
                // 822 obf: bootstrap.name
                name: string;
                // 822 obf: bootstrap.id
                id: number;
                // 822 obf: bootstrap.type
                type: { method_139: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_487, var10.name);
                if (var11 === undefined) {
                    throw new Error('1531 ' + var10.name + '1531 ' + var1.method_214());
                }
                (this.field_490[var10.id] as
                    | NonNullable<typeof this.field_490>[number]
                    | {
                          uniformLocation: {} | null;
                          field_491: { method_139: () => unknown };
                          field_492: unknown;
                          field_493: boolean;
                          field_494: unknown;
                      }) = {
                    uniformLocation: var11,
                    field_491: var10.type,
                    field_492: this.method_314(var10),
                    field_493: this.method_315(var10),
                    field_494: var10.type !== undefined ? var10.type.method_139() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_487, var10.name);
                if (var12 === -1) {
                    throw new Error('1532 ' + var10.name + '1532 ' + var1.method_214());
                }
                this.field_496[var10.id] = var12;
                if (var12 > this.field_497) {
                    this.field_497 = var12;
                }
            }
        }
        const var13 = var2.getShaderConstants(this.effectList$0);
        for (let var14 = 0; var14 < var13.length; var14++) {
            const var15 = var13[var14] as {
                // 822 obf: bootstrap._dos
                isAttribute: unknown;
                // 822 obf: bootstrap.name
                name: string;
                // 822 obf: bootstrap.id
                id: number;
                // 822 obf: bootstrap.type
                type: { method_139: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1533 ' + var14 + '1533 ' + var2.method_214());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_487, var15.name);
                if (var16 === undefined) {
                    throw new Error('1534 ' + var15.name + '1534 ' + var2.method_214());
                }
                (this.field_490[var15.id] as
                    | NonNullable<typeof this.field_490>[number]
                    | {
                          uniformLocation: {} | null;
                          field_491: { method_139: () => unknown };
                          field_492: unknown;
                          field_493: boolean;
                          field_494: unknown;
                      }) = {
                    uniformLocation: var16,
                    field_491: var15.type,
                    field_492: this.method_314(var15),
                    field_493: this.method_315(var15),
                    field_494: var15.type !== undefined ? var15.type.method_139() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1535 ' + var15.name + '1535 ' + var2.method_214());
            }
        }
    }

    // 822 obf: bootstrap.og._ufz
    method_314(arg0: {
        // 822 obf: bootstrap.type
        type: { method_139: () => unknown };
    }): unknown {
        if (arg0.type === GLType.field_193 || arg0.type === GLType.field_194) {
            return this.field_236.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.field_195 || arg0.type === GLType.field_196) {
            return this.field_236.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.field_197) {
            return this.field_236.gl.uniform1f;
        }
        if (arg0.type === GLType.field_199) {
            return this.field_236.gl.uniform2fv;
        }
        if (arg0.type === GLType.field_200 || arg0.type === GLType.field_203) {
            return this.field_236.gl.uniform3fv;
        }
        if (arg0.type === GLType.field_201 || arg0.type === GLType.field_202) {
            return this.field_236.gl.uniform4fv;
        }
        if (arg0.type === GLType.field_204) {
            return this.field_236.gl.uniform1i;
        }
        if (arg0.type === GLType.field_205) {
            return this.field_236.gl.uniform1iv;
        }
    }

    // 822 obf: bootstrap.og._uga
    method_315(arg0: {
        // 822 obf: bootstrap.type
        type: { method_139: () => unknown };
    }): boolean {
        if (arg0.type === GLType.field_193 || arg0.type === GLType.field_195) {
            return true;
        }
        if (arg0.type === GLType.field_194 || arg0.type === GLType.field_196) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: bootstrap.og._ugc
    method_197(
        arg0: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_490[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.field_491.method_141(var1.field_494, arg1)) {
            return;
        }
        if (var1.field_493) {
            var1.field_492.call(this.field_236.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_492.call(this.field_236.gl, var1.uniformLocation, arg1);
        }
        this.field_236.method_298();
    }

    // 822 obf: bootstrap.og._ugd
    method_316(
        arg0: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_490[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.field_491.method_140(var1.field_494, arg1);
        if (var1.field_493) {
            var1.field_492.call(this.field_236.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_492.call(this.field_236.gl, var1.uniformLocation, arg1);
        }
        this.field_236.method_298();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
