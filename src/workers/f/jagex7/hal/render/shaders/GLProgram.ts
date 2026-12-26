import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 855 obf: f.egv.b
const field_7892 = false;

// 855 obf: f.egv
export class GLProgram {
    // 855 obf: f.egv._bi
    field_7374!: {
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
        method_5484: () => void;
    };
    // 855 obf: f.egv._ejo
    effectList$0!: EffectList;
    // 855 obf: f.egv._jlq
    vertexSource: unknown;
    // 855 obf: f.egv.vertexShader
    vertexShader: unknown;
    // 855 obf: f.egv._nkm
    private fragmentSource: unknown;
    // 855 obf: f.egv.fragmentShader
    fragmentShader: unknown;
    // 855 obf: f.egv._nko
    private field_7375: unknown;
    // 855 obf: f.egv._ewz
    field_7372: number;
    // 855 obf: f.egv._nix
    private field_7376: number;
    // 855 obf: f.egv._niz
    private field_7377: number;
    // 855 obf: f.egv._ejm
    field_7373!: number;
    // 855 obf: f.egv._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_5464: (arg0: undefined, arg1: unknown) => unknown; method_5463: (arg0: undefined, arg1: unknown) => void };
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
        field_7378: boolean;
        field_7379: undefined;
    }[];
    // 855 obf: f.egv._ccr
    field_7380: undefined;
    // 855 obf: f.egv._njb
    private readonly attribLocations: number[];
    // 855 obf: f.egv._njd
    private highestAttributeLocation: number;

    // 855 obf: f.egv.<init>
    constructor(arg0: {
        // 855 obf: f._ejm
        field_7373: number;
        // 855 obf: f._bi
        field_7374: unknown;
        // 855 obf: f._ln
        field_7349: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5465: () => unknown };
        // 855 obf: f._lo
        field_7350: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5465: () => unknown };
        // 855 obf: f._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_7373 === undefined || arg0.field_7374 === undefined || arg0.field_7349 === undefined || arg0.field_7350 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1946 ');
        }
        this.field_7372 = 0;
        this.field_7376 = 0;
        this.field_7377 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_5464: (arg0: undefined, arg1: unknown) => unknown; method_5463: (arg0: undefined, arg1: unknown) => void };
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
            field_7378: boolean;
            field_7379: undefined;
        }>(0);
        this.field_7380 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 855 obf: f.egv._bjx
    getID(): number {
        return this.field_7373;
    }

    // 855 obf: f.egv._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 855 obf: f.egv._njm
    method_5485(): unknown {
        return this.field_7375;
    }

    // 855 obf: f.egv._njn
    method_5486(): unknown {
        return this.vertexSource;
    }

    // 855 obf: f.egv._njp
    method_5487(): unknown {
        return this.fragmentSource;
    }

    // 855 obf: f.egv._njr
    method_5488(): void {
        this.field_7372 = Date.now();
    }

    // 855 obf: f.egv._njs
    method_5489(arg0: number): void {
        this.field_7372 = arg0;
    }

    // 855 obf: f.egv._nju
    method_5490(): number {
        return this.field_7372;
    }

    // 855 obf: f.egv._njw
    method_5491(): void {
        this.field_7376 = 0;
        this.field_7377 = 0;
    }

    // 855 obf: f.egv._njy
    method_5492(): number {
        return this.field_7376;
    }

    // 855 obf: f.egv._nka
    method_5493(): void {
        this.field_7376++;
    }

    // 855 obf: f.egv._nkb
    method_5494(): number {
        return this.field_7377;
    }

    // 855 obf: f.egv._nkc
    method_5495(): void {
        this.field_7377++;
    }

    // 855 obf: f.egv._nke
    method_5496(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 855 obf: f.egv._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 855 obf: f.egv._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 855 obf: f.egv._nkj
    method_5497(): number {
        return this.highestAttributeLocation;
    }

    // 855 obf: f.egv._bg
    init(arg0: {
        // 855 obf: f._ejm
        field_7373: number;
        // 855 obf: f._bi
        field_7374: unknown;
        // 855 obf: f._ln
        field_7349: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5465: () => unknown };
        // 855 obf: f._lo
        field_7350: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5465: () => unknown };
        // 855 obf: f._ejo
        effectList$0: EffectList;
    }): void {
        this.field_7373 = arg0.field_7373;
        this.field_7374 = arg0.field_7374 as {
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
            method_5484: () => void;
        };
        const var1 = arg0.field_7349;
        const var2 = arg0.field_7350;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_7374.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_7375 = var3.createProgram();
        var3.attachShader(this.field_7375, var4);
        var3.attachShader(this.field_7375, var6);
        var3.linkProgram(this.field_7375);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 855 obf: f._edz
                isAttribute: unknown;
                // 855 obf: f.name
                name: string;
                // 855 obf: f.id
                id: number;
                // 855 obf: f.type
                type: { method_5462: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_7375, var10.name);
                if (var11 === undefined) {
                    throw new Error('1950 ' + var10.name + '1950 ' + var1.method_5465());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5462: () => unknown };
                          setter: unknown;
                          field_7378: boolean;
                          field_7379: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_7378: this.isMatrixType(var10),
                    field_7379: var10.type !== undefined ? var10.type.method_5462() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_7375, var10.name);
                if (var12 === -1) {
                    throw new Error('1951 ' + var10.name + '1951 ' + var1.method_5465());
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
                // 855 obf: f._edz
                isAttribute: unknown;
                // 855 obf: f.name
                name: string;
                // 855 obf: f.id
                id: number;
                // 855 obf: f.type
                type: { method_5462: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1952 ' + var14 + '1952 ' + var2.method_5465());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_7375, var15.name);
                if (var16 === undefined) {
                    throw new Error('1953 ' + var15.name + '1953 ' + var2.method_5465());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5462: () => unknown };
                          setter: unknown;
                          field_7378: boolean;
                          field_7379: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_7378: this.isMatrixType(var15),
                    field_7379: var15.type !== undefined ? var15.type.method_5462() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1954 ' + var15.name + '1954 ' + var2.method_5465());
            }
        }
    }

    // 855 obf: f.egv._nkw
    getSetterForType(arg0: {
        // 855 obf: f.type
        type: { method_5462: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_7199) {
            return this.field_7374.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_7200) {
            return this.field_7374.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_7374.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_7374.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_7203) {
            return this.field_7374.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_7202) {
            return this.field_7374.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_7374.gl.uniform1i;
        }
        if (arg0.type === GLType.field_7204) {
            return this.field_7374.gl.uniform1iv;
        }
    }

    // 855 obf: f.egv._nkx
    isMatrixType(arg0: {
        // 855 obf: f.type
        type: { method_5462: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_7199 || arg0.type === GLType.field_7200) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: f.egv._nky
    setUniform(
        arg0: {
            // 855 obf: f.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_5464(var1.field_7379, arg1)) {
            return;
        }
        if (var1.field_7378) {
            var1.setter.call(this.field_7374.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7374.gl, var1.uniformLocation, arg1);
        }
        this.field_7374.method_5484();
    }

    // 855 obf: f.egv._nla
    method_5498(
        arg0: {
            // 855 obf: f.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_5463(var1.field_7379, arg1);
        if (var1.field_7378) {
            var1.setter.call(this.field_7374.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7374.gl, var1.uniformLocation, arg1);
        }
        this.field_7374.method_5484();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
