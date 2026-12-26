import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 831 obf: d.egv.b
const field_7964 = false;

// 831 obf: d.egv
export class GLProgram {
    // 831 obf: d.egv._bi
    field_7452!: {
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
        method_5465: () => void;
    };
    // 831 obf: d.egv._ejo
    effectList$0!: EffectList;
    // 831 obf: d.egv._jny
    vertexSource: unknown;
    // 831 obf: d.egv.vertexShader
    vertexShader: unknown;
    // 831 obf: d.egv._nkm
    private fragmentSource: unknown;
    // 831 obf: d.egv.fragmentShader
    fragmentShader: unknown;
    // 831 obf: d.egv._nko
    private field_7453: unknown;
    // 831 obf: d.egv._ewz
    field_7450: number;
    // 831 obf: d.egv._nix
    private field_7454: number;
    // 831 obf: d.egv._niz
    private field_7455: number;
    // 831 obf: d.egv._ejm
    field_7451!: number;
    // 831 obf: d.egv._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_5447: (arg0: undefined, arg1: unknown) => unknown; method_5446: (arg0: undefined, arg1: unknown) => void };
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
        field_7456: boolean;
        field_7457: undefined;
    }[];
    // 831 obf: d.egv._ccr
    field_7458: undefined;
    // 831 obf: d.egv._njb
    private readonly attribLocations: number[];
    // 831 obf: d.egv._njd
    private highestAttributeLocation: number;

    // 831 obf: d.egv.<init>
    constructor(arg0: {
        // 831 obf: d._ejm
        field_7451: number;
        // 831 obf: d._bi
        field_7452: unknown;
        // 831 obf: d._ln
        field_7426: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5448: () => unknown };
        // 831 obf: d._lo
        field_7427: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5448: () => unknown };
        // 831 obf: d._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_7451 === undefined || arg0.field_7452 === undefined || arg0.field_7426 === undefined || arg0.field_7427 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1946 ');
        }
        this.field_7450 = 0;
        this.field_7454 = 0;
        this.field_7455 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_5447: (arg0: undefined, arg1: unknown) => unknown; method_5446: (arg0: undefined, arg1: unknown) => void };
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
            field_7456: boolean;
            field_7457: undefined;
        }>(0);
        this.field_7458 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 831 obf: d.egv._bjx
    getID(): number {
        return this.field_7451;
    }

    // 831 obf: d.egv._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 831 obf: d.egv._njm
    method_5466(): unknown {
        return this.field_7453;
    }

    // 831 obf: d.egv._njn
    method_5467(): unknown {
        return this.vertexSource;
    }

    // 831 obf: d.egv._njp
    method_5468(): unknown {
        return this.fragmentSource;
    }

    // 831 obf: d.egv._njr
    method_5469(): void {
        this.field_7450 = Date.now();
    }

    // 831 obf: d.egv._njs
    method_5470(arg0: number): void {
        this.field_7450 = arg0;
    }

    // 831 obf: d.egv._nju
    method_5471(): number {
        return this.field_7450;
    }

    // 831 obf: d.egv._njw
    method_5472(): void {
        this.field_7454 = 0;
        this.field_7455 = 0;
    }

    // 831 obf: d.egv._njy
    method_5473(): number {
        return this.field_7454;
    }

    // 831 obf: d.egv._nka
    method_5474(): void {
        this.field_7454++;
    }

    // 831 obf: d.egv._nkb
    method_5475(): number {
        return this.field_7455;
    }

    // 831 obf: d.egv._nkc
    method_5476(): void {
        this.field_7455++;
    }

    // 831 obf: d.egv._nke
    method_5477(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 831 obf: d.egv._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 831 obf: d.egv._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 831 obf: d.egv._nkj
    method_5478(): number {
        return this.highestAttributeLocation;
    }

    // 831 obf: d.egv._bg
    init(arg0: {
        // 831 obf: d._ejm
        field_7451: number;
        // 831 obf: d._bi
        field_7452: unknown;
        // 831 obf: d._ln
        field_7426: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5448: () => unknown };
        // 831 obf: d._lo
        field_7427: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5448: () => unknown };
        // 831 obf: d._ejo
        effectList$0: EffectList;
    }): void {
        this.field_7451 = arg0.field_7451;
        this.field_7452 = arg0.field_7452 as {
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
            method_5465: () => void;
        };
        const var1 = arg0.field_7426;
        const var2 = arg0.field_7427;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_7452.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_7453 = var3.createProgram();
        var3.attachShader(this.field_7453, var4);
        var3.attachShader(this.field_7453, var6);
        var3.linkProgram(this.field_7453);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 831 obf: d._edz
                isAttribute: unknown;
                // 831 obf: d.name
                name: string;
                // 831 obf: d.id
                id: number;
                // 831 obf: d.type
                type: { method_5445: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_7453, var10.name);
                if (var11 === undefined) {
                    throw new Error('1950 ' + var10.name + '1950 ' + var1.method_5448());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5445: () => unknown };
                          setter: unknown;
                          field_7456: boolean;
                          field_7457: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_7456: this.isMatrixType(var10),
                    field_7457: var10.type !== undefined ? var10.type.method_5445() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_7453, var10.name);
                if (var12 === -1) {
                    throw new Error('1951 ' + var10.name + '1951 ' + var1.method_5448());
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
                // 831 obf: d._edz
                isAttribute: unknown;
                // 831 obf: d.name
                name: string;
                // 831 obf: d.id
                id: number;
                // 831 obf: d.type
                type: { method_5445: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1952 ' + var14 + '1952 ' + var2.method_5448());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_7453, var15.name);
                if (var16 === undefined) {
                    throw new Error('1953 ' + var15.name + '1953 ' + var2.method_5448());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5445: () => unknown };
                          setter: unknown;
                          field_7456: boolean;
                          field_7457: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_7456: this.isMatrixType(var15),
                    field_7457: var15.type !== undefined ? var15.type.method_5445() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1954 ' + var15.name + '1954 ' + var2.method_5448());
            }
        }
    }

    // 831 obf: d.egv._nkw
    getSetterForType(arg0: {
        // 831 obf: d.type
        type: { method_5445: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_7276) {
            return this.field_7452.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_7277) {
            return this.field_7452.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_7452.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_7452.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_7280) {
            return this.field_7452.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_7279) {
            return this.field_7452.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_7452.gl.uniform1i;
        }
        if (arg0.type === GLType.field_7281) {
            return this.field_7452.gl.uniform1iv;
        }
    }

    // 831 obf: d.egv._nkx
    isMatrixType(arg0: {
        // 831 obf: d.type
        type: { method_5445: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_7276 || arg0.type === GLType.field_7277) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: d.egv._nky
    setUniform(
        arg0: {
            // 831 obf: d.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_5447(var1.field_7457, arg1)) {
            return;
        }
        if (var1.field_7456) {
            var1.setter.call(this.field_7452.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7452.gl, var1.uniformLocation, arg1);
        }
        this.field_7452.method_5465();
    }

    // 831 obf: d.egv._nla
    method_5479(
        arg0: {
            // 831 obf: d.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_5446(var1.field_7457, arg1);
        if (var1.field_7456) {
            var1.setter.call(this.field_7452.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7452.gl, var1.uniformLocation, arg1);
        }
        this.field_7452.method_5465();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
