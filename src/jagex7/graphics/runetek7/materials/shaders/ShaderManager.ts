import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 789 obf: bootstrap.bff.b
let method_4145: () => ShaderHistory;
// 789 obf: bootstrap.bff.e
let method_4146: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 789 obf: bootstrap.bff.B
let method_4147: () => void;
// 789 obf: bootstrap.bff.n
let method_4148: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 789 obf: bootstrap.bff.u
const field_4554 = false;
// 789 obf: bootstrap.bff.r
let field_4555: {
    // 789 obf: bootstrap._mac
    method_500: () => void;
    // 789 obf: bootstrap.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 789 obf: bootstrap._mab
    method_501: () => void;
};
// 789 obf: bootstrap.bff.j
const field_4556 = new ShaderCache();
// 789 obf: bootstrap.bff.k
const field_4557 = false;
// 789 mapped synthetic binding
const compileBudgetMs = 2;
// 789 mapped synthetic binding
const progressDelayMs = 250;
// 789 mapped synthetic binding
let compileMs = 0;
// 789 mapped synthetic binding
let deferred = false;
// 789 mapped synthetic binding
let pendingSince: number | undefined;
// 789 obf: bootstrap.bff.m
const field_4558 = new EffectList();
// 789 obf: bootstrap.bff.A
let field_4559 = true;

// 789 obf: bootstrap.bff.F
const field_4560 = 2592e5;
// 789 obf: bootstrap.bff.f
let field_4561 = 500;

// 789 obf: bootstrap.bff.h
let field_4562: string;
// 789 obf: bootstrap.bff.o
let field_4563: ShaderHistory | undefined = undefined;
// 789 obf: bootstrap.bff.E
let field_4564 = 0;
// 789 obf: bootstrap.bff.q
let field_4565: number | undefined = undefined;
// 789 obf: bootstrap.bff.g
const field_4566 = '0.3';
// 789 obf: bootstrap.bff.z
let field_4567: number | undefined = undefined;
// 789 obf: bootstrap.bff.D
let field_4568: unknown = undefined;
// 789 obf: bootstrap.bff.c
let field_4569: GLProgram | undefined = undefined;
// 789 obf: bootstrap.bff.s
let field_4570 = -1;

// 789 obf: bootstrap.bff.t
// 789 obf: bootstrap.bff
export class ShaderManager {
    private constructor() {}

    // 789 obf: bootstrap.bff._nry
    static method_502(arg0: boolean): void {
        field_4559 = arg0;
    }

    // 789 obf: bootstrap.bff._nsa
    static method_503(arg0: number): void {
        field_4561 = arg0;
    }

    // 789 obf: bootstrap.bff._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            method_500: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            method_501: () => void;
        };
        // 789 obf: bootstrap._cqd
        field_706: boolean;
        // 789 obf: bootstrap._cqf
        field_707: {
            getSize: () => number;
            method_497: (arg0: number) => void;
            method_496: (arg0: unknown) => void;
            getRecents: () => { field_702: { id: unknown }; field_703: unknown; field_691: unknown }[];
        };
        // 789 obf: bootstrap._cqh
        field_708: unknown[];
    }): void {
        field_4555 = arg0.field_259;
        method_4147();
        if (arg0.field_706) {
            method_4146(arg0.field_707 as ShaderHistory, arg0.field_708);
        }
    }

    // 789 obf: bootstrap.bff._jnd
    static resetPool(): void {
        if (field_4555 !== undefined) {
            const var1 = method_4145();
            const var2 = LocalStoragePath.method_472();
            localStorage[var2 + 'usedShaders'] = var1.method_498();
            localStorage[var2 + 'usedShadersVersion'] = field_4566;
        }
    }

    // 789 obf: bootstrap.bff._nsc
    static method_504(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_4556.method_474();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_482: () => unknown }).method_482();
                if ((var5 as number) > Date.now() - field_4560) {
                    (var1.method_473 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_473)(
                        ShaderType.method_470((var4 as { getID: () => number }).getID()),
                        (var4 as { method_476: () => EffectList }).method_476(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 789 obf: bootstrap.bff._nse
    static isPreloadingShaders(): boolean {
        return field_4565 !== undefined;
    }

    // 789 obf: bootstrap.bff._nsg
    static method_505(): number {
        const count = field_4563?.getSize() ?? 0;
        return count ? Math.floor((field_4564 * 100) / count) : 100;
    }

    // 789 obf: bootstrap.bff._nsh
    static isShaderDeferred(): boolean {
        return deferred;
    }

    // 789 obf: bootstrap.bff._nsj
    static method_506: () => void;

    // 789 obf: bootstrap.bff._nsm
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 789 obf: bootstrap.bff._nsn
    static method_507: (
        arg0: {
            method_491: () => number;
            method_477: () => unknown;
            method_487: () => void;
            method_480: () => void;
            getID: () => number;
            method_476: () => unknown;
            method_485: () => void;
        },
        arg1: boolean
    ) => void;

    // 789 obf: bootstrap.bff._nso
    static method_508: () => void;

    // 789 obf: bootstrap.bff._nsp
    static method_509: () => void;

    // 789 obf: bootstrap.bff._it
    static mainDraw: () => void;

    // 789 obf: bootstrap.bff._rm
    static method_142: () => void;

    // 789 mapped synthetic member
    static showShaderProgress: () => boolean;
}

// 789 obf: bootstrap.bff.b
method_4145 = ShaderManager.method_504;

// 789 obf: bootstrap.bff.e
method_4146 = (arg0, arg1?: unknown[]) => {
    if (field_4565 !== undefined) {
        clearTimeout(field_4565);
        field_4565 = undefined;
    }
    field_4564 = 0;
    const var1 = LocalStoragePath.method_472();
    field_4562 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_4562 !== undefined && var2 === field_4566) {
        field_4563 = new ShaderHistory(field_4562);
        if (field_4563.getSize() < 1) {
            field_4563 = arg0;
        }
    } else {
        field_4563 = arg0;
    }
    if (field_4563 === undefined) {
        return;
    }
    field_4563.method_497(Date.now() - field_4560);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_4563.method_496(arg1[var3]);
        }
    }
    method_4149();
};

// 789 obf: bootstrap.bff.C
const method_4149 = () => {
    const var1 = Date.now();
    const var2 = field_4563!.getRecents();
    while (field_4564 < var2.length) {
        if (!field_4559) {
            field_4565 = setTimeout(method_4149, 1e3);
            return;
        }
        const var3 = var2[field_4564++];
        if (var3.field_702 && field_4556.getShader((var3.field_702 as { id: number }).id, var3.field_703) === undefined) {
            const var4 = method_4148((var3.field_702 as { id: number }).id, var3.field_703, true);
            if (var3.field_691 !== undefined) {
                var4.method_481(var3.field_691);
            }
        }
        if (Date.now() - var1 >= field_4561) {
            field_4565 = setTimeout(method_4149, 1e3);
            return;
        }
    }
    field_4565 = undefined;
    field_4563 = undefined;
};

// 789 obf: bootstrap.bff.B
method_4147 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { field_663: unknown }).field_663;
        if (var4 !== undefined) {
            (method_4148 as ((arg0: number, arg1: typeof var4, arg2: boolean) => {} | null) & typeof method_4148)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 789 obf: bootstrap.bff._nsj
ShaderManager.method_506 = method_4147;

// 789 obf: bootstrap.bff.n
method_4148 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    const var1 = ShaderType.method_470(arg0);
    if (var1 === undefined) {
        throw new Error('1075 ' + arg0);
    }
    if (!arg2 && (var1 as typeof var1 & { field_663: unknown }).field_663 !== undefined && compileMs >= compileBudgetMs) {
        deferred = true;
        pendingSince ??= performance.now();
        arg1 = (var1 as typeof var1 & { field_663: EffectList }).field_663;
        const fallback = field_4556.getShader(arg0, arg1);
        if (fallback !== undefined) {
            return fallback;
        }
    }
    const startedAt = performance.now();
    const program = new GLProgram({
        field_688: arg0,
        field_259: field_4555,
        field_661: (
            var1 as typeof var1 & {
                field_661: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_461: () => unknown;
                };
            }
        ).field_661,
        field_662: (
            var1 as typeof var1 & {
                field_662: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_461: () => unknown;
                };
            }
        ).field_662,
        effectList$0: (arg1.method_449 as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.method_449)(undefined, true)
    });
    compileMs += performance.now() - startedAt;
    field_4556.method_473(arg0, arg1, program);
    return program;
};

// 789 obf: bootstrap.bff.y
const method_4150 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_4558;
    }
    if (arg0 !== field_4567 || (arg1.method_446 as ((arg0: typeof field_4568) => boolean) & typeof arg1.method_446)(field_4568) === false) {
        let var1 = field_4556.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_4148(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_4569!;
    }
};
// 789 obf: bootstrap.bff._nsm
ShaderManager.getShader = method_4150;

// 789 obf: bootstrap.bff._nsn
Object.defineProperty(ShaderManager, 'method_507', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_4569 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_4570 !== -1) {
                    var1 = field_4570;
                } else if (field_4569 !== undefined) {
                    var1 = field_4569.method_491();
                }

                const var2 = arg0.method_491();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_4555.method_500();
                    field_4555.gl.disableVertexAttribArray(var3);
                }
                if (field_4570 !== -1) {
                    var1 = -1;
                    field_4570 = -1;
                }
                if (arg0 !== field_4569) {
                    field_4555.gl.useProgram(arg0.method_477());
                    arg0.method_487();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_4555.method_501();
                    field_4555.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_4569 !== undefined) {
                    field_4570 = Math.max(field_4570, field_4569.method_491());
                }
                field_4555.gl.useProgram(arg0.method_477());
                arg0.method_487();
            }
            arg0.method_480();
            field_4567 = arg0.getID();
            field_4568 = arg0.method_476();
            field_4569 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_485();
        }
    }
});

// 789 obf: bootstrap.bff._nso
ShaderManager.method_508 = (): void => {
    field_4567 = undefined;
    field_4568 = undefined;
    field_4569 = undefined;
};

// 789 obf: bootstrap.bff._nsp
ShaderManager.method_509 = (): void => {
    field_4556.clear();
    ShaderManager.method_508();
};

// 789 obf: bootstrap.bff.x
const method_4151 = (): void => {
    if (!deferred) {
        pendingSince = undefined;
    }
    deferred = false;
    compileMs = 0;
    ShaderManager.method_508();
};
// 789 obf: bootstrap.bff._it
ShaderManager.mainDraw = method_4151;

// 789 obf: bootstrap.bff._rm
ShaderManager.method_142 = (): void => {};

// 789 mapped synthetic member
ShaderManager.showShaderProgress = (): boolean => {
    return deferred && pendingSince !== undefined && performance.now() - pendingSince >= progressDelayMs;
};
