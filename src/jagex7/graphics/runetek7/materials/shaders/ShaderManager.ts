import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 780 obf: bootstrap.bix.s
let method_4163: () => ShaderHistory;
// 780 obf: bootstrap.bix.u
let method_4164: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 780 obf: bootstrap.bix.o
let method_4165: () => void;
// 780 obf: bootstrap.bix.p
let method_4166: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// Candidate method: _jkr = resetPool

// 780 obf: bootstrap.bix.y
const field_4582 = false;
// 780 obf: bootstrap.bix.t
let field_4583: {
    // 780 obf: bootstrap._lwa
    method_557: () => void;
    // 780 obf: bootstrap.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 780 obf: bootstrap._lvy
    method_558: () => void;
};
// 780 obf: bootstrap.bix.j
const field_4584 = new ShaderCache();
// 780 obf: bootstrap.bix.k
const field_4585 = false;
// 780 mapped synthetic binding
const compileBudgetMs = 2;
// 780 mapped synthetic binding
const progressDelayMs = 250;
// 780 mapped synthetic binding
let compileMs = 0;
// 780 mapped synthetic binding
let deferred = false;
// 780 mapped synthetic binding
let pendingSince: number | undefined;
// 780 obf: bootstrap.bix.n
const field_4586 = new EffectList();
// 780 obf: bootstrap.bix.A
let field_4587 = true;

// 780 obf: bootstrap.bix.E
const field_4588 = 2592e5;
// 780 obf: bootstrap.bix.e
let field_4589 = 500;

// 780 obf: bootstrap.bix.g
let field_4590: string;
// 780 obf: bootstrap.bix.q
let field_4591: ShaderHistory | undefined = undefined;
// 780 obf: bootstrap.bix.D
let field_4592 = 0;
// 780 obf: bootstrap.bix.r
let field_4593: number | undefined = undefined;
// 780 obf: bootstrap.bix.f
const field_4594 = '0.3';
// 780 obf: bootstrap.bix.z
let field_4595: number | undefined = undefined;
// 780 obf: bootstrap.bix.C
let field_4596: unknown = undefined;
// 780 obf: bootstrap.bix.c
let field_4597: GLProgram | undefined = undefined;
// 780 obf: bootstrap.bix.v
let field_4598 = -1;

// 780 obf: bootstrap.bix.x
// 780 obf: bootstrap.bix
export class ShaderManager {
    private constructor() {}

    // 780 obf: bootstrap.bix._nlb
    static method_559(arg0: boolean): void {
        field_4587 = arg0;
    }

    // 780 obf: bootstrap.bix._nlc
    static method_560(arg0: number): void {
        field_4589 = arg0;
    }

    // 780 obf: bootstrap.bix._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            method_557: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            method_558: () => void;
        };
        // 780 obf: bootstrap._cpp
        field_817: boolean;
        // 780 obf: bootstrap._cpq
        field_818: {
            getSize: () => number;
            method_552: (arg0: number) => void;
            method_551: (arg0: unknown) => void;
            getRecents: () => { field_792: { id: unknown }; field_793: unknown; field_272: unknown }[];
        };
        // 780 obf: bootstrap._cps
        field_819: unknown[];
    }): void {
        field_4583 = arg0.field_266;
        method_4165();
        if (arg0.field_817) {
            method_4164(arg0.field_818 as ShaderHistory, arg0.field_819);
        }
    }

    // 780 obf: bootstrap.bix._jkr
    static method_258(): void {
        if (field_4583 !== undefined) {
            const var1 = method_4163();
            const var2 = LocalStoragePath.method_441();
            localStorage[var2 + 'usedShaders'] = var1.method_553();
            localStorage[var2 + 'usedShadersVersion'] = field_4594;
        }
    }

    // 780 obf: bootstrap.bix._nld
    static method_561(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_4584.method_556();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_143: () => unknown }).method_143();
                if ((var5 as number) > Date.now() - field_4588) {
                    (var1.method_550 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_550)(
                        ShaderType.method_549((var4 as { getID: () => number }).getID()),
                        (var4 as { method_137: () => EffectList }).method_137(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 780 obf: bootstrap.bix._nle
    static isPreloadingShaders(): boolean {
        return field_4593 !== undefined;
    }

    // 780 obf: bootstrap.bix._nlg
    static method_562(): number {
        const count = field_4591?.getSize() ?? 0;
        return count ? Math.floor((field_4592 * 100) / count) : 100;
    }

    // 780 obf: bootstrap.bix._nlh
    static isShaderDeferred(): boolean {
        return deferred;
    }

    // 780 obf: bootstrap.bix._nlj
    static method_563: () => void;

    // 780 obf: bootstrap.bix._nll
    static method_555: (arg0: number, arg1?: EffectList) => GLProgram;

    // 780 obf: bootstrap.bix._nln
    static method_564: (
        arg0: {
            method_152: () => number;
            method_138: () => unknown;
            method_148: () => void;
            method_141: () => void;
            getID: () => number;
            method_137: () => unknown;
            method_146: () => void;
        },
        arg1: boolean
    ) => void;

    // 780 obf: bootstrap.bix._nlo
    static method_565: () => void;

    // 780 obf: bootstrap.bix._nlp
    static method_566: () => void;

    // 780 obf: bootstrap.bix._ij
    static mainDraw: () => void;

    // 780 obf: bootstrap.bix._rn
    static method_567: () => void;

    // 780 mapped synthetic member
    static showShaderProgress: () => boolean;
}

// 780 obf: bootstrap.bix.s
method_4163 = ShaderManager.method_561;

// 780 obf: bootstrap.bix.u
method_4164 = (arg0, arg1?: unknown[]) => {
    if (field_4593 !== undefined) {
        clearTimeout(field_4593);
        field_4593 = undefined;
    }
    field_4592 = 0;
    const var1 = LocalStoragePath.method_441();
    field_4590 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_4590 !== undefined && var2 === field_4594) {
        field_4591 = new ShaderHistory(field_4590);
        if (field_4591.getSize() < 1) {
            field_4591 = arg0;
        }
    } else {
        field_4591 = arg0;
    }
    if (field_4591 === undefined) {
        return;
    }
    field_4591.method_552(Date.now() - field_4588);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_4591.method_551(arg1[var3]);
        }
    }
    method_4167();
};

// 780 obf: bootstrap.bix.B
const method_4167 = () => {
    const var1 = Date.now();
    const var2 = field_4591!.getRecents();
    while (field_4592 < var2.length) {
        if (!field_4587) {
            field_4593 = setTimeout(method_4167, 1e3);
            return;
        }
        const var3 = var2[field_4592++];
        if (var3.field_792 && field_4584.method_555((var3.field_792 as { id: number }).id, var3.field_793) === undefined) {
            const var4 = method_4166((var3.field_792 as { id: number }).id, var3.field_793, true);
            if (var3.field_272 !== undefined) {
                var4.method_142(var3.field_272);
            }
        }
        if (Date.now() - var1 >= field_4589) {
            field_4593 = setTimeout(method_4167, 1e3);
            return;
        }
    }
    field_4593 = undefined;
    field_4591 = undefined;
};

// 780 obf: bootstrap.bix.o
method_4165 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { field_770: unknown }).field_770;
        if (var4 !== undefined) {
            (method_4166 as ((arg0: number, arg1: typeof var4, arg2: boolean) => {} | null) & typeof method_4166)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 780 obf: bootstrap.bix._nlj
ShaderManager.method_563 = method_4165;

// 780 obf: bootstrap.bix.p
method_4166 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    const var1 = ShaderType.method_549(arg0);
    if (var1 === undefined) {
        throw new Error('1251 ' + arg0);
    }
    if (!arg2 && (var1 as typeof var1 & { field_770: unknown }).field_770 !== undefined && compileMs >= compileBudgetMs) {
        deferred = true;
        pendingSince ??= performance.now();
        arg1 = (var1 as typeof var1 & { field_770: EffectList }).field_770;
        const fallback = field_4584.method_555(arg0, arg1);
        if (fallback !== undefined) {
            return fallback;
        }
    }
    const startedAt = performance.now();
    const program = new GLProgram({
        field_265: arg0,
        field_266: field_4583,
        field_267: (
            var1 as typeof var1 & {
                field_267: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_135: () => unknown;
                };
            }
        ).field_267,
        field_268: (
            var1 as typeof var1 & {
                field_268: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_135: () => unknown;
                };
            }
        ).field_268,
        field_269: (arg1.method_257 as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.method_257)(undefined, true)
    });
    compileMs += performance.now() - startedAt;
    field_4584.method_550(arg0, arg1, program);
    return program;
};

// 780 obf: bootstrap.bix.m
const method_4168 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_4586;
    }
    if (arg0 !== field_4595 || (arg1.method_254 as ((arg0: typeof field_4596) => boolean) & typeof arg1.method_254)(field_4596) === false) {
        let var1 = field_4584.method_555(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_4166(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_4597!;
    }
};
// 780 obf: bootstrap.bix._nll
ShaderManager.method_555 = method_4168;

// 780 obf: bootstrap.bix._nln
Object.defineProperty(ShaderManager, 'method_564', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_4597 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_4598 !== -1) {
                    var1 = field_4598;
                } else if (field_4597 !== undefined) {
                    var1 = field_4597.method_152();
                }

                const var2 = arg0.method_152();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_4583.method_557();
                    field_4583.gl.disableVertexAttribArray(var3);
                }
                if (field_4598 !== -1) {
                    var1 = -1;
                    field_4598 = -1;
                }
                if (arg0 !== field_4597) {
                    field_4583.gl.useProgram(arg0.method_138());
                    arg0.method_148();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_4583.method_558();
                    field_4583.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_4597 !== undefined) {
                    field_4598 = Math.max(field_4598, field_4597.method_152());
                }
                field_4583.gl.useProgram(arg0.method_138());
                arg0.method_148();
            }
            arg0.method_141();
            field_4595 = arg0.getID();
            field_4596 = arg0.method_137();
            field_4597 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_146();
        }
    }
});

// 780 obf: bootstrap.bix._nlo
ShaderManager.method_565 = (): void => {
    field_4595 = undefined;
    field_4596 = undefined;
    field_4597 = undefined;
};

// 780 obf: bootstrap.bix._nlp
ShaderManager.method_566 = (): void => {
    field_4584.clear();
    ShaderManager.method_565();
};

// 780 obf: bootstrap.bix.b
const method_4169 = (): void => {
    if (!deferred) {
        pendingSince = undefined;
    }
    deferred = false;
    compileMs = 0;
    ShaderManager.method_565();
};
// 780 obf: bootstrap.bix._ij
ShaderManager.mainDraw = method_4169;

// 780 obf: bootstrap.bix._rn
ShaderManager.method_567 = (): void => {};

// 780 mapped synthetic member
ShaderManager.showShaderProgress = (): boolean => {
    return deferred && pendingSince !== undefined && performance.now() - pendingSince >= progressDelayMs;
};
