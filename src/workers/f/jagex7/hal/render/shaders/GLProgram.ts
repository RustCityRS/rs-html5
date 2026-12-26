import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 831 obf: f.eqq.b
const field_9459 = false;

// 831 obf: f.eqq
export class GLProgram {
    // 831 obf: f.eqq._bi
    field_8768!: {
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
        method_6488: () => void;
    };
    // 831 obf: f.eqq._ejo
    effectList$0!: EffectList;
    // 831 obf: f.eqq._nkl
    vertexSource: unknown;
    // 831 obf: f.eqq.vertexShader
    vertexShader: unknown;
    // 831 obf: f.eqq._nkm
    private fragmentSource: unknown;
    // 831 obf: f.eqq.fragmentShader
    fragmentShader: unknown;
    // 831 obf: f.eqq._nko
    private field_8855: unknown;
    // 831 obf: f.eqq._ewz
    field_8856: number;
    // 831 obf: f.eqq._nix
    private field_8857: number;
    // 831 obf: f.eqq._niz
    private field_8858: number;
    // 831 obf: f.eqq._ejm
    field_8852!: number;
    // 831 obf: f.eqq._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_6440: (arg0: undefined, arg1: unknown) => unknown; method_6439: (arg0: undefined, arg1: unknown) => void };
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
        field_8859: boolean;
        field_8860: undefined;
    }[];
    // 831 obf: f.eqq._ccr
    field_8861: undefined;
    // 831 obf: f.eqq._njb
    private readonly attribLocations: number[];
    // 831 obf: f.eqq._njd
    private highestAttributeLocation: number;

    // 831 obf: f.eqq.<init>
    constructor(arg0: {
        // 831 obf: f._ejm
        field_8852: number;
        // 831 obf: f._bi
        field_8768: unknown;
        // 831 obf: f._ln
        field_8853: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6441: () => unknown };
        // 831 obf: f._lo
        field_8854: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6441: () => unknown };
        // 831 obf: f._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_8852 === undefined || arg0.field_8768 === undefined || arg0.field_8853 === undefined || arg0.field_8854 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('2670 ');
        }
        this.field_8856 = 0;
        this.field_8857 = 0;
        this.field_8858 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_6440: (arg0: undefined, arg1: unknown) => unknown; method_6439: (arg0: undefined, arg1: unknown) => void };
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
            field_8859: boolean;
            field_8860: undefined;
        }>(0);
        this.field_8861 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 831 obf: f.eqq._bjx
    getID(): number {
        return this.field_8852;
    }

    // 831 obf: f.eqq._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 831 obf: f.eqq._njm
    method_6489(): unknown {
        return this.field_8855;
    }

    // 831 obf: f.eqq._njn
    method_6490(): unknown {
        return this.vertexSource;
    }

    // 831 obf: f.eqq._njp
    method_6491(): unknown {
        return this.fragmentSource;
    }

    // 831 obf: f.eqq._njr
    method_6492(): void {
        this.field_8856 = Date.now();
    }

    // 831 obf: f.eqq._njs
    method_6493(arg0: number): void {
        this.field_8856 = arg0;
    }

    // 831 obf: f.eqq._nju
    method_6494(): number {
        return this.field_8856;
    }

    // 831 obf: f.eqq._njw
    method_6495(): void {
        this.field_8857 = 0;
        this.field_8858 = 0;
    }

    // 831 obf: f.eqq._njy
    method_6496(): number {
        return this.field_8857;
    }

    // 831 obf: f.eqq._nka
    method_6497(): void {
        this.field_8857++;
    }

    // 831 obf: f.eqq._nkb
    method_6498(): number {
        return this.field_8858;
    }

    // 831 obf: f.eqq._nkc
    method_6499(): void {
        this.field_8858++;
    }

    // 831 obf: f.eqq._nke
    method_6500(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 831 obf: f.eqq._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 831 obf: f.eqq._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 831 obf: f.eqq._nkj
    method_6501(): number {
        return this.highestAttributeLocation;
    }

    // 831 obf: f.eqq._bg
    init(arg0: {
        // 831 obf: f._ejm
        field_8852: number;
        // 831 obf: f._bi
        field_8768: unknown;
        // 831 obf: f._ln
        field_8853: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6441: () => unknown };
        // 831 obf: f._lo
        field_8854: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6441: () => unknown };
        // 831 obf: f._ejo
        effectList$0: EffectList;
    }): void {
        this.field_8852 = arg0.field_8852;
        this.field_8768 = arg0.field_8768 as {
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
            method_6488: () => void;
        };
        const var1 = arg0.field_8853;
        const var2 = arg0.field_8854;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_8768.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_8855 = var3.createProgram();
        var3.attachShader(this.field_8855, var4);
        var3.attachShader(this.field_8855, var6);
        var3.linkProgram(this.field_8855);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 831 obf: f._edz
                isAttribute: unknown;
                // 831 obf: f.name
                name: string;
                // 831 obf: f.id
                id: number;
                // 831 obf: f.type
                type: { method_6438: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_8855, var10.name);
                if (var11 === undefined) {
                    throw new Error('2674 ' + var10.name + '2674 ' + var1.method_6441());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6438: () => unknown };
                          setter: unknown;
                          field_8859: boolean;
                          field_8860: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_8859: this.isMatrixType(var10),
                    field_8860: var10.type !== undefined ? var10.type.method_6438() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_8855, var10.name);
                if (var12 === -1) {
                    throw new Error('2675 ' + var10.name + '2675 ' + var1.method_6441());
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
                // 831 obf: f._edz
                isAttribute: unknown;
                // 831 obf: f.name
                name: string;
                // 831 obf: f.id
                id: number;
                // 831 obf: f.type
                type: { method_6438: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('2676 ' + var14 + '2676 ' + var2.method_6441());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_8855, var15.name);
                if (var16 === undefined) {
                    throw new Error('2677 ' + var15.name + '2677 ' + var2.method_6441());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6438: () => unknown };
                          setter: unknown;
                          field_8859: boolean;
                          field_8860: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_8859: this.isMatrixType(var15),
                    field_8860: var15.type !== undefined ? var15.type.method_6438() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('2678 ' + var15.name + '2678 ' + var2.method_6441());
            }
        }
    }

    // 831 obf: f.eqq._nkw
    getSetterForType(arg0: {
        // 831 obf: f.type
        type: { method_6438: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_8605) {
            return this.field_8768.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_8606) {
            return this.field_8768.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_8768.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_8768.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_8609) {
            return this.field_8768.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_8608) {
            return this.field_8768.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_8768.gl.uniform1i;
        }
        if (arg0.type === GLType.field_8610) {
            return this.field_8768.gl.uniform1iv;
        }
    }

    // 831 obf: f.eqq._nkx
    isMatrixType(arg0: {
        // 831 obf: f.type
        type: { method_6438: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_8605 || arg0.type === GLType.field_8606) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: f.eqq._nky
    setUniform(
        arg0: {
            // 831 obf: f.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_6440(var1.field_8860, arg1)) {
            return;
        }
        if (var1.field_8859) {
            var1.setter.call(this.field_8768.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8768.gl, var1.uniformLocation, arg1);
        }
        this.field_8768.method_6488();
    }

    // 831 obf: f.eqq._nla
    method_6502(
        arg0: {
            // 831 obf: f.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_6439(var1.field_8860, arg1);
        if (var1.field_8859) {
            var1.setter.call(this.field_8768.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8768.gl, var1.uniformLocation, arg1);
        }
        this.field_8768.method_6488();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
