import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 858 obf: f.egv.b
const field_6176 = false;

// 858 obf: f.egv
export class GLProgram {
    // 858 obf: f.egv._bi
    field_5656!: {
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
        method_4283: () => void;
    };
    // 858 obf: f.egv._ejo
    effectList$0!: EffectList;
    // 858 obf: f.egv._nkl
    vertexSource: unknown;
    // 858 obf: f.egv.vertexShader
    vertexShader: unknown;
    // 858 obf: f.egv._nkm
    private fragmentSource: unknown;
    // 858 obf: f.egv.fragmentShader
    fragmentShader: unknown;
    // 858 obf: f.egv._nko
    private field_5657: unknown;
    // 858 obf: f.egv._ewz
    field_5654: number;
    // 858 obf: f.egv._nix
    private field_5658: number;
    // 858 obf: f.egv._niz
    private field_5659: number;
    // 858 obf: f.egv._ejm
    field_5655!: number;
    // 858 obf: f.egv._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_4263: (arg0: undefined, arg1: unknown) => unknown; method_4262: (arg0: undefined, arg1: unknown) => void };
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
        field_5660: boolean;
        field_5661: undefined;
    }[];
    // 858 obf: f.egv._ccr
    field_5662: undefined;
    // 858 obf: f.egv._njb
    private readonly attribLocations: number[];
    // 858 obf: f.egv._njd
    private highestAttributeLocation: number;

    // 858 obf: f.egv.<init>
    constructor(arg0: {
        // 858 obf: f._ejm
        field_5655: number;
        // 858 obf: f._bi
        field_5656: unknown;
        // 858 obf: f._ln
        field_5630: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_4264: () => unknown };
        // 858 obf: f._lo
        field_5631: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_4264: () => unknown };
        // 858 obf: f._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_5655 === undefined || arg0.field_5656 === undefined || arg0.field_5630 === undefined || arg0.field_5631 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1946 ');
        }
        this.field_5654 = 0;
        this.field_5658 = 0;
        this.field_5659 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_4263: (arg0: undefined, arg1: unknown) => unknown; method_4262: (arg0: undefined, arg1: unknown) => void };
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
            field_5660: boolean;
            field_5661: undefined;
        }>(0);
        this.field_5662 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 858 obf: f.egv._bjx
    getID(): number {
        return this.field_5655;
    }

    // 858 obf: f.egv._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 858 obf: f.egv._njm
    method_4284(): unknown {
        return this.field_5657;
    }

    // 858 obf: f.egv._njn
    method_4285(): unknown {
        return this.vertexSource;
    }

    // 858 obf: f.egv._njp
    method_4286(): unknown {
        return this.fragmentSource;
    }

    // 858 obf: f.egv._njr
    method_4287(): void {
        this.field_5654 = Date.now();
    }

    // 858 obf: f.egv._njs
    method_4288(arg0: number): void {
        this.field_5654 = arg0;
    }

    // 858 obf: f.egv._nju
    method_4289(): number {
        return this.field_5654;
    }

    // 858 obf: f.egv._njw
    method_4290(): void {
        this.field_5658 = 0;
        this.field_5659 = 0;
    }

    // 858 obf: f.egv._njy
    method_4291(): number {
        return this.field_5658;
    }

    // 858 obf: f.egv._nka
    method_4292(): void {
        this.field_5658++;
    }

    // 858 obf: f.egv._nkb
    method_4293(): number {
        return this.field_5659;
    }

    // 858 obf: f.egv._nkc
    method_4294(): void {
        this.field_5659++;
    }

    // 858 obf: f.egv._nke
    method_4295(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 858 obf: f.egv._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 858 obf: f.egv._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 858 obf: f.egv._nkj
    method_4296(): number {
        return this.highestAttributeLocation;
    }

    // 858 obf: f.egv._bg
    init(arg0: {
        // 858 obf: f._ejm
        field_5655: number;
        // 858 obf: f._bi
        field_5656: unknown;
        // 858 obf: f._ln
        field_5630: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_4264: () => unknown };
        // 858 obf: f._lo
        field_5631: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_4264: () => unknown };
        // 858 obf: f._ejo
        effectList$0: EffectList;
    }): void {
        this.field_5655 = arg0.field_5655;
        this.field_5656 = arg0.field_5656 as {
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
            method_4283: () => void;
        };
        const var1 = arg0.field_5630;
        const var2 = arg0.field_5631;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_5656.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_5657 = var3.createProgram();
        var3.attachShader(this.field_5657, var4);
        var3.attachShader(this.field_5657, var6);
        var3.linkProgram(this.field_5657);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 858 obf: f._edz
                isAttribute: unknown;
                // 858 obf: f.name
                name: string;
                // 858 obf: f.id
                id: number;
                // 858 obf: f.type
                type: { method_4261: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_5657, var10.name);
                if (var11 === undefined) {
                    throw new Error('1950 ' + var10.name + '1950 ' + var1.method_4264());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_4261: () => unknown };
                          setter: unknown;
                          field_5660: boolean;
                          field_5661: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_5660: this.isMatrixType(var10),
                    field_5661: var10.type !== undefined ? var10.type.method_4261() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_5657, var10.name);
                if (var12 === -1) {
                    throw new Error('1951 ' + var10.name + '1951 ' + var1.method_4264());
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
                // 858 obf: f._edz
                isAttribute: unknown;
                // 858 obf: f.name
                name: string;
                // 858 obf: f.id
                id: number;
                // 858 obf: f.type
                type: { method_4261: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1952 ' + var14 + '1952 ' + var2.method_4264());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_5657, var15.name);
                if (var16 === undefined) {
                    throw new Error('1953 ' + var15.name + '1953 ' + var2.method_4264());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_4261: () => unknown };
                          setter: unknown;
                          field_5660: boolean;
                          field_5661: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_5660: this.isMatrixType(var15),
                    field_5661: var15.type !== undefined ? var15.type.method_4261() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1954 ' + var15.name + '1954 ' + var2.method_4264());
            }
        }
    }

    // 858 obf: f.egv._nkw
    getSetterForType(arg0: {
        // 858 obf: f.type
        type: { method_4261: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_5480) {
            return this.field_5656.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_5481) {
            return this.field_5656.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_5656.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_5656.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_5484) {
            return this.field_5656.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_5483) {
            return this.field_5656.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_5656.gl.uniform1i;
        }
        if (arg0.type === GLType.field_5485) {
            return this.field_5656.gl.uniform1iv;
        }
    }

    // 858 obf: f.egv._nkx
    isMatrixType(arg0: {
        // 858 obf: f.type
        type: { method_4261: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_5480 || arg0.type === GLType.field_5481) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: f.egv._nky
    setUniform(
        arg0: {
            // 858 obf: f.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_4263(var1.field_5661, arg1)) {
            return;
        }
        if (var1.field_5660) {
            var1.setter.call(this.field_5656.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_5656.gl, var1.uniformLocation, arg1);
        }
        this.field_5656.method_4283();
    }

    // 858 obf: f.egv._nla
    method_4297(
        arg0: {
            // 858 obf: f.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_4262(var1.field_5661, arg1);
        if (var1.field_5660) {
            var1.setter.call(this.field_5656.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_5656.gl, var1.uniformLocation, arg1);
        }
        this.field_5656.method_4283();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
