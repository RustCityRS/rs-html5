import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 854 obf: g.eqq.b
const field_9395 = false;

// 854 obf: g.eqq
export class GLProgram {
    // 854 obf: g.eqq._bi
    field_8704!: {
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
        method_6495: () => void;
    };
    // 854 obf: g.eqq._ejo
    effectList$0!: EffectList;
    // 854 obf: g.eqq._nkl
    vertexSource: unknown;
    // 854 obf: g.eqq.vertexShader
    vertexShader: unknown;
    // 854 obf: g.eqq._nkm
    private fragmentSource: unknown;
    // 854 obf: g.eqq.fragmentShader
    fragmentShader: unknown;
    // 854 obf: g.eqq._nko
    private field_8791: unknown;
    // 854 obf: g.eqq._ewz
    field_8792: number;
    // 854 obf: g.eqq._nix
    private field_8793: number;
    // 854 obf: g.eqq._niz
    private field_8794: number;
    // 854 obf: g.eqq._ejm
    field_8788!: number;
    // 854 obf: g.eqq._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_6447: (arg0: undefined, arg1: unknown) => unknown; method_6446: (arg0: undefined, arg1: unknown) => void };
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
        field_8795: boolean;
        field_8796: undefined;
    }[];
    // 854 obf: g.eqq._ccr
    field_8797: undefined;
    // 854 obf: g.eqq._njb
    private readonly attribLocations: number[];
    // 854 obf: g.eqq._njd
    private highestAttributeLocation: number;

    // 854 obf: g.eqq.<init>
    constructor(arg0: {
        // 854 obf: g._ejm
        field_8788: number;
        // 854 obf: g._bi
        field_8704: unknown;
        // 854 obf: g._ln
        field_8789: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6448: () => unknown };
        // 854 obf: g._lo
        field_8790: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6448: () => unknown };
        // 854 obf: g._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_8788 === undefined || arg0.field_8704 === undefined || arg0.field_8789 === undefined || arg0.field_8790 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('2670 ');
        }
        this.field_8792 = 0;
        this.field_8793 = 0;
        this.field_8794 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_6447: (arg0: undefined, arg1: unknown) => unknown; method_6446: (arg0: undefined, arg1: unknown) => void };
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
            field_8795: boolean;
            field_8796: undefined;
        }>(0);
        this.field_8797 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 854 obf: g.eqq._bjx
    getID(): number {
        return this.field_8788;
    }

    // 854 obf: g.eqq._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 854 obf: g.eqq._njm
    method_6496(): unknown {
        return this.field_8791;
    }

    // 854 obf: g.eqq._njn
    method_6497(): unknown {
        return this.vertexSource;
    }

    // 854 obf: g.eqq._njp
    method_6498(): unknown {
        return this.fragmentSource;
    }

    // 854 obf: g.eqq._njr
    method_6499(): void {
        this.field_8792 = Date.now();
    }

    // 854 obf: g.eqq._njs
    method_6500(arg0: number): void {
        this.field_8792 = arg0;
    }

    // 854 obf: g.eqq._nju
    method_6501(): number {
        return this.field_8792;
    }

    // 854 obf: g.eqq._njw
    method_6502(): void {
        this.field_8793 = 0;
        this.field_8794 = 0;
    }

    // 854 obf: g.eqq._njy
    method_6503(): number {
        return this.field_8793;
    }

    // 854 obf: g.eqq._nka
    method_6504(): void {
        this.field_8793++;
    }

    // 854 obf: g.eqq._nkb
    method_6505(): number {
        return this.field_8794;
    }

    // 854 obf: g.eqq._nkc
    method_6506(): void {
        this.field_8794++;
    }

    // 854 obf: g.eqq._nke
    method_6507(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 854 obf: g.eqq._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 854 obf: g.eqq._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 854 obf: g.eqq._nkj
    method_6508(): number {
        return this.highestAttributeLocation;
    }

    // 854 obf: g.eqq._bg
    init(arg0: {
        // 854 obf: g._ejm
        field_8788: number;
        // 854 obf: g._bi
        field_8704: unknown;
        // 854 obf: g._ln
        field_8789: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6448: () => unknown };
        // 854 obf: g._lo
        field_8790: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_6448: () => unknown };
        // 854 obf: g._ejo
        effectList$0: EffectList;
    }): void {
        this.field_8788 = arg0.field_8788;
        this.field_8704 = arg0.field_8704 as {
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
            method_6495: () => void;
        };
        const var1 = arg0.field_8789;
        const var2 = arg0.field_8790;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_8704.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_8791 = var3.createProgram();
        var3.attachShader(this.field_8791, var4);
        var3.attachShader(this.field_8791, var6);
        var3.linkProgram(this.field_8791);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 854 obf: g._edz
                isAttribute: unknown;
                // 854 obf: g.name
                name: string;
                // 854 obf: g.id
                id: number;
                // 854 obf: g.type
                type: { method_6445: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_8791, var10.name);
                if (var11 === undefined) {
                    throw new Error('2674 ' + var10.name + '2674 ' + var1.method_6448());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6445: () => unknown };
                          setter: unknown;
                          field_8795: boolean;
                          field_8796: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_8795: this.isMatrixType(var10),
                    field_8796: var10.type !== undefined ? var10.type.method_6445() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_8791, var10.name);
                if (var12 === -1) {
                    throw new Error('2675 ' + var10.name + '2675 ' + var1.method_6448());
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
                // 854 obf: g._edz
                isAttribute: unknown;
                // 854 obf: g.name
                name: string;
                // 854 obf: g.id
                id: number;
                // 854 obf: g.type
                type: { method_6445: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('2676 ' + var14 + '2676 ' + var2.method_6448());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_8791, var15.name);
                if (var16 === undefined) {
                    throw new Error('2677 ' + var15.name + '2677 ' + var2.method_6448());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_6445: () => unknown };
                          setter: unknown;
                          field_8795: boolean;
                          field_8796: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_8795: this.isMatrixType(var15),
                    field_8796: var15.type !== undefined ? var15.type.method_6445() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('2678 ' + var15.name + '2678 ' + var2.method_6448());
            }
        }
    }

    // 854 obf: g.eqq._nkw
    getSetterForType(arg0: {
        // 854 obf: g.type
        type: { method_6445: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_8541) {
            return this.field_8704.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_8542) {
            return this.field_8704.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_8704.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_8704.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_8545) {
            return this.field_8704.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_8544) {
            return this.field_8704.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_8704.gl.uniform1i;
        }
        if (arg0.type === GLType.field_8546) {
            return this.field_8704.gl.uniform1iv;
        }
    }

    // 854 obf: g.eqq._nkx
    isMatrixType(arg0: {
        // 854 obf: g.type
        type: { method_6445: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_8541 || arg0.type === GLType.field_8542) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: g.eqq._nky
    setUniform(
        arg0: {
            // 854 obf: g.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_6447(var1.field_8796, arg1)) {
            return;
        }
        if (var1.field_8795) {
            var1.setter.call(this.field_8704.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8704.gl, var1.uniformLocation, arg1);
        }
        this.field_8704.method_6495();
    }

    // 854 obf: g.eqq._nla
    method_6509(
        arg0: {
            // 854 obf: g.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_6446(var1.field_8796, arg1);
        if (var1.field_8795) {
            var1.setter.call(this.field_8704.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_8704.gl, var1.uniformLocation, arg1);
        }
        this.field_8704.method_6495();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
