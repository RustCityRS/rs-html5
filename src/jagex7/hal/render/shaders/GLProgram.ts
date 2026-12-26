import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// Candidate method: _usz = getSetterForType
// Candidate method: _uta = isMatrixType
// Candidate method: _utc = setUniform

// 854 obf: bootstrap.uo.b
const field_4465 = false;

// 854 obf: bootstrap.uo
export class GLProgram {
    // 854 obf: bootstrap.uo._bi
    field_261!: {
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
        method_261: () => void;
    };
    // 854 obf: bootstrap.uo._khl
    effectList$0!: EffectList;
    // 854 obf: bootstrap.uo._jlj
    vertexSource: unknown;
    // 854 obf: bootstrap.uo.vertexShader
    vertexShader: unknown;
    // 854 obf: bootstrap.uo._usq
    private field_404: unknown;
    // 854 obf: bootstrap.uo.fragmentShader
    fragmentShader: unknown;
    // 854 obf: bootstrap.uo._uss
    private field_405: unknown;
    // 854 obf: bootstrap.uo._duw
    field_400: number;
    // 854 obf: bootstrap.uo._ure
    private field_406: number;
    // 854 obf: bootstrap.uo._urf
    private field_407: number;
    // 854 obf: bootstrap.uo._ofo
    field_403!: number;
    // 854 obf: bootstrap.uo._urg
    private readonly field_408: {
        uniformLocation: WebGLUniformLocation | null;
        field_409: { method_117: (arg0: undefined, arg1: unknown) => unknown; method_116: (arg0: undefined, arg1: unknown) => void };
        field_410: {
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
        field_411: boolean;
        field_412: undefined;
    }[];
    // 854 obf: bootstrap.uo._bqw
    field_413: undefined;
    // 854 obf: bootstrap.uo._urh
    private readonly field_414: number[];
    // 854 obf: bootstrap.uo._urj
    private field_415: number;

    // 854 obf: bootstrap.uo.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._ofo
        field_403: number;
        // 854 obf: bootstrap._bi
        field_261: unknown;
        // 854 obf: bootstrap._kr
        field_373: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_241: () => unknown };
        // 854 obf: bootstrap._kt
        field_374: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_241: () => unknown };
        // 854 obf: bootstrap._khl
        effectList$0: EffectList;
    }) {
        if (arg0.field_403 === undefined || arg0.field_261 === undefined || arg0.field_373 === undefined || arg0.field_374 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1806 ');
        }
        this.field_400 = 0;
        this.field_406 = 0;
        this.field_407 = 0;

        this.field_408 = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            field_409: { method_117: (arg0: undefined, arg1: unknown) => unknown; method_116: (arg0: undefined, arg1: unknown) => void };
            field_410: {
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
            field_411: boolean;
            field_412: undefined;
        }>(0);
        this.field_413 = undefined;
        this.field_414 = new Array<number>(0);
        this.field_415 = -1;

        this.method_1(arg0);
    }

    // 854 obf: bootstrap.uo._bfe
    getID(): number {
        return this.field_403;
    }

    // 854 obf: bootstrap.uo._urq
    method_262(): EffectList {
        return this.effectList$0;
    }

    // 854 obf: bootstrap.uo._urr
    method_263(): unknown {
        return this.field_405;
    }

    // 854 obf: bootstrap.uo._urs
    method_264(): unknown {
        return this.vertexSource;
    }

    // 854 obf: bootstrap.uo._uru
    method_265(): unknown {
        return this.field_404;
    }

    // 854 obf: bootstrap.uo._urw
    method_266(): void {
        this.field_400 = Date.now();
    }

    // 854 obf: bootstrap.uo._urx
    method_267(arg0: number): void {
        this.field_400 = arg0;
    }

    // 854 obf: bootstrap.uo._urz
    method_268(): number {
        return this.field_400;
    }

    // 854 obf: bootstrap.uo._usa
    method_269(): void {
        this.field_406 = 0;
        this.field_407 = 0;
    }

    // 854 obf: bootstrap.uo._usc
    method_270(): number {
        return this.field_406;
    }

    // 854 obf: bootstrap.uo._usf
    method_271(): void {
        this.field_406++;
    }

    // 854 obf: bootstrap.uo._usg
    method_272(): number {
        return this.field_407;
    }

    // 854 obf: bootstrap.uo._usi
    method_273(): void {
        this.field_407++;
    }

    // 854 obf: bootstrap.uo._usj
    method_274(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.field_408[arg0] === undefined) {
            return undefined;
        } else {
            return this.field_408[arg0].uniformLocation;
        }
    }

    // 854 obf: bootstrap.uo._usl
    method_275(): number[] {
        return this.field_414;
    }

    // 854 obf: bootstrap.uo._usn
    method_276(arg0: number): number {
        return this.field_414[arg0];
    }

    // 854 obf: bootstrap.uo._usp
    method_277(): number {
        return this.field_415;
    }

    // 854 obf: bootstrap.uo._bg
    method_1(arg0: {
        // 854 obf: bootstrap._ofo
        field_403: number;
        // 854 obf: bootstrap._bi
        field_261: unknown;
        // 854 obf: bootstrap._kr
        field_373: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_241: () => unknown };
        // 854 obf: bootstrap._kt
        field_374: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_241: () => unknown };
        // 854 obf: bootstrap._khl
        effectList$0: EffectList;
    }): void {
        this.field_403 = arg0.field_403;
        this.field_261 = arg0.field_261 as {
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
            method_261: () => void;
        };
        const var1 = arg0.field_373;
        const var2 = arg0.field_374;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_261.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_405 = var3.createProgram();
        var3.attachShader(this.field_405, var4);
        var3.attachShader(this.field_405, var6);
        var3.linkProgram(this.field_405);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 854 obf: bootstrap._dmg
                isAttribute: unknown;
                // 854 obf: bootstrap.name
                name: string;
                // 854 obf: bootstrap.id
                id: number;
                // 854 obf: bootstrap.type
                type: { method_115: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_405, var10.name);
                if (var11 === undefined) {
                    throw new Error('1810 ' + var10.name + '1810 ' + var1.method_241());
                }
                (this.field_408[var10.id] as
                    | NonNullable<typeof this.field_408>[number]
                    | {
                          uniformLocation: {} | null;
                          field_409: { method_115: () => unknown };
                          field_410: unknown;
                          field_411: boolean;
                          field_412: unknown;
                      }) = {
                    uniformLocation: var11,
                    field_409: var10.type,
                    field_410: this.method_278(var10),
                    field_411: this.method_279(var10),
                    field_412: var10.type !== undefined ? var10.type.method_115() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_405, var10.name);
                if (var12 === -1) {
                    throw new Error('1811 ' + var10.name + '1811 ' + var1.method_241());
                }
                this.field_414[var10.id] = var12;
                if (var12 > this.field_415) {
                    this.field_415 = var12;
                }
            }
        }
        const var13 = var2.getShaderConstants(this.effectList$0);
        for (let var14 = 0; var14 < var13.length; var14++) {
            const var15 = var13[var14] as {
                // 854 obf: bootstrap._dmg
                isAttribute: unknown;
                // 854 obf: bootstrap.name
                name: string;
                // 854 obf: bootstrap.id
                id: number;
                // 854 obf: bootstrap.type
                type: { method_115: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1812 ' + var14 + '1812 ' + var2.method_241());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_405, var15.name);
                if (var16 === undefined) {
                    throw new Error('1813 ' + var15.name + '1813 ' + var2.method_241());
                }
                (this.field_408[var15.id] as
                    | NonNullable<typeof this.field_408>[number]
                    | {
                          uniformLocation: {} | null;
                          field_409: { method_115: () => unknown };
                          field_410: unknown;
                          field_411: boolean;
                          field_412: unknown;
                      }) = {
                    uniformLocation: var16,
                    field_409: var15.type,
                    field_410: this.method_278(var15),
                    field_411: this.method_279(var15),
                    field_412: var15.type !== undefined ? var15.type.method_115() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1814 ' + var15.name + '1814 ' + var2.method_241());
            }
        }
    }

    // 854 obf: bootstrap.uo._usz
    method_278(arg0: {
        // 854 obf: bootstrap.type
        type: { method_115: () => unknown };
    }): unknown {
        if (arg0.type === GLType.field_70 || arg0.type === GLType.field_71) {
            return this.field_261.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.field_72 || arg0.type === GLType.field_73) {
            return this.field_261.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.field_74) {
            return this.field_261.gl.uniform1f;
        }
        if (arg0.type === GLType.field_76) {
            return this.field_261.gl.uniform2fv;
        }
        if (arg0.type === GLType.field_77 || arg0.type === GLType.field_80) {
            return this.field_261.gl.uniform3fv;
        }
        if (arg0.type === GLType.field_78 || arg0.type === GLType.field_79) {
            return this.field_261.gl.uniform4fv;
        }
        if (arg0.type === GLType.field_81) {
            return this.field_261.gl.uniform1i;
        }
        if (arg0.type === GLType.field_82) {
            return this.field_261.gl.uniform1iv;
        }
    }

    // 854 obf: bootstrap.uo._uta
    method_279(arg0: {
        // 854 obf: bootstrap.type
        type: { method_115: () => unknown };
    }): boolean {
        if (arg0.type === GLType.field_70 || arg0.type === GLType.field_72) {
            return true;
        }
        if (arg0.type === GLType.field_71 || arg0.type === GLType.field_73) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: bootstrap.uo._utc
    method_133(
        arg0: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_408[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.field_409.method_117(var1.field_412, arg1)) {
            return;
        }
        if (var1.field_411) {
            var1.field_410.call(this.field_261.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_410.call(this.field_261.gl, var1.uniformLocation, arg1);
        }
        this.field_261.method_261();
    }

    // 854 obf: bootstrap.uo._ute
    method_280(
        arg0: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_408[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.field_409.method_116(var1.field_412, arg1);
        if (var1.field_411) {
            var1.field_410.call(this.field_261.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_410.call(this.field_261.gl, var1.uniformLocation, arg1);
        }
        this.field_261.method_261();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
