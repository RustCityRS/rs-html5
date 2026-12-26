import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// Candidate method: _bf = init
// Candidate method: _uqw = getUniformLocation

// 858 obf: bootstrap.fu.b
const field_2794 = false;

// 858 obf: bootstrap.fu
export class GLProgram {
    // 858 obf: bootstrap.fu._bg
    field_33!: {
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
        method_163: () => void;
    };
    // 858 obf: bootstrap.fu._khy
    effectList$0!: EffectList;
    // 858 obf: bootstrap.fu._jlx
    vertexSource: unknown;
    // 858 obf: bootstrap.fu.vertexShader
    vertexShader: unknown;
    // 858 obf: bootstrap.fu._urb
    private fragmentSource: unknown;
    // 858 obf: bootstrap.fu.fragmentShader
    fragmentShader: unknown;
    // 858 obf: bootstrap.fu._urd
    private field_331: unknown;
    // 858 obf: bootstrap.fu._dux
    field_313: number;
    // 858 obf: bootstrap.fu._upt
    private field_332: number;
    // 858 obf: bootstrap.fu._upu
    private field_333: number;
    // 858 obf: bootstrap.fu._ofd
    field_330!: number;
    // 858 obf: bootstrap.fu._upw
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_85: (arg0: undefined, arg1: unknown) => unknown; method_84: (arg0: undefined, arg1: unknown) => void };
        setter: {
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
        field_334: boolean;
        field_335: undefined;
    }[];
    // 858 obf: bootstrap.fu._brh
    field_336: undefined;
    // 858 obf: bootstrap.fu._uqa
    private readonly attribLocations: number[];
    // 858 obf: bootstrap.fu._uqc
    private highestAttributeLocation: number;

    // 858 obf: bootstrap.fu.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._ofd
        field_330: number;
        // 858 obf: bootstrap._bg
        field_33: unknown;
        // 858 obf: bootstrap._kg
        field_292: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_86: () => unknown };
        // 858 obf: bootstrap._kh
        field_293: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_86: () => unknown };
        // 858 obf: bootstrap._khy
        effectList$0: EffectList;
    }) {
        if (arg0.field_330 === undefined || arg0.field_33 === undefined || arg0.field_292 === undefined || arg0.field_293 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1670 ');
        }
        this.field_313 = 0;
        this.field_332 = 0;
        this.field_333 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_85: (arg0: undefined, arg1: unknown) => unknown; method_84: (arg0: undefined, arg1: unknown) => void };
            setter: {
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
            field_334: boolean;
            field_335: undefined;
        }>(0);
        this.field_336 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.method_7(arg0);
    }

    // 858 obf: bootstrap.fu._bfv
    getID(): number {
        return this.field_330;
    }

    // 858 obf: bootstrap.fu._uqi
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 858 obf: bootstrap.fu._uqk
    method_164(): unknown {
        return this.field_331;
    }

    // 858 obf: bootstrap.fu._uql
    method_165(): unknown {
        return this.vertexSource;
    }

    // 858 obf: bootstrap.fu._uqm
    method_166(): unknown {
        return this.fragmentSource;
    }

    // 858 obf: bootstrap.fu._uqn
    method_167(): void {
        this.field_313 = Date.now();
    }

    // 858 obf: bootstrap.fu._uqo
    method_168(arg0: number): void {
        this.field_313 = arg0;
    }

    // 858 obf: bootstrap.fu._uqp
    method_169(): number {
        return this.field_313;
    }

    // 858 obf: bootstrap.fu._uqq
    method_170(): void {
        this.field_332 = 0;
        this.field_333 = 0;
    }

    // 858 obf: bootstrap.fu._uqr
    method_171(): number {
        return this.field_332;
    }

    // 858 obf: bootstrap.fu._uqs
    method_172(): void {
        this.field_332++;
    }

    // 858 obf: bootstrap.fu._uqt
    method_173(): number {
        return this.field_333;
    }

    // 858 obf: bootstrap.fu._uqu
    method_174(): void {
        this.field_333++;
    }

    // 858 obf: bootstrap.fu._uqw
    method_175(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 858 obf: bootstrap.fu._uqx
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 858 obf: bootstrap.fu._uqy
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 858 obf: bootstrap.fu._uqz
    method_176(): number {
        return this.highestAttributeLocation;
    }

    // 858 obf: bootstrap.fu._bf
    method_7(arg0: {
        // 858 obf: bootstrap._ofd
        field_330: number;
        // 858 obf: bootstrap._bg
        field_33: unknown;
        // 858 obf: bootstrap._kg
        field_292: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_86: () => unknown };
        // 858 obf: bootstrap._kh
        field_293: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_86: () => unknown };
        // 858 obf: bootstrap._khy
        effectList$0: EffectList;
    }): void {
        this.field_330 = arg0.field_330;
        this.field_33 = arg0.field_33 as {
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
            method_163: () => void;
        };
        const var1 = arg0.field_292;
        const var2 = arg0.field_293;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_33.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_331 = var3.createProgram();
        var3.attachShader(this.field_331, var4);
        var3.attachShader(this.field_331, var6);
        var3.linkProgram(this.field_331);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 858 obf: bootstrap._dmp
                isAttribute: unknown;
                // 858 obf: bootstrap.name
                name: string;
                // 858 obf: bootstrap.id
                id: number;
                // 858 obf: bootstrap.type
                type: { method_83: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_331, var10.name);
                if (var11 === undefined) {
                    throw new Error('1674 ' + var10.name + '1674 ' + var1.method_86());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_83: () => unknown };
                          setter: unknown;
                          field_334: boolean;
                          field_335: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_334: this.isMatrixType(var10),
                    field_335: var10.type !== undefined ? var10.type.method_83() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_331, var10.name);
                if (var12 === -1) {
                    throw new Error('1675 ' + var10.name + '1675 ' + var1.method_86());
                }
                this.attribLocations[var10.id] = var12;
                if (var12 > this.highestAttributeLocation) {
                    this.highestAttributeLocation = var12;
                }
            }
        }
        const var13 = var2.getShaderConstants(this.effectList$0);
        for (let var14 = 0; var14 < var13.length; var14++) {
            const var15 = var13[var14] as {
                // 858 obf: bootstrap._dmp
                isAttribute: unknown;
                // 858 obf: bootstrap.name
                name: string;
                // 858 obf: bootstrap.id
                id: number;
                // 858 obf: bootstrap.type
                type: { method_83: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1676 ' + var14 + '1676 ' + var2.method_86());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_331, var15.name);
                if (var16 === undefined) {
                    throw new Error('1677 ' + var15.name + '1677 ' + var2.method_86());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_83: () => unknown };
                          setter: unknown;
                          field_334: boolean;
                          field_335: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_334: this.isMatrixType(var15),
                    field_335: var15.type !== undefined ? var15.type.method_83() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1678 ' + var15.name + '1678 ' + var2.method_86());
            }
        }
    }

    // 858 obf: bootstrap.fu._uri
    getSetterForType(arg0: {
        // 858 obf: bootstrap.type
        type: { method_83: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_94) {
            return this.field_33.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_95) {
            return this.field_33.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_33.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_33.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_98) {
            return this.field_33.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_97) {
            return this.field_33.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_33.gl.uniform1i;
        }
        if (arg0.type === GLType.field_99) {
            return this.field_33.gl.uniform1iv;
        }
    }

    // 858 obf: bootstrap.fu._urk
    isMatrixType(arg0: {
        // 858 obf: bootstrap.type
        type: { method_83: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_94 || arg0.type === GLType.field_95) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: bootstrap.fu._urm
    setUniform(
        arg0: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_85(var1.field_335, arg1)) {
            return;
        }
        if (var1.field_334) {
            var1.setter.call(this.field_33.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_33.gl, var1.uniformLocation, arg1);
        }
        this.field_33.method_163();
    }

    // 858 obf: bootstrap.fu._urn
    method_177(
        arg0: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_84(var1.field_335, arg1);
        if (var1.field_334) {
            var1.setter.call(this.field_33.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_33.gl, var1.uniformLocation, arg1);
        }
        this.field_33.method_163();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
