import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 822 obf: g.eqq.b
const field_9416 = false;

// 822 obf: g.eqq
export class GLProgram {
    // 822 obf: g.eqq._bi
    field_8725!: {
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
        method_6511: () => void;
    };
    // 822 obf: g.eqq._ejo
    effectList$0!: EffectList;
    // 822 obf: g.eqq._nkl
    vertexSource: unknown;
    // 822 obf: g.eqq.vertexShader
    vertexShader: unknown;
    // 822 obf: g.eqq._nkm
    private fragmentSource: unknown;
    // 822 obf: g.eqq.fragmentShader
    fragmentShader: unknown;
    // 822 obf: g.eqq._nko
    private field_8812: unknown;
    // 822 obf: g.eqq._ewz
    field_8813: number;
    // 822 obf: g.eqq._nix
    private field_8814: number;
    // 822 obf: g.eqq._niz
    private field_8815: number;
    // 822 obf: g.eqq._ejm
    field_8809!: number;
    // 822 obf: g.eqq._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_6463: (arg0: undefined, arg1: unknown) => unknown; method_6462: (arg0: undefined, arg1: unknown) => void };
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
        field_8816: boolean;
        field_8817: undefined;
    }[];
    // 822 obf: g.eqq._ccr
    field_8818: undefined;
    // 822 obf: g.eqq._njb
    private readonly attribLocations: number[];
    // 822 obf: g.eqq._njd
    private highestAttributeLocation: number;

    // 822 obf: g.eqq.<init>
    constructor(arg0: {
        // 822 obf: g._ejm
        field_8809: number;
        // 822 obf: g._bi
        field_8725: unknown;
        // 822 obf: g._ln
        field_8810: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6464: () => unknown };
        // 822 obf: g._lo
        field_8811: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6464: () => unknown };
        // 822 obf: g._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_8809 === undefined || arg0.field_8725 === undefined || arg0.field_8810 === undefined || arg0.field_8811 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('2670 ');
        }
        this.field_8813 = 0;
        this.field_8814 = 0;
        this.field_8815 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_6463: (arg0: undefined, arg1: unknown) => unknown; method_6462: (arg0: undefined, arg1: unknown) => void };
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
            field_8816: boolean;
            field_8817: undefined;
        }>(0);
        this.field_8818 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 822 obf: g.eqq._bjx
    getID(): number {
        return this.field_8809;
    }

    // 822 obf: g.eqq._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 822 obf: g.eqq._njm
    method_6512(): unknown {
        return this.field_8812;
    }

    // 822 obf: g.eqq._njn
    method_6513(): unknown {
        return this.vertexSource;
    }

    // 822 obf: g.eqq._njp
    method_6514(): unknown {
        return this.fragmentSource;
    }

    // 822 obf: g.eqq._njr
    method_6515(): void {
        this.field_8813 = Date.now();
    }

    // 822 obf: g.eqq._njs
    method_6516(arg0: number): void {
        this.field_8813 = arg0;
    }

    // 822 obf: g.eqq._nju
    method_6517(): number {
        return this.field_8813;
    }

    // 822 obf: g.eqq._njw
    method_6518(): void {
        this.field_8814 = 0;
        this.field_8815 = 0;
    }

    // 822 obf: g.eqq._njy
    method_6519(): number {
        return this.field_8814;
    }

    // 822 obf: g.eqq._nka
    method_6520(): void {
        this.field_8814++;
    }

    // 822 obf: g.eqq._nkb
    method_6521(): number {
        return this.field_8815;
    }

    // 822 obf: g.eqq._nkc
    method_6522(): void {
        this.field_8815++;
    }

    // 822 obf: g.eqq._nke
    method_6523(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 822 obf: g.eqq._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 822 obf: g.eqq._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 822 obf: g.eqq._nkj
    method_6524(): number {
        return this.highestAttributeLocation;
    }

    // 822 obf: g.eqq._bg
    init(arg0: {
        // 822 obf: g._ejm
        field_8809: number;
        // 822 obf: g._bi
        field_8725: unknown;
        // 822 obf: g._ln
        field_8810: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6464: () => unknown };
        // 822 obf: g._lo
        field_8811: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6464: () => unknown };
        // 822 obf: g._ejo
        effectList$0: EffectList;
    }): void {
        this.field_8809 = arg0.field_8809;
        this.field_8725 = arg0.field_8725 as {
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
            method_6511: () => void;
        };
        const var1 = arg0.field_8810;
        const var2 = arg0.field_8811;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_8725.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_8812 = var3.createProgram();
        var3.attachShader(this.field_8812, var4);
        var3.attachShader(this.field_8812, var6);
        var3.linkProgram(this.field_8812);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 822 obf: g._edz
                isAttribute: unknown;
                // 822 obf: g.name
                name: string;
                // 822 obf: g.id
                id: number;
                // 822 obf: g.type
                type: { method_6461: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_8812, var10.name);
                if (var11 === undefined) {
                    throw new Error('2674 ' + var10.name + '2674 ' + var1.method_6464());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6461: () => unknown };
                          setter: unknown;
                          field_8816: boolean;
                          field_8817: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_8816: this.isMatrixType(var10),
                    field_8817: var10.type !== undefined ? var10.type.method_6461() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_8812, var10.name);
                if (var12 === -1) {
                    throw new Error('2675 ' + var10.name + '2675 ' + var1.method_6464());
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
                // 822 obf: g._edz
                isAttribute: unknown;
                // 822 obf: g.name
                name: string;
                // 822 obf: g.id
                id: number;
                // 822 obf: g.type
                type: { method_6461: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('2676 ' + var14 + '2676 ' + var2.method_6464());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_8812, var15.name);
                if (var16 === undefined) {
                    throw new Error('2677 ' + var15.name + '2677 ' + var2.method_6464());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6461: () => unknown };
                          setter: unknown;
                          field_8816: boolean;
                          field_8817: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_8816: this.isMatrixType(var15),
                    field_8817: var15.type !== undefined ? var15.type.method_6461() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('2678 ' + var15.name + '2678 ' + var2.method_6464());
            }
        }
    }

    // 822 obf: g.eqq._nkw
    getSetterForType(arg0: {
        // 822 obf: g.type
        type: { method_6461: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_8561) {
            return this.field_8725.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_8562) {
            return this.field_8725.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_8725.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_8725.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_8565) {
            return this.field_8725.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_8564) {
            return this.field_8725.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_8725.gl.uniform1i;
        }
        if (arg0.type === GLType.field_8566) {
            return this.field_8725.gl.uniform1iv;
        }
    }

    // 822 obf: g.eqq._nkx
    isMatrixType(arg0: {
        // 822 obf: g.type
        type: { method_6461: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_8561 || arg0.type === GLType.field_8562) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: g.eqq._nky
    setUniform(
        arg0: {
            // 822 obf: g.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_6463(var1.field_8817, arg1)) {
            return;
        }
        if (var1.field_8816) {
            var1.setter.call(this.field_8725.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8725.gl, var1.uniformLocation, arg1);
        }
        this.field_8725.method_6511();
    }

    // 822 obf: g.eqq._nla
    method_6525(
        arg0: {
            // 822 obf: g.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_6462(var1.field_8817, arg1);
        if (var1.field_8816) {
            var1.setter.call(this.field_8725.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8725.gl, var1.uniformLocation, arg1);
        }
        this.field_8725.method_6511();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
