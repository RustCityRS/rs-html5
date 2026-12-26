import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 854 obf: f.egv.b
const field_7900 = false;

// 854 obf: f.egv
export class GLProgram {
    // 854 obf: f.egv._bi
    field_7384!: {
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
        method_5476: () => void;
    };
    // 854 obf: f.egv._ejo
    effectList$0!: EffectList;
    // 854 obf: f.egv._jlj
    vertexSource: unknown;
    // 854 obf: f.egv.vertexShader
    vertexShader: unknown;
    // 854 obf: f.egv._nkm
    private fragmentSource: unknown;
    // 854 obf: f.egv.fragmentShader
    fragmentShader: unknown;
    // 854 obf: f.egv._nko
    private field_7385: unknown;
    // 854 obf: f.egv._ewz
    field_7382: number;
    // 854 obf: f.egv._nix
    private field_7386: number;
    // 854 obf: f.egv._niz
    private field_7387: number;
    // 854 obf: f.egv._ejm
    field_7383!: number;
    // 854 obf: f.egv._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_5456: (arg0: undefined, arg1: unknown) => unknown; method_5455: (arg0: undefined, arg1: unknown) => void };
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
        field_7388: boolean;
        field_7389: undefined;
    }[];
    // 854 obf: f.egv._ccr
    field_7390: undefined;
    // 854 obf: f.egv._njb
    private readonly attribLocations: number[];
    // 854 obf: f.egv._njd
    private highestAttributeLocation: number;

    // 854 obf: f.egv.<init>
    constructor(arg0: {
        // 854 obf: f._ejm
        field_7383: number;
        // 854 obf: f._bi
        field_7384: unknown;
        // 854 obf: f._ln
        field_7358: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5457: () => unknown };
        // 854 obf: f._lo
        field_7359: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5457: () => unknown };
        // 854 obf: f._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_7383 === undefined || arg0.field_7384 === undefined || arg0.field_7358 === undefined || arg0.field_7359 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1946 ');
        }
        this.field_7382 = 0;
        this.field_7386 = 0;
        this.field_7387 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_5456: (arg0: undefined, arg1: unknown) => unknown; method_5455: (arg0: undefined, arg1: unknown) => void };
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
            field_7388: boolean;
            field_7389: undefined;
        }>(0);
        this.field_7390 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 854 obf: f.egv._bjx
    getID(): number {
        return this.field_7383;
    }

    // 854 obf: f.egv._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 854 obf: f.egv._njm
    method_5477(): unknown {
        return this.field_7385;
    }

    // 854 obf: f.egv._njn
    method_5478(): unknown {
        return this.vertexSource;
    }

    // 854 obf: f.egv._njp
    method_5479(): unknown {
        return this.fragmentSource;
    }

    // 854 obf: f.egv._njr
    method_5480(): void {
        this.field_7382 = Date.now();
    }

    // 854 obf: f.egv._njs
    method_5481(arg0: number): void {
        this.field_7382 = arg0;
    }

    // 854 obf: f.egv._nju
    method_5482(): number {
        return this.field_7382;
    }

    // 854 obf: f.egv._njw
    method_5483(): void {
        this.field_7386 = 0;
        this.field_7387 = 0;
    }

    // 854 obf: f.egv._njy
    method_5484(): number {
        return this.field_7386;
    }

    // 854 obf: f.egv._nka
    method_5485(): void {
        this.field_7386++;
    }

    // 854 obf: f.egv._nkb
    method_5486(): number {
        return this.field_7387;
    }

    // 854 obf: f.egv._nkc
    method_5487(): void {
        this.field_7387++;
    }

    // 854 obf: f.egv._nke
    method_5488(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 854 obf: f.egv._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 854 obf: f.egv._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 854 obf: f.egv._nkj
    method_5489(): number {
        return this.highestAttributeLocation;
    }

    // 854 obf: f.egv._bg
    init(arg0: {
        // 854 obf: f._ejm
        field_7383: number;
        // 854 obf: f._bi
        field_7384: unknown;
        // 854 obf: f._ln
        field_7358: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5457: () => unknown };
        // 854 obf: f._lo
        field_7359: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5457: () => unknown };
        // 854 obf: f._ejo
        effectList$0: EffectList;
    }): void {
        this.field_7383 = arg0.field_7383;
        this.field_7384 = arg0.field_7384 as {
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
            method_5476: () => void;
        };
        const var1 = arg0.field_7358;
        const var2 = arg0.field_7359;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_7384.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_7385 = var3.createProgram();
        var3.attachShader(this.field_7385, var4);
        var3.attachShader(this.field_7385, var6);
        var3.linkProgram(this.field_7385);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 854 obf: f._edz
                isAttribute: unknown;
                // 854 obf: f.name
                name: string;
                // 854 obf: f.id
                id: number;
                // 854 obf: f.type
                type: { method_5454: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_7385, var10.name);
                if (var11 === undefined) {
                    throw new Error('1950 ' + var10.name + '1950 ' + var1.method_5457());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5454: () => unknown };
                          setter: unknown;
                          field_7388: boolean;
                          field_7389: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_7388: this.isMatrixType(var10),
                    field_7389: var10.type !== undefined ? var10.type.method_5454() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_7385, var10.name);
                if (var12 === -1) {
                    throw new Error('1951 ' + var10.name + '1951 ' + var1.method_5457());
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
                // 854 obf: f._edz
                isAttribute: unknown;
                // 854 obf: f.name
                name: string;
                // 854 obf: f.id
                id: number;
                // 854 obf: f.type
                type: { method_5454: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1952 ' + var14 + '1952 ' + var2.method_5457());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_7385, var15.name);
                if (var16 === undefined) {
                    throw new Error('1953 ' + var15.name + '1953 ' + var2.method_5457());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5454: () => unknown };
                          setter: unknown;
                          field_7388: boolean;
                          field_7389: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_7388: this.isMatrixType(var15),
                    field_7389: var15.type !== undefined ? var15.type.method_5454() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1954 ' + var15.name + '1954 ' + var2.method_5457());
            }
        }
    }

    // 854 obf: f.egv._nkw
    getSetterForType(arg0: {
        // 854 obf: f.type
        type: { method_5454: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_7210) {
            return this.field_7384.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_7211) {
            return this.field_7384.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_7384.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_7384.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_7214) {
            return this.field_7384.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_7213) {
            return this.field_7384.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_7384.gl.uniform1i;
        }
        if (arg0.type === GLType.field_7215) {
            return this.field_7384.gl.uniform1iv;
        }
    }

    // 854 obf: f.egv._nkx
    isMatrixType(arg0: {
        // 854 obf: f.type
        type: { method_5454: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_7210 || arg0.type === GLType.field_7211) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: f.egv._nky
    setUniform(
        arg0: {
            // 854 obf: f.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_5456(var1.field_7389, arg1)) {
            return;
        }
        if (var1.field_7388) {
            var1.setter.call(this.field_7384.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7384.gl, var1.uniformLocation, arg1);
        }
        this.field_7384.method_5476();
    }

    // 854 obf: f.egv._nla
    method_5490(
        arg0: {
            // 854 obf: f.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_5455(var1.field_7389, arg1);
        if (var1.field_7388) {
            var1.setter.call(this.field_7384.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7384.gl, var1.uniformLocation, arg1);
        }
        this.field_7384.method_5476();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
