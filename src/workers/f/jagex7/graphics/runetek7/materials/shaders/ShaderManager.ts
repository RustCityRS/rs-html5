import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 831 obf: f.esi.y
let method_7104: () => ShaderHistory;
// 831 obf: f.esi.b
let method_7105: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 831 obf: f.esi.u
let method_7106: () => void;
// 831 obf: f.esi.l
let method_7107: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 831 obf: f.esi.t
const field_9525 = false;
// 831 obf: f.esi.o
let field_9526: {
    // 831 obf: f._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 831 obf: f.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 831 obf: f._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 831 obf: f.esi.i
const field_9527 = new ShaderCache();
// 831 obf: f.esi.j
const field_9528 = false;
// 831 obf: f.esi.h
let field_9529 = 0;
// 831 obf: f.esi.c
const field_9530 = 250;
// 831 obf: f.esi.k
const field_9531 = new EffectList();
// 831 obf: f.esi.x
let field_9532 = true;

// 831 obf: f.esi.E
const field_9533 = 2592e5;
// 831 obf: f.esi.d
let field_9534 = 500;

// 831 obf: f.esi.g
let field_9535: string;
// 831 obf: f.esi.m
let field_9536: ShaderHistory | undefined = undefined;
// 831 obf: f.esi.D
let field_9537 = 0;
// 831 obf: f.esi.n
let field_9538: number | undefined = undefined;
// 831 obf: f.esi.e
const field_9539 = '0.3';
// 831 obf: f.esi.v
let field_9540: number | undefined = undefined;
// 831 obf: f.esi.C
let field_9541: unknown = undefined;
// 831 obf: f.esi.a
let field_9542: GLProgram | undefined = undefined;
// 831 obf: f.esi.q
let field_9543 = -1;

// 831 obf: f.esi.r
// 831 obf: f.esi
export class ShaderManager {
    private constructor() {}

    // 831 obf: f.esi._ejd
    static method_6529(arg0: boolean): void {
        field_9532 = arg0;
    }

    // 831 obf: f.esi._ejf
    static method_6530(arg0: number): void {
        field_9534 = arg0;
    }

    // 831 obf: f.esi._bg
    static init(arg0: {
        // 831 obf: f._bi
        field_8768: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 831 obf: f._taf
        field_8907: unknown;
        // 831 obf: f._tah
        field_8908: {
            getSize: () => number;
            method_6527: (arg0: number) => void;
            method_6526: (arg0: unknown) => void;
            getRecents: () => { field_8906: { id: unknown }; field_8743: unknown; field_8856: unknown }[];
        };
        // 831 obf: f._taj
        field_8909: unknown[];
    }): void {
        field_9526 = arg0.field_8768;
        method_7106();
        if (arg0.field_8907) {
            method_7105(arg0.field_8908 as ShaderHistory, arg0.field_8909);
        }
    }

    // 831 obf: f.esi._jl
    static resetPool(): void {
        if (field_9526 !== undefined) {
            const var1 = method_7104();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_6528();
            localStorage[var2 + 'usedShadersVersion'] = field_9539;
        }
    }

    // 831 obf: f.esi._ejg
    static method_6531(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_9527.method_6525();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_6494: () => number }).method_6494();
                if (var5 > Date.now() - field_9533) {
                    var1.method_6524(
                        ShaderType.method_6522((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 831 obf: f.esi._ejh
    static method_6532(): boolean {
        return field_9538 !== undefined;
    }

    // 831 obf: f.esi._eji
    static method_6533(): number {
        return Math.floor((field_9537 * 100) / field_9536!.getSize());
    }

    // 831 obf: f.esi._ejj
    static method_6534(): boolean {
        return field_9529 > Date.now() - field_9530;
    }

    // 831 obf: f.esi._ejk
    static method_6535: () => void;

    // 831 obf: f.esi._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 831 obf: f.esi._ejq
    static bindShader: (
        arg0: {
            method_6501: () => number;
            method_6489: () => unknown;
            method_6499: () => void;
            method_6492: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_6497: () => void;
        },
        arg1: boolean
    ) => void;

    // 831 obf: f.esi._ejs
    static method_6536: () => void;

    // 831 obf: f.esi._eju
    static method_6537: () => void;

    // 831 obf: f.esi._bfd
    static mainDraw: () => void;

    // 831 obf: f.esi._bfc
    static mainLogic: () => void;
}

// 831 obf: f.esi.y
method_7104 = ShaderManager.method_6531;

// 831 obf: f.esi.b
method_7105 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_9535 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_9535 !== undefined && var2 === field_9539) {
        field_9536 = new ShaderHistory(field_9535);
        if (field_9536.getSize() < 1) {
            field_9536 = arg0;
        }
    } else {
        field_9536 = arg0;
    }
    if (field_9536 === undefined) {
        return;
    }
    field_9536.method_6527(Date.now() - field_9533);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_9536.method_6526(arg1[var3]);
        }
    }
    method_7108();
};

// 831 obf: f.esi.z
const method_7108 = () => {
    const var1 = Date.now();
    const var2 = field_9536!.getRecents();
    while (field_9537 < var2.length) {
        if (!field_9532) {
            field_9538 = setTimeout(method_7108, 1e3);
            return;
        }
        const var3 = var2[field_9537++];
        if (field_9527.getShader((var3.field_8906 as { id: number }).id, var3.field_8743) === undefined) {
            const var4 = method_7107((var3.field_8906 as { id: number }).id, var3.field_8743, true);
            if (var3.field_8856 !== undefined) {
                var4.method_6493(var3.field_8856);
            }
        }
        if (Date.now() - var1 >= field_9534) {
            field_9538 = setTimeout(method_7108, 1e3);
            return;
        }
    }
    field_9538 = undefined;
    field_9536 = undefined;
};

// 831 obf: f.esi.u
method_7106 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_7107 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_7107)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 831 obf: f.esi._ejk
ShaderManager.method_6535 = method_7106;

// 831 obf: f.esi.l
method_7107 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_6522(arg0);
    if (var2 === undefined) {
        throw new Error('2433 ' + arg0);
    }
    if (field_9529 > Date.now() - field_9530 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_9527.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_9527.getShader>) & typeof field_9527.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3 = Date.now();
            var1 = new GLProgram({
                field_8852: arg0,
                field_8768: field_9526,
                field_8853: (
                    var2 as typeof var2 & {
                        field_8853: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6441: () => unknown;
                        };
                    }
                ).field_8853,
                field_8854: (
                    var2 as typeof var2 & {
                        field_8854: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6441: () => unknown;
                        };
                    }
                ).field_8854,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_9529 = Date.now();
            (field_9527.method_6524 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_9527.method_6524)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4 = Date.now();
        var1 = new GLProgram({
            field_8852: arg0,
            field_8768: field_9526,
            field_8853: (
                var2 as typeof var2 & {
                    field_8853: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6441: () => unknown;
                    };
                }
            ).field_8853,
            field_8854: (
                var2 as typeof var2 & {
                    field_8854: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6441: () => unknown;
                    };
                }
            ).field_8854,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_9529 = Date.now();
        field_9527.method_6524(arg0, arg1, var1);
        return var1;
    }
};

// 831 obf: f.esi.s
const method_7109 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_9531;
    }
    if (arg0 !== field_9540 || (arg1.method_6453 as ((arg0: typeof field_9541) => boolean) & typeof arg1.method_6453)(field_9541) === false) {
        let var1 = field_9527.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_7107(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_9542!;
    }
};
// 831 obf: f.esi._ejp
ShaderManager.getShader = method_7109;

// 831 obf: f.esi._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_9542 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_9543 !== -1) {
                    var1 = field_9543;
                } else if (field_9542 !== undefined) {
                    var1 = field_9542.method_6501();
                }

                const var2 = arg0.method_6501();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_9526.incrementDisabledVAttAttrCount();
                    field_9526.gl.disableVertexAttribArray(var3);
                }
                if (field_9543 !== -1) {
                    var1 = -1;
                    field_9543 = -1;
                }
                if (arg0 !== field_9542) {
                    field_9526.gl.useProgram(arg0.method_6489());
                    arg0.method_6499();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_9526.incrementEnabledVAttAttrCount();
                    field_9526.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_9542 !== undefined) {
                    field_9543 = Math.max(field_9543, field_9542.method_6501());
                }
                field_9526.gl.useProgram(arg0.method_6489());
                arg0.method_6499();
            }
            arg0.method_6492();
            field_9540 = arg0.getID();
            field_9541 = arg0.getEffectList();
            field_9542 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_6497();
        }
    }
});

// 831 obf: f.esi._ejs
ShaderManager.method_6536 = (): void => {
    field_9540 = undefined;
    field_9541 = undefined;
    field_9542 = undefined;
};

// 831 obf: f.esi._eju
ShaderManager.method_6537 = (): void => {
    field_9527.clear();
    ShaderManager.method_6536();
};

// 831 obf: f.esi.A
const method_7110 = (): void => {
    ShaderManager.method_6536();
};
// 831 obf: f.esi._bfd
ShaderManager.mainDraw = method_7110;

// 831 obf: f.esi.B
const method_7111 = (): void => {};
// 831 obf: f.esi._bfc
ShaderManager.mainLogic = method_7111;
