import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 780 obf: g.eqq.b
const field_9047 = false;

// 780 obf: g.eqq
export class GLProgram {
    // 780 obf: g.eqq._bi
    field_8362!: {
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
        method_6245: () => void;
    };
    // 780 obf: g.eqq._ejo
    effectList$0!: EffectList;
    // 780 obf: g.eqq._nkl
    vertexSource: unknown;
    // 780 obf: g.eqq.vertexShader
    vertexShader: unknown;
    // 780 obf: g.eqq._nkm
    private fragmentSource: unknown;
    // 780 obf: g.eqq.fragmentShader
    fragmentShader: unknown;
    // 780 obf: g.eqq._nko
    private field_8449: unknown;
    // 780 obf: g.eqq._ewz
    field_8450: number;
    // 780 obf: g.eqq._nix
    private field_8451: number;
    // 780 obf: g.eqq._niz
    private field_8452: number;
    // 780 obf: g.eqq._ejm
    field_8446!: number;
    // 780 obf: g.eqq._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_6197: (arg0: undefined, arg1: unknown) => unknown; method_6196: (arg0: undefined, arg1: unknown) => void };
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
        field_8453: boolean;
        field_8454: undefined;
    }[];
    // 780 obf: g.eqq._ccr
    field_8455: undefined;
    // 780 obf: g.eqq._njb
    private readonly attribLocations: number[];
    // 780 obf: g.eqq._njd
    private highestAttributeLocation: number;

    // 780 obf: g.eqq.<init>
    constructor(arg0: {
        // 780 obf: g._ejm
        field_8446: number;
        // 780 obf: g._bi
        field_8362: unknown;
        // 780 obf: g._ln
        field_8447: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6198: () => unknown };
        // 780 obf: g._lo
        field_8448: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6198: () => unknown };
        // 780 obf: g._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_8446 === undefined || arg0.field_8362 === undefined || arg0.field_8447 === undefined || arg0.field_8448 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('2670 ');
        }
        this.field_8450 = 0;
        this.field_8451 = 0;
        this.field_8452 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_6197: (arg0: undefined, arg1: unknown) => unknown; method_6196: (arg0: undefined, arg1: unknown) => void };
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
            field_8453: boolean;
            field_8454: undefined;
        }>(0);
        this.field_8455 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 780 obf: g.eqq._bjx
    getID(): number {
        return this.field_8446;
    }

    // 780 obf: g.eqq._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 780 obf: g.eqq._njm
    method_6246(): unknown {
        return this.field_8449;
    }

    // 780 obf: g.eqq._njn
    method_6247(): unknown {
        return this.vertexSource;
    }

    // 780 obf: g.eqq._njp
    method_6248(): unknown {
        return this.fragmentSource;
    }

    // 780 obf: g.eqq._njr
    method_6249(): void {
        this.field_8450 = Date.now();
    }

    // 780 obf: g.eqq._njs
    method_6250(arg0: number): void {
        this.field_8450 = arg0;
    }

    // 780 obf: g.eqq._nju
    method_6251(): number {
        return this.field_8450;
    }

    // 780 obf: g.eqq._njw
    method_6252(): void {
        this.field_8451 = 0;
        this.field_8452 = 0;
    }

    // 780 obf: g.eqq._njy
    method_6253(): number {
        return this.field_8451;
    }

    // 780 obf: g.eqq._nka
    method_6254(): void {
        this.field_8451++;
    }

    // 780 obf: g.eqq._nkb
    method_6255(): number {
        return this.field_8452;
    }

    // 780 obf: g.eqq._nkc
    method_6256(): void {
        this.field_8452++;
    }

    // 780 obf: g.eqq._nke
    method_6257(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 780 obf: g.eqq._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 780 obf: g.eqq._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 780 obf: g.eqq._nkj
    method_6258(): number {
        return this.highestAttributeLocation;
    }

    // 780 obf: g.eqq._bg
    init(arg0: {
        // 780 obf: g._ejm
        field_8446: number;
        // 780 obf: g._bi
        field_8362: unknown;
        // 780 obf: g._ln
        field_8447: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6198: () => unknown };
        // 780 obf: g._lo
        field_8448: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6198: () => unknown };
        // 780 obf: g._ejo
        effectList$0: EffectList;
    }): void {
        this.field_8446 = arg0.field_8446;
        this.field_8362 = arg0.field_8362 as {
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
            method_6245: () => void;
        };
        const var1 = arg0.field_8447;
        const var2 = arg0.field_8448;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_8362.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_8449 = var3.createProgram();
        var3.attachShader(this.field_8449, var4);
        var3.attachShader(this.field_8449, var6);
        var3.linkProgram(this.field_8449);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 780 obf: g._edz
                isAttribute: unknown;
                // 780 obf: g.name
                name: string;
                // 780 obf: g.id
                id: number;
                // 780 obf: g.type
                type: { method_6195: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_8449, var10.name);
                if (var11 === undefined) {
                    throw new Error('2674 ' + var10.name + '2674 ' + var1.method_6198());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6195: () => unknown };
                          setter: unknown;
                          field_8453: boolean;
                          field_8454: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_8453: this.isMatrixType(var10),
                    field_8454: var10.type !== undefined ? var10.type.method_6195() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_8449, var10.name);
                if (var12 === -1) {
                    throw new Error('2675 ' + var10.name + '2675 ' + var1.method_6198());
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
                // 780 obf: g._edz
                isAttribute: unknown;
                // 780 obf: g.name
                name: string;
                // 780 obf: g.id
                id: number;
                // 780 obf: g.type
                type: { method_6195: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('2676 ' + var14 + '2676 ' + var2.method_6198());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_8449, var15.name);
                if (var16 === undefined) {
                    throw new Error('2677 ' + var15.name + '2677 ' + var2.method_6198());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6195: () => unknown };
                          setter: unknown;
                          field_8453: boolean;
                          field_8454: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_8453: this.isMatrixType(var15),
                    field_8454: var15.type !== undefined ? var15.type.method_6195() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('2678 ' + var15.name + '2678 ' + var2.method_6198());
            }
        }
    }

    // 780 obf: g.eqq._nkw
    getSetterForType(arg0: {
        // 780 obf: g.type
        type: { method_6195: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_8197) {
            return this.field_8362.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_8198) {
            return this.field_8362.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_8362.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_8362.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_8201) {
            return this.field_8362.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_8200) {
            return this.field_8362.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_8362.gl.uniform1i;
        }
        if (arg0.type === GLType.field_8202) {
            return this.field_8362.gl.uniform1iv;
        }
    }

    // 780 obf: g.eqq._nkx
    isMatrixType(arg0: {
        // 780 obf: g.type
        type: { method_6195: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_8197 || arg0.type === GLType.field_8198) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: g.eqq._nky
    setUniform(
        arg0: {
            // 780 obf: g.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_6197(var1.field_8454, arg1)) {
            return;
        }
        if (var1.field_8453) {
            var1.setter.call(this.field_8362.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8362.gl, var1.uniformLocation, arg1);
        }
        this.field_8362.method_6245();
    }

    // 780 obf: g.eqq._nla
    method_6259(
        arg0: {
            // 780 obf: g.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_6196(var1.field_8454, arg1);
        if (var1.field_8453) {
            var1.setter.call(this.field_8362.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8362.gl, var1.uniformLocation, arg1);
        }
        this.field_8362.method_6245();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
