import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 789 obf: e.egv.b
const field_7693 = false;

// 789 obf: e.egv
export class GLProgram {
    // 789 obf: e.egv._bi
    field_7184!: {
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
        method_5336: () => void;
    };
    // 789 obf: e.egv._ejo
    effectList$0!: EffectList;
    // 789 obf: e.egv._jcy
    vertexSource: unknown;
    // 789 obf: e.egv.vertexShader
    vertexShader: unknown;
    // 789 obf: e.egv._nkm
    private fragmentSource: unknown;
    // 789 obf: e.egv.fragmentShader
    fragmentShader: unknown;
    // 789 obf: e.egv._nko
    private field_7185: unknown;
    // 789 obf: e.egv._ewz
    field_7182: number;
    // 789 obf: e.egv._nix
    private field_7186: number;
    // 789 obf: e.egv._niz
    private field_7187: number;
    // 789 obf: e.egv._ejm
    field_7183!: number;
    // 789 obf: e.egv._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_5316: (arg0: undefined, arg1: unknown) => unknown; method_5315: (arg0: undefined, arg1: unknown) => void };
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
        field_7188: boolean;
        field_7189: undefined;
    }[];
    // 789 obf: e.egv._ccr
    field_7190: undefined;
    // 789 obf: e.egv._njb
    private readonly attribLocations: number[];
    // 789 obf: e.egv._njd
    private highestAttributeLocation: number;

    // 789 obf: e.egv.<init>
    constructor(arg0: {
        // 789 obf: e._ejm
        field_7183: number;
        // 789 obf: e._bi
        field_7184: unknown;
        // 789 obf: e._ln
        field_7158: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5317: () => unknown };
        // 789 obf: e._lo
        field_7159: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5317: () => unknown };
        // 789 obf: e._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_7183 === undefined || arg0.field_7184 === undefined || arg0.field_7158 === undefined || arg0.field_7159 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1946 ');
        }
        this.field_7182 = 0;
        this.field_7186 = 0;
        this.field_7187 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_5316: (arg0: undefined, arg1: unknown) => unknown; method_5315: (arg0: undefined, arg1: unknown) => void };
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
            field_7188: boolean;
            field_7189: undefined;
        }>(0);
        this.field_7190 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 789 obf: e.egv._bjx
    getID(): number {
        return this.field_7183;
    }

    // 789 obf: e.egv._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 789 obf: e.egv._njm
    method_5337(): unknown {
        return this.field_7185;
    }

    // 789 obf: e.egv._njn
    method_5338(): unknown {
        return this.vertexSource;
    }

    // 789 obf: e.egv._njp
    method_5339(): unknown {
        return this.fragmentSource;
    }

    // 789 obf: e.egv._njr
    method_5340(): void {
        this.field_7182 = Date.now();
    }

    // 789 obf: e.egv._njs
    method_5341(arg0: number): void {
        this.field_7182 = arg0;
    }

    // 789 obf: e.egv._nju
    method_5342(): number {
        return this.field_7182;
    }

    // 789 obf: e.egv._njw
    method_5343(): void {
        this.field_7186 = 0;
        this.field_7187 = 0;
    }

    // 789 obf: e.egv._njy
    method_5344(): number {
        return this.field_7186;
    }

    // 789 obf: e.egv._nka
    method_5345(): void {
        this.field_7186++;
    }

    // 789 obf: e.egv._nkb
    method_5346(): number {
        return this.field_7187;
    }

    // 789 obf: e.egv._nkc
    method_5347(): void {
        this.field_7187++;
    }

    // 789 obf: e.egv._nke
    method_5348(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 789 obf: e.egv._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 789 obf: e.egv._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 789 obf: e.egv._nkj
    method_5349(): number {
        return this.highestAttributeLocation;
    }

    // 789 obf: e.egv._bg
    init(arg0: {
        // 789 obf: e._ejm
        field_7183: number;
        // 789 obf: e._bi
        field_7184: unknown;
        // 789 obf: e._ln
        field_7158: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5317: () => unknown };
        // 789 obf: e._lo
        field_7159: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5317: () => unknown };
        // 789 obf: e._ejo
        effectList$0: EffectList;
    }): void {
        this.field_7183 = arg0.field_7183;
        this.field_7184 = arg0.field_7184 as {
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
            method_5336: () => void;
        };
        const var1 = arg0.field_7158;
        const var2 = arg0.field_7159;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_7184.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_7185 = var3.createProgram();
        var3.attachShader(this.field_7185, var4);
        var3.attachShader(this.field_7185, var6);
        var3.linkProgram(this.field_7185);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 789 obf: e._edz
                isAttribute: unknown;
                // 789 obf: e.name
                name: string;
                // 789 obf: e.id
                id: number;
                // 789 obf: e.type
                type: { method_5314: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_7185, var10.name);
                if (var11 === undefined) {
                    throw new Error('1950 ' + var10.name + '1950 ' + var1.method_5317());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5314: () => unknown };
                          setter: unknown;
                          field_7188: boolean;
                          field_7189: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_7188: this.isMatrixType(var10),
                    field_7189: var10.type !== undefined ? var10.type.method_5314() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_7185, var10.name);
                if (var12 === -1) {
                    throw new Error('1951 ' + var10.name + '1951 ' + var1.method_5317());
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
                // 789 obf: e._edz
                isAttribute: unknown;
                // 789 obf: e.name
                name: string;
                // 789 obf: e.id
                id: number;
                // 789 obf: e.type
                type: { method_5314: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1952 ' + var14 + '1952 ' + var2.method_5317());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_7185, var15.name);
                if (var16 === undefined) {
                    throw new Error('1953 ' + var15.name + '1953 ' + var2.method_5317());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5314: () => unknown };
                          setter: unknown;
                          field_7188: boolean;
                          field_7189: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_7188: this.isMatrixType(var15),
                    field_7189: var15.type !== undefined ? var15.type.method_5314() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1954 ' + var15.name + '1954 ' + var2.method_5317());
            }
        }
    }

    // 789 obf: e.egv._nkw
    getSetterForType(arg0: {
        // 789 obf: e.type
        type: { method_5314: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_7009) {
            return this.field_7184.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_7010) {
            return this.field_7184.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_7184.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_7184.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_7013) {
            return this.field_7184.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_7012) {
            return this.field_7184.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_7184.gl.uniform1i;
        }
        if (arg0.type === GLType.field_7014) {
            return this.field_7184.gl.uniform1iv;
        }
    }

    // 789 obf: e.egv._nkx
    isMatrixType(arg0: {
        // 789 obf: e.type
        type: { method_5314: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_7009 || arg0.type === GLType.field_7010) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: e.egv._nky
    setUniform(
        arg0: {
            // 789 obf: e.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_5316(var1.field_7189, arg1)) {
            return;
        }
        if (var1.field_7188) {
            var1.setter.call(this.field_7184.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7184.gl, var1.uniformLocation, arg1);
        }
        this.field_7184.method_5336();
    }

    // 789 obf: e.egv._nla
    method_5350(
        arg0: {
            // 789 obf: e.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_5315(var1.field_7189, arg1);
        if (var1.field_7188) {
            var1.setter.call(this.field_7184.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7184.gl, var1.uniformLocation, arg1);
        }
        this.field_7184.method_5336();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
