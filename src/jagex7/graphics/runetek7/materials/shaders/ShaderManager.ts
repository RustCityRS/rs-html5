import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 855 obf: bootstrap.bxl.y
let method_4211: () => ShaderHistory;
// 855 obf: bootstrap.bxl.b
let method_4212: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 855 obf: bootstrap.bxl.q
let method_4213: () => void;
// 855 obf: bootstrap.bxl.o
let method_4214: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 855 obf: bootstrap.bxl.x
const field_4572 = false;
// 855 obf: bootstrap.bxl.t
let field_4573: {
    // 855 obf: bootstrap._mld
    method_418: () => void;
    // 855 obf: bootstrap.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 855 obf: bootstrap._mlb
    method_419: () => void;
};
// 855 obf: bootstrap.bxl.j
const field_4574 = new ShaderCache();
// 855 obf: bootstrap.bxl.k
const field_4575 = false;
// 855 mapped synthetic binding
const compileBudgetMs = 2;
// 855 mapped synthetic binding
const progressDelayMs = 250;
// 855 mapped synthetic binding
let compileMs = 0;
// 855 mapped synthetic binding
let deferred = false;
// 855 mapped synthetic binding
let pendingSince: number | undefined;
// 855 obf: bootstrap.bxl.n
const field_4576 = new EffectList();
// 855 obf: bootstrap.bxl.C
let field_4577 = true;

// 855 obf: bootstrap.bxl.G
const field_4578 = 2592e5;
// 855 obf: bootstrap.bxl.d
let field_4579 = 500;

// 855 obf: bootstrap.bxl.g
let field_4580: string;
// 855 obf: bootstrap.bxl.r
let field_4581: ShaderHistory | undefined = undefined;
// 855 obf: bootstrap.bxl.F
let field_4582 = 0;
// 855 obf: bootstrap.bxl.s
let field_4583: number | undefined = undefined;
// 855 obf: bootstrap.bxl.e
const field_4584 = '0.3';
// 855 obf: bootstrap.bxl.B
let field_4585: number | undefined = undefined;
// 855 obf: bootstrap.bxl.E
let field_4586: unknown = undefined;
// 855 obf: bootstrap.bxl.a
let field_4587: GLProgram | undefined = undefined;
// 855 obf: bootstrap.bxl.u
let field_4588 = -1;

// 855 obf: bootstrap.bxl.v
// 855 obf: bootstrap.bxl
export class ShaderManager {
    private constructor() {}

    // 855 obf: bootstrap.bxl._ofq
    static method_420(arg0: boolean): void {
        field_4577 = arg0;
    }

    // 855 obf: bootstrap.bxl._ofs
    static method_421(arg0: number): void {
        field_4579 = arg0;
    }

    // 855 obf: bootstrap.bxl._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            method_418: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            method_419: () => void;
        };
        // 855 obf: bootstrap._cql
        field_750: boolean;
        // 855 obf: bootstrap._cqn
        field_751: {
            getSize: () => number;
            method_416: (arg0: number) => void;
            method_415: (arg0: unknown) => void;
            getRecents: () => { field_748: { id: unknown }; field_749: unknown; field_730: unknown }[];
        };
        // 855 obf: bootstrap._cqo
        field_752: unknown[];
    }): void {
        field_4573 = arg0.field_129;
        method_4213();
        if (arg0.field_750) {
            method_4212(arg0.field_751 as ShaderHistory, arg0.field_752);
        }
    }

    // 855 obf: bootstrap.bxl._jvq
    static resetPool(): void {
        if (field_4573 !== undefined) {
            const var1 = method_4211();
            const var2 = LocalStoragePath.method_250();
            localStorage[var2 + 'usedShaders'] = var1.method_417();
            localStorage[var2 + 'usedShadersVersion'] = field_4584;
        }
    }

    // 855 obf: bootstrap.bxl._ofu
    static method_422(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_4574.method_393();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_401: () => unknown }).method_401();
                if ((var5 as number) > Date.now() - field_4578) {
                    (var1.method_392 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_392)(
                        ShaderType.method_390((var4 as { getID: () => number }).getID()),
                        (var4 as { method_395: () => EffectList }).method_395(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 855 obf: bootstrap.bxl._ofw
    static isPreloadingShaders(): boolean {
        return field_4583 !== undefined;
    }

    // 855 obf: bootstrap.bxl._ofx
    static method_423(): number {
        const count = field_4581?.getSize() ?? 0;
        return count ? Math.floor((field_4582 * 100) / count) : 100;
    }

    // 855 obf: bootstrap.bxl._ofz
    static isShaderDeferred(): boolean {
        return deferred;
    }

    // 855 obf: bootstrap.bxl._oga
    static method_424: () => void;

    // 855 obf: bootstrap.bxl._oge
    static method_391: (arg0: number, arg1?: EffectList) => GLProgram;

    // 855 obf: bootstrap.bxl._ogg
    static method_425: (
        arg0: {
            method_410: () => number;
            method_396: () => unknown;
            method_406: () => void;
            method_399: () => void;
            getID: () => number;
            method_395: () => unknown;
            method_404: () => void;
        },
        arg1: boolean
    ) => void;

    // 855 obf: bootstrap.bxl._ogi
    static method_426: () => void;

    // 855 obf: bootstrap.bxl._ogk
    static method_427: () => void;

    // 855 obf: bootstrap.bxl._iu
    static mainDraw: () => void;

    // 855 obf: bootstrap.bxl._rw
    static method_124: () => void;

    // 855 mapped synthetic member
    static showShaderProgress: () => boolean;
}

// 855 obf: bootstrap.bxl.y
method_4211 = ShaderManager.method_422;

// 855 obf: bootstrap.bxl.b
method_4212 = (arg0, arg1?: unknown[]) => {
    if (field_4583 !== undefined) {
        clearTimeout(field_4583);
        field_4583 = undefined;
    }
    field_4582 = 0;
    const var1 = LocalStoragePath.method_250();
    field_4580 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_4580 !== undefined && var2 === field_4584) {
        field_4581 = new ShaderHistory(field_4580);
        if (field_4581.getSize() < 1) {
            field_4581 = arg0;
        }
    } else {
        field_4581 = arg0;
    }
    if (field_4581 === undefined) {
        return;
    }
    field_4581.method_416(Date.now() - field_4578);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_4581.method_415(arg1[var3]);
        }
    }
    method_4215();
};

// 855 obf: bootstrap.bxl.D
const method_4215 = () => {
    const var1 = Date.now();
    const var2 = field_4581!.getRecents();
    while (field_4582 < var2.length) {
        if (!field_4577) {
            field_4583 = setTimeout(method_4215, 1e3);
            return;
        }
        const var3 = var2[field_4582++];
        if (var3.field_748 && field_4574.method_391((var3.field_748 as { id: number }).id, var3.field_749) === undefined) {
            const var4 = method_4214((var3.field_748 as { id: number }).id, var3.field_749, true);
            if (var3.field_730 !== undefined) {
                var4.method_400(var3.field_730);
            }
        }
        if (Date.now() - var1 >= field_4579) {
            field_4583 = setTimeout(method_4215, 1e3);
            return;
        }
    }
    field_4583 = undefined;
    field_4581 = undefined;
};

// 855 obf: bootstrap.bxl.q
method_4213 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { field_698: unknown }).field_698;
        if (var4 !== undefined) {
            (method_4214 as ((arg0: number, arg1: typeof var4, arg2: boolean) => {} | null) & typeof method_4214)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 855 obf: bootstrap.bxl._oga
ShaderManager.method_424 = method_4213;

// 855 obf: bootstrap.bxl.o
method_4214 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    const var1 = ShaderType.method_390(arg0);
    if (var1 === undefined) {
        throw new Error('1443 ' + arg0);
    }
    if (!arg2 && (var1 as typeof var1 & { field_698: unknown }).field_698 !== undefined && compileMs >= compileBudgetMs) {
        deferred = true;
        pendingSince ??= performance.now();
        arg1 = (var1 as typeof var1 & { field_698: EffectList }).field_698;
        const fallback = field_4574.method_391(arg0, arg1);
        if (fallback !== undefined) {
            return fallback;
        }
    }
    const startedAt = performance.now();
    const program = new GLProgram({
        field_727: arg0,
        field_129: field_4573,
        field_696: (
            var1 as typeof var1 & {
                field_696: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_357: () => unknown;
                };
            }
        ).field_696,
        field_697: (
            var1 as typeof var1 & {
                field_697: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_357: () => unknown;
                };
            }
        ).field_697,
        effectList$0: (arg1.method_387 as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.method_387)(undefined, true)
    });
    compileMs += performance.now() - startedAt;
    field_4574.method_392(arg0, arg1, program);
    return program;
};

// 855 obf: bootstrap.bxl.m
const method_4216 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_4576;
    }
    if (arg0 !== field_4585 || (arg1.method_384 as ((arg0: typeof field_4586) => boolean) & typeof arg1.method_384)(field_4586) === false) {
        let var1 = field_4574.method_391(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_4214(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_4587!;
    }
};
// 855 obf: bootstrap.bxl._oge
ShaderManager.method_391 = method_4216;

// 855 obf: bootstrap.bxl._ogg
Object.defineProperty(ShaderManager, 'method_425', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_4587 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_4588 !== -1) {
                    var1 = field_4588;
                } else if (field_4587 !== undefined) {
                    var1 = field_4587.method_410();
                }

                const var2 = arg0.method_410();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_4573.method_418();
                    field_4573.gl.disableVertexAttribArray(var3);
                }
                if (field_4588 !== -1) {
                    var1 = -1;
                    field_4588 = -1;
                }
                if (arg0 !== field_4587) {
                    field_4573.gl.useProgram(arg0.method_396());
                    arg0.method_406();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_4573.method_419();
                    field_4573.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_4587 !== undefined) {
                    field_4588 = Math.max(field_4588, field_4587.method_410());
                }
                field_4573.gl.useProgram(arg0.method_396());
                arg0.method_406();
            }
            arg0.method_399();
            field_4585 = arg0.getID();
            field_4586 = arg0.method_395();
            field_4587 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_404();
        }
    }
});

// 855 obf: bootstrap.bxl._ogi
ShaderManager.method_426 = (): void => {
    field_4585 = undefined;
    field_4586 = undefined;
    field_4587 = undefined;
};

// 855 obf: bootstrap.bxl._ogk
ShaderManager.method_427 = (): void => {
    field_4574.clear();
    ShaderManager.method_426();
};

// 855 obf: bootstrap.bxl.z
const method_4217 = (): void => {
    if (!deferred) {
        pendingSince = undefined;
    }
    deferred = false;
    compileMs = 0;
    ShaderManager.method_426();
};
// 855 obf: bootstrap.bxl._iu
ShaderManager.mainDraw = method_4217;

// 855 obf: bootstrap.bxl._rw
ShaderManager.method_124 = (): void => {};

// 855 mapped synthetic member
ShaderManager.showShaderProgress = (): boolean => {
    return deferred && pendingSince !== undefined && performance.now() - pendingSince >= progressDelayMs;
};
