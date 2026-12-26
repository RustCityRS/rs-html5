import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 854 obf: f.eig.y
let method_6152: () => ShaderHistory;
// 854 obf: f.eig.b
let method_6153: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 854 obf: f.eig.u
let method_6154: () => void;
// 854 obf: f.eig.l
let method_6155: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 854 obf: f.eig.t
const field_7901 = false;
// 854 obf: f.eig.o
let field_7902: {
    // 854 obf: f._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 854 obf: f.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 854 obf: f._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 854 obf: f.eig.i
const field_7903 = new ShaderCache();
// 854 obf: f.eig.j
const field_7904 = false;
// 854 obf: f.eig.h
let field_7905 = 0;
// 854 obf: f.eig.c
const field_7906 = 250;
// 854 obf: f.eig.k
const field_7907 = new EffectList();
// 854 obf: f.eig.x
let field_7908 = true;

// 854 obf: f.eig.E
const field_7909 = 2592e5;
// 854 obf: f.eig.d
let field_7910 = 500;

// 854 obf: f.eig.g
let field_7911: string;
// 854 obf: f.eig.m
let field_7912: ShaderHistory | undefined = undefined;
// 854 obf: f.eig.D
let field_7913 = 0;
// 854 obf: f.eig.n
let field_7914: number | undefined = undefined;
// 854 obf: f.eig.e
const field_7915 = '0.3';
// 854 obf: f.eig.v
let field_7916: number | undefined = undefined;
// 854 obf: f.eig.C
let field_7917: unknown = undefined;
// 854 obf: f.eig.a
let field_7918: GLProgram | undefined = undefined;
// 854 obf: f.eig.q
let field_7919 = -1;

// 854 obf: f.eig.r
// 854 obf: f.eig
export class ShaderManager {
    private constructor() {}

    // 854 obf: f.eig._ejd
    static method_5491(arg0: boolean): void {
        field_7908 = arg0;
    }

    // 854 obf: f.eig._ejf
    static method_5492(arg0: number): void {
        field_7910 = arg0;
    }

    // 854 obf: f.eig._bg
    static init(arg0: {
        // 854 obf: f._bi
        field_7384: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 854 obf: f._taf
        field_7391: unknown;
        // 854 obf: f._tah
        field_7392: {
            getSize: () => number;
            method_5473: (arg0: number) => void;
            method_5472: (arg0: unknown) => void;
            getRecents: () => { field_7380: { id: unknown }; field_7381: unknown; field_7382: unknown }[];
        };
        // 854 obf: f._taj
        field_7393: unknown[];
    }): void {
        field_7902 = arg0.field_7384;
        method_6154();
        if (arg0.field_7391) {
            method_6153(arg0.field_7392 as ShaderHistory, arg0.field_7393);
        }
    }

    // 854 obf: f.eig._jl
    static resetPool(): void {
        if (field_7902 !== undefined) {
            const var1 = method_6152();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_5474();
            localStorage[var2 + 'usedShadersVersion'] = field_7915;
        }
    }

    // 854 obf: f.eig._ejg
    static method_5493(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_7903.method_5471();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_5482: () => unknown }).method_5482();
                if ((var5 as number) > Date.now() - field_7909) {
                    (var1.method_5470 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_5470)(
                        ShaderType.method_5469((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 854 obf: f.eig._ejh
    static method_5494(): boolean {
        return field_7914 !== undefined;
    }

    // 854 obf: f.eig._eji
    static method_5495(): number {
        return Math.floor((field_7913 * 100) / field_7912!.getSize());
    }

    // 854 obf: f.eig._ejj
    static method_5496(): boolean {
        return field_7905 > Date.now() - field_7906;
    }

    // 854 obf: f.eig._ejk
    static method_5497: () => void;

    // 854 obf: f.eig._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 854 obf: f.eig._ejq
    static bindShader: (
        arg0: {
            method_5489: () => number;
            method_5477: () => unknown;
            method_5487: () => void;
            method_5480: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_5485: () => void;
        },
        arg1: boolean
    ) => void;

    // 854 obf: f.eig._ejs
    static method_5498: () => void;

    // 854 obf: f.eig._eju
    static method_5499: () => void;

    // 854 obf: f.eig._bfd
    static mainDraw: () => void;

    // 854 obf: f.eig._bfc
    static mainLogic: () => void;
}

// 854 obf: f.eig.y
method_6152 = ShaderManager.method_5493;

// 854 obf: f.eig.b
method_6153 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_7911 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_7911 !== undefined && var2 === field_7915) {
        field_7912 = new ShaderHistory(field_7911);
        if (field_7912.getSize() < 1) {
            field_7912 = arg0;
        }
    } else {
        field_7912 = arg0;
    }
    if (field_7912 === undefined) {
        return;
    }
    field_7912.method_5473(Date.now() - field_7909);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_7912.method_5472(arg1[var3]);
        }
    }
    method_6156();
};

// 854 obf: f.eig.z
const method_6156 = () => {
    const var1 = Date.now();
    const var2 = field_7912!.getRecents();
    while (field_7913 < var2.length) {
        if (!field_7908) {
            field_7914 = setTimeout(method_6156, 1e3);
            return;
        }
        const var3 = var2[field_7913++];
        if (field_7903.getShader((var3.field_7380 as { id: number }).id, var3.field_7381) === undefined) {
            const var4 = method_6155((var3.field_7380 as { id: number }).id, var3.field_7381, true);
            if (var3.field_7382 !== undefined) {
                var4.method_5481(var3.field_7382);
            }
        }
        if (Date.now() - var1 >= field_7910) {
            field_7914 = setTimeout(method_6156, 1e3);
            return;
        }
    }
    field_7914 = undefined;
    field_7912 = undefined;
};

// 854 obf: f.eig.u
method_6154 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_6155 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_6155)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 854 obf: f.eig._ejk
ShaderManager.method_5497 = method_6154;

// 854 obf: f.eig.l
method_6155 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_5469(arg0);
    if (var2 === undefined) {
        throw new Error('1709 ' + arg0);
    }
    if (field_7905 > Date.now() - field_7906 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_7903.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_7903.getShader>) & typeof field_7903.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3: number = Date.now();
            var1 = new GLProgram({
                field_7383: arg0,
                field_7384: field_7902,
                field_7358: (
                    var2 as typeof var2 & {
                        field_7358: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5457: () => unknown;
                        };
                    }
                ).field_7358,
                field_7359: (
                    var2 as typeof var2 & {
                        field_7359: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5457: () => unknown;
                        };
                    }
                ).field_7359,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_7905 = Date.now();
            (field_7903.method_5470 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_7903.method_5470)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4: number = Date.now();
        var1 = new GLProgram({
            field_7383: arg0,
            field_7384: field_7902,
            field_7358: (
                var2 as typeof var2 & {
                    field_7358: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5457: () => unknown;
                    };
                }
            ).field_7358,
            field_7359: (
                var2 as typeof var2 & {
                    field_7359: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5457: () => unknown;
                    };
                }
            ).field_7359,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_7905 = Date.now();
        field_7903.method_5470(arg0, arg1, var1);
        return var1;
    }
};

// 854 obf: f.eig.s
const method_6157 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_7907;
    }
    if (arg0 !== field_7916 || (arg1.method_5460 as ((arg0: typeof field_7917) => boolean) & typeof arg1.method_5460)(field_7917) === false) {
        let var1 = field_7903.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_6155(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_7918!;
    }
};
// 854 obf: f.eig._ejp
ShaderManager.getShader = method_6157;

// 854 obf: f.eig._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_7918 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_7919 !== -1) {
                    var1 = field_7919;
                } else if (field_7918 !== undefined) {
                    var1 = field_7918.method_5489();
                }

                const var2 = arg0.method_5489();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_7902.incrementDisabledVAttAttrCount();
                    field_7902.gl.disableVertexAttribArray(var3);
                }
                if (field_7919 !== -1) {
                    var1 = -1;
                    field_7919 = -1;
                }
                if (arg0 !== field_7918) {
                    field_7902.gl.useProgram(arg0.method_5477());
                    arg0.method_5487();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_7902.incrementEnabledVAttAttrCount();
                    field_7902.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_7918 !== undefined) {
                    field_7919 = Math.max(field_7919, field_7918.method_5489());
                }
                field_7902.gl.useProgram(arg0.method_5477());
                arg0.method_5487();
            }
            arg0.method_5480();
            field_7916 = arg0.getID();
            field_7917 = arg0.getEffectList();
            field_7918 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_5485();
        }
    }
});

// 854 obf: f.eig._ejs
ShaderManager.method_5498 = (): void => {
    field_7916 = undefined;
    field_7917 = undefined;
    field_7918 = undefined;
};

// 854 obf: f.eig._eju
ShaderManager.method_5499 = (): void => {
    field_7903.clear();
    ShaderManager.method_5498();
};

// 854 obf: f.eig.A
const method_6158 = (): void => {
    ShaderManager.method_5498();
};
// 854 obf: f.eig._bfd
ShaderManager.mainDraw = method_6158;

// 854 obf: f.eig.B
const method_6159 = (): void => {};
// 854 obf: f.eig._bfc
ShaderManager.mainLogic = method_6159;
