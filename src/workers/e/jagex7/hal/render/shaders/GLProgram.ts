import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 780 obf: e.egv.b
const field_7556 = false;

// 780 obf: e.egv
export class GLProgram {
    // 780 obf: e.egv._bi
    field_7040!: {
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
        method_5223: () => void;
    };
    // 780 obf: e.egv._ejo
    effectList$0!: EffectList;
    // 780 obf: e.egv._jbg
    vertexSource: unknown;
    // 780 obf: e.egv.vertexShader
    vertexShader: unknown;
    // 780 obf: e.egv._nkm
    private fragmentSource: unknown;
    // 780 obf: e.egv.fragmentShader
    fragmentShader: unknown;
    // 780 obf: e.egv._nko
    private field_7041: unknown;
    // 780 obf: e.egv._ewz
    field_7038: number;
    // 780 obf: e.egv._nix
    private field_7042: number;
    // 780 obf: e.egv._niz
    private field_7043: number;
    // 780 obf: e.egv._ejm
    field_7039!: number;
    // 780 obf: e.egv._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_5203: (arg0: undefined, arg1: unknown) => unknown; method_5202: (arg0: undefined, arg1: unknown) => void };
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
        field_7044: boolean;
        field_7045: undefined;
    }[];
    // 780 obf: e.egv._ccr
    field_7046: undefined;
    // 780 obf: e.egv._njb
    private readonly attribLocations: number[];
    // 780 obf: e.egv._njd
    private highestAttributeLocation: number;

    // 780 obf: e.egv.<init>
    constructor(arg0: {
        // 780 obf: e._ejm
        field_7039: number;
        // 780 obf: e._bi
        field_7040: unknown;
        // 780 obf: e._ln
        field_7015: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5204: () => unknown };
        // 780 obf: e._lo
        field_7016: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5204: () => unknown };
        // 780 obf: e._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_7039 === undefined || arg0.field_7040 === undefined || arg0.field_7015 === undefined || arg0.field_7016 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1946 ');
        }
        this.field_7038 = 0;
        this.field_7042 = 0;
        this.field_7043 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_5203: (arg0: undefined, arg1: unknown) => unknown; method_5202: (arg0: undefined, arg1: unknown) => void };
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
            field_7044: boolean;
            field_7045: undefined;
        }>(0);
        this.field_7046 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 780 obf: e.egv._bjx
    getID(): number {
        return this.field_7039;
    }

    // 780 obf: e.egv._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 780 obf: e.egv._njm
    method_5224(): unknown {
        return this.field_7041;
    }

    // 780 obf: e.egv._njn
    method_5225(): unknown {
        return this.vertexSource;
    }

    // 780 obf: e.egv._njp
    method_5226(): unknown {
        return this.fragmentSource;
    }

    // 780 obf: e.egv._njr
    method_5227(): void {
        this.field_7038 = Date.now();
    }

    // 780 obf: e.egv._njs
    method_5228(arg0: number): void {
        this.field_7038 = arg0;
    }

    // 780 obf: e.egv._nju
    method_5229(): number {
        return this.field_7038;
    }

    // 780 obf: e.egv._njw
    method_5230(): void {
        this.field_7042 = 0;
        this.field_7043 = 0;
    }

    // 780 obf: e.egv._njy
    method_5231(): number {
        return this.field_7042;
    }

    // 780 obf: e.egv._nka
    method_5232(): void {
        this.field_7042++;
    }

    // 780 obf: e.egv._nkb
    method_5233(): number {
        return this.field_7043;
    }

    // 780 obf: e.egv._nkc
    method_5234(): void {
        this.field_7043++;
    }

    // 780 obf: e.egv._nke
    method_5235(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 780 obf: e.egv._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 780 obf: e.egv._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 780 obf: e.egv._nkj
    method_5236(): number {
        return this.highestAttributeLocation;
    }

    // 780 obf: e.egv._bg
    init(arg0: {
        // 780 obf: e._ejm
        field_7039: number;
        // 780 obf: e._bi
        field_7040: unknown;
        // 780 obf: e._ln
        field_7015: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5204: () => unknown };
        // 780 obf: e._lo
        field_7016: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5204: () => unknown };
        // 780 obf: e._ejo
        effectList$0: EffectList;
    }): void {
        this.field_7039 = arg0.field_7039;
        this.field_7040 = arg0.field_7040 as {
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
            method_5223: () => void;
        };
        const var1 = arg0.field_7015;
        const var2 = arg0.field_7016;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_7040.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_7041 = var3.createProgram();
        var3.attachShader(this.field_7041, var4);
        var3.attachShader(this.field_7041, var6);
        var3.linkProgram(this.field_7041);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 780 obf: e._edz
                isAttribute: unknown;
                // 780 obf: e.name
                name: string;
                // 780 obf: e.id
                id: number;
                // 780 obf: e.type
                type: { method_5201: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_7041, var10.name);
                if (var11 === undefined) {
                    throw new Error('1950 ' + var10.name + '1950 ' + var1.method_5204());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5201: () => unknown };
                          setter: unknown;
                          field_7044: boolean;
                          field_7045: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_7044: this.isMatrixType(var10),
                    field_7045: var10.type !== undefined ? var10.type.method_5201() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_7041, var10.name);
                if (var12 === -1) {
                    throw new Error('1951 ' + var10.name + '1951 ' + var1.method_5204());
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
                // 780 obf: e._edz
                isAttribute: unknown;
                // 780 obf: e.name
                name: string;
                // 780 obf: e.id
                id: number;
                // 780 obf: e.type
                type: { method_5201: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1952 ' + var14 + '1952 ' + var2.method_5204());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_7041, var15.name);
                if (var16 === undefined) {
                    throw new Error('1953 ' + var15.name + '1953 ' + var2.method_5204());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5201: () => unknown };
                          setter: unknown;
                          field_7044: boolean;
                          field_7045: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_7044: this.isMatrixType(var15),
                    field_7045: var15.type !== undefined ? var15.type.method_5201() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1954 ' + var15.name + '1954 ' + var2.method_5204());
            }
        }
    }

    // 780 obf: e.egv._nkw
    getSetterForType(arg0: {
        // 780 obf: e.type
        type: { method_5201: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_6867) {
            return this.field_7040.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_6868) {
            return this.field_7040.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_7040.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_7040.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_6871) {
            return this.field_7040.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_6870) {
            return this.field_7040.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_7040.gl.uniform1i;
        }
        if (arg0.type === GLType.field_6872) {
            return this.field_7040.gl.uniform1iv;
        }
    }

    // 780 obf: e.egv._nkx
    isMatrixType(arg0: {
        // 780 obf: e.type
        type: { method_5201: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_6867 || arg0.type === GLType.field_6868) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: e.egv._nky
    setUniform(
        arg0: {
            // 780 obf: e.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_5203(var1.field_7045, arg1)) {
            return;
        }
        if (var1.field_7044) {
            var1.setter.call(this.field_7040.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7040.gl, var1.uniformLocation, arg1);
        }
        this.field_7040.method_5223();
    }

    // 780 obf: e.egv._nla
    method_5237(
        arg0: {
            // 780 obf: e.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_5202(var1.field_7045, arg1);
        if (var1.field_7044) {
            var1.setter.call(this.field_7040.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7040.gl, var1.uniformLocation, arg1);
        }
        this.field_7040.method_5223();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
