import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 831 obf: d.eig.y
let method_6145: () => ShaderHistory;
// 831 obf: d.eig.b
let method_6146: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 831 obf: d.eig.u
let method_6147: () => void;
// 831 obf: d.eig.l
let method_6148: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 831 obf: d.eig.t
const field_7965 = false;
// 831 obf: d.eig.o
let field_7966: {
    // 831 obf: d._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 831 obf: d.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 831 obf: d._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 831 obf: d.eig.i
const field_7967 = new ShaderCache();
// 831 obf: d.eig.j
const field_7968 = false;
// 831 obf: d.eig.h
let field_7969 = 0;
// 831 obf: d.eig.c
const field_7970 = 250;
// 831 obf: d.eig.k
const field_7971 = new EffectList();
// 831 obf: d.eig.x
let field_7972 = true;

// 831 obf: d.eig.E
const field_7973 = 2592e5;
// 831 obf: d.eig.d
let field_7974 = 500;

// 831 obf: d.eig.g
let field_7975: string;
// 831 obf: d.eig.m
let field_7976: ShaderHistory | undefined = undefined;
// 831 obf: d.eig.D
let field_7977 = 0;
// 831 obf: d.eig.n
let field_7978: number | undefined = undefined;
// 831 obf: d.eig.e
const field_7979 = '0.3';
// 831 obf: d.eig.v
let field_7980: number | undefined = undefined;
// 831 obf: d.eig.C
let field_7981: unknown = undefined;
// 831 obf: d.eig.a
let field_7982: GLProgram | undefined = undefined;
// 831 obf: d.eig.q
let field_7983 = -1;

// 831 obf: d.eig.r
// 831 obf: d.eig
export class ShaderManager {
    private constructor() {}

    // 831 obf: d.eig._ejd
    static method_5480(arg0: boolean): void {
        field_7972 = arg0;
    }

    // 831 obf: d.eig._ejf
    static method_5481(arg0: number): void {
        field_7974 = arg0;
    }

    // 831 obf: d.eig._bg
    static init(arg0: {
        // 831 obf: d._bi
        field_7452: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 831 obf: d._taf
        field_7459: unknown;
        // 831 obf: d._tah
        field_7460: {
            getSize: () => number;
            method_5462: (arg0: number) => void;
            method_5461: (arg0: unknown) => void;
            getRecents: () => { field_7448: { id: unknown }; field_7449: unknown; field_7450: unknown }[];
        };
        // 831 obf: d._taj
        field_7461: unknown[];
    }): void {
        field_7966 = arg0.field_7452;
        method_6147();
        if (arg0.field_7459) {
            method_6146(arg0.field_7460 as ShaderHistory, arg0.field_7461);
        }
    }

    // 831 obf: d.eig._jl
    static resetPool(): void {
        if (field_7966 !== undefined) {
            const var1 = method_6145();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_5463();
            localStorage[var2 + 'usedShadersVersion'] = field_7979;
        }
    }

    // 831 obf: d.eig._ejg
    static method_5482(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_7967.method_5460();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_5471: () => unknown }).method_5471();
                if ((var5 as number) > Date.now() - field_7973) {
                    (var1.method_5459 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_5459)(
                        ShaderType.method_5458((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 831 obf: d.eig._ejh
    static method_5483(): boolean {
        return field_7978 !== undefined;
    }

    // 831 obf: d.eig._eji
    static method_5484(): number {
        return Math.floor((field_7977 * 100) / field_7976!.getSize());
    }

    // 831 obf: d.eig._ejj
    static method_5485(): boolean {
        return field_7969 > Date.now() - field_7970;
    }

    // 831 obf: d.eig._ejk
    static method_5486: () => void;

    // 831 obf: d.eig._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 831 obf: d.eig._ejq
    static bindShader: (
        arg0: {
            method_5478: () => number;
            method_5466: () => unknown;
            method_5476: () => void;
            method_5469: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_5474: () => void;
        },
        arg1: boolean
    ) => void;

    // 831 obf: d.eig._ejs
    static method_5487: () => void;

    // 831 obf: d.eig._eju
    static method_5488: () => void;

    // 831 obf: d.eig._bfd
    static mainDraw: () => void;

    // 831 obf: d.eig._bfc
    static mainLogic: () => void;
}

// 831 obf: d.eig.y
method_6145 = ShaderManager.method_5482;

// 831 obf: d.eig.b
method_6146 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_7975 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_7975 !== undefined && var2 === field_7979) {
        field_7976 = new ShaderHistory(field_7975);
        if (field_7976.getSize() < 1) {
            field_7976 = arg0;
        }
    } else {
        field_7976 = arg0;
    }
    if (field_7976 === undefined) {
        return;
    }
    field_7976.method_5462(Date.now() - field_7973);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_7976.method_5461(arg1[var3]);
        }
    }
    method_6149();
};

// 831 obf: d.eig.z
const method_6149 = () => {
    const var1 = Date.now();
    const var2 = field_7976!.getRecents();
    while (field_7977 < var2.length) {
        if (!field_7972) {
            field_7978 = setTimeout(method_6149, 1e3);
            return;
        }
        const var3 = var2[field_7977++];
        if (field_7967.getShader((var3.field_7448 as { id: number }).id, var3.field_7449) === undefined) {
            const var4 = method_6148((var3.field_7448 as { id: number }).id, var3.field_7449, true);
            if (var3.field_7450 !== undefined) {
                var4.method_5470(var3.field_7450);
            }
        }
        if (Date.now() - var1 >= field_7974) {
            field_7978 = setTimeout(method_6149, 1e3);
            return;
        }
    }
    field_7978 = undefined;
    field_7976 = undefined;
};

// 831 obf: d.eig.u
method_6147 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_6148 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_6148)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 831 obf: d.eig._ejk
ShaderManager.method_5486 = method_6147;

// 831 obf: d.eig.l
method_6148 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_5458(arg0);
    if (var2 === undefined) {
        throw new Error('1709 ' + arg0);
    }
    if (field_7969 > Date.now() - field_7970 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_7967.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_7967.getShader>) & typeof field_7967.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3: number = Date.now();
            var1 = new GLProgram({
                field_7451: arg0,
                field_7452: field_7966,
                field_7426: (
                    var2 as typeof var2 & {
                        field_7426: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5448: () => unknown;
                        };
                    }
                ).field_7426,
                field_7427: (
                    var2 as typeof var2 & {
                        field_7427: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5448: () => unknown;
                        };
                    }
                ).field_7427,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_7969 = Date.now();
            (field_7967.method_5459 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_7967.method_5459)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4: number = Date.now();
        var1 = new GLProgram({
            field_7451: arg0,
            field_7452: field_7966,
            field_7426: (
                var2 as typeof var2 & {
                    field_7426: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5448: () => unknown;
                    };
                }
            ).field_7426,
            field_7427: (
                var2 as typeof var2 & {
                    field_7427: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5448: () => unknown;
                    };
                }
            ).field_7427,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_7969 = Date.now();
        field_7967.method_5459(arg0, arg1, var1);
        return var1;
    }
};

// 831 obf: d.eig.s
const method_6150 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_7971;
    }
    if (arg0 !== field_7980 || (arg1._internal_qhl as ((arg0: typeof field_7981) => boolean) & typeof arg1._internal_qhl)(field_7981) === false) {
        let var1 = field_7967.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_6148(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_7982!;
    }
};
// 831 obf: d.eig._ejp
ShaderManager.getShader = method_6150;

// 831 obf: d.eig._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_7982 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_7983 !== -1) {
                    var1 = field_7983;
                } else if (field_7982 !== undefined) {
                    var1 = field_7982.method_5478();
                }

                const var2 = arg0.method_5478();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_7966.incrementDisabledVAttAttrCount();
                    field_7966.gl.disableVertexAttribArray(var3);
                }
                if (field_7983 !== -1) {
                    var1 = -1;
                    field_7983 = -1;
                }
                if (arg0 !== field_7982) {
                    field_7966.gl.useProgram(arg0.method_5466());
                    arg0.method_5476();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_7966.incrementEnabledVAttAttrCount();
                    field_7966.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_7982 !== undefined) {
                    field_7983 = Math.max(field_7983, field_7982.method_5478());
                }
                field_7966.gl.useProgram(arg0.method_5466());
                arg0.method_5476();
            }
            arg0.method_5469();
            field_7980 = arg0.getID();
            field_7981 = arg0.getEffectList();
            field_7982 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_5474();
        }
    }
});

// 831 obf: d.eig._ejs
ShaderManager.method_5487 = (): void => {
    field_7980 = undefined;
    field_7981 = undefined;
    field_7982 = undefined;
};

// 831 obf: d.eig._eju
ShaderManager.method_5488 = (): void => {
    field_7967.clear();
    ShaderManager.method_5487();
};

// 831 obf: d.eig.A
const method_6151 = (): void => {
    ShaderManager.method_5487();
};
// 831 obf: d.eig._bfd
ShaderManager.mainDraw = method_6151;

// 831 obf: d.eig.B
const method_6152 = (): void => {};
// 831 obf: d.eig._bfc
ShaderManager.mainLogic = method_6152;
