import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 783 obf: g.eqq.b
const field_9076 = false;

// 783 obf: g.eqq
export class GLProgram {
    // 783 obf: g.eqq._bi
    field_8390!: {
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
        method_6272: () => void;
    };
    // 783 obf: g.eqq._ejo
    effectList$0!: EffectList;
    // 783 obf: g.eqq._nkl
    vertexSource: unknown;
    // 783 obf: g.eqq.vertexShader
    vertexShader: unknown;
    // 783 obf: g.eqq._nkm
    private fragmentSource: unknown;
    // 783 obf: g.eqq.fragmentShader
    fragmentShader: unknown;
    // 783 obf: g.eqq._nko
    private field_8477: unknown;
    // 783 obf: g.eqq._ewz
    field_8478: number;
    // 783 obf: g.eqq._nix
    private field_8479: number;
    // 783 obf: g.eqq._niz
    private field_8480: number;
    // 783 obf: g.eqq._ejm
    field_8474!: number;
    // 783 obf: g.eqq._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_6224: (arg0: undefined, arg1: unknown) => unknown; method_6223: (arg0: undefined, arg1: unknown) => void };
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
        field_8481: boolean;
        field_8482: undefined;
    }[];
    // 783 obf: g.eqq._ccr
    field_8483: undefined;
    // 783 obf: g.eqq._njb
    private readonly attribLocations: number[];
    // 783 obf: g.eqq._njd
    private highestAttributeLocation: number;

    // 783 obf: g.eqq.<init>
    constructor(arg0: {
        // 783 obf: g._ejm
        field_8474: number;
        // 783 obf: g._bi
        field_8390: unknown;
        // 783 obf: g._ln
        field_8475: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6225: () => unknown };
        // 783 obf: g._lo
        field_8476: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6225: () => unknown };
        // 783 obf: g._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_8474 === undefined || arg0.field_8390 === undefined || arg0.field_8475 === undefined || arg0.field_8476 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('2670 ');
        }
        this.field_8478 = 0;
        this.field_8479 = 0;
        this.field_8480 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_6224: (arg0: undefined, arg1: unknown) => unknown; method_6223: (arg0: undefined, arg1: unknown) => void };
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
            field_8481: boolean;
            field_8482: undefined;
        }>(0);
        this.field_8483 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 783 obf: g.eqq._bjx
    getID(): number {
        return this.field_8474;
    }

    // 783 obf: g.eqq._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 783 obf: g.eqq._njm
    method_6273(): unknown {
        return this.field_8477;
    }

    // 783 obf: g.eqq._njn
    method_6274(): unknown {
        return this.vertexSource;
    }

    // 783 obf: g.eqq._njp
    method_6275(): unknown {
        return this.fragmentSource;
    }

    // 783 obf: g.eqq._njr
    method_6276(): void {
        this.field_8478 = Date.now();
    }

    // 783 obf: g.eqq._njs
    method_6277(arg0: number): void {
        this.field_8478 = arg0;
    }

    // 783 obf: g.eqq._nju
    method_6278(): number {
        return this.field_8478;
    }

    // 783 obf: g.eqq._njw
    method_6279(): void {
        this.field_8479 = 0;
        this.field_8480 = 0;
    }

    // 783 obf: g.eqq._njy
    method_6280(): number {
        return this.field_8479;
    }

    // 783 obf: g.eqq._nka
    method_6281(): void {
        this.field_8479++;
    }

    // 783 obf: g.eqq._nkb
    method_6282(): number {
        return this.field_8480;
    }

    // 783 obf: g.eqq._nkc
    method_6283(): void {
        this.field_8480++;
    }

    // 783 obf: g.eqq._nke
    method_6284(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 783 obf: g.eqq._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 783 obf: g.eqq._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 783 obf: g.eqq._nkj
    method_6285(): number {
        return this.highestAttributeLocation;
    }

    // 783 obf: g.eqq._bg
    init(arg0: {
        // 783 obf: g._ejm
        field_8474: number;
        // 783 obf: g._bi
        field_8390: unknown;
        // 783 obf: g._ln
        field_8475: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6225: () => unknown };
        // 783 obf: g._lo
        field_8476: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6225: () => unknown };
        // 783 obf: g._ejo
        effectList$0: EffectList;
    }): void {
        this.field_8474 = arg0.field_8474;
        this.field_8390 = arg0.field_8390 as {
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
            method_6272: () => void;
        };
        const var1 = arg0.field_8475;
        const var2 = arg0.field_8476;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_8390.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_8477 = var3.createProgram();
        var3.attachShader(this.field_8477, var4);
        var3.attachShader(this.field_8477, var6);
        var3.linkProgram(this.field_8477);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 783 obf: g._edz
                isAttribute: unknown;
                // 783 obf: g.name
                name: string;
                // 783 obf: g.id
                id: number;
                // 783 obf: g.type
                type: { method_6222: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_8477, var10.name);
                if (var11 === undefined) {
                    throw new Error('2674 ' + var10.name + '2674 ' + var1.method_6225());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6222: () => unknown };
                          setter: unknown;
                          field_8481: boolean;
                          field_8482: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_8481: this.isMatrixType(var10),
                    field_8482: var10.type !== undefined ? var10.type.method_6222() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_8477, var10.name);
                if (var12 === -1) {
                    throw new Error('2675 ' + var10.name + '2675 ' + var1.method_6225());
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
                // 783 obf: g._edz
                isAttribute: unknown;
                // 783 obf: g.name
                name: string;
                // 783 obf: g.id
                id: number;
                // 783 obf: g.type
                type: { method_6222: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('2676 ' + var14 + '2676 ' + var2.method_6225());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_8477, var15.name);
                if (var16 === undefined) {
                    throw new Error('2677 ' + var15.name + '2677 ' + var2.method_6225());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6222: () => unknown };
                          setter: unknown;
                          field_8481: boolean;
                          field_8482: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_8481: this.isMatrixType(var15),
                    field_8482: var15.type !== undefined ? var15.type.method_6222() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('2678 ' + var15.name + '2678 ' + var2.method_6225());
            }
        }
    }

    // 783 obf: g.eqq._nkw
    getSetterForType(arg0: {
        // 783 obf: g.type
        type: { method_6222: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_8225) {
            return this.field_8390.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_8226) {
            return this.field_8390.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_8390.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_8390.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_8229) {
            return this.field_8390.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_8228) {
            return this.field_8390.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_8390.gl.uniform1i;
        }
        if (arg0.type === GLType.field_8230) {
            return this.field_8390.gl.uniform1iv;
        }
    }

    // 783 obf: g.eqq._nkx
    isMatrixType(arg0: {
        // 783 obf: g.type
        type: { method_6222: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_8225 || arg0.type === GLType.field_8226) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: g.eqq._nky
    setUniform(
        arg0: {
            // 783 obf: g.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_6224(var1.field_8482, arg1)) {
            return;
        }
        if (var1.field_8481) {
            var1.setter.call(this.field_8390.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8390.gl, var1.uniformLocation, arg1);
        }
        this.field_8390.method_6272();
    }

    // 783 obf: g.eqq._nla
    method_6286(
        arg0: {
            // 783 obf: g.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_6223(var1.field_8482, arg1);
        if (var1.field_8481) {
            var1.setter.call(this.field_8390.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8390.gl, var1.uniformLocation, arg1);
        }
        this.field_8390.method_6272();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
