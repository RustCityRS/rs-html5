import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 855 obf: h.eqq.b
const field_9389 = false;

// 855 obf: h.eqq
export class GLProgram {
    // 855 obf: h.eqq._bi
    field_8698!: {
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
        method_6500: () => void;
    };
    // 855 obf: h.eqq._ejo
    effectList$0!: EffectList;
    // 855 obf: h.eqq._nkl
    vertexSource: unknown;
    // 855 obf: h.eqq.vertexShader
    vertexShader: unknown;
    // 855 obf: h.eqq._nkm
    private fragmentSource: unknown;
    // 855 obf: h.eqq.fragmentShader
    fragmentShader: unknown;
    // 855 obf: h.eqq._nko
    private field_8785: unknown;
    // 855 obf: h.eqq._ewz
    field_8786: number;
    // 855 obf: h.eqq._nix
    private field_8787: number;
    // 855 obf: h.eqq._niz
    private field_8788: number;
    // 855 obf: h.eqq._ejm
    field_8782!: number;
    // 855 obf: h.eqq._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_6452: (arg0: undefined, arg1: unknown) => unknown; method_6451: (arg0: undefined, arg1: unknown) => void };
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
        field_8789: boolean;
        field_8790: undefined;
    }[];
    // 855 obf: h.eqq._ccr
    field_8791: undefined;
    // 855 obf: h.eqq._njb
    private readonly attribLocations: number[];
    // 855 obf: h.eqq._njd
    private highestAttributeLocation: number;

    // 855 obf: h.eqq.<init>
    constructor(arg0: {
        // 855 obf: h._ejm
        field_8782: number;
        // 855 obf: h._bi
        field_8698: unknown;
        // 855 obf: h._ln
        field_8783: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6453: () => unknown };
        // 855 obf: h._lo
        field_8784: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6453: () => unknown };
        // 855 obf: h._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_8782 === undefined || arg0.field_8698 === undefined || arg0.field_8783 === undefined || arg0.field_8784 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('2670 ');
        }
        this.field_8786 = 0;
        this.field_8787 = 0;
        this.field_8788 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_6452: (arg0: undefined, arg1: unknown) => unknown; method_6451: (arg0: undefined, arg1: unknown) => void };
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
            field_8789: boolean;
            field_8790: undefined;
        }>(0);
        this.field_8791 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 855 obf: h.eqq._bjx
    getID(): number {
        return this.field_8782;
    }

    // 855 obf: h.eqq._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 855 obf: h.eqq._njm
    method_6501(): unknown {
        return this.field_8785;
    }

    // 855 obf: h.eqq._njn
    method_6502(): unknown {
        return this.vertexSource;
    }

    // 855 obf: h.eqq._njp
    method_6503(): unknown {
        return this.fragmentSource;
    }

    // 855 obf: h.eqq._njr
    method_6504(): void {
        this.field_8786 = Date.now();
    }

    // 855 obf: h.eqq._njs
    method_6505(arg0: number): void {
        this.field_8786 = arg0;
    }

    // 855 obf: h.eqq._nju
    method_6506(): number {
        return this.field_8786;
    }

    // 855 obf: h.eqq._njw
    method_6507(): void {
        this.field_8787 = 0;
        this.field_8788 = 0;
    }

    // 855 obf: h.eqq._njy
    method_6508(): number {
        return this.field_8787;
    }

    // 855 obf: h.eqq._nka
    method_6509(): void {
        this.field_8787++;
    }

    // 855 obf: h.eqq._nkb
    method_6510(): number {
        return this.field_8788;
    }

    // 855 obf: h.eqq._nkc
    method_6511(): void {
        this.field_8788++;
    }

    // 855 obf: h.eqq._nke
    method_6512(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 855 obf: h.eqq._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 855 obf: h.eqq._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 855 obf: h.eqq._nkj
    method_6513(): number {
        return this.highestAttributeLocation;
    }

    // 855 obf: h.eqq._bg
    init(arg0: {
        // 855 obf: h._ejm
        field_8782: number;
        // 855 obf: h._bi
        field_8698: unknown;
        // 855 obf: h._ln
        field_8783: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6453: () => unknown };
        // 855 obf: h._lo
        field_8784: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6453: () => unknown };
        // 855 obf: h._ejo
        effectList$0: EffectList;
    }): void {
        this.field_8782 = arg0.field_8782;
        this.field_8698 = arg0.field_8698 as {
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
            method_6500: () => void;
        };
        const var1 = arg0.field_8783;
        const var2 = arg0.field_8784;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_8698.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_8785 = var3.createProgram();
        var3.attachShader(this.field_8785, var4);
        var3.attachShader(this.field_8785, var6);
        var3.linkProgram(this.field_8785);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 855 obf: h._edz
                isAttribute: unknown;
                // 855 obf: h.name
                name: string;
                // 855 obf: h.id
                id: number;
                // 855 obf: h.type
                type: { method_6450: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_8785, var10.name);
                if (var11 === undefined) {
                    throw new Error('2674 ' + var10.name + '2674 ' + var1.method_6453());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6450: () => unknown };
                          setter: unknown;
                          field_8789: boolean;
                          field_8790: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_8789: this.isMatrixType(var10),
                    field_8790: var10.type !== undefined ? var10.type.method_6450() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_8785, var10.name);
                if (var12 === -1) {
                    throw new Error('2675 ' + var10.name + '2675 ' + var1.method_6453());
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
                // 855 obf: h._edz
                isAttribute: unknown;
                // 855 obf: h.name
                name: string;
                // 855 obf: h.id
                id: number;
                // 855 obf: h.type
                type: { method_6450: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('2676 ' + var14 + '2676 ' + var2.method_6453());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_8785, var15.name);
                if (var16 === undefined) {
                    throw new Error('2677 ' + var15.name + '2677 ' + var2.method_6453());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6450: () => unknown };
                          setter: unknown;
                          field_8789: boolean;
                          field_8790: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_8789: this.isMatrixType(var15),
                    field_8790: var15.type !== undefined ? var15.type.method_6450() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('2678 ' + var15.name + '2678 ' + var2.method_6453());
            }
        }
    }

    // 855 obf: h.eqq._nkw
    getSetterForType(arg0: {
        // 855 obf: h.type
        type: { method_6450: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_8533) {
            return this.field_8698.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_8534) {
            return this.field_8698.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_8698.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_8698.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_8537) {
            return this.field_8698.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_8536) {
            return this.field_8698.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_8698.gl.uniform1i;
        }
        if (arg0.type === GLType.field_8538) {
            return this.field_8698.gl.uniform1iv;
        }
    }

    // 855 obf: h.eqq._nkx
    isMatrixType(arg0: {
        // 855 obf: h.type
        type: { method_6450: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_8533 || arg0.type === GLType.field_8534) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: h.eqq._nky
    setUniform(
        arg0: {
            // 855 obf: h.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_6452(var1.field_8790, arg1)) {
            return;
        }
        if (var1.field_8789) {
            var1.setter.call(this.field_8698.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8698.gl, var1.uniformLocation, arg1);
        }
        this.field_8698.method_6500();
    }

    // 855 obf: h.eqq._nla
    method_6514(
        arg0: {
            // 855 obf: h.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_6451(var1.field_8790, arg1);
        if (var1.field_8789) {
            var1.setter.call(this.field_8698.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8698.gl, var1.uniformLocation, arg1);
        }
        this.field_8698.method_6500();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
