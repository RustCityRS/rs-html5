import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 854 obf: g.esi.y
let method_7112: () => ShaderHistory;
// 854 obf: g.esi.b
let method_7113: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 854 obf: g.esi.u
let method_7114: () => void;
// 854 obf: g.esi.l
let method_7115: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 854 obf: g.esi.t
const field_9461 = false;
// 854 obf: g.esi.o
let field_9462: {
    // 854 obf: g._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 854 obf: g.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 854 obf: g._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 854 obf: g.esi.i
const field_9463 = new ShaderCache();
// 854 obf: g.esi.j
const field_9464 = false;
// 854 obf: g.esi.h
let field_9465 = 0;
// 854 obf: g.esi.c
const field_9466 = 250;
// 854 obf: g.esi.k
const field_9467 = new EffectList();
// 854 obf: g.esi.x
let field_9468 = true;

// 854 obf: g.esi.E
const field_9469 = 2592e5;
// 854 obf: g.esi.d
let field_9470 = 500;

// 854 obf: g.esi.g
let field_9471: string;
// 854 obf: g.esi.m
let field_9472: ShaderHistory | undefined = undefined;
// 854 obf: g.esi.D
let field_9473 = 0;
// 854 obf: g.esi.n
let field_9474: number | undefined = undefined;
// 854 obf: g.esi.e
const field_9475 = '0.3';
// 854 obf: g.esi.v
let field_9476: number | undefined = undefined;
// 854 obf: g.esi.C
let field_9477: unknown = undefined;
// 854 obf: g.esi.a
let field_9478: GLProgram | undefined = undefined;
// 854 obf: g.esi.q
let field_9479 = -1;

// 854 obf: g.esi.r
// 854 obf: g.esi
export class ShaderManager {
    private constructor() {}

    // 854 obf: g.esi._ejd
    static method_6536(arg0: boolean): void {
        field_9468 = arg0;
    }

    // 854 obf: g.esi._ejf
    static method_6537(arg0: number): void {
        field_9470 = arg0;
    }

    // 854 obf: g.esi._bg
    static init(arg0: {
        // 854 obf: g._bi
        field_8704: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 854 obf: g._taf
        field_8843: unknown;
        // 854 obf: g._tah
        field_8844: {
            getSize: () => number;
            method_6534: (arg0: number) => void;
            method_6533: (arg0: unknown) => void;
            getRecents: () => { field_8842: { id: unknown }; field_8678: unknown; field_8792: unknown }[];
        };
        // 854 obf: g._taj
        field_8845: unknown[];
    }): void {
        field_9462 = arg0.field_8704;
        method_7114();
        if (arg0.field_8843) {
            method_7113(arg0.field_8844 as ShaderHistory, arg0.field_8845);
        }
    }

    // 854 obf: g.esi._jl
    static resetPool(): void {
        if (field_9462 !== undefined) {
            const var1 = method_7112();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_6535();
            localStorage[var2 + 'usedShadersVersion'] = field_9475;
        }
    }

    // 854 obf: g.esi._ejg
    static method_6538(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_9463.method_6532();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_6501: () => number }).method_6501();
                if (var5 > Date.now() - field_9469) {
                    var1.method_6531(
                        ShaderType.method_6529((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 854 obf: g.esi._ejh
    static method_6539(): boolean {
        return field_9474 !== undefined;
    }

    // 854 obf: g.esi._eji
    static method_6540(): number {
        return Math.floor((field_9473 * 100) / field_9472!.getSize());
    }

    // 854 obf: g.esi._ejj
    static method_6541(): boolean {
        return field_9465 > Date.now() - field_9466;
    }

    // 854 obf: g.esi._ejk
    static method_6542: () => void;

    // 854 obf: g.esi._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 854 obf: g.esi._ejq
    static bindShader: (
        arg0: {
            method_6508: () => number;
            method_6496: () => unknown;
            method_6506: () => void;
            method_6499: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_6504: () => void;
        },
        arg1: boolean
    ) => void;

    // 854 obf: g.esi._ejs
    static method_6543: () => void;

    // 854 obf: g.esi._eju
    static method_6544: () => void;

    // 854 obf: g.esi._bfd
    static mainDraw: () => void;

    // 854 obf: g.esi._bfc
    static mainLogic: () => void;
}

// 854 obf: g.esi.y
method_7112 = ShaderManager.method_6538;

// 854 obf: g.esi.b
method_7113 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_9471 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_9471 !== undefined && var2 === field_9475) {
        field_9472 = new ShaderHistory(field_9471);
        if (field_9472.getSize() < 1) {
            field_9472 = arg0;
        }
    } else {
        field_9472 = arg0;
    }
    if (field_9472 === undefined) {
        return;
    }
    field_9472.method_6534(Date.now() - field_9469);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_9472.method_6533(arg1[var3]);
        }
    }
    method_7116();
};

// 854 obf: g.esi.z
const method_7116 = () => {
    const var1 = Date.now();
    const var2 = field_9472!.getRecents();
    while (field_9473 < var2.length) {
        if (!field_9468) {
            field_9474 = setTimeout(method_7116, 1e3);
            return;
        }
        const var3 = var2[field_9473++];
        if (field_9463.getShader((var3.field_8842 as { id: number }).id, var3.field_8678) === undefined) {
            const var4 = method_7115((var3.field_8842 as { id: number }).id, var3.field_8678, true);
            if (var3.field_8792 !== undefined) {
                var4.method_6500(var3.field_8792);
            }
        }
        if (Date.now() - var1 >= field_9470) {
            field_9474 = setTimeout(method_7116, 1e3);
            return;
        }
    }
    field_9474 = undefined;
    field_9472 = undefined;
};

// 854 obf: g.esi.u
method_7114 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_7115 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_7115)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 854 obf: g.esi._ejk
ShaderManager.method_6542 = method_7114;

// 854 obf: g.esi.l
method_7115 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_6529(arg0);
    if (var2 === undefined) {
        throw new Error('2433 ' + arg0);
    }
    if (field_9465 > Date.now() - field_9466 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_9463.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_9463.getShader>) & typeof field_9463.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3 = Date.now();
            var1 = new GLProgram({
                field_8788: arg0,
                field_8704: field_9462,
                field_8789: (
                    var2 as typeof var2 & {
                        field_8789: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6448: () => unknown;
                        };
                    }
                ).field_8789,
                field_8790: (
                    var2 as typeof var2 & {
                        field_8790: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6448: () => unknown;
                        };
                    }
                ).field_8790,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_9465 = Date.now();
            (field_9463.method_6531 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_9463.method_6531)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4 = Date.now();
        var1 = new GLProgram({
            field_8788: arg0,
            field_8704: field_9462,
            field_8789: (
                var2 as typeof var2 & {
                    field_8789: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6448: () => unknown;
                    };
                }
            ).field_8789,
            field_8790: (
                var2 as typeof var2 & {
                    field_8790: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6448: () => unknown;
                    };
                }
            ).field_8790,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_9465 = Date.now();
        field_9463.method_6531(arg0, arg1, var1);
        return var1;
    }
};

// 854 obf: g.esi.s
const method_7117 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_9467;
    }
    if (arg0 !== field_9476 || (arg1.method_6460 as ((arg0: typeof field_9477) => boolean) & typeof arg1.method_6460)(field_9477) === false) {
        let var1 = field_9463.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_7115(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_9478!;
    }
};
// 854 obf: g.esi._ejp
ShaderManager.getShader = method_7117;

// 854 obf: g.esi._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_9478 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_9479 !== -1) {
                    var1 = field_9479;
                } else if (field_9478 !== undefined) {
                    var1 = field_9478.method_6508();
                }

                const var2 = arg0.method_6508();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_9462.incrementDisabledVAttAttrCount();
                    field_9462.gl.disableVertexAttribArray(var3);
                }
                if (field_9479 !== -1) {
                    var1 = -1;
                    field_9479 = -1;
                }
                if (arg0 !== field_9478) {
                    field_9462.gl.useProgram(arg0.method_6496());
                    arg0.method_6506();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_9462.incrementEnabledVAttAttrCount();
                    field_9462.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_9478 !== undefined) {
                    field_9479 = Math.max(field_9479, field_9478.method_6508());
                }
                field_9462.gl.useProgram(arg0.method_6496());
                arg0.method_6506();
            }
            arg0.method_6499();
            field_9476 = arg0.getID();
            field_9477 = arg0.getEffectList();
            field_9478 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_6504();
        }
    }
});

// 854 obf: g.esi._ejs
ShaderManager.method_6543 = (): void => {
    field_9476 = undefined;
    field_9477 = undefined;
    field_9478 = undefined;
};

// 854 obf: g.esi._eju
ShaderManager.method_6544 = (): void => {
    field_9463.clear();
    ShaderManager.method_6543();
};

// 854 obf: g.esi.A
const method_7118 = (): void => {
    ShaderManager.method_6543();
};
// 854 obf: g.esi._bfd
ShaderManager.mainDraw = method_7118;

// 854 obf: g.esi.B
const method_7119 = (): void => {};
// 854 obf: g.esi._bfc
ShaderManager.mainLogic = method_7119;
