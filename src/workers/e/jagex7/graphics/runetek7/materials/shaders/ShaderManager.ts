import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 783 obf: e.eig.y
let method_5929: () => ShaderHistory;
// 783 obf: e.eig.b
let method_5930: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 783 obf: e.eig.u
let method_5931: () => void;
// 783 obf: e.eig.l
let method_5932: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 783 obf: e.eig.t
const field_7585 = false;
// 783 obf: e.eig.o
let field_7586: {
    // 783 obf: e._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 783 obf: e.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 783 obf: e._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 783 obf: e.eig.i
const field_7587 = new ShaderCache();
// 783 obf: e.eig.j
const field_7588 = false;
// 783 obf: e.eig.h
let field_7589 = 0;
// 783 obf: e.eig.c
const field_7590 = 250;
// 783 obf: e.eig.k
const field_7591 = new EffectList();
// 783 obf: e.eig.x
let field_7592 = true;

// 783 obf: e.eig.E
const field_7593 = 2592e5;
// 783 obf: e.eig.d
let field_7594 = 500;

// 783 obf: e.eig.g
let field_7595: string;
// 783 obf: e.eig.m
let field_7596: ShaderHistory | undefined = undefined;
// 783 obf: e.eig.D
let field_7597 = 0;
// 783 obf: e.eig.n
let field_7598: number | undefined = undefined;
// 783 obf: e.eig.e
const field_7599 = '0.3';
// 783 obf: e.eig.v
let field_7600: number | undefined = undefined;
// 783 obf: e.eig.C
let field_7601: unknown = undefined;
// 783 obf: e.eig.a
let field_7602: GLProgram | undefined = undefined;
// 783 obf: e.eig.q
let field_7603 = -1;

// 783 obf: e.eig.r
// 783 obf: e.eig
export class ShaderManager {
    private constructor() {}

    // 783 obf: e.eig._ejd
    static method_5268(arg0: boolean): void {
        field_7592 = arg0;
    }

    // 783 obf: e.eig._ejf
    static method_5269(arg0: number): void {
        field_7594 = arg0;
    }

    // 783 obf: e.eig._bg
    static init(arg0: {
        // 783 obf: e._bi
        field_7069: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 783 obf: e._taf
        field_7076: unknown;
        // 783 obf: e._tah
        field_7077: {
            getSize: () => number;
            method_5250: (arg0: number) => void;
            method_5249: (arg0: unknown) => void;
            getRecents: () => { field_7065: { id: unknown }; field_7066: unknown; field_7067: unknown }[];
        };
        // 783 obf: e._taj
        field_7078: unknown[];
    }): void {
        field_7586 = arg0.field_7069;
        method_5931();
        if (arg0.field_7076) {
            method_5930(arg0.field_7077 as ShaderHistory, arg0.field_7078);
        }
    }

    // 783 obf: e.eig._jl
    static resetPool(): void {
        if (field_7586 !== undefined) {
            const var1 = method_5929();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_5251();
            localStorage[var2 + 'usedShadersVersion'] = field_7599;
        }
    }

    // 783 obf: e.eig._ejg
    static method_5270(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_7587.method_5248();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_5259: () => unknown }).method_5259();
                if ((var5 as number) > Date.now() - field_7593) {
                    (var1.method_5247 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_5247)(
                        ShaderType.method_5246((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 783 obf: e.eig._ejh
    static method_5271(): boolean {
        return field_7598 !== undefined;
    }

    // 783 obf: e.eig._eji
    static method_5272(): number {
        return Math.floor((field_7597 * 100) / field_7596!.getSize());
    }

    // 783 obf: e.eig._ejj
    static method_5273(): boolean {
        return field_7589 > Date.now() - field_7590;
    }

    // 783 obf: e.eig._ejk
    static method_5274: () => void;

    // 783 obf: e.eig._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 783 obf: e.eig._ejq
    static bindShader: (
        arg0: {
            method_5266: () => number;
            method_5254: () => unknown;
            method_5264: () => void;
            method_5257: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_5262: () => void;
        },
        arg1: boolean
    ) => void;

    // 783 obf: e.eig._ejs
    static method_5275: () => void;

    // 783 obf: e.eig._eju
    static method_5276: () => void;

    // 783 obf: e.eig._bfd
    static mainDraw: () => void;

    // 783 obf: e.eig._bfc
    static mainLogic: () => void;
}

// 783 obf: e.eig.y
method_5929 = ShaderManager.method_5270;

// 783 obf: e.eig.b
method_5930 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_7595 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_7595 !== undefined && var2 === field_7599) {
        field_7596 = new ShaderHistory(field_7595);
        if (field_7596.getSize() < 1) {
            field_7596 = arg0;
        }
    } else {
        field_7596 = arg0;
    }
    if (field_7596 === undefined) {
        return;
    }
    field_7596.method_5250(Date.now() - field_7593);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_7596.method_5249(arg1[var3]);
        }
    }
    method_5933();
};

// 783 obf: e.eig.z
const method_5933 = () => {
    const var1 = Date.now();
    const var2 = field_7596!.getRecents();
    while (field_7597 < var2.length) {
        if (!field_7592) {
            field_7598 = setTimeout(method_5933, 1e3);
            return;
        }
        const var3 = var2[field_7597++];
        if (field_7587.getShader((var3.field_7065 as { id: number }).id, var3.field_7066) === undefined) {
            const var4 = method_5932((var3.field_7065 as { id: number }).id, var3.field_7066, true);
            if (var3.field_7067 !== undefined) {
                var4.method_5258(var3.field_7067);
            }
        }
        if (Date.now() - var1 >= field_7594) {
            field_7598 = setTimeout(method_5933, 1e3);
            return;
        }
    }
    field_7598 = undefined;
    field_7596 = undefined;
};

// 783 obf: e.eig.u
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
// 783 obf: e.eig._ejk
ShaderManager.method_5274 = method_5931;

// 783 obf: e.eig.l
method_5932 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_5246(arg0);
    if (var2 === undefined) {
        throw new Error('1709 ' + arg0);
    }
    if (field_7589 > Date.now() - field_7590 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_7587.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_7587.getShader>) & typeof field_7587.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3: number = Date.now();
            var1 = new GLProgram({
                field_7068: arg0,
                field_7069: field_7586,
                field_7043: (
                    var2 as typeof var2 & {
                        field_7043: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5234: () => unknown;
                        };
                    }
                ).field_7043,
                field_7044: (
                    var2 as typeof var2 & {
                        field_7044: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5234: () => unknown;
                        };
                    }
                ).field_7044,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_7589 = Date.now();
            (field_7587.method_5247 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_7587.method_5247)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4: number = Date.now();
        var1 = new GLProgram({
            field_7068: arg0,
            field_7069: field_7586,
            field_7043: (
                var2 as typeof var2 & {
                    field_7043: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5234: () => unknown;
                    };
                }
            ).field_7043,
            field_7044: (
                var2 as typeof var2 & {
                    field_7044: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5234: () => unknown;
                    };
                }
            ).field_7044,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_7589 = Date.now();
        field_7587.method_5247(arg0, arg1, var1);
        return var1;
    }
};

// 783 obf: e.eig.s
const method_5934 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_7591;
    }
    if (arg0 !== field_7600 || (arg1.method_5237 as ((arg0: typeof field_7601) => boolean) & typeof arg1.method_5237)(field_7601) === false) {
        let var1 = field_7587.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_5932(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_7602!;
    }
};
// 783 obf: e.eig._ejp
ShaderManager.getShader = method_5934;

// 783 obf: e.eig._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_7602 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_7603 !== -1) {
                    var1 = field_7603;
                } else if (field_7602 !== undefined) {
                    var1 = field_7602.method_5266();
                }

                const var2 = arg0.method_5266();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_7586.incrementDisabledVAttAttrCount();
                    field_7586.gl.disableVertexAttribArray(var3);
                }
                if (field_7603 !== -1) {
                    var1 = -1;
                    field_7603 = -1;
                }
                if (arg0 !== field_7602) {
                    field_7586.gl.useProgram(arg0.method_5254());
                    arg0.method_5264();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_7586.incrementEnabledVAttAttrCount();
                    field_7586.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_7602 !== undefined) {
                    field_7603 = Math.max(field_7603, field_7602.method_5266());
                }
                field_7586.gl.useProgram(arg0.method_5254());
                arg0.method_5264();
            }
            arg0.method_5257();
            field_7600 = arg0.getID();
            field_7601 = arg0.getEffectList();
            field_7602 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_5262();
        }
    }
});

// 783 obf: e.eig._ejs
ShaderManager.method_5275 = (): void => {
    field_7600 = undefined;
    field_7601 = undefined;
    field_7602 = undefined;
};

// 783 obf: e.eig._eju
ShaderManager.method_5276 = (): void => {
    field_7587.clear();
    ShaderManager.method_5275();
};

// 783 obf: e.eig.A
const method_5935 = (): void => {
    ShaderManager.method_5275();
};
// 783 obf: e.eig._bfd
ShaderManager.mainDraw = method_5935;

// 783 obf: e.eig.B
const method_5936 = (): void => {};
// 783 obf: e.eig._bfc
ShaderManager.mainLogic = method_5936;
