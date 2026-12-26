import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// 822 obf: e.egv.b
const field_7920 = false;

// 822 obf: e.egv
export class GLProgram {
    // 822 obf: e.egv._bi
    field_7407!: {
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
        method_5488: () => void;
    };
    // 822 obf: e.egv._ejo
    effectList$0!: EffectList;
    // 822 obf: e.egv._jic
    vertexSource: unknown;
    // 822 obf: e.egv.vertexShader
    vertexShader: unknown;
    // 822 obf: e.egv._nkm
    private fragmentSource: unknown;
    // 822 obf: e.egv.fragmentShader
    fragmentShader: unknown;
    // 822 obf: e.egv._nko
    private field_7408: unknown;
    // 822 obf: e.egv._ewz
    field_7405: number;
    // 822 obf: e.egv._nix
    private field_7409: number;
    // 822 obf: e.egv._niz
    private field_7410: number;
    // 822 obf: e.egv._ejm
    field_7406!: number;
    // 822 obf: e.egv._nja
    private readonly uniforms: {
        uniformLocation: WebGLUniformLocation | null;
        glType: { method_5468: (arg0: undefined, arg1: unknown) => unknown; method_5467: (arg0: undefined, arg1: unknown) => void };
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
        field_7411: boolean;
        field_7412: undefined;
    }[];
    // 822 obf: e.egv._ccr
    field_7413: undefined;
    // 822 obf: e.egv._njb
    private readonly attribLocations: number[];
    // 822 obf: e.egv._njd
    private highestAttributeLocation: number;

    // 822 obf: e.egv.<init>
    constructor(arg0: {
        // 822 obf: e._ejm
        field_7406: number;
        // 822 obf: e._bi
        field_7407: unknown;
        // 822 obf: e._ln
        field_7381: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5469: () => unknown };
        // 822 obf: e._lo
        field_7382: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5469: () => unknown };
        // 822 obf: e._ejo
        effectList$0: EffectList;
    }) {
        if (arg0.field_7406 === undefined || arg0.field_7407 === undefined || arg0.field_7381 === undefined || arg0.field_7382 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('1946 ');
        }
        this.field_7405 = 0;
        this.field_7409 = 0;
        this.field_7410 = 0;

        this.uniforms = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            glType: { method_5468: (arg0: undefined, arg1: unknown) => unknown; method_5467: (arg0: undefined, arg1: unknown) => void };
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
            field_7411: boolean;
            field_7412: undefined;
        }>(0);
        this.field_7413 = undefined;
        this.attribLocations = new Array<number>(0);
        this.highestAttributeLocation = -1;

        this.init(arg0);
    }

    // 822 obf: e.egv._bjx
    getID(): number {
        return this.field_7406;
    }

    // 822 obf: e.egv._njk
    getEffectList(): EffectList {
        return this.effectList$0;
    }

    // 822 obf: e.egv._njm
    method_5489(): unknown {
        return this.field_7408;
    }

    // 822 obf: e.egv._njn
    method_5490(): unknown {
        return this.vertexSource;
    }

    // 822 obf: e.egv._njp
    method_5491(): unknown {
        return this.fragmentSource;
    }

    // 822 obf: e.egv._njr
    method_5492(): void {
        this.field_7405 = Date.now();
    }

    // 822 obf: e.egv._njs
    method_5493(arg0: number): void {
        this.field_7405 = arg0;
    }

    // 822 obf: e.egv._nju
    method_5494(): number {
        return this.field_7405;
    }

    // 822 obf: e.egv._njw
    method_5495(): void {
        this.field_7409 = 0;
        this.field_7410 = 0;
    }

    // 822 obf: e.egv._njy
    method_5496(): number {
        return this.field_7409;
    }

    // 822 obf: e.egv._nka
    method_5497(): void {
        this.field_7409++;
    }

    // 822 obf: e.egv._nkb
    method_5498(): number {
        return this.field_7410;
    }

    // 822 obf: e.egv._nkc
    method_5499(): void {
        this.field_7410++;
    }

    // 822 obf: e.egv._nke
    method_5500(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.uniforms[arg0] === undefined) {
            return undefined;
        } else {
            return this.uniforms[arg0].uniformLocation;
        }
    }

    // 822 obf: e.egv._nkf
    getAttributeLocations(): number[] {
        return this.attribLocations;
    }

    // 822 obf: e.egv._nkh
    getAttributeLocation(arg0: number): number {
        return this.attribLocations[arg0];
    }

    // 822 obf: e.egv._nkj
    method_5501(): number {
        return this.highestAttributeLocation;
    }

    // 822 obf: e.egv._bg
    init(arg0: {
        // 822 obf: e._ejm
        field_7406: number;
        // 822 obf: e._bi
        field_7407: unknown;
        // 822 obf: e._ln
        field_7381: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5469: () => unknown };
        // 822 obf: e._lo
        field_7382: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_5469: () => unknown };
        // 822 obf: e._ejo
        effectList$0: EffectList;
    }): void {
        this.field_7406 = arg0.field_7406;
        this.field_7407 = arg0.field_7407 as {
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
            method_5488: () => void;
        };
        const var1 = arg0.field_7381;
        const var2 = arg0.field_7382;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_7407.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_7408 = var3.createProgram();
        var3.attachShader(this.field_7408, var4);
        var3.attachShader(this.field_7408, var6);
        var3.linkProgram(this.field_7408);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 822 obf: e._edz
                isAttribute: unknown;
                // 822 obf: e.name
                name: string;
                // 822 obf: e.id
                id: number;
                // 822 obf: e.type
                type: { method_5466: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_7408, var10.name);
                if (var11 === undefined) {
                    throw new Error('1950 ' + var10.name + '1950 ' + var1.method_5469());
                }
                (this.uniforms[var10.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5466: () => unknown };
                          setter: unknown;
                          field_7411: boolean;
                          field_7412: unknown;
                      }) = {
                    uniformLocation: var11,
                    glType: var10.type,
                    setter: this.getSetterForType(var10),
                    field_7411: this.isMatrixType(var10),
                    field_7412: var10.type !== undefined ? var10.type.method_5466() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_7408, var10.name);
                if (var12 === -1) {
                    throw new Error('1951 ' + var10.name + '1951 ' + var1.method_5469());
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
                // 822 obf: e._edz
                isAttribute: unknown;
                // 822 obf: e.name
                name: string;
                // 822 obf: e.id
                id: number;
                // 822 obf: e.type
                type: { method_5466: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('1952 ' + var14 + '1952 ' + var2.method_5469());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_7408, var15.name);
                if (var16 === undefined) {
                    throw new Error('1953 ' + var15.name + '1953 ' + var2.method_5469());
                }
                (this.uniforms[var15.id] as
                    | NonNullable<typeof this.uniforms>[number]
                    | {
                          uniformLocation: {} | null;
                          glType: { method_5466: () => unknown };
                          setter: unknown;
                          field_7411: boolean;
                          field_7412: unknown;
                      }) = {
                    uniformLocation: var16,
                    glType: var15.type,
                    setter: this.getSetterForType(var15),
                    field_7411: this.isMatrixType(var15),
                    field_7412: var15.type !== undefined ? var15.type.method_5466() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('1954 ' + var15.name + '1954 ' + var2.method_5469());
            }
        }
    }

    // 822 obf: e.egv._nkw
    getSetterForType(arg0: {
        // 822 obf: e.type
        type: { method_5466: () => unknown };
    }): unknown {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.field_7232) {
            return this.field_7407.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.MAT4 || arg0.type === GLType.field_7233) {
            return this.field_7407.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.FLOAT) {
            return this.field_7407.gl.uniform1f;
        }
        if (arg0.type === GLType.VEC2) {
            return this.field_7407.gl.uniform2fv;
        }
        if (arg0.type === GLType.VEC3 || arg0.type === GLType.field_7236) {
            return this.field_7407.gl.uniform3fv;
        }
        if (arg0.type === GLType.VEC4 || arg0.type === GLType.field_7235) {
            return this.field_7407.gl.uniform4fv;
        }
        if (arg0.type === GLType.SAMPLER2D) {
            return this.field_7407.gl.uniform1i;
        }
        if (arg0.type === GLType.field_7237) {
            return this.field_7407.gl.uniform1iv;
        }
    }

    // 822 obf: e.egv._nkx
    isMatrixType(arg0: {
        // 822 obf: e.type
        type: { method_5466: () => unknown };
    }): boolean {
        if (arg0.type === GLType.MAT3 || arg0.type === GLType.MAT4) {
            return true;
        }
        if (arg0.type === GLType.field_7232 || arg0.type === GLType.field_7233) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: e.egv._nky
    setUniform(
        arg0: {
            // 822 obf: e.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.glType.method_5468(var1.field_7412, arg1)) {
            return;
        }
        if (var1.field_7411) {
            var1.setter.call(this.field_7407.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7407.gl, var1.uniformLocation, arg1);
        }
        this.field_7407.method_5488();
    }

    // 822 obf: e.egv._nla
    method_5502(
        arg0: {
            // 822 obf: e.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.uniforms[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.glType.method_5467(var1.field_7412, arg1);
        if (var1.field_7411) {
            var1.setter.call(this.field_7407.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.setter.call(this.field_7407.gl, var1.uniformLocation, arg1);
        }
        this.field_7407.method_5488();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
