import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 831 obf: bootstrap.vs.z
let method_4283: () => ShaderHistory;
// 831 obf: bootstrap.vs.g
let method_4284: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 831 obf: bootstrap.vs.r
let method_4285: () => void;
// 831 obf: bootstrap.vs.q
let method_4286: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 831 obf: bootstrap.vs.y
const field_4671 = false;
// 831 obf: bootstrap.vs.x
let field_4672: {
    // 831 obf: bootstrap._mma
    method_424: () => void;
    // 831 obf: bootstrap.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 831 obf: bootstrap._mlz
    method_425: () => void;
};
// 831 obf: bootstrap.vs.j
const field_4673 = new ShaderCache();
// 831 obf: bootstrap.vs.k
const field_4674 = false;
// 831 mapped synthetic binding
const compileBudgetMs = 2;
// 831 mapped synthetic binding
const progressDelayMs = 250;
// 831 mapped synthetic binding
let compileMs = 0;
// 831 mapped synthetic binding
let deferred = false;
// 831 mapped synthetic binding
let pendingSince: number | undefined;
// 831 obf: bootstrap.vs.n
const field_4675 = new EffectList();
// 831 obf: bootstrap.vs.C
let field_4676 = true;

// 831 obf: bootstrap.vs.G
const field_4677 = 2592e5;
// 831 obf: bootstrap.vs.c
let field_4678 = 500;

// 831 obf: bootstrap.vs.e
let field_4679: string;
// 831 obf: bootstrap.vs.s
let field_4680: ShaderHistory | undefined = undefined;
// 831 obf: bootstrap.vs.F
let field_4681 = 0;
// 831 obf: bootstrap.vs.t
let field_4682: number | undefined = undefined;
// 831 obf: bootstrap.vs.d
const field_4683 = '0.3';
// 831 obf: bootstrap.vs.B
let field_4684: number | undefined = undefined;
// 831 obf: bootstrap.vs.E
let field_4685: unknown = undefined;
// 831 obf: bootstrap.vs.a
let field_4686: GLProgram | undefined = undefined;
// 831 obf: bootstrap.vs.u
let field_4687 = -1;

// 831 obf: bootstrap.vs.v
// 831 obf: bootstrap.vs
export class ShaderManager {
    private constructor() {}

    // 831 obf: bootstrap.vs._ofs
    static method_426(arg0: boolean): void {
        field_4676 = arg0;
    }

    // 831 obf: bootstrap.vs._ofu
    static method_427(arg0: number): void {
        field_4678 = arg0;
    }

    // 831 obf: bootstrap.vs._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            method_424: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            method_425: () => void;
        };
        // 831 obf: bootstrap._cro
        field_1024: boolean;
        // 831 obf: bootstrap._crq
        field_1025: {
            getSize: () => number;
            method_422: (arg0: number) => void;
            method_421: (arg0: unknown) => void;
            getRecents: () => { field_1022: { id: unknown }; field_1023: unknown; field_1007: unknown }[];
        };
        // 831 obf: bootstrap._crs
        field_1026: unknown[];
    }): void {
        field_4672 = arg0.field_936;
        method_4285();
        if (arg0.field_1024) {
            method_4284(arg0.field_1025 as ShaderHistory, arg0.field_1026);
        }
    }

    // 831 obf: bootstrap.vs._jxq
    static resetPool(): void {
        if (field_4672 !== undefined) {
            const var1 = method_4283();
            const var2 = LocalStoragePath.method_61();
            localStorage[var2 + 'usedShaders'] = var1.method_423();
            localStorage[var2 + 'usedShadersVersion'] = field_4683;
        }
    }

    // 831 obf: bootstrap.vs._ofv
    static method_428(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_4673.method_396();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_404: () => unknown }).method_404();
                if ((var5 as number) > Date.now() - field_4677) {
                    (var1.method_395 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_395)(
                        ShaderType.method_393((var4 as { getID: () => number }).getID()),
                        (var4 as { method_398: () => EffectList }).method_398(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 831 obf: bootstrap.vs._ofx
    static isPreloadingShaders(): boolean {
        return field_4682 !== undefined;
    }

    // 831 obf: bootstrap.vs._ofy
    static method_429(): number {
        const count = field_4680?.getSize() ?? 0;
        return count ? Math.floor((field_4681 * 100) / count) : 100;
    }

    // 831 obf: bootstrap.vs._oga
    static isShaderDeferred(): boolean {
        return deferred;
    }

    // 831 obf: bootstrap.vs._ogb
    static method_430: () => void;

    // 831 obf: bootstrap.vs._oge
    static method_394: (arg0: number, arg1?: EffectList) => GLProgram;

    // 831 obf: bootstrap.vs._ogg
    static method_431: (
        arg0: {
            method_413: () => number;
            method_399: () => unknown;
            method_409: () => void;
            method_402: () => void;
            getID: () => number;
            method_398: () => unknown;
            method_407: () => void;
        },
        arg1: boolean
    ) => void;

    // 831 obf: bootstrap.vs._ogi
    static method_432: () => void;

    // 831 obf: bootstrap.vs._ogj
    static method_433: () => void;

    // 831 obf: bootstrap.vs._iv
    static mainDraw: () => void;

    // 831 obf: bootstrap.vs._sg
    static method_434: () => void;

    // 831 mapped synthetic member
    static showShaderProgress: () => boolean;
}

// 831 obf: bootstrap.vs.z
method_4283 = ShaderManager.method_428;

// 831 obf: bootstrap.vs.g
method_4284 = (arg0, arg1?: unknown[]) => {
    if (field_4682 !== undefined) {
        clearTimeout(field_4682);
        field_4682 = undefined;
    }
    field_4681 = 0;
    const var1 = LocalStoragePath.method_61();
    field_4679 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_4679 !== undefined && var2 === field_4683) {
        field_4680 = new ShaderHistory(field_4679);
        if (field_4680.getSize() < 1) {
            field_4680 = arg0;
        }
    } else {
        field_4680 = arg0;
    }
    if (field_4680 === undefined) {
        return;
    }
    field_4680.method_422(Date.now() - field_4677);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_4680.method_421(arg1[var3]);
        }
    }
    method_4287();
};

// 831 obf: bootstrap.vs.D
const method_4287 = () => {
    const var1 = Date.now();
    const var2 = field_4680!.getRecents();
    while (field_4681 < var2.length) {
        if (!field_4676) {
            field_4682 = setTimeout(method_4287, 1e3);
            return;
        }
        const var3 = var2[field_4681++];
        if (var3.field_1022 && field_4673.method_394((var3.field_1022 as { id: number }).id, var3.field_1023) === undefined) {
            const var4 = method_4286((var3.field_1022 as { id: number }).id, var3.field_1023, true);
            if (var3.field_1007 !== undefined) {
                var4.method_403(var3.field_1007);
            }
        }
        if (Date.now() - var1 >= field_4678) {
            field_4682 = setTimeout(method_4287, 1e3);
            return;
        }
    }
    field_4682 = undefined;
    field_4680 = undefined;
};

// 831 obf: bootstrap.vs.r
method_4285 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { field_975: unknown }).field_975;
        if (var4 !== undefined) {
            (method_4286 as ((arg0: number, arg1: typeof var4, arg2: boolean) => {} | null) & typeof method_4286)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 831 obf: bootstrap.vs._ogb
ShaderManager.method_430 = method_4285;

// 831 obf: bootstrap.vs.q
method_4286 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    const var1 = ShaderType.method_393(arg0);
    if (var1 === undefined) {
        throw new Error('647 ' + arg0);
    }
    if (!arg2 && (var1 as typeof var1 & { field_975: unknown }).field_975 !== undefined && compileMs >= compileBudgetMs) {
        deferred = true;
        pendingSince ??= performance.now();
        arg1 = (var1 as typeof var1 & { field_975: EffectList }).field_975;
        const fallback = field_4673.method_394(arg0, arg1);
        if (fallback !== undefined) {
            return fallback;
        }
    }
    const startedAt = performance.now();
    const program = new GLProgram({
        field_1004: arg0,
        field_936: field_4672,
        field_973: (
            var1 as typeof var1 & {
                field_973: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_347: () => unknown;
                };
            }
        ).field_973,
        field_974: (
            var1 as typeof var1 & {
                field_974: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_347: () => unknown;
                };
            }
        ).field_974,
        effectList$0: (arg1.method_391 as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.method_391)(undefined, true)
    });
    compileMs += performance.now() - startedAt;
    field_4673.method_395(arg0, arg1, program);
    return program;
};

// 831 obf: bootstrap.vs.m
const method_4288 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_4675;
    }
    if (arg0 !== field_4684 || (arg1.method_388 as ((arg0: typeof field_4685) => boolean) & typeof arg1.method_388)(field_4685) === false) {
        let var1 = field_4673.method_394(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_4286(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_4686!;
    }
};
// 831 obf: bootstrap.vs._oge
ShaderManager.method_394 = method_4288;

// 831 obf: bootstrap.vs._ogg
Object.defineProperty(ShaderManager, 'method_431', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_4686 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_4687 !== -1) {
                    var1 = field_4687;
                } else if (field_4686 !== undefined) {
                    var1 = field_4686.method_413();
                }

                const var2 = arg0.method_413();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_4672.method_424();
                    field_4672.gl.disableVertexAttribArray(var3);
                }
                if (field_4687 !== -1) {
                    var1 = -1;
                    field_4687 = -1;
                }
                if (arg0 !== field_4686) {
                    field_4672.gl.useProgram(arg0.method_399());
                    arg0.method_409();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_4672.method_425();
                    field_4672.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_4686 !== undefined) {
                    field_4687 = Math.max(field_4687, field_4686.method_413());
                }
                field_4672.gl.useProgram(arg0.method_399());
                arg0.method_409();
            }
            arg0.method_402();
            field_4684 = arg0.getID();
            field_4685 = arg0.method_398();
            field_4686 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_407();
        }
    }
});

// 831 obf: bootstrap.vs._ogi
ShaderManager.method_432 = (): void => {
    field_4684 = undefined;
    field_4685 = undefined;
    field_4686 = undefined;
};

// 831 obf: bootstrap.vs._ogj
ShaderManager.method_433 = (): void => {
    field_4673.clear();
    ShaderManager.method_432();
};

// 831 obf: bootstrap.vs.A
const method_4289 = (): void => {
    if (!deferred) {
        pendingSince = undefined;
    }
    deferred = false;
    compileMs = 0;
    ShaderManager.method_432();
};
// 831 obf: bootstrap.vs._iv
ShaderManager.mainDraw = method_4289;

// 831 obf: bootstrap.vs._sg
ShaderManager.method_434 = (): void => {};

// 831 mapped synthetic member
ShaderManager.showShaderProgress = (): boolean => {
    return deferred && pendingSince !== undefined && performance.now() - pendingSince >= progressDelayMs;
};
