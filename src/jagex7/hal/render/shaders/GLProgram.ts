import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// Candidate method: _tgf = getSetterForType
// Candidate method: _tgg = isMatrixType
// Candidate method: _tgh = setUniform

// 783 obf: bootstrap.bym.b
const field_4476 = false;

// 783 obf: bootstrap.bym
export class GLProgram {
    // 783 obf: bootstrap.bym._bh
    field_159!: {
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
        method_645: () => void;
    };
    // 783 obf: bootstrap.bym._jww
    field_831!: EffectList;
    // 783 obf: bootstrap.bym._jav
    vertexSource: unknown;
    // 783 obf: bootstrap.bym.vertexShader
    vertexShader: unknown;
    // 783 obf: bootstrap.bym._tfx
    private field_832: unknown;
    // 783 obf: bootstrap.bym.fragmentShader
    fragmentShader: unknown;
    // 783 obf: bootstrap.bym._tfy
    private field_833: unknown;
    // 783 obf: bootstrap.bym._dud
    field_834: number;
    // 783 obf: bootstrap.bym._teq
    private field_835: number;
    // 783 obf: bootstrap.bym._ter
    private field_836: number;
    // 783 obf: bootstrap.bym._nkz
    field_828!: number;
    // 783 obf: bootstrap.bym._tes
    private readonly field_837: {
        uniformLocation: WebGLUniformLocation | null;
        field_838: { method_299: (arg0: undefined, arg1: unknown) => unknown; method_298: (arg0: undefined, arg1: unknown) => void };
        field_839: {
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
        field_840: boolean;
        field_841: undefined;
    }[];
    // 783 obf: bootstrap.bym._bqd
    field_842: undefined;
    // 783 obf: bootstrap.bym._tet
    private readonly field_843: number[];
    // 783 obf: bootstrap.bym._teu
    private field_844: number;

    // 783 obf: bootstrap.bym.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._nkz
        field_828: number;
        // 783 obf: bootstrap._bh
        field_159: unknown;
        // 783 obf: bootstrap._kc
        field_829: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_201: () => unknown };
        // 783 obf: bootstrap._kg
        field_830: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_201: () => unknown };
        // 783 obf: bootstrap._jww
        field_831: EffectList;
    }) {
        if (arg0.field_828 === undefined || arg0.field_159 === undefined || arg0.field_829 === undefined || arg0.field_830 === undefined || arg0.field_831 === undefined) {
            throw new Error('1669 ');
        }
        this.field_834 = 0;
        this.field_835 = 0;
        this.field_836 = 0;

        this.field_837 = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            field_838: { method_299: (arg0: undefined, arg1: unknown) => unknown; method_298: (arg0: undefined, arg1: unknown) => void };
            field_839: {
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
            field_840: boolean;
            field_841: undefined;
        }>(0);
        this.field_842 = undefined;
        this.field_843 = new Array<number>(0);
        this.field_844 = -1;

        this.method_1(arg0);
    }

    // 783 obf: bootstrap.bym._bev
    getID(): number {
        return this.field_828;
    }

    // 783 obf: bootstrap.bym._tfa
    method_646(): EffectList {
        return this.field_831;
    }

    // 783 obf: bootstrap.bym._tfc
    method_647(): unknown {
        return this.field_833;
    }

    // 783 obf: bootstrap.bym._tfe
    method_648(): unknown {
        return this.vertexSource;
    }

    // 783 obf: bootstrap.bym._tff
    method_649(): unknown {
        return this.field_832;
    }

    // 783 obf: bootstrap.bym._tfh
    method_650(): void {
        this.field_834 = Date.now();
    }

    // 783 obf: bootstrap.bym._tfj
    method_651(arg0: number): void {
        this.field_834 = arg0;
    }

    // 783 obf: bootstrap.bym._tfk
    method_652(): number {
        return this.field_834;
    }

    // 783 obf: bootstrap.bym._tfl
    method_653(): void {
        this.field_835 = 0;
        this.field_836 = 0;
    }

    // 783 obf: bootstrap.bym._tfm
    method_654(): number {
        return this.field_835;
    }

    // 783 obf: bootstrap.bym._tfn
    method_655(): void {
        this.field_835++;
    }

    // 783 obf: bootstrap.bym._tfo
    method_656(): number {
        return this.field_836;
    }

    // 783 obf: bootstrap.bym._tfp
    method_657(): void {
        this.field_836++;
    }

    // 783 obf: bootstrap.bym._tfq
    method_658(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.field_837[arg0] === undefined) {
            return undefined;
        } else {
            return this.field_837[arg0].uniformLocation;
        }
    }

    // 783 obf: bootstrap.bym._tfs
    method_659(): number[] {
        return this.field_843;
    }

    // 783 obf: bootstrap.bym._tft
    method_660(arg0: number): number {
        return this.field_843[arg0];
    }

    // 783 obf: bootstrap.bym._tfv
    method_661(): number {
        return this.field_844;
    }

    // 783 obf: bootstrap.bym._bg
    method_1(arg0: {
        // 783 obf: bootstrap._nkz
        field_828: number;
        // 783 obf: bootstrap._bh
        field_159: unknown;
        // 783 obf: bootstrap._kc
        field_829: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_201: () => unknown };
        // 783 obf: bootstrap._kg
        field_830: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_201: () => unknown };
        // 783 obf: bootstrap._jww
        field_831: EffectList;
    }): void {
        this.field_828 = arg0.field_828;
        this.field_159 = arg0.field_159 as {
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
            method_645: () => void;
        };
        const var1 = arg0.field_829;
        const var2 = arg0.field_830;
        this.field_831 = arg0.field_831;
        const var3 = this.field_159.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.field_831);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.field_831);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_833 = var3.createProgram();
        var3.attachShader(this.field_833, var4);
        var3.attachShader(this.field_833, var6);
        var3.linkProgram(this.field_833);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.field_831);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 783 obf: bootstrap._dly
                isAttribute: unknown;
                // 783 obf: bootstrap.name
                name: string;
                // 783 obf: bootstrap.id
                id: number;
                // 783 obf: bootstrap.type
                type: { method_297: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_833, var10.name);
                if (var11 === undefined) {
                    throw new Error('1673 ' + var10.name + '1673 ' + var1.method_201());
                }
                (this.field_837[var10.id] as
                    | NonNullable<typeof this.field_837>[number]
                    | {
                          uniformLocation: {} | null;
                          field_838: { method_297: () => unknown };
                          field_839: unknown;
                          field_840: boolean;
                          field_841: unknown;
                      }) = {
                    uniformLocation: var11,
                    field_838: var10.type,
                    field_839: this.method_662(var10),
                    field_840: this.method_663(var10),
                    field_841: var10.type !== undefined ? var10.type.method_297() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_833, var10.name);
                if (var12 === -1) {
                    throw new Error('1674 ' + var10.name + '1674 ' + var1.method_201());
                }
                this.field_843[var10.id] = var12;
                if (var12 > this.field_844) {
                    this.field_844 = var12;
                }
            }
        }
        const var13 = var2.getShaderConstants(this.field_831);
        for (let var14 = 0; var14 < var13.length; var14++) {
            const var15 = var13[var14] as {
                // 783 obf: bootstrap._dly
                isAttribute: unknown;
                // 783 obf: bootstrap.name
                name: string;
                // 783 obf: bootstrap.id
                id: number;
                // 783 obf: bootstrap.type
                type: { method_297: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1675 ' + var14 + '1675 ' + var2.method_201());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_833, var15.name);
                if (var16 === undefined) {
                    throw new Error('1676 ' + var15.name + '1676 ' + var2.method_201());
                }
                (this.field_837[var15.id] as
                    | NonNullable<typeof this.field_837>[number]
                    | {
                          uniformLocation: {} | null;
                          field_838: { method_297: () => unknown };
                          field_839: unknown;
                          field_840: boolean;
                          field_841: unknown;
                      }) = {
                    uniformLocation: var16,
                    field_838: var15.type,
                    field_839: this.method_662(var15),
                    field_840: this.method_663(var15),
                    field_841: var15.type !== undefined ? var15.type.method_297() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1677 ' + var15.name + '1677 ' + var2.method_201());
            }
        }
    }

    // 783 obf: bootstrap.bym._tgf
    method_662(arg0: {
        // 783 obf: bootstrap.type
        type: { method_297: () => unknown };
    }): unknown {
        if (arg0.type === GLType.field_216 || arg0.type === GLType.field_217) {
            return this.field_159.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.field_218 || arg0.type === GLType.field_219) {
            return this.field_159.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.field_220) {
            return this.field_159.gl.uniform1f;
        }
        if (arg0.type === GLType.field_222) {
            return this.field_159.gl.uniform2fv;
        }
        if (arg0.type === GLType.field_223 || arg0.type === GLType.field_226) {
            return this.field_159.gl.uniform3fv;
        }
        if (arg0.type === GLType.field_224 || arg0.type === GLType.field_225) {
            return this.field_159.gl.uniform4fv;
        }
        if (arg0.type === GLType.field_227) {
            return this.field_159.gl.uniform1i;
        }
        if (arg0.type === GLType.field_228) {
            return this.field_159.gl.uniform1iv;
        }
    }

    // 783 obf: bootstrap.bym._tgg
    method_663(arg0: {
        // 783 obf: bootstrap.type
        type: { method_297: () => unknown };
    }): boolean {
        if (arg0.type === GLType.field_216 || arg0.type === GLType.field_218) {
            return true;
        }
        if (arg0.type === GLType.field_217 || arg0.type === GLType.field_219) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: bootstrap.bym._tgh
    method_664(
        arg0: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_837[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.field_838.method_299(var1.field_841, arg1)) {
            return;
        }
        if (var1.field_840) {
            var1.field_839.call(this.field_159.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_839.call(this.field_159.gl, var1.uniformLocation, arg1);
        }
        this.field_159.method_645();
    }

    // 783 obf: bootstrap.bym._tgj
    method_665(
        arg0: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_837[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.field_838.method_298(var1.field_841, arg1);
        if (var1.field_840) {
            var1.field_839.call(this.field_159.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_839.call(this.field_159.gl, var1.uniformLocation, arg1);
        }
        this.field_159.method_645();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
