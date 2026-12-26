import type { EffectList } from '../../../graphics/runetek7/effects/EffectList';
import { GLType } from '../GLType';

// Candidate method: _uqf = getSetterForType
// Candidate method: _uqg = isMatrixType
// Candidate method: _uqh = setUniform

// 831 obf: bootstrap.bre.b
const field_4670 = false;

// 831 obf: bootstrap.bre
export class GLProgram {
    // 831 obf: bootstrap.bre._bh
    field_936!: {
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
        method_397: () => void;
    };
    // 831 obf: bootstrap.bre._kkb
    effectList$0!: EffectList;
    // 831 obf: bootstrap.bre._jny
    vertexSource: unknown;
    // 831 obf: bootstrap.bre.vertexShader
    vertexShader: unknown;
    // 831 obf: bootstrap.bre._upt
    private field_1005: unknown;
    // 831 obf: bootstrap.bre.fragmentShader
    fragmentShader: unknown;
    // 831 obf: bootstrap.bre._upu
    private field_1006: unknown;
    // 831 obf: bootstrap.bre._dxm
    field_1007: number;
    // 831 obf: bootstrap.bre._uog
    private field_1008: number;
    // 831 obf: bootstrap.bre._uoi
    private field_1009: number;
    // 831 obf: bootstrap.bre._ogc
    field_1004!: number;
    // 831 obf: bootstrap.bre._uok
    private readonly field_1010: {
        uniformLocation: WebGLUniformLocation | null;
        field_1011: { method_148: (arg0: undefined, arg1: unknown) => unknown; method_147: (arg0: undefined, arg1: unknown) => void };
        field_1012: {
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
        field_1013: boolean;
        field_1014: undefined;
    }[];
    // 831 obf: bootstrap.bre._brm
    field_1015: undefined;
    // 831 obf: bootstrap.bre._uom
    private readonly field_1016: number[];
    // 831 obf: bootstrap.bre._uoo
    private field_1017: number;

    // 831 obf: bootstrap.bre.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._ogc
        field_1004: number;
        // 831 obf: bootstrap._bh
        field_936: unknown;
        // 831 obf: bootstrap._kq
        field_973: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_347: () => unknown };
        // 831 obf: bootstrap._kr
        field_974: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_347: () => unknown };
        // 831 obf: bootstrap._kkb
        effectList$0: EffectList;
    }) {
        if (arg0.field_1004 === undefined || arg0.field_936 === undefined || arg0.field_973 === undefined || arg0.field_974 === undefined || arg0.effectList$0 === undefined) {
            throw new Error('789 ');
        }
        this.field_1007 = 0;
        this.field_1008 = 0;
        this.field_1009 = 0;

        this.field_1010 = new Array<{
            uniformLocation: WebGLUniformLocation | null;
            field_1011: { method_148: (arg0: undefined, arg1: unknown) => unknown; method_147: (arg0: undefined, arg1: unknown) => void };
            field_1012: {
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
            field_1013: boolean;
            field_1014: undefined;
        }>(0);
        this.field_1015 = undefined;
        this.field_1016 = new Array<number>(0);
        this.field_1017 = -1;

        this.method_21(arg0);
    }

    // 831 obf: bootstrap.bre._bgb
    getID(): number {
        return this.field_1004;
    }

    // 831 obf: bootstrap.bre._uov
    method_398(): EffectList {
        return this.effectList$0;
    }

    // 831 obf: bootstrap.bre._uox
    method_399(): unknown {
        return this.field_1006;
    }

    // 831 obf: bootstrap.bre._uoz
    method_400(): unknown {
        return this.vertexSource;
    }

    // 831 obf: bootstrap.bre._upa
    method_401(): unknown {
        return this.field_1005;
    }

    // 831 obf: bootstrap.bre._upc
    method_402(): void {
        this.field_1007 = Date.now();
    }

    // 831 obf: bootstrap.bre._upd
    method_403(arg0: number): void {
        this.field_1007 = arg0;
    }

    // 831 obf: bootstrap.bre._upf
    method_404(): number {
        return this.field_1007;
    }

    // 831 obf: bootstrap.bre._uph
    method_405(): void {
        this.field_1008 = 0;
        this.field_1009 = 0;
    }

    // 831 obf: bootstrap.bre._upi
    method_406(): number {
        return this.field_1008;
    }

    // 831 obf: bootstrap.bre._upk
    method_407(): void {
        this.field_1008++;
    }

    // 831 obf: bootstrap.bre._upl
    method_408(): number {
        return this.field_1009;
    }

    // 831 obf: bootstrap.bre._upn
    method_409(): void {
        this.field_1009++;
    }

    // 831 obf: bootstrap.bre._upo
    method_410(arg0: number): WebGLUniformLocation | null | undefined {
        if (this.field_1010[arg0] === undefined) {
            return undefined;
        } else {
            return this.field_1010[arg0].uniformLocation;
        }
    }

    // 831 obf: bootstrap.bre._upp
    method_411(): number[] {
        return this.field_1016;
    }

    // 831 obf: bootstrap.bre._upq
    method_412(arg0: number): number {
        return this.field_1016[arg0];
    }

    // 831 obf: bootstrap.bre._upr
    method_413(): number {
        return this.field_1017;
    }

    // 831 obf: bootstrap.bre._bg
    method_21(arg0: {
        // 831 obf: bootstrap._ogc
        field_1004: number;
        // 831 obf: bootstrap._bh
        field_936: unknown;
        // 831 obf: bootstrap._kq
        field_973: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_347: () => unknown };
        // 831 obf: bootstrap._kr
        field_974: { getSource: (arg0: unknown) => unknown; getShaderConstants: (arg0: unknown) => unknown[]; method_347: () => unknown };
        // 831 obf: bootstrap._kkb
        effectList$0: EffectList;
    }): void {
        this.field_1004 = arg0.field_1004;
        this.field_936 = arg0.field_936 as {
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
            method_397: () => void;
        };
        const var1 = arg0.field_973;
        const var2 = arg0.field_974;
        this.effectList$0 = arg0.effectList$0;
        const var3 = this.field_936.gl;
        const var4 = var3.createShader(var3.VERTEX_SHADER);
        const var5 = var1.getSource(this.effectList$0);
        var3.shaderSource(var4, var5);
        var3.compileShader(var4);
        const var6 = var3.createShader(var3.FRAGMENT_SHADER);
        const var7 = var2.getSource(this.effectList$0);
        var3.shaderSource(var6, var7);
        var3.compileShader(var6);
        this.field_1006 = var3.createProgram();
        var3.attachShader(this.field_1006, var4);
        var3.attachShader(this.field_1006, var6);
        var3.linkProgram(this.field_1006);
        var3.deleteShader(var4);
        var3.deleteShader(var6);
        const var8 = var1.getShaderConstants(this.effectList$0);
        for (let var9 = 0; var9 < var8.length; var9++) {
            const var10 = var8[var9] as {
                // 831 obf: bootstrap._don
                isAttribute: unknown;
                // 831 obf: bootstrap.name
                name: string;
                // 831 obf: bootstrap.id
                id: number;
                // 831 obf: bootstrap.type
                type: { method_146: () => unknown };
            };
            if (!var10.isAttribute) {
                const var11 = var3.getUniformLocation(this.field_1006, var10.name);
                if (var11 === undefined) {
                    throw new Error('793 ' + var10.name + '793 ' + var1.method_347());
                }
                (this.field_1010[var10.id] as
                    | NonNullable<typeof this.field_1010>[number]
                    | {
                          uniformLocation: {} | null;
                          field_1011: { method_146: () => unknown };
                          field_1012: unknown;
                          field_1013: boolean;
                          field_1014: unknown;
                      }) = {
                    uniformLocation: var11,
                    field_1011: var10.type,
                    field_1012: this.method_414(var10),
                    field_1013: this.method_415(var10),
                    field_1014: var10.type !== undefined ? var10.type.method_146() : undefined
                };
            } else {
                const var12 = var3.getAttribLocation(this.field_1006, var10.name);
                if (var12 === -1) {
                    throw new Error('794 ' + var10.name + '794 ' + var1.method_347());
                }
                this.field_1016[var10.id] = var12;
                if (var12 > this.field_1017) {
                    this.field_1017 = var12;
                }
            }
        }
        const var13 = var2.getShaderConstants(this.effectList$0);
        for (let var14 = 0; var14 < var13.length; var14++) {
            const var15 = var13[var14] as {
                // 831 obf: bootstrap._don
                isAttribute: unknown;
                // 831 obf: bootstrap.name
                name: string;
                // 831 obf: bootstrap.id
                id: number;
                // 831 obf: bootstrap.type
                type: { method_146: () => unknown };
            };
            if (var15 === undefined) {
                throw new Error('795 ' + var14 + '795 ' + var2.method_347());
            }
            if (!var15.isAttribute) {
                const var16 = var3.getUniformLocation(this.field_1006, var15.name);
                if (var16 === undefined) {
                    throw new Error('796 ' + var15.name + '796 ' + var2.method_347());
                }
                (this.field_1010[var15.id] as
                    | NonNullable<typeof this.field_1010>[number]
                    | {
                          uniformLocation: {} | null;
                          field_1011: { method_146: () => unknown };
                          field_1012: unknown;
                          field_1013: boolean;
                          field_1014: unknown;
                      }) = {
                    uniformLocation: var16,
                    field_1011: var15.type,
                    field_1012: this.method_414(var15),
                    field_1013: this.method_415(var15),
                    field_1014: var15.type !== undefined ? var15.type.method_146() : undefined
                };
                if (var16 === null) {
                }
            } else {
                throw new Error('797 ' + var15.name + '797 ' + var2.method_347());
            }
        }
    }

    // 831 obf: bootstrap.bre._uqf
    method_414(arg0: {
        // 831 obf: bootstrap.type
        type: { method_146: () => unknown };
    }): unknown {
        if (arg0.type === GLType.field_695 || arg0.type === GLType.field_696) {
            return this.field_936.gl.uniformMatrix3fv;
        }
        if (arg0.type === GLType.field_697 || arg0.type === GLType.field_698) {
            return this.field_936.gl.uniformMatrix4fv;
        }
        if (arg0.type === GLType.field_699) {
            return this.field_936.gl.uniform1f;
        }
        if (arg0.type === GLType.field_701) {
            return this.field_936.gl.uniform2fv;
        }
        if (arg0.type === GLType.field_702 || arg0.type === GLType.field_705) {
            return this.field_936.gl.uniform3fv;
        }
        if (arg0.type === GLType.field_703 || arg0.type === GLType.field_704) {
            return this.field_936.gl.uniform4fv;
        }
        if (arg0.type === GLType.field_706) {
            return this.field_936.gl.uniform1i;
        }
        if (arg0.type === GLType.field_707) {
            return this.field_936.gl.uniform1iv;
        }
    }

    // 831 obf: bootstrap.bre._uqg
    method_415(arg0: {
        // 831 obf: bootstrap.type
        type: { method_146: () => unknown };
    }): boolean {
        if (arg0.type === GLType.field_695 || arg0.type === GLType.field_697) {
            return true;
        }
        if (arg0.type === GLType.field_696 || arg0.type === GLType.field_698) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: bootstrap.bre._uqh
    method_364(
        arg0: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_1010[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        if (var1.field_1011.method_148(var1.field_1014, arg1)) {
            return;
        }
        if (var1.field_1013) {
            var1.field_1012.call(this.field_936.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_1012.call(this.field_936.gl, var1.uniformLocation, arg1);
        }
        this.field_936.method_397();
    }

    // 831 obf: bootstrap.bre._uqi
    method_416(
        arg0: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg1: unknown
    ): undefined {
        const var1 = this.field_1010[arg0.id];
        if (var1 === undefined || var1.uniformLocation === null) {
            return;
        }
        var1.field_1011.method_147(var1.field_1014, arg1);
        if (var1.field_1013) {
            var1.field_1012.call(this.field_936.gl, var1.uniformLocation, false, arg1);
        } else {
            var1.field_1012.call(this.field_936.gl, var1.uniformLocation, arg1);
        }
        this.field_936.method_397();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
