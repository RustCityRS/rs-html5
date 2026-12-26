import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 780 obf: e.eig.y
let method_5902: () => ShaderHistory;
// 780 obf: e.eig.b
let method_5903: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 780 obf: e.eig.u
let method_5904: () => void;
// 780 obf: e.eig.l
let method_5905: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 780 obf: e.eig.t
const field_7557 = false;
// 780 obf: e.eig.o
let field_7558: {
    // 780 obf: e._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 780 obf: e.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 780 obf: e._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 780 obf: e.eig.i
const field_7559 = new ShaderCache();
// 780 obf: e.eig.j
const field_7560 = false;
// 780 obf: e.eig.h
let field_7561 = 0;
// 780 obf: e.eig.c
const field_7562 = 250;
// 780 obf: e.eig.k
const field_7563 = new EffectList();
// 780 obf: e.eig.x
let field_7564 = true;

// 780 obf: e.eig.E
const field_7565 = 2592e5;
// 780 obf: e.eig.d
let field_7566 = 500;

// 780 obf: e.eig.g
let field_7567: string;
// 780 obf: e.eig.m
let field_7568: ShaderHistory | undefined = undefined;
// 780 obf: e.eig.D
let field_7569 = 0;
// 780 obf: e.eig.n
let field_7570: number | undefined = undefined;
// 780 obf: e.eig.e
const field_7571 = '0.3';
// 780 obf: e.eig.v
let field_7572: number | undefined = undefined;
// 780 obf: e.eig.C
let field_7573: unknown = undefined;
// 780 obf: e.eig.a
let field_7574: GLProgram | undefined = undefined;
// 780 obf: e.eig.q
let field_7575 = -1;

// 780 obf: e.eig.r
// 780 obf: e.eig
export class ShaderManager {
    private constructor() {}

    // 780 obf: e.eig._ejd
    static method_5238(arg0: boolean): void {
        field_7564 = arg0;
    }

    // 780 obf: e.eig._ejf
    static method_5239(arg0: number): void {
        field_7566 = arg0;
    }

    // 780 obf: e.eig._bg
    static init(arg0: {
        // 780 obf: e._bi
        field_7040: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 780 obf: e._taf
        field_7047: unknown;
        // 780 obf: e._tah
        field_7048: {
            getSize: () => number;
            method_5220: (arg0: number) => void;
            method_5219: (arg0: unknown) => void;
            getRecents: () => { field_7036: { id: unknown }; field_7037: unknown; field_7038: unknown }[];
        };
        // 780 obf: e._taj
        field_7049: unknown[];
    }): void {
        field_7558 = arg0.field_7040;
        method_5904();
        if (arg0.field_7047) {
            method_5903(arg0.field_7048 as ShaderHistory, arg0.field_7049);
        }
    }

    // 780 obf: e.eig._jl
    static resetPool(): void {
        if (field_7558 !== undefined) {
            const var1 = method_5902();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_5221();
            localStorage[var2 + 'usedShadersVersion'] = field_7571;
        }
    }

    // 780 obf: e.eig._ejg
    static method_5240(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_7559.method_5218();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_5229: () => unknown }).method_5229();
                if ((var5 as number) > Date.now() - field_7565) {
                    (var1.method_5217 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_5217)(
                        ShaderType.method_5216((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 780 obf: e.eig._ejh
    static method_5241(): boolean {
        return field_7570 !== undefined;
    }

    // 780 obf: e.eig._eji
    static method_5242(): number {
        return Math.floor((field_7569 * 100) / field_7568!.getSize());
    }

    // 780 obf: e.eig._ejj
    static method_5243(): boolean {
        return field_7561 > Date.now() - field_7562;
    }

    // 780 obf: e.eig._ejk
    static method_5244: () => void;

    // 780 obf: e.eig._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 780 obf: e.eig._ejq
    static bindShader: (
        arg0: {
            method_5236: () => number;
            method_5224: () => unknown;
            method_5234: () => void;
            method_5227: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_5232: () => void;
        },
        arg1: boolean
    ) => void;

    // 780 obf: e.eig._ejs
    static method_5245: () => void;

    // 780 obf: e.eig._eju
    static method_5246: () => void;

    // 780 obf: e.eig._bfd
    static mainDraw: () => void;

    // 780 obf: e.eig._bfc
    static mainLogic: () => void;
}

// 780 obf: e.eig.y
method_5902 = ShaderManager.method_5240;

// 780 obf: e.eig.b
method_5903 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_7567 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_7567 !== undefined && var2 === field_7571) {
        field_7568 = new ShaderHistory(field_7567);
        if (field_7568.getSize() < 1) {
            field_7568 = arg0;
        }
    } else {
        field_7568 = arg0;
    }
    if (field_7568 === undefined) {
        return;
    }
    field_7568.method_5220(Date.now() - field_7565);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_7568.method_5219(arg1[var3]);
        }
    }
    method_5906();
};

// 780 obf: e.eig.z
const method_5906 = () => {
    const var1 = Date.now();
    const var2 = field_7568!.getRecents();
    while (field_7569 < var2.length) {
        if (!field_7564) {
            field_7570 = setTimeout(method_5906, 1e3);
            return;
        }
        const var3 = var2[field_7569++];
        if (field_7559.getShader((var3.field_7036 as { id: number }).id, var3.field_7037) === undefined) {
            const var4 = method_5905((var3.field_7036 as { id: number }).id, var3.field_7037, true);
            if (var3.field_7038 !== undefined) {
                var4.method_5228(var3.field_7038);
            }
        }
        if (Date.now() - var1 >= field_7566) {
            field_7570 = setTimeout(method_5906, 1e3);
            return;
        }
    }
    field_7570 = undefined;
    field_7568 = undefined;
};

// 780 obf: e.eig.u
method_5904 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_5905 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_5905)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 780 obf: e.eig._ejk
ShaderManager.method_5244 = method_5904;

// 780 obf: e.eig.l
method_5905 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_5216(arg0);
    if (var2 === undefined) {
        throw new Error('1709 ' + arg0);
    }
    if (field_7561 > Date.now() - field_7562 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_7559.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_7559.getShader>) & typeof field_7559.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3: number = Date.now();
            var1 = new GLProgram({
                field_7039: arg0,
                field_7040: field_7558,
                field_7015: (
                    var2 as typeof var2 & {
                        field_7015: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5204: () => unknown;
                        };
                    }
                ).field_7015,
                field_7016: (
                    var2 as typeof var2 & {
                        field_7016: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5204: () => unknown;
                        };
                    }
                ).field_7016,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_7561 = Date.now();
            (field_7559.method_5217 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_7559.method_5217)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4: number = Date.now();
        var1 = new GLProgram({
            field_7039: arg0,
            field_7040: field_7558,
            field_7015: (
                var2 as typeof var2 & {
                    field_7015: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5204: () => unknown;
                    };
                }
            ).field_7015,
            field_7016: (
                var2 as typeof var2 & {
                    field_7016: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5204: () => unknown;
                    };
                }
            ).field_7016,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_7561 = Date.now();
        field_7559.method_5217(arg0, arg1, var1);
        return var1;
    }
};

// 780 obf: e.eig.s
const method_5907 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_7563;
    }
    if (arg0 !== field_7572 || (arg1.method_5207 as ((arg0: typeof field_7573) => boolean) & typeof arg1.method_5207)(field_7573) === false) {
        let var1 = field_7559.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_5905(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_7574!;
    }
};
// 780 obf: e.eig._ejp
ShaderManager.getShader = method_5907;

// 780 obf: e.eig._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_7574 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_7575 !== -1) {
                    var1 = field_7575;
                } else if (field_7574 !== undefined) {
                    var1 = field_7574.method_5236();
                }

                const var2 = arg0.method_5236();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_7558.incrementDisabledVAttAttrCount();
                    field_7558.gl.disableVertexAttribArray(var3);
                }
                if (field_7575 !== -1) {
                    var1 = -1;
                    field_7575 = -1;
                }
                if (arg0 !== field_7574) {
                    field_7558.gl.useProgram(arg0.method_5224());
                    arg0.method_5234();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_7558.incrementEnabledVAttAttrCount();
                    field_7558.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_7574 !== undefined) {
                    field_7575 = Math.max(field_7575, field_7574.method_5236());
                }
                field_7558.gl.useProgram(arg0.method_5224());
                arg0.method_5234();
            }
            arg0.method_5227();
            field_7572 = arg0.getID();
            field_7573 = arg0.getEffectList();
            field_7574 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_5232();
        }
    }
});

// 780 obf: e.eig._ejs
ShaderManager.method_5245 = (): void => {
    field_7572 = undefined;
    field_7573 = undefined;
    field_7574 = undefined;
};

// 780 obf: e.eig._eju
ShaderManager.method_5246 = (): void => {
    field_7559.clear();
    ShaderManager.method_5245();
};

// 780 obf: e.eig.A
const method_5908 = (): void => {
    ShaderManager.method_5245();
};
// 780 obf: e.eig._bfd
ShaderManager.mainDraw = method_5908;

// 780 obf: e.eig.B
const method_5909 = (): void => {};
// 780 obf: e.eig._bfc
ShaderManager.mainLogic = method_5909;
