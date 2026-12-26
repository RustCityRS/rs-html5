import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 783 obf: bootstrap.ki.B
let method_4176: () => ShaderHistory;
// 783 obf: bootstrap.ki.u
let method_4177: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 783 obf: bootstrap.ki.x
let method_4178: () => void;
// 783 obf: bootstrap.ki.j
let method_4179: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// Candidate method: _jkx = resetPool

// 783 obf: bootstrap.ki.t
const field_4532 = false;
// 783 obf: bootstrap.ki.s
let field_4533: {
    // 783 obf: bootstrap._lvi
    method_688: () => void;
    // 783 obf: bootstrap.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 783 obf: bootstrap._lvg
    method_689: () => void;
};
// 783 obf: bootstrap.ki.g
const field_4534 = new ShaderCache();
// 783 obf: bootstrap.ki.h
const field_4535 = false;
// 783 mapped synthetic binding
const compileBudgetMs = 2;
// 783 mapped synthetic binding
const progressDelayMs = 250;
// 783 mapped synthetic binding
let compileMs = 0;
// 783 mapped synthetic binding
let deferred = false;
// 783 mapped synthetic binding
let pendingSince: number | undefined;
// 783 obf: bootstrap.ki.i
const field_4536 = new EffectList();
// 783 obf: bootstrap.ki.y
let field_4537 = true;

// 783 obf: bootstrap.ki.F
const field_4538 = 2592e5;
// 783 obf: bootstrap.ki.c
let field_4539 = 500;

// 783 obf: bootstrap.ki.e
let field_4540: string;
// 783 obf: bootstrap.ki.k
let field_4541: ShaderHistory | undefined = undefined;
// 783 obf: bootstrap.ki.E
let field_4542 = 0;
// 783 obf: bootstrap.ki.m
let field_4543: number | undefined = undefined;
// 783 obf: bootstrap.ki.d
const field_4544 = '0.3';
// 783 obf: bootstrap.ki.v
let field_4545: number | undefined = undefined;
// 783 obf: bootstrap.ki.D
let field_4546: unknown = undefined;
// 783 obf: bootstrap.ki.a
let field_4547: GLProgram | undefined = undefined;
// 783 obf: bootstrap.ki.q
let field_4548 = -1;

// 783 obf: bootstrap.ki.r
// 783 obf: bootstrap.ki
export class ShaderManager {
    private constructor() {}

    // 783 obf: bootstrap.ki._nkq
    static method_690(arg0: boolean): void {
        field_4537 = arg0;
    }

    // 783 obf: bootstrap.ki._nks
    static method_691(arg0: number): void {
        field_4539 = arg0;
    }

    // 783 obf: bootstrap.ki._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            method_688: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            method_689: () => void;
        };
        // 783 obf: bootstrap._cpi
        field_913: boolean;
        // 783 obf: bootstrap._cpk
        field_914: {
            getSize: () => number;
            method_686: (arg0: number) => void;
            method_685: (arg0: unknown) => void;
            getRecents: () => { field_911: { id: unknown }; field_912: unknown; field_834: unknown }[];
        };
        // 783 obf: bootstrap._cpl
        field_915: unknown[];
    }): void {
        field_4533 = arg0.field_159;
        method_4178();
        if (arg0.field_913) {
            method_4177(arg0.field_914 as ShaderHistory, arg0.field_915);
        }
    }

    // 783 obf: bootstrap.ki._jkx
    static method_329(): void {
        if (field_4533 !== undefined) {
            const var1 = method_4176();
            const var2 = LocalStoragePath.method_340();
            localStorage[var2 + 'usedShaders'] = var1.method_687();
            localStorage[var2 + 'usedShadersVersion'] = field_4544;
        }
    }

    // 783 obf: bootstrap.ki._nku
    static method_692(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_4534.method_684();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_652: () => unknown }).method_652();
                if ((var5 as number) > Date.now() - field_4538) {
                    (var1.method_683 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_683)(
                        ShaderType.method_680((var4 as { getID: () => number }).getID()),
                        (var4 as { method_646: () => EffectList }).method_646(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 783 obf: bootstrap.ki._nkv
    static isPreloadingShaders(): boolean {
        return field_4543 !== undefined;
    }

    // 783 obf: bootstrap.ki._nkw
    static method_693(): number {
        const count = field_4541?.getSize() ?? 0;
        return count ? Math.floor((field_4542 * 100) / count) : 100;
    }

    // 783 obf: bootstrap.ki._nkx
    static isShaderDeferred(): boolean {
        return deferred;
    }

    // 783 obf: bootstrap.ki._nky
    static method_694: () => void;

    // 783 obf: bootstrap.ki._nlb
    static method_682: (arg0: number, arg1?: EffectList) => GLProgram;

    // 783 obf: bootstrap.ki._nld
    static method_695: (
        arg0: {
            method_661: () => number;
            method_647: () => unknown;
            method_657: () => void;
            method_650: () => void;
            getID: () => number;
            method_646: () => unknown;
            method_655: () => void;
        },
        arg1: boolean
    ) => void;

    // 783 obf: bootstrap.ki._nlf
    static method_696: () => void;

    // 783 obf: bootstrap.ki._nlg
    static method_697: () => void;

    // 783 obf: bootstrap.ki._io
    static mainDraw: () => void;

    // 783 obf: bootstrap.ki._rq
    static method_698: () => void;

    // 783 mapped synthetic member
    static showShaderProgress: () => boolean;
}

// 783 obf: bootstrap.ki.B
method_4176 = ShaderManager.method_692;

// 783 obf: bootstrap.ki.u
method_4177 = (arg0, arg1?: unknown[]) => {
    if (field_4543 !== undefined) {
        clearTimeout(field_4543);
        field_4543 = undefined;
    }
    field_4542 = 0;
    const var1 = LocalStoragePath.method_340();
    field_4540 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_4540 !== undefined && var2 === field_4544) {
        field_4541 = new ShaderHistory(field_4540);
        if (field_4541.getSize() < 1) {
            field_4541 = arg0;
        }
    } else {
        field_4541 = arg0;
    }
    if (field_4541 === undefined) {
        return;
    }
    field_4541.method_686(Date.now() - field_4538);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_4541.method_685(arg1[var3]);
        }
    }
    method_4180();
};

// 783 obf: bootstrap.ki.A
const method_4180 = () => {
    const var1 = Date.now();
    const var2 = field_4541!.getRecents();
    while (field_4542 < var2.length) {
        if (!field_4537) {
            field_4543 = setTimeout(method_4180, 1e3);
            return;
        }
        const var3 = var2[field_4542++];
        if (var3.field_911 && field_4534.method_682((var3.field_911 as { id: number }).id, var3.field_912) === undefined) {
            const var4 = method_4179((var3.field_911 as { id: number }).id, var3.field_912, true);
            if (var3.field_834 !== undefined) {
                var4.method_651(var3.field_834);
            }
        }
        if (Date.now() - var1 >= field_4539) {
            field_4543 = setTimeout(method_4180, 1e3);
            return;
        }
    }
    field_4543 = undefined;
    field_4541 = undefined;
};

// 783 obf: bootstrap.ki.x
method_4178 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { field_881: unknown }).field_881;
        if (var4 !== undefined) {
            (method_4179 as ((arg0: number, arg1: typeof var4, arg2: boolean) => {} | null) & typeof method_4179)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 783 obf: bootstrap.ki._nky
ShaderManager.method_694 = method_4178;

// 783 obf: bootstrap.ki.j
method_4179 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    const var1 = ShaderType.method_680(arg0);
    if (var1 === undefined) {
        throw new Error('1535 ' + arg0);
    }
    if (!arg2 && (var1 as typeof var1 & { field_881: unknown }).field_881 !== undefined && compileMs >= compileBudgetMs) {
        deferred = true;
        pendingSince ??= performance.now();
        arg1 = (var1 as typeof var1 & { field_881: EffectList }).field_881;
        const fallback = field_4534.method_682(arg0, arg1);
        if (fallback !== undefined) {
            return fallback;
        }
    }
    const startedAt = performance.now();
    const program = new GLProgram({
        field_828: arg0,
        field_159: field_4533,
        field_829: (
            var1 as typeof var1 & {
                field_829: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_201: () => unknown;
                };
            }
        ).field_829,
        field_830: (
            var1 as typeof var1 & {
                field_830: {
                    getSource: (arg0: unknown) => unknown;
                    getShaderConstants: (arg0: unknown) => unknown[];
                    method_201: () => unknown;
                };
            }
        ).field_830,
        field_831: (arg1.method_678 as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.method_678)(undefined, true)
    });
    compileMs += performance.now() - startedAt;
    field_4534.method_683(arg0, arg1, program);
    return program;
};

// 783 obf: bootstrap.ki.o
const method_4181 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_4536;
    }
    if (arg0 !== field_4545 || (arg1.method_675 as ((arg0: typeof field_4546) => boolean) & typeof arg1.method_675)(field_4546) === false) {
        let var1 = field_4534.method_682(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_4179(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_4547!;
    }
};
// 783 obf: bootstrap.ki._nlb
ShaderManager.method_682 = method_4181;

// 783 obf: bootstrap.ki._nld
Object.defineProperty(ShaderManager, 'method_695', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_4547 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_4548 !== -1) {
                    var1 = field_4548;
                } else if (field_4547 !== undefined) {
                    var1 = field_4547.method_661();
                }

                const var2 = arg0.method_661();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_4533.method_688();
                    field_4533.gl.disableVertexAttribArray(var3);
                }
                if (field_4548 !== -1) {
                    var1 = -1;
                    field_4548 = -1;
                }
                if (arg0 !== field_4547) {
                    field_4533.gl.useProgram(arg0.method_647());
                    arg0.method_657();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_4533.method_689();
                    field_4533.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_4547 !== undefined) {
                    field_4548 = Math.max(field_4548, field_4547.method_661());
                }
                field_4533.gl.useProgram(arg0.method_647());
                arg0.method_657();
            }
            arg0.method_650();
            field_4545 = arg0.getID();
            field_4546 = arg0.method_646();
            field_4547 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_655();
        }
    }
});

// 783 obf: bootstrap.ki._nlf
ShaderManager.method_696 = (): void => {
    field_4545 = undefined;
    field_4546 = undefined;
    field_4547 = undefined;
};

// 783 obf: bootstrap.ki._nlg
ShaderManager.method_697 = (): void => {
    field_4534.clear();
    ShaderManager.method_696();
};

// 783 obf: bootstrap.ki.z
const method_4182 = (): void => {
    if (!deferred) {
        pendingSince = undefined;
    }
    deferred = false;
    compileMs = 0;
    ShaderManager.method_696();
};
// 783 obf: bootstrap.ki._io
ShaderManager.mainDraw = method_4182;

// 783 obf: bootstrap.ki._rq
ShaderManager.method_698 = (): void => {};

// 783 mapped synthetic member
ShaderManager.showShaderProgress = (): boolean => {
    return deferred && pendingSince !== undefined && performance.now() - pendingSince >= progressDelayMs;
};
