import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// Candidate method: _tez = getSetterForType
// Candidate method: _tfb = isMatrixType
// Candidate method: _tfd = setUniform

// 780 obf: bootstrap.og.b
const field_4209 = false;

// 780 obf: bootstrap.og
export class GLProgram {
    // 780 obf: bootstrap.og._bk
    field_266!: {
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
        method_136: () => void;
    };
    // 780 obf: bootstrap.og._jwl
    field_269!: EffectList;
    // 780 obf: bootstrap.og._jbg
    vertexSource: unknown;
    // 780 obf: bootstrap.og.vertexShader
    vertexShader: unknown;
    // 780 obf: bootstrap.og._teq
    private field_270: unknown;
    // 780 obf: bootstrap.og.fragmentShader
    fragmentShader: unknown;
    // 780 obf: bootstrap.og._tes
    private field_271: unknown;
    // 780 obf: bootstrap.og._dux
    field_272: number;
    // 780 obf: bootstrap.og._tdi
    private field_273: number;
    // 780 obf: bootstrap.og._tdk
    private field_274: number;
    // 780 obf: bootstrap.og._nlk
    field_265!: number;
    // 780 obf: bootstrap.og._tdl
    private readonly field_275: {
        uniformLocation: WebGLUniformLocation | null;
        field_276: { method_64: (arg0: undefined, arg1: unknown) => unknown; method_63: (arg0: undefined, arg1: unknown) => void };
        field_277: {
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
        field_278: boolean;
        field_279: undefined;
    }[];
    // 780 obf: bootstrap.og._bqh
    field_280: undefined;
    // 780 obf: bootstrap.og._tdm
    private readonly field_281: number[];
    // 780 obf: bootstrap.og._tdo
    private field_282: number;

    // 780 obf: bootstrap.og.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._nlk
        field_265: number;
        // 780 obf: bootstrap._bk
        field_266: unknown;
        // 780 obf: bootstrap._ka
        field_267: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_135: () => unknown };
        // 780 obf: bootstrap._kc
        field_268: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_135: () => unknown };
        // 780 obf: bootstrap._jwl
        field_269: EffectList;
    }) {
        if (arg0.field_265 === undefined || arg0.field_266 === undefined || arg0.field_267 === undefined || arg0.field_268 === undefined || arg0.field_269 === undefined) {
            throw new Error('1384 ');
        }
        this.field_272 = 0;
        this.field_273 = 0;
        this.field_274 = 0;

        this.field_275 = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            field_276: { method_64: (arg0: undefined, arg1: unknown) => unknown; method_63: (arg0: undefined, arg1: unknown) => void };
            field_277: {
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
            field_278: boolean;
            field_279: undefined;
        }>(0);
        this.field_280 = undefined;
        this.field_281 = new Array<number>(0);
        this.field_282 = -1;

        this.method_7(arg0);
    }

    // 780 obf: bootstrap.og._bfj
    getID(): number {
        return this.field_265;
    }

    // 780 obf: bootstrap.og._tdt
    method_137(): EffectList {
        return this.field_269;
    }

    // 780 obf: bootstrap.og._tdu
    method_138(): unknown {
        return this.field_271;
    }

    // 780 obf: bootstrap.og._tdw
    method_139(): unknown {
        return this.vertexSource;
    }

    // 780 obf: bootstrap.og._tdy
    method_140(): unknown {
        return this.field_270;
    }

    // 780 obf: bootstrap.og._tea
    method_141(): void {
        this.field_272 = Date.now();
    }

    // 780 obf: bootstrap.og._teb
    method_142(arg0: number): void {
        this.field_272 = arg0;
    }

    // 780 obf: bootstrap.og._ted
    method_143(): number {
        return this.field_272;
    }

    // 780 obf: bootstrap.og._tef
    method_144(): void {
        this.field_273 = 0;
        this.field_274 = 0;
    }

    // 780 obf: bootstrap.og._teg
    method_145(): number {
        return this.field_273;
    }

    // 780 obf: bootstrap.og._teh
    method_146(): void {
        this.field_273++;
    }

    // 780 obf: bootstrap.og._tei
    method_147(): number {
        return this.field_274;
    }

    // 780 obf: bootstrap.og._tej
    method_148(): void {
        this.field_274++;
    }

    // 780 obf: bootstrap.og._tek
    method_149(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.field_275[arg0] === undefined) {
            return undefined;
        } else {
            return this.field_275[arg0].uniformLocation;
        }
    }

    // 780 obf: bootstrap.og._tem
    method_150(): number[] {
        return this.field_281;
    }

    // 780 obf: bootstrap.og._ten
    method_151(arg0: number): number {
        return this.field_281[arg0];
    }

    // 780 obf: bootstrap.og._teo
    method_152(): number {
        return this.field_282;
    }

    // 780 obf: bootstrap.og._bi
    method_7(arg0: {
        // 780 obf: bootstrap._nlk
        field_265: number;
        // 780 obf: bootstrap._bk
        field_266: unknown;
        // 780 obf: bootstrap._ka
        field_267: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_135: () => unknown };
        // 780 obf: bootstrap._kc
        field_268: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_135: () => unknown };
        // 780 obf: bootstrap._jwl
        field_269: EffectList;
    }): void {
        this.field_265 = arg0.field_265;
        this.field_266 = arg0.field_266 as {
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
            method_136: () => void;
        };
        const var1 = arg0.field_267;
        const var2 = arg0.field_268;
        this.field_269 = arg0.field_269;
        const var3 = this.field_266.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.field_269);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.field_269);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_271 = var3.createProgram();
        var3.attachShader(this.field_271, var4);
        var3.attachShader(this.field_271, var6);
        var3.linkProgram(this.field_271);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.field_269);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 780 obf: bootstrap._dmx
                isAttribute: unknown;
                // 780 obf: bootstrap.name
                name: string;
                // 780 obf: bootstrap.id
                id: number;
                // 780 obf: bootstrap.type
                type: { method_62: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_271, var10.name);
                if (var11 === undefined) {
                    throw new Error('1388 ' + var10.name + '1388 ' + var1.method_135());
                }
                (this.field_275[var10.id] as
                    | NonNullable<typeof this.field_275>[number]
                    | {
                          uniformLocation: {} | null;
                          field_276: { method_62: () => unknown };
                          field_277: unknown;
                          field_278: boolean;
                          field_279: unknown;
                      }) = {
                    uniformLocation: var11,
                    field_276: var10.type,
                    field_277: this.method_153(var10),
                    field_278: this.method_154(var10),
                    field_279: var10.type !== undefined ? var10.type.method_62() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_271, var10.name);
                if (var12 === -1) {
                    throw new Error('1389 ' + var10.name + '1389 ' + var1.method_135());
                }
                this.field_281[var10.id] = var12;
                if (var12 > this.field_282) {
                    this.field_282 = var12;
                }
            }
        }
        const var13 = var2.getShaderConstants(this.field_269);
        for (let var14 = 0; var14 < var13.length; var14++) {
            const var15 = var13[var14] as {
                // 780 obf: bootstrap._dmx
                isAttribute: unknown;
                // 780 obf: bootstrap.name
                name: string;
                // 780 obf: bootstrap.id
                id: number;
                // 780 obf: bootstrap.type
                type: { method_62: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1390 ' + var14 + '1390 ' + var2.method_135());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_271, var15.name);
                if (var16 === undefined) {
                    throw new Error('1391 ' + var15.name + '1391 ' + var2.method_135());
                }
                (this.field_275[var15.id] as
                    | NonNullable<typeof this.field_275>[number]
                    | {
                          uniformLocation: {} | null;
                          field_276: { method_62: () => unknown };
                          field_277: unknown;
                          field_278: boolean;
                          field_279: unknown;
                      }) = {
                    uniformLocation: var16,
                    field_276: var15.type,
                    field_277: this.method_153(var15),
                    field_278: this.method_154(var15),
                    field_279: var15.type !== undefined ? var15.type.method_62() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1392 ' + var15.name + '1392 ' + var2.method_135());
            }
        }
    }

    // 780 obf: bootstrap.og._tez
    method_153(arg0: {
        // 780 obf: bootstrap.type
        type: { method_62: () => unknown };
    }): unknown {
        if (arg0.type === GLType.field_50 || arg0.type === GLType.field_51) {
            return this.field_266.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.field_52 || arg0.type === GLType.field_53) {
            return this.field_266.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.field_54) {
            return this.field_266.gl.uniform1f;
        }
        if (arg0.type === GLType.field_56) {
            return this.field_266.gl.uniform2fv;
        }
        if (arg0.type === GLType.field_57 || arg0.type === GLType.field_60) {
            return this.field_266.gl.uniform3fv;
        }
        if (arg0.type === GLType.field_58 || arg0.type === GLType.field_59) {
            return this.field_266.gl.uniform4fv;
        }
        if (arg0.type === GLType.field_61) {
            return this.field_266.gl.uniform1i;
        }
        if (arg0.type === GLType.field_62) {
            return this.field_266.gl.uniform1iv;
        }
    }

    // 780 obf: bootstrap.og._tfb
    method_154(arg0: {
        // 780 obf: bootstrap.type
        type: { method_62: () => unknown };
    }): boolean {
        if (arg0.type === GLType.field_50 || arg0.type === GLType.field_52) {
            return true;
        }
        if (arg0.type === GLType.field_51 || arg0.type === GLType.field_53) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: bootstrap.og._tfd
    method_155(
        arg0: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_275[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.field_276.method_64(var1.field_279, arg1)) {
            return;
        }
        if (var1.field_278) {
            var1.field_277.call(this.field_266.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_277.call(this.field_266.gl, var1.uniformLocation, arg1);
        }
        this.field_266.method_136();
    }

    // 780 obf: bootstrap.og._tff
    method_156(
        arg0: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_275[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.field_276.method_63(var1.field_279, arg1);
        if (var1.field_278) {
            var1.field_277.call(this.field_266.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_277.call(this.field_266.gl, var1.uniformLocation, arg1);
        }
        this.field_266.method_136();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
