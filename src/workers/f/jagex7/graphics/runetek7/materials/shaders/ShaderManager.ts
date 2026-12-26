import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 855 obf: f.eig.y
let method_6157: () => ShaderHistory;
// 855 obf: f.eig.b
let method_6158: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 855 obf: f.eig.u
let method_6159: () => void;
// 855 obf: f.eig.l
let method_6160: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 855 obf: f.eig.t
const field_7893 = false;
// 855 obf: f.eig.o
let field_7894: {
    // 855 obf: f._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 855 obf: f.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 855 obf: f._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 855 obf: f.eig.i
const field_7895 = new ShaderCache();
// 855 obf: f.eig.j
const field_7896 = false;
// 855 obf: f.eig.h
let field_7897 = 0;
// 855 obf: f.eig.c
const field_7898 = 250;
// 855 obf: f.eig.k
const field_7899 = new EffectList();
// 855 obf: f.eig.x
let field_7900 = true;

// 855 obf: f.eig.E
const field_7901 = 2592e5;
// 855 obf: f.eig.d
let field_7902 = 500;

// 855 obf: f.eig.g
let field_7903: string;
// 855 obf: f.eig.m
let field_7904: ShaderHistory | undefined = undefined;
// 855 obf: f.eig.D
let field_7905 = 0;
// 855 obf: f.eig.n
let field_7906: number | undefined = undefined;
// 855 obf: f.eig.e
const field_7907 = '0.3';
// 855 obf: f.eig.v
let field_7908: number | undefined = undefined;
// 855 obf: f.eig.C
let field_7909: unknown = undefined;
// 855 obf: f.eig.a
let field_7910: GLProgram | undefined = undefined;
// 855 obf: f.eig.q
let field_7911 = -1;

// 855 obf: f.eig.r
// 855 obf: f.eig
export class ShaderManager {
    private constructor() {}

    // 855 obf: f.eig._ejd
    static method_5499(arg0: boolean): void {
        field_7900 = arg0;
    }

    // 855 obf: f.eig._ejf
    static method_5500(arg0: number): void {
        field_7902 = arg0;
    }

    // 855 obf: f.eig._bg
    static init(arg0: {
        // 855 obf: f._bi
        field_7374: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 855 obf: f._taf
        field_7381: unknown;
        // 855 obf: f._tah
        field_7382: {
            getSize: () => number;
            method_5481: (arg0: number) => void;
            method_5480: (arg0: unknown) => void;
            getRecents: () => { field_7370: { id: unknown }; field_7371: unknown; field_7372: unknown }[];
        };
        // 855 obf: f._taj
        field_7383: unknown[];
    }): void {
        field_7894 = arg0.field_7374;
        method_6159();
        if (arg0.field_7381) {
            method_6158(arg0.field_7382 as ShaderHistory, arg0.field_7383);
        }
    }

    // 855 obf: f.eig._jl
    static resetPool(): void {
        if (field_7894 !== undefined) {
            const var1 = method_6157();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_5482();
            localStorage[var2 + 'usedShadersVersion'] = field_7907;
        }
    }

    // 855 obf: f.eig._ejg
    static method_5501(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_7895.method_5479();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_5490: () => unknown }).method_5490();
                if ((var5 as number) > Date.now() - field_7901) {
                    (var1.method_5478 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_5478)(
                        ShaderType.method_5477((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 855 obf: f.eig._ejh
    static method_5502(): boolean {
        return field_7906 !== undefined;
    }

    // 855 obf: f.eig._eji
    static method_5503(): number {
        return Math.floor((field_7905 * 100) / field_7904!.getSize());
    }

    // 855 obf: f.eig._ejj
    static method_5504(): boolean {
        return field_7897 > Date.now() - field_7898;
    }

    // 855 obf: f.eig._ejk
    static method_5505: () => void;

    // 855 obf: f.eig._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 855 obf: f.eig._ejq
    static bindShader: (
        arg0: {
            method_5497: () => number;
            method_5485: () => unknown;
            method_5495: () => void;
            method_5488: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_5493: () => void;
        },
        arg1: boolean
    ) => void;

    // 855 obf: f.eig._ejs
    static method_5506: () => void;

    // 855 obf: f.eig._eju
    static method_5507: () => void;

    // 855 obf: f.eig._bfd
    static mainDraw: () => void;

    // 855 obf: f.eig._bfc
    static mainLogic: () => void;
}

// 855 obf: f.eig.y
method_6157 = ShaderManager.method_5501;

// 855 obf: f.eig.b
method_6158 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_7903 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_7903 !== undefined && var2 === field_7907) {
        field_7904 = new ShaderHistory(field_7903);
        if (field_7904.getSize() < 1) {
            field_7904 = arg0;
        }
    } else {
        field_7904 = arg0;
    }
    if (field_7904 === undefined) {
        return;
    }
    field_7904.method_5481(Date.now() - field_7901);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_7904.method_5480(arg1[var3]);
        }
    }
    method_6161();
};

// 855 obf: f.eig.z
const method_6161 = () => {
    const var1 = Date.now();
    const var2 = field_7904!.getRecents();
    while (field_7905 < var2.length) {
        if (!field_7900) {
            field_7906 = setTimeout(method_6161, 1e3);
            return;
        }
        const var3 = var2[field_7905++];
        if (field_7895.getShader((var3.field_7370 as { id: number }).id, var3.field_7371) === undefined) {
            const var4 = method_6160((var3.field_7370 as { id: number }).id, var3.field_7371, true);
            if (var3.field_7372 !== undefined) {
                var4.method_5489(var3.field_7372);
            }
        }
        if (Date.now() - var1 >= field_7902) {
            field_7906 = setTimeout(method_6161, 1e3);
            return;
        }
    }
    field_7906 = undefined;
    field_7904 = undefined;
};

// 855 obf: f.eig.u
method_6159 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_6160 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_6160)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 855 obf: f.eig._ejk
ShaderManager.method_5505 = method_6159;

// 855 obf: f.eig.l
method_6160 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_5477(arg0);
    if (var2 === undefined) {
        throw new Error('1709 ' + arg0);
    }
    if (field_7897 > Date.now() - field_7898 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_7895.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_7895.getShader>) & typeof field_7895.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3: number = Date.now();
            var1 = new GLProgram({
                field_7373: arg0,
                field_7374: field_7894,
                field_7349: (
                    var2 as typeof var2 & {
                        field_7349: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5465: () => unknown;
                        };
                    }
                ).field_7349,
                field_7350: (
                    var2 as typeof var2 & {
                        field_7350: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5465: () => unknown;
                        };
                    }
                ).field_7350,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_7897 = Date.now();
            (field_7895.method_5478 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_7895.method_5478)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4: number = Date.now();
        var1 = new GLProgram({
            field_7373: arg0,
            field_7374: field_7894,
            field_7349: (
                var2 as typeof var2 & {
                    field_7349: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5465: () => unknown;
                    };
                }
            ).field_7349,
            field_7350: (
                var2 as typeof var2 & {
                    field_7350: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5465: () => unknown;
                    };
                }
            ).field_7350,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_7897 = Date.now();
        field_7895.method_5478(arg0, arg1, var1);
        return var1;
    }
};

// 855 obf: f.eig.s
const method_6162 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_7899;
    }
    if (arg0 !== field_7908 || (arg1.method_5468 as ((arg0: typeof field_7909) => boolean) & typeof arg1.method_5468)(field_7909) === false) {
        let var1 = field_7895.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_6160(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_7910!;
    }
};
// 855 obf: f.eig._ejp
ShaderManager.getShader = method_6162;

// 855 obf: f.eig._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_7910 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_7911 !== -1) {
                    var1 = field_7911;
                } else if (field_7910 !== undefined) {
                    var1 = field_7910.method_5497();
                }

                const var2 = arg0.method_5497();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_7894.incrementDisabledVAttAttrCount();
                    field_7894.gl.disableVertexAttribArray(var3);
                }
                if (field_7911 !== -1) {
                    var1 = -1;
                    field_7911 = -1;
                }
                if (arg0 !== field_7910) {
                    field_7894.gl.useProgram(arg0.method_5485());
                    arg0.method_5495();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_7894.incrementEnabledVAttAttrCount();
                    field_7894.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_7910 !== undefined) {
                    field_7911 = Math.max(field_7911, field_7910.method_5497());
                }
                field_7894.gl.useProgram(arg0.method_5485());
                arg0.method_5495();
            }
            arg0.method_5488();
            field_7908 = arg0.getID();
            field_7909 = arg0.getEffectList();
            field_7910 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_5493();
        }
    }
});

// 855 obf: f.eig._ejs
ShaderManager.method_5506 = (): void => {
    field_7908 = undefined;
    field_7909 = undefined;
    field_7910 = undefined;
};

// 855 obf: f.eig._eju
ShaderManager.method_5507 = (): void => {
    field_7895.clear();
    ShaderManager.method_5506();
};

// 855 obf: f.eig.A
const method_6163 = (): void => {
    ShaderManager.method_5506();
};
// 855 obf: f.eig._bfd
ShaderManager.mainDraw = method_6163;

// 855 obf: f.eig.B
const method_6164 = (): void => {};
// 855 obf: f.eig._bfc
ShaderManager.mainLogic = method_6164;
