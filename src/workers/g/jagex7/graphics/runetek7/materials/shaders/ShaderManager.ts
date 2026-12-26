import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 858 obf: g.esi.y
let method_5929: () => ShaderHistory;
// 858 obf: g.esi.b
let method_5930: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 858 obf: g.esi.u
let method_5931: () => void;
// 858 obf: g.esi.l
let method_5932: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 858 obf: g.esi.t
const field_7739 = false;
// 858 obf: g.esi.o
let field_7740: {
    // 858 obf: g._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 858 obf: g.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 858 obf: g._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 858 obf: g.esi.i
const field_7741 = new ShaderCache();
// 858 obf: g.esi.j
const field_7742 = false;
// 858 obf: g.esi.h
let field_7743 = 0;
// 858 obf: g.esi.c
const field_7744 = 250;
// 858 obf: g.esi.k
const field_7745 = new EffectList();
// 858 obf: g.esi.x
let field_7746 = true;

// 858 obf: g.esi.E
const field_7747 = 2592e5;
// 858 obf: g.esi.d
let field_7748 = 500;

// 858 obf: g.esi.g
let field_7749: string;
// 858 obf: g.esi.m
let field_7750: ShaderHistory | undefined = undefined;
// 858 obf: g.esi.D
let field_7751 = 0;
// 858 obf: g.esi.n
let field_7752: number | undefined = undefined;
// 858 obf: g.esi.e
const field_7753 = '0.3';
// 858 obf: g.esi.v
let field_7754: number | undefined = undefined;
// 858 obf: g.esi.C
let field_7755: unknown = undefined;
// 858 obf: g.esi.a
let field_7756: GLProgram | undefined = undefined;
// 858 obf: g.esi.q
let field_7757 = -1;

// 858 obf: g.esi.r
// 858 obf: g.esi
export class ShaderManager {
    private constructor() {}

    // 858 obf: g.esi._ejd
    static method_5353(arg0: boolean): void {
        field_7746 = arg0;
    }

    // 858 obf: g.esi._ejf
    static method_5354(arg0: number): void {
        field_7748 = arg0;
    }

    // 858 obf: g.esi._bg
    static init(arg0: {
        // 858 obf: g._bi
        field_6982: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 858 obf: g._taf
        field_7121: unknown;
        // 858 obf: g._tah
        field_7122: {
            getSize: () => number;
            method_5351: (arg0: number) => void;
            method_5350: (arg0: unknown) => void;
            getRecents: () => { field_7120: { id: unknown }; field_6955: unknown; field_7070: unknown }[];
        };
        // 858 obf: g._taj
        field_7123: unknown[];
    }): void {
        field_7740 = arg0.field_6982;
        method_5931();
        if (arg0.field_7121) {
            method_5930(arg0.field_7122 as ShaderHistory, arg0.field_7123);
        }
    }

    // 858 obf: g.esi._jl
    static resetPool(): void {
        if (field_7740 !== undefined) {
            const var1 = method_5929();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_5352();
            localStorage[var2 + 'usedShadersVersion'] = field_7753;
        }
    }

    // 858 obf: g.esi._ejg
    static method_5355(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_7741.method_5349();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_5318: () => number }).method_5318();
                if (var5 > Date.now() - field_7747) {
                    var1.method_5348(
                        ShaderType.method_5346((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 858 obf: g.esi._ejh
    static method_5356(): boolean {
        return field_7752 !== undefined;
    }

    // 858 obf: g.esi._eji
    static method_5357(): number {
        return Math.floor((field_7751 * 100) / field_7750!.getSize());
    }

    // 858 obf: g.esi._ejj
    static method_5358(): boolean {
        return field_7743 > Date.now() - field_7744;
    }

    // 858 obf: g.esi._ejk
    static method_5359: () => void;

    // 858 obf: g.esi._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 858 obf: g.esi._ejq
    static bindShader: (
        arg0: {
            method_5325: () => number;
            method_5313: () => unknown;
            method_5323: () => void;
            method_5316: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_5321: () => void;
        },
        arg1: boolean
    ) => void;

    // 858 obf: g.esi._ejs
    static method_5360: () => void;

    // 858 obf: g.esi._eju
    static method_5361: () => void;

    // 858 obf: g.esi._bfd
    static mainDraw: () => void;

    // 858 obf: g.esi._bfc
    static mainLogic: () => void;
}

// 858 obf: g.esi.y
method_5929 = ShaderManager.method_5355;

// 858 obf: g.esi.b
method_5930 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_7749 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_7749 !== undefined && var2 === field_7753) {
        field_7750 = new ShaderHistory(field_7749);
        if (field_7750.getSize() < 1) {
            field_7750 = arg0;
        }
    } else {
        field_7750 = arg0;
    }
    if (field_7750 === undefined) {
        return;
    }
    field_7750.method_5351(Date.now() - field_7747);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_7750.method_5350(arg1[var3]);
        }
    }
    method_5933();
};

// 858 obf: g.esi.z
const method_5933 = () => {
    const var1 = Date.now();
    const var2 = field_7750!.getRecents();
    while (field_7751 < var2.length) {
        if (!field_7746) {
            field_7752 = setTimeout(method_5933, 1e3);
            return;
        }
        const var3 = var2[field_7751++];
        if (field_7741.getShader((var3.field_7120 as { id: number }).id, var3.field_6955) === undefined) {
            const var4 = method_5932((var3.field_7120 as { id: number }).id, var3.field_6955, true);
            if (var3.field_7070 !== undefined) {
                var4.method_5317(var3.field_7070);
            }
        }
        if (Date.now() - var1 >= field_7748) {
            field_7752 = setTimeout(method_5933, 1e3);
            return;
        }
    }
    field_7752 = undefined;
    field_7750 = undefined;
};

// 858 obf: g.esi.u
method_5931 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_5932 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_5932)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 858 obf: g.esi._ejk
ShaderManager.method_5359 = method_5931;

// 858 obf: g.esi.l
method_5932 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_5346(arg0);
    if (var2 === undefined) {
        throw new Error('2433 ' + arg0);
    }
    if (field_7743 > Date.now() - field_7744 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_7741.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_7741.getShader>) & typeof field_7741.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3 = Date.now();
            var1 = new GLProgram({
                field_7066: arg0,
                field_6982: field_7740,
                field_7067: (
                    var2 as typeof var2 & {
                        field_7067: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5265: () => unknown;
                        };
                    }
                ).field_7067,
                field_7068: (
                    var2 as typeof var2 & {
                        field_7068: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5265: () => unknown;
                        };
                    }
                ).field_7068,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_7743 = Date.now();
            (field_7741.method_5348 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_7741.method_5348)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4 = Date.now();
        var1 = new GLProgram({
            field_7066: arg0,
            field_6982: field_7740,
            field_7067: (
                var2 as typeof var2 & {
                    field_7067: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5265: () => unknown;
                    };
                }
            ).field_7067,
            field_7068: (
                var2 as typeof var2 & {
                    field_7068: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5265: () => unknown;
                    };
                }
            ).field_7068,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_7743 = Date.now();
        field_7741.method_5348(arg0, arg1, var1);
        return var1;
    }
};

// 858 obf: g.esi.s
const method_5934 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_7745;
    }
    if (arg0 !== field_7754 || (arg1.method_5277 as ((arg0: typeof field_7755) => boolean) & typeof arg1.method_5277)(field_7755) === false) {
        let var1 = field_7741.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_5932(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_7756!;
    }
};
// 858 obf: g.esi._ejp
ShaderManager.getShader = method_5934;

// 858 obf: g.esi._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_7756 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_7757 !== -1) {
                    var1 = field_7757;
                } else if (field_7756 !== undefined) {
                    var1 = field_7756.method_5325();
                }

                const var2 = arg0.method_5325();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_7740.incrementDisabledVAttAttrCount();
                    field_7740.gl.disableVertexAttribArray(var3);
                }
                if (field_7757 !== -1) {
                    var1 = -1;
                    field_7757 = -1;
                }
                if (arg0 !== field_7756) {
                    field_7740.gl.useProgram(arg0.method_5313());
                    arg0.method_5323();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_7740.incrementEnabledVAttAttrCount();
                    field_7740.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_7756 !== undefined) {
                    field_7757 = Math.max(field_7757, field_7756.method_5325());
                }
                field_7740.gl.useProgram(arg0.method_5313());
                arg0.method_5323();
            }
            arg0.method_5316();
            field_7754 = arg0.getID();
            field_7755 = arg0.getEffectList();
            field_7756 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_5321();
        }
    }
});

// 858 obf: g.esi._ejs
ShaderManager.method_5360 = (): void => {
    field_7754 = undefined;
    field_7755 = undefined;
    field_7756 = undefined;
};

// 858 obf: g.esi._eju
ShaderManager.method_5361 = (): void => {
    field_7741.clear();
    ShaderManager.method_5360();
};

// 858 obf: g.esi.A
const method_5935 = (): void => {
    ShaderManager.method_5360();
};
// 858 obf: g.esi._bfd
ShaderManager.mainDraw = method_5935;

// 858 obf: g.esi.B
const method_5936 = (): void => {};
// 858 obf: g.esi._bfc
ShaderManager.mainLogic = method_5936;
