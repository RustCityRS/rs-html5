import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 858 obf: bootstrap.og.k
let method_2992: () => ShaderHistory;
// 858 obf: bootstrap.og.q
let method_2993: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 858 obf: bootstrap.og.d
let method_2994: () => void;
// 858 obf: bootstrap.og.r
let method_2995: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// Candidate method: _bf = init

// 858 obf: bootstrap.og.y
const field_2795 = false;
// 858 obf: bootstrap.og.x
let field_2796: {
    // 858 obf: bootstrap._mkt
    incrementDisabledVAttAttrCount: () => void;
    // 858 obf: bootstrap.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 858 obf: bootstrap._mkr
    incrementEnabledVAttAttrCount: () => void;
};
// 858 obf: bootstrap.og.m
const field_2797 = new ShaderCache();
// 858 obf: bootstrap.og.n
const field_2798 = false;
// 858 mapped synthetic binding
const compileBudgetMs = 2;
// 858 mapped synthetic binding
const progressDelayMs = 250;
// 858 mapped synthetic binding
let compileMs = 0;
// 858 mapped synthetic binding
let deferred = false;
// 858 mapped synthetic binding
let pendingSince: number | undefined;
// 858 obf: bootstrap.og.o
const field_2799 = new EffectList();
// 858 obf: bootstrap.og.B
let field_2800 = true;

// 858 obf: bootstrap.og.G
const field_2801 = 2592e5;
// 858 obf: bootstrap.og.g
let field_2802 = 500;

// 858 obf: bootstrap.og.i
let field_2803: string;
// 858 obf: bootstrap.og.s
let field_2804: ShaderHistory | undefined = undefined;
// 858 obf: bootstrap.og.F
let field_2805 = 0;
// 858 obf: bootstrap.og.t
let field_2806: number | undefined = undefined;
// 858 obf: bootstrap.og.h
const field_2807 = '0.3';
// 858 obf: bootstrap.og.z
let field_2808: number | undefined = undefined;
// 858 obf: bootstrap.og.E
let field_2809: unknown = undefined;
// 858 obf: bootstrap.og.b
let field_2810: GLProgram | undefined = undefined;
// 858 obf: bootstrap.og.u
let field_2811 = -1;

// 858 obf: bootstrap.og.v
// 858 obf: bootstrap.og
export class ShaderManager {
    private constructor() {}

    // 858 obf: bootstrap.og._oev
    static method_186(arg0: boolean): void {
        field_2800 = arg0;
    }

    // 858 obf: bootstrap.og._oew
    static method_187(arg0: number): void {
        field_2802 = arg0;
    }

    // 858 obf: bootstrap.og._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 858 obf: bootstrap._crh
        field_341: boolean;
        // 858 obf: bootstrap._cri
        field_342: ShaderHistory;
        // 858 obf: bootstrap._crk
        field_343: unknown[];
    }): void {
        field_2796 = arg0.field_33;
        method_2994();
        if (arg0.field_341) {
            method_2993(arg0.field_342, arg0.field_343);
        }
    }

    // 858 obf: bootstrap.og._jvz
    static resetPool(): void {
        if (field_2796 !== undefined) {
            const var1 = method_2992();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_157();
            localStorage[var2 + 'usedShadersVersion'] = field_2807;
        }
    }

    // 858 obf: bootstrap.og._oex
    static method_188(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_2797.method_178();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_169: () => unknown }).method_169();
                if ((var5 as number) > Date.now() - field_2801) {
                    (var1.method_154 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_154)(
                        ShaderType.method_153((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 858 obf: bootstrap.og._oez
    static isPreloadingShaders(): boolean {
        return field_2806 !== undefined;
    }

    // 858 obf: bootstrap.og._ofa
    static method_189(): number {
        const count = field_2804?.getSize() ?? 0;
        return count ? Math.floor((field_2805 * 100) / count) : 100;
    }

    // 858 obf: bootstrap.og._ofb
    static isShaderDeferred(): boolean {
        return deferred;
    }

    // 858 obf: bootstrap.og._ofc
    static method_190: () => void;

    // 858 obf: bootstrap.og._ofh
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 858 obf: bootstrap.og._ofj
    static bindShader: (
        arg0: {
            method_176: () => number;
            method_164: () => unknown;
            method_174: () => void;
            method_167: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_172: () => void;
        },
        arg1: boolean
    ) => void;

    // 858 obf: bootstrap.og._ofk
    static method_191: () => void;

    // 858 obf: bootstrap.og._ofm
    static method_192: () => void;

    // 858 obf: bootstrap.og._il
    static mainDraw: () => void;

    // 858 obf: bootstrap.og._rv
    static mainLogic: () => void;

    // 858 mapped synthetic member
    static showShaderProgress: () => boolean;
}

// 858 obf: bootstrap.og.k
method_2992 = ShaderManager.method_188;

// 858 obf: bootstrap.og.q
method_2993 = (arg0: ShaderHistory, arg1?: unknown[]) => {
    if (field_2806 !== undefined) {
        clearTimeout(field_2806);
        field_2806 = undefined;
    }
    field_2805 = 0;
    const var1 = LocalStoragePath.resolve();
    field_2803 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_2803 !== undefined && var2 === field_2807) {
        field_2804 = new ShaderHistory(field_2803);
        if (field_2804.getSize() < 1) {
            field_2804 = arg0;
        }
    } else {
        field_2804 = arg0;
    }
    if (field_2804 === undefined) {
        return;
    }
    field_2804.method_156(Date.now() - field_2801);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_2804.method_155(arg1[var3]);
        }
    }
    method_2996();
};

// 858 obf: bootstrap.og.C
const method_2996 = () => {
    const var1 = Date.now();
    const var2 = field_2804!.getRecents();
    while (field_2805 < var2.length) {
        if (!field_2800) {
            field_2806 = setTimeout(method_2996, 1e3);
            return;
        }
        const var3 = var2[field_2805++];
        if (var3.field_311 && field_2797.getShader((var3.field_311 as { id: number }).id, var3.field_312) === undefined) {
            const var4 = method_2995((var3.field_311 as { id: number }).id, var3.field_312, true);
            if (var3.field_313 !== undefined) {
                var4.method_168(var3.field_313);
            }
        }
        if (Date.now() - var1 >= field_2802) {
            field_2806 = setTimeout(method_2996, 1e3);
            return;
        }
    }
    field_2806 = undefined;
    field_2804 = undefined;
};

// 858 obf: bootstrap.og.d
method_2994 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_2995 as ((arg0: number, arg1: typeof var4, arg2: boolean) => {} | null) & typeof method_2995)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 858 obf: bootstrap.og._ofc
ShaderManager.method_190 = method_2994;

// 858 obf: bootstrap.og.r
method_2995 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    const var1 = ShaderType.method_153(arg0);
    if (var1 === undefined) {
        throw new Error('1516 ' + arg0);
    }
    if (!arg2 && (var1 as typeof var1 & { effectList$1: unknown }).effectList$1 !== undefined && compileMs >= compileBudgetMs) {
        deferred = true;
        pendingSince ??= performance.now();
        arg1 = (var1 as typeof var1 & { effectList$1: EffectList }).effectList$1;
        const fallback = field_2797.getShader(arg0, arg1);
        if (fallback !== undefined) {
            return fallback;
        }
    }
    const startedAt = performance.now();
    const program = new GLProgram({
        field_330: arg0,
        field_33: field_2796,
        field_292: (
            var1 as typeof var1 & {
                field_292: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_86: () => unknown;
                };
            }
        ).field_292,
        field_293: (
            var1 as typeof var1 & {
                field_293: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_86: () => unknown;
                };
            }
        ).field_293,
        effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
    });
    compileMs += performance.now() - startedAt;
    field_2797.method_154(arg0, arg1, program);
    return program;
};

// 858 obf: bootstrap.og.c
const method_2997 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_2799;
    }
    if (arg0 !== field_2808 || (arg1.method_151 as ((arg0: typeof field_2809) => boolean) & typeof arg1.method_151)(field_2809) === false) {
        let var1 = field_2797.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_2995(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_2810!;
    }
};
// 858 obf: bootstrap.og._ofh
ShaderManager.getShader = method_2997;

// 858 obf: bootstrap.og._ofj
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_2810 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_2811 !== -1) {
                    var1 = field_2811;
                } else if (field_2810 !== undefined) {
                    var1 = field_2810.method_176();
                }

                const var2 = arg0.method_176();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_2796.incrementDisabledVAttAttrCount();
                    field_2796.gl.disableVertexAttribArray(var3);
                }
                if (field_2811 !== -1) {
                    var1 = -1;
                    field_2811 = -1;
                }
                if (arg0 !== field_2810) {
                    field_2796.gl.useProgram(arg0.method_164());
                    arg0.method_174();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_2796.incrementEnabledVAttAttrCount();
                    field_2796.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_2810 !== undefined) {
                    field_2811 = Math.max(field_2811, field_2810.method_176());
                }
                field_2796.gl.useProgram(arg0.method_164());
                arg0.method_174();
            }
            arg0.method_167();
            field_2808 = arg0.getID();
            field_2809 = arg0.getEffectList();
            field_2810 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_172();
        }
    }
});

// 858 obf: bootstrap.og._ofk
ShaderManager.method_191 = (): void => {
    field_2808 = undefined;
    field_2809 = undefined;
    field_2810 = undefined;
};

// 858 obf: bootstrap.og._ofm
ShaderManager.method_192 = (): void => {
    field_2797.clear();
    ShaderManager.method_191();
};

// 858 obf: bootstrap.og.D
const method_2998 = (): void => {
    if (!deferred) {
        pendingSince = undefined;
    }
    deferred = false;
    compileMs = 0;
    ShaderManager.method_191();
};
// 858 obf: bootstrap.og._il
ShaderManager.mainDraw = method_2998;

// 858 obf: bootstrap.og._rv
ShaderManager.mainLogic = (): void => {};

// 858 mapped synthetic member
ShaderManager.showShaderProgress = (): boolean => {
    return deferred && pendingSince !== undefined && performance.now() - pendingSince >= progressDelayMs;
};
