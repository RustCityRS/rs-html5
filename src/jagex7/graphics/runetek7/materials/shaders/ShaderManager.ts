import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 822 obf: bootstrap.bcm.a
let method_4153: () => ShaderHistory;
// 822 obf: bootstrap.bcm.C
let method_4154: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 822 obf: bootstrap.bcm.m
let method_4155: () => void;
// 822 obf: bootstrap.bcm.r
let method_4156: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 822 obf: bootstrap.bcm.y
const field_4504 = false;
// 822 obf: bootstrap.bcm.u
let field_4505: {
    // 822 obf: bootstrap._mfz
    method_317: () => void;
    // 822 obf: bootstrap.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 822 obf: bootstrap._mfx
    method_318: () => void;
};
// 822 obf: bootstrap.bcm.k
const field_4506 = new ShaderCache();
// 822 obf: bootstrap.bcm.n
const field_4507 = false;
// 822 mapped synthetic binding
const compileBudgetMs = 2;
// 822 mapped synthetic binding
const progressDelayMs = 250;
// 822 mapped synthetic binding
let compileMs = 0;
// 822 mapped synthetic binding
let deferred = false;
// 822 mapped synthetic binding
let pendingSince: number | undefined;
// 822 obf: bootstrap.bcm.q
const field_4508 = new EffectList();
// 822 obf: bootstrap.bcm.A
let field_4509 = true;

// 822 obf: bootstrap.bcm.G
const field_4510 = 2592e5;
// 822 obf: bootstrap.bcm.d
let field_4511 = 500;

// 822 obf: bootstrap.bcm.g
let field_4512: string;
// 822 obf: bootstrap.bcm.s
let field_4513: ShaderHistory | undefined = undefined;
// 822 obf: bootstrap.bcm.F
let field_4514 = 0;
// 822 obf: bootstrap.bcm.t
let field_4515: number | undefined = undefined;
// 822 obf: bootstrap.bcm.e
const field_4516 = '0.3';
// 822 obf: bootstrap.bcm.z
let field_4517: number | undefined = undefined;
// 822 obf: bootstrap.bcm.E
let field_4518: unknown = undefined;
// 822 obf: bootstrap.bcm.b
let field_4519: GLProgram | undefined = undefined;
// 822 obf: bootstrap.bcm.v
let field_4520 = -1;

// 822 obf: bootstrap.bcm.x
// 822 obf: bootstrap.bcm
export class ShaderManager {
    private constructor() {}

    // 822 obf: bootstrap.bcm._nzs
    static method_319(arg0: boolean): void {
        field_4509 = arg0;
    }

    // 822 obf: bootstrap.bcm._nzu
    static method_320(arg0: number): void {
        field_4511 = arg0;
    }

    // 822 obf: bootstrap.bcm._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            method_317: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            method_318: () => void;
        };
        // 822 obf: bootstrap._cqu
        field_498: boolean;
        // 822 obf: bootstrap._cqv
        field_499: {
            getSize: () => number;
            method_294: (arg0: number) => void;
            method_293: (arg0: unknown) => void;
            getRecents: () => { field_479: { id: unknown }; field_480: unknown; field_481: unknown }[];
        };
        // 822 obf: bootstrap._cqx
        field_500: unknown[];
    }): void {
        field_4505 = arg0.field_236;
        method_4155();
        if (arg0.field_498) {
            method_4154(arg0.field_499 as ShaderHistory, arg0.field_500);
        }
    }

    // 822 obf: bootstrap.bcm._jrx
    static resetPool(): void {
        if (field_4505 !== undefined) {
            const var1 = method_4153();
            const var2 = LocalStoragePath.method_263();
            localStorage[var2 + 'usedShaders'] = var1.method_295();
            localStorage[var2 + 'usedShadersVersion'] = field_4516;
        }
    }

    // 822 obf: bootstrap.bcm._nzv
    static method_321(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_4506.method_276();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_304: () => unknown }).method_304();
                if ((var5 as number) > Date.now() - field_4510) {
                    (var1.method_275 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_275)(
                        ShaderType.method_274((var4 as { getID: () => number }).getID()),
                        (var4 as { method_198: () => EffectList }).method_198(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 822 obf: bootstrap.bcm._nzx
    static isPreloadingShaders(): boolean {
        return field_4515 !== undefined;
    }

    // 822 obf: bootstrap.bcm._nzz
    static method_322(): number {
        const count = field_4513?.getSize() ?? 0;
        return count ? Math.floor((field_4514 * 100) / count) : 100;
    }

    // 822 obf: bootstrap.bcm._oab
    static isShaderDeferred(): boolean {
        return deferred;
    }

    // 822 obf: bootstrap.bcm._oad
    static method_323: () => void;

    // 822 obf: bootstrap.bcm._oaf
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 822 obf: bootstrap.bcm._oag
    static method_324: (
        arg0: {
            method_313: () => number;
            method_299: () => unknown;
            method_309: () => void;
            method_302: () => void;
            getID: () => number;
            method_198: () => unknown;
            method_307: () => void;
        },
        arg1: boolean
    ) => void;

    // 822 obf: bootstrap.bcm._oah
    static method_325: () => void;

    // 822 obf: bootstrap.bcm._oaj
    static method_326: () => void;

    // 822 obf: bootstrap.bcm._jf
    static mainDraw: () => void;

    // 822 obf: bootstrap.bcm._rt
    static method_196: () => void;

    // 822 mapped synthetic member
    static showShaderProgress: () => boolean;
}

// 822 obf: bootstrap.bcm.a
method_4153 = ShaderManager.method_321;

// 822 obf: bootstrap.bcm.C
method_4154 = (arg0, arg1?: unknown[]) => {
    if (field_4515 !== undefined) {
        clearTimeout(field_4515);
        field_4515 = undefined;
    }
    field_4514 = 0;
    const var1 = LocalStoragePath.method_263();
    field_4512 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_4512 !== undefined && var2 === field_4516) {
        field_4513 = new ShaderHistory(field_4512);
        if (field_4513.getSize() < 1) {
            field_4513 = arg0;
        }
    } else {
        field_4513 = arg0;
    }
    if (field_4513 === undefined) {
        return;
    }
    field_4513.method_294(Date.now() - field_4510);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_4513.method_293(arg1[var3]);
        }
    }
    method_4157();
};

// 822 obf: bootstrap.bcm.D
const method_4157 = () => {
    const var1 = Date.now();
    const var2 = field_4513!.getRecents();
    while (field_4514 < var2.length) {
        if (!field_4509) {
            field_4515 = setTimeout(method_4157, 1e3);
            return;
        }
        const var3 = var2[field_4514++];
        if (var3.field_479 && field_4506.getShader((var3.field_479 as { id: number }).id, var3.field_480) === undefined) {
            const var4 = method_4156((var3.field_479 as { id: number }).id, var3.field_480, true);
            if (var3.field_481 !== undefined) {
                var4.method_303(var3.field_481);
            }
        }
        if (Date.now() - var1 >= field_4511) {
            field_4515 = setTimeout(method_4157, 1e3);
            return;
        }
    }
    field_4515 = undefined;
    field_4513 = undefined;
};

// 822 obf: bootstrap.bcm.m
method_4155 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { field_454: unknown }).field_454;
        if (var4 !== undefined) {
            (method_4156 as ((arg0: number, arg1: typeof var4, arg2: boolean) => {} | null) & typeof method_4156)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 822 obf: bootstrap.bcm._oad
ShaderManager.method_323 = method_4155;

// 822 obf: bootstrap.bcm.r
method_4156 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    const var1 = ShaderType.method_274(arg0);
    if (var1 === undefined) {
        throw new Error('1384 ' + arg0);
    }
    if (!arg2 && (var1 as typeof var1 & { field_454: unknown }).field_454 !== undefined && compileMs >= compileBudgetMs) {
        deferred = true;
        pendingSince ??= performance.now();
        arg1 = (var1 as typeof var1 & { field_454: EffectList }).field_454;
        const fallback = field_4506.getShader(arg0, arg1);
        if (fallback !== undefined) {
            return fallback;
        }
    }
    const startedAt = performance.now();
    const program = new GLProgram({
        field_485: arg0,
        field_236: field_4505,
        field_452: (
            var1 as typeof var1 & {
                field_452: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_214: () => unknown;
                };
            }
        ).field_452,
        field_453: (
            var1 as typeof var1 & {
                field_453: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_214: () => unknown;
                };
            }
        ).field_453,
        effectList$0: (arg1.method_268 as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.method_268)(undefined, true)
    });
    compileMs += performance.now() - startedAt;
    field_4506.method_275(arg0, arg1, program);
    return program;
};

// 822 obf: bootstrap.bcm.j
const method_4158 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_4508;
    }
    if (arg0 !== field_4517 || (arg1.method_265 as ((arg0: typeof field_4518) => boolean) & typeof arg1.method_265)(field_4518) === false) {
        let var1 = field_4506.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_4156(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_4519!;
    }
};
// 822 obf: bootstrap.bcm._oaf
ShaderManager.getShader = method_4158;

// 822 obf: bootstrap.bcm._oag
Object.defineProperty(ShaderManager, 'method_324', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_4519 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_4520 !== -1) {
                    var1 = field_4520;
                } else if (field_4519 !== undefined) {
                    var1 = field_4519.method_313();
                }

                const var2 = arg0.method_313();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_4505.method_317();
                    field_4505.gl.disableVertexAttribArray(var3);
                }
                if (field_4520 !== -1) {
                    var1 = -1;
                    field_4520 = -1;
                }
                if (arg0 !== field_4519) {
                    field_4505.gl.useProgram(arg0.method_299());
                    arg0.method_309();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_4505.method_318();
                    field_4505.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_4519 !== undefined) {
                    field_4520 = Math.max(field_4520, field_4519.method_313());
                }
                field_4505.gl.useProgram(arg0.method_299());
                arg0.method_309();
            }
            arg0.method_302();
            field_4517 = arg0.getID();
            field_4518 = arg0.method_198();
            field_4519 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_307();
        }
    }
});

// 822 obf: bootstrap.bcm._oah
ShaderManager.method_325 = (): void => {
    field_4517 = undefined;
    field_4518 = undefined;
    field_4519 = undefined;
};

// 822 obf: bootstrap.bcm._oaj
ShaderManager.method_326 = (): void => {
    field_4506.clear();
    ShaderManager.method_325();
};

// 822 obf: bootstrap.bcm.o
const method_4159 = (): void => {
    if (!deferred) {
        pendingSince = undefined;
    }
    deferred = false;
    compileMs = 0;
    ShaderManager.method_325();
};
// 822 obf: bootstrap.bcm._jf
ShaderManager.mainDraw = method_4159;

// 822 obf: bootstrap.bcm._rt
ShaderManager.method_196 = (): void => {};

// 822 mapped synthetic member
ShaderManager.showShaderProgress = (): boolean => {
    return deferred && pendingSince !== undefined && performance.now() - pendingSince >= progressDelayMs;
};
