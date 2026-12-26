import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 854 obf: bootstrap.pr.b
let method_4187: () => ShaderHistory;
// 854 obf: bootstrap.pr.o
let method_4188: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 854 obf: bootstrap.pr.C
let method_4189: () => void;
// 854 obf: bootstrap.pr.n
let method_4190: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 854 obf: bootstrap.pr.v
const field_4466 = false;
// 854 obf: bootstrap.pr.s
let field_4467: {
    // 854 obf: bootstrap._mkt
    method_281: () => void;
    // 854 obf: bootstrap.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 854 obf: bootstrap._mks
    method_282: () => void;
};
// 854 obf: bootstrap.pr.i
const field_4468 = new ShaderCache();
// 854 obf: bootstrap.pr.k
const field_4469 = false;
// 854 mapped synthetic binding
const compileBudgetMs = 2;
// 854 mapped synthetic binding
const progressDelayMs = 250;
// 854 mapped synthetic binding
let compileMs = 0;
// 854 mapped synthetic binding
let deferred = false;
// 854 mapped synthetic binding
let pendingSince: number | undefined;
// 854 obf: bootstrap.pr.m
const field_4470 = new EffectList();
// 854 obf: bootstrap.pr.A
let field_4471 = true;

// 854 obf: bootstrap.pr.G
const field_4472 = 2592e5;
// 854 obf: bootstrap.pr.d
let field_4473 = 500;

// 854 obf: bootstrap.pr.g
let field_4474: string;
// 854 obf: bootstrap.pr.q
let field_4475: ShaderHistory | undefined = undefined;
// 854 obf: bootstrap.pr.F
let field_4476 = 0;
// 854 obf: bootstrap.pr.r
let field_4477: number | undefined = undefined;
// 854 obf: bootstrap.pr.e
const field_4478 = '0.3';
// 854 obf: bootstrap.pr.z
let field_4479: number | undefined = undefined;
// 854 obf: bootstrap.pr.E
let field_4480: unknown = undefined;
// 854 obf: bootstrap.pr.a
let field_4481: GLProgram | undefined = undefined;
// 854 obf: bootstrap.pr.t
let field_4482 = -1;

// 854 obf: bootstrap.pr.u
// 854 obf: bootstrap.pr
export class ShaderManager {
    private constructor() {}

    // 854 obf: bootstrap.pr._ofe
    static method_283(arg0: boolean): void {
        field_4471 = arg0;
    }

    // 854 obf: bootstrap.pr._ofg
    static method_284(arg0: number): void {
        field_4473 = arg0;
    }

    // 854 obf: bootstrap.pr._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            method_281: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            method_282: () => void;
        };
        // 854 obf: bootstrap._crd
        field_416: boolean;
        // 854 obf: bootstrap._crf
        field_417: {
            getSize: () => number;
            method_255: (arg0: number) => void;
            method_254: (arg0: unknown) => void;
            getRecents: () => { field_398: { id: unknown }; field_399: unknown; field_400: unknown }[];
        };
        // 854 obf: bootstrap._crg
        field_418: unknown[];
    }): void {
        field_4467 = arg0.field_261;
        method_4189();
        if (arg0.field_416) {
            method_4188(arg0.field_417 as ShaderHistory, arg0.field_418);
        }
    }

    // 854 obf: bootstrap.pr._jvh
    static resetPool(): void {
        if (field_4467 !== undefined) {
            const var1 = method_4187();
            const var2 = LocalStoragePath.method_258();
            localStorage[var2 + 'usedShaders'] = var1.method_256();
            localStorage[var2 + 'usedShadersVersion'] = field_4478;
        }
    }

    // 854 obf: bootstrap.pr._ofh
    static method_285(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_4468.method_260();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_268: () => unknown }).method_268();
                if ((var5 as number) > Date.now() - field_4472) {
                    (var1.method_253 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_253)(
                        ShaderType.method_252((var4 as { getID: () => number }).getID()),
                        (var4 as { method_262: () => EffectList }).method_262(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 854 obf: bootstrap.pr._ofi
    static isPreloadingShaders(): boolean {
        return field_4477 !== undefined;
    }

    // 854 obf: bootstrap.pr._ofk
    static method_286(): number {
        const count = field_4475?.getSize() ?? 0;
        return count ? Math.floor((field_4476 * 100) / count) : 100;
    }

    // 854 obf: bootstrap.pr._ofl
    static isShaderDeferred(): boolean {
        return deferred;
    }

    // 854 obf: bootstrap.pr._ofn
    static method_287: () => void;

    // 854 obf: bootstrap.pr._ofq
    static method_259: (arg0: number, arg1?: EffectList) => GLProgram;

    // 854 obf: bootstrap.pr._ofs
    static method_288: (
        arg0: {
            method_277: () => number;
            method_263: () => unknown;
            method_273: () => void;
            method_266: () => void;
            getID: () => number;
            method_262: () => unknown;
            method_271: () => void;
        },
        arg1: boolean
    ) => void;

    // 854 obf: bootstrap.pr._oft
    static method_289: () => void;

    // 854 obf: bootstrap.pr._ofu
    static method_290: () => void;

    // 854 obf: bootstrap.pr._jg
    static mainDraw: () => void;

    // 854 obf: bootstrap.pr._rz
    static method_291: () => void;

    // 854 mapped synthetic member
    static showShaderProgress: () => boolean;
}

// 854 obf: bootstrap.pr.b
method_4187 = ShaderManager.method_285;

// 854 obf: bootstrap.pr.o
method_4188 = (arg0, arg1?: unknown[]) => {
    if (field_4477 !== undefined) {
        clearTimeout(field_4477);
        field_4477 = undefined;
    }
    field_4476 = 0;
    const var1 = LocalStoragePath.method_258();
    field_4474 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_4474 !== undefined && var2 === field_4478) {
        field_4475 = new ShaderHistory(field_4474);
        if (field_4475.getSize() < 1) {
            field_4475 = arg0;
        }
    } else {
        field_4475 = arg0;
    }
    if (field_4475 === undefined) {
        return;
    }
    field_4475.method_255(Date.now() - field_4472);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_4475.method_254(arg1[var3]);
        }
    }
    method_4191();
};

// 854 obf: bootstrap.pr.D
const method_4191 = () => {
    const var1 = Date.now();
    const var2 = field_4475!.getRecents();
    while (field_4476 < var2.length) {
        if (!field_4471) {
            field_4477 = setTimeout(method_4191, 1e3);
            return;
        }
        const var3 = var2[field_4476++];
        if (var3.field_398 && field_4468.method_259((var3.field_398 as { id: number }).id, var3.field_399) === undefined) {
            const var4 = method_4190((var3.field_398 as { id: number }).id, var3.field_399, true);
            if (var3.field_400 !== undefined) {
                var4.method_267(var3.field_400);
            }
        }
        if (Date.now() - var1 >= field_4473) {
            field_4477 = setTimeout(method_4191, 1e3);
            return;
        }
    }
    field_4477 = undefined;
    field_4475 = undefined;
};

// 854 obf: bootstrap.pr.C
method_4189 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { field_375: unknown }).field_375;
        if (var4 !== undefined) {
            (method_4190 as ((arg0: number, arg1: typeof var4, arg2: boolean) => {} | null) & typeof method_4190)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 854 obf: bootstrap.pr._ofn
ShaderManager.method_287 = method_4189;

// 854 obf: bootstrap.pr.n
method_4190 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    const var1 = ShaderType.method_252(arg0);
    if (var1 === undefined) {
        throw new Error('1652 ' + arg0);
    }
    if (!arg2 && (var1 as typeof var1 & { field_375: unknown }).field_375 !== undefined && compileMs >= compileBudgetMs) {
        deferred = true;
        pendingSince ??= performance.now();
        arg1 = (var1 as typeof var1 & { field_375: EffectList }).field_375;
        const fallback = field_4468.method_259(arg0, arg1);
        if (fallback !== undefined) {
            return fallback;
        }
    }
    const startedAt = performance.now();
    const program = new GLProgram({
        field_403: arg0,
        field_261: field_4467,
        field_373: (
            var1 as typeof var1 & {
                field_373: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_241: () => unknown;
                };
            }
        ).field_373,
        field_374: (
            var1 as typeof var1 & {
                field_374: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_241: () => unknown;
                };
            }
        ).field_374,
        effectList$0: (arg1.method_249 as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.method_249)(undefined, true)
    });
    compileMs += performance.now() - startedAt;
    field_4468.method_253(arg0, arg1, program);
    return program;
};

// 854 obf: bootstrap.pr.B
const method_4192 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_4470;
    }
    if (arg0 !== field_4479 || (arg1.method_246 as ((arg0: typeof field_4480) => boolean) & typeof arg1.method_246)(field_4480) === false) {
        let var1 = field_4468.method_259(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_4190(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_4481!;
    }
};
// 854 obf: bootstrap.pr._ofq
ShaderManager.method_259 = method_4192;

// 854 obf: bootstrap.pr._ofs
Object.defineProperty(ShaderManager, 'method_288', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_4481 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_4482 !== -1) {
                    var1 = field_4482;
                } else if (field_4481 !== undefined) {
                    var1 = field_4481.method_277();
                }

                const var2 = arg0.method_277();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_4467.method_281();
                    field_4467.gl.disableVertexAttribArray(var3);
                }
                if (field_4482 !== -1) {
                    var1 = -1;
                    field_4482 = -1;
                }
                if (arg0 !== field_4481) {
                    field_4467.gl.useProgram(arg0.method_263());
                    arg0.method_273();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_4467.method_282();
                    field_4467.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_4481 !== undefined) {
                    field_4482 = Math.max(field_4482, field_4481.method_277());
                }
                field_4467.gl.useProgram(arg0.method_263());
                arg0.method_273();
            }
            arg0.method_266();
            field_4479 = arg0.getID();
            field_4480 = arg0.method_262();
            field_4481 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_271();
        }
    }
});

// 854 obf: bootstrap.pr._oft
ShaderManager.method_289 = (): void => {
    field_4479 = undefined;
    field_4480 = undefined;
    field_4481 = undefined;
};

// 854 obf: bootstrap.pr._ofu
ShaderManager.method_290 = (): void => {
    field_4468.clear();
    ShaderManager.method_289();
};

// 854 obf: bootstrap.pr.j
const method_4193 = (): void => {
    if (!deferred) {
        pendingSince = undefined;
    }
    deferred = false;
    compileMs = 0;
    ShaderManager.method_289();
};
// 854 obf: bootstrap.pr._jg
ShaderManager.mainDraw = method_4193;

// 854 obf: bootstrap.pr._rz
ShaderManager.method_291 = (): void => {};

// 854 mapped synthetic member
ShaderManager.showShaderProgress = (): boolean => {
    return deferred && pendingSince !== undefined && performance.now() - pendingSince >= progressDelayMs;
};
