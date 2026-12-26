import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 858 obf: g.eqq.b
const field_7673 = false;

// 858 obf: g.eqq
export class GLProgram {
    // 858 obf: g.eqq._bi
    field_6982!: {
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
        method_5312: () => void;
    };
    // 858 obf: g.eqq._ejo
    effectList$0!: EffectList;
    // 858 obf: g.eqq._nkl
    vertexSource: unknown;
    // 858 obf: g.eqq.vertexShader
    vertexShader: unknown;
    // 858 obf: g.eqq._nkm
    private fragmentSource: unknown;
    // 858 obf: g.eqq.fragmentShader
    fragmentShader: unknown;
    // 858 obf: g.eqq._nko
    private field_7069: unknown;
    // 858 obf: g.eqq._ewz
    field_7070: number;
    // 858 obf: g.eqq._nix
    private field_7071: number;
    // 858 obf: g.eqq._niz
    private field_7072: number;
    // 858 obf: g.eqq._ejm
    field_7066!: number;
    // 858 obf: g.eqq._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_5264: (arg0: undefined, arg1: unknown) => unknown; method_5263: (arg0: undefined, arg1: unknown) => void };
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
        field_7073: boolean;
        field_7074: undefined;
    }[];
    // 858 obf: g.eqq._ccr
    field_7075: undefined;
    // 858 obf: g.eqq._njb
    private readonly attribLocations: number[];
    // 858 obf: g.eqq._njd
    private highestAttributeLocation: number;

    // 858 obf: g.eqq.<init>
    constructor(arg0: {
        // 858 obf: g._ejm
        field_7066: number;
        // 858 obf: g._bi
        field_6982: unknown;
        // 858 obf: g._ln
        field_7067: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5265: () => unknown };
        // 858 obf: g._lo
        field_7068: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5265: () => unknown };
        // 858 obf: g._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_7066 === undefined || arg0.field_6982 === undefined || arg0.field_7067 === undefined || arg0.field_7068 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('2670 ');
        }
        this.field_7070 = 0;
        this.field_7071 = 0;
        this.field_7072 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_5264: (arg0: undefined, arg1: unknown) => unknown; method_5263: (arg0: undefined, arg1: unknown) => void };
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
            field_7073: boolean;
            field_7074: undefined;
        }>(0);
        this.field_7075 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 858 obf: g.eqq._bjx
    getID(): number {
        return this.field_7066;
    }

    // 858 obf: g.eqq._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 858 obf: g.eqq._njm
    method_5313(): unknown {
        return this.field_7069;
    }

    // 858 obf: g.eqq._njn
    method_5314(): unknown {
        return this.vertexSource;
    }

    // 858 obf: g.eqq._njp
    method_5315(): unknown {
        return this.fragmentSource;
    }

    // 858 obf: g.eqq._njr
    method_5316(): void {
        this.field_7070 = Date.now();
    }

    // 858 obf: g.eqq._njs
    method_5317(arg0: number): void {
        this.field_7070 = arg0;
    }

    // 858 obf: g.eqq._nju
    method_5318(): number {
        return this.field_7070;
    }

    // 858 obf: g.eqq._njw
    method_5319(): void {
        this.field_7071 = 0;
        this.field_7072 = 0;
    }

    // 858 obf: g.eqq._njy
    method_5320(): number {
        return this.field_7071;
    }

    // 858 obf: g.eqq._nka
    method_5321(): void {
        this.field_7071++;
    }

    // 858 obf: g.eqq._nkb
    method_5322(): number {
        return this.field_7072;
    }

    // 858 obf: g.eqq._nkc
    method_5323(): void {
        this.field_7072++;
    }

    // 858 obf: g.eqq._nke
    method_5324(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 858 obf: g.eqq._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 858 obf: g.eqq._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 858 obf: g.eqq._nkj
    method_5325(): number {
        return this.highestAttributeLocation;
    }

    // 858 obf: g.eqq._bg
    init(arg0: {
        // 858 obf: g._ejm
        field_7066: number;
        // 858 obf: g._bi
        field_6982: unknown;
        // 858 obf: g._ln
        field_7067: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5265: () => unknown };
        // 858 obf: g._lo
        field_7068: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5265: () => unknown };
        // 858 obf: g._ejo
        effectList$0: EffectList;
    }): void {
        this.field_7066 = arg0.field_7066;
        this.field_6982 = arg0.field_6982 as {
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
            method_5312: () => void;
        };
        const var1 = arg0.field_7067;
        const var2 = arg0.field_7068;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_6982.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_7069 = var3.createProgram();
        var3.attachShader(this.field_7069, var4);
        var3.attachShader(this.field_7069, var6);
        var3.linkProgram(this.field_7069);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 858 obf: g._edz
                isAttribute: unknown;
                // 858 obf: g.name
                name: string;
                // 858 obf: g.id
                id: number;
                // 858 obf: g.type
                type: { method_5262: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_7069, var10.name);
                if (var11 === undefined) {
                    throw new Error('2674 ' + var10.name + '2674 ' + var1.method_5265());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5262: () => unknown };
                          setter: unknown;
                          field_7073: boolean;
                          field_7074: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_7073: this.isMatrixType(var10),
                    field_7074: var10.type !== undefined ? var10.type.method_5262() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_7069, var10.name);
                if (var12 === -1) {
                    throw new Error('2675 ' + var10.name + '2675 ' + var1.method_5265());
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
                // 858 obf: g._edz
                isAttribute: unknown;
                // 858 obf: g.name
                name: string;
                // 858 obf: g.id
                id: number;
                // 858 obf: g.type
                type: { method_5262: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('2676 ' + var14 + '2676 ' + var2.method_5265());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_7069, var15.name);
                if (var16 === undefined) {
                    throw new Error('2677 ' + var15.name + '2677 ' + var2.method_5265());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5262: () => unknown };
                          setter: unknown;
                          field_7073: boolean;
                          field_7074: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_7073: this.isMatrixType(var15),
                    field_7074: var15.type !== undefined ? var15.type.method_5262() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('2678 ' + var15.name + '2678 ' + var2.method_5265());
            }
        }
    }

    // 858 obf: g.eqq._nkw
    getSetterForType(arg0: {
        // 858 obf: g.type
        type: { method_5262: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_6817) {
            return this.field_6982.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_6818) {
            return this.field_6982.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_6982.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_6982.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_6821) {
            return this.field_6982.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_6820) {
            return this.field_6982.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_6982.gl.uniform1i;
        }
        if (arg0.type === GLType.field_6822) {
            return this.field_6982.gl.uniform1iv;
        }
    }

    // 858 obf: g.eqq._nkx
    isMatrixType(arg0: {
        // 858 obf: g.type
        type: { method_5262: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_6817 || arg0.type === GLType.field_6818) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: g.eqq._nky
    setUniform(
        arg0: {
            // 858 obf: g.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_5264(var1.field_7074, arg1)) {
            return;
        }
        if (var1.field_7073) {
            var1.setter.call(this.field_6982.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_6982.gl, var1.uniformLocation, arg1);
        }
        this.field_6982.method_5312();
    }

    // 858 obf: g.eqq._nla
    method_5326(
        arg0: {
            // 858 obf: g.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_5263(var1.field_7074, arg1);
        if (var1.field_7073) {
            var1.setter.call(this.field_6982.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_6982.gl, var1.uniformLocation, arg1);
        }
        this.field_6982.method_5312();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
