import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 783 obf: g.esi.y
let method_6889: () => ShaderHistory;
// 783 obf: g.esi.b
let method_6890: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 783 obf: g.esi.u
let method_6891: () => void;
// 783 obf: g.esi.l
let method_6892: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 783 obf: g.esi.t
const field_9142 = false;
// 783 obf: g.esi.o
let field_9143: {
    // 783 obf: g._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 783 obf: g.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 783 obf: g._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 783 obf: g.esi.i
const field_9144 = new ShaderCache();
// 783 obf: g.esi.j
const field_9145 = false;
// 783 obf: g.esi.h
let field_9146 = 0;
// 783 obf: g.esi.c
const field_9147 = 250;
// 783 obf: g.esi.k
const field_9148 = new EffectList();
// 783 obf: g.esi.x
let field_9149 = true;

// 783 obf: g.esi.E
const field_9150 = 2592e5;
// 783 obf: g.esi.d
let field_9151 = 500;

// 783 obf: g.esi.g
let field_9152: string;
// 783 obf: g.esi.m
let field_9153: ShaderHistory | undefined = undefined;
// 783 obf: g.esi.D
let field_9154 = 0;
// 783 obf: g.esi.n
let field_9155: number | undefined = undefined;
// 783 obf: g.esi.e
const field_9156 = '0.3';
// 783 obf: g.esi.v
let field_9157: number | undefined = undefined;
// 783 obf: g.esi.C
let field_9158: unknown = undefined;
// 783 obf: g.esi.a
let field_9159: GLProgram | undefined = undefined;
// 783 obf: g.esi.q
let field_9160 = -1;

// 783 obf: g.esi.r
// 783 obf: g.esi
export class ShaderManager {
    private constructor() {}

    // 783 obf: g.esi._ejd
    static method_6313(arg0: boolean): void {
        field_9149 = arg0;
    }

    // 783 obf: g.esi._ejf
    static method_6314(arg0: number): void {
        field_9151 = arg0;
    }

    // 783 obf: g.esi._bg
    static init(arg0: {
        // 783 obf: g._bi
        field_8390: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 783 obf: g._taf
        field_8529: unknown;
        // 783 obf: g._tah
        field_8530: {
            getSize: () => number;
            method_6311: (arg0: number) => void;
            method_6310: (arg0: unknown) => void;
            getRecents: () => { field_8528: { id: unknown }; field_8363: unknown; field_8478: unknown }[];
        };
        // 783 obf: g._taj
        field_8531: unknown[];
    }): void {
        field_9143 = arg0.field_8390;
        method_6891();
        if (arg0.field_8529) {
            method_6890(arg0.field_8530 as ShaderHistory, arg0.field_8531);
        }
    }

    // 783 obf: g.esi._jl
    static resetPool(): void {
        if (field_9143 !== undefined) {
            const var1 = method_6889();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_6312();
            localStorage[var2 + 'usedShadersVersion'] = field_9156;
        }
    }

    // 783 obf: g.esi._ejg
    static method_6315(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_9144.method_6309();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_6278: () => number }).method_6278();
                if (var5 > Date.now() - field_9150) {
                    var1.method_6308(
                        ShaderType.method_6306((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 783 obf: g.esi._ejh
    static method_6316(): boolean {
        return field_9155 !== undefined;
    }

    // 783 obf: g.esi._eji
    static method_6317(): number {
        return Math.floor((field_9154 * 100) / field_9153!.getSize());
    }

    // 783 obf: g.esi._ejj
    static method_6318(): boolean {
        return field_9146 > Date.now() - field_9147;
    }

    // 783 obf: g.esi._ejk
    static method_6319: () => void;

    // 783 obf: g.esi._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 783 obf: g.esi._ejq
    static bindShader: (
        arg0: {
            method_6285: () => number;
            method_6273: () => unknown;
            method_6283: () => void;
            method_6276: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_6281: () => void;
        },
        arg1: boolean
    ) => void;

    // 783 obf: g.esi._ejs
    static method_6320: () => void;

    // 783 obf: g.esi._eju
    static method_6321: () => void;

    // 783 obf: g.esi._bfd
    static mainDraw: () => void;

    // 783 obf: g.esi._bfc
    static mainLogic: () => void;
}

// 783 obf: g.esi.y
method_6889 = ShaderManager.method_6315;

// 783 obf: g.esi.b
method_6890 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_9152 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_9152 !== undefined && var2 === field_9156) {
        field_9153 = new ShaderHistory(field_9152);
        if (field_9153.getSize() < 1) {
            field_9153 = arg0;
        }
    } else {
        field_9153 = arg0;
    }
    if (field_9153 === undefined) {
        return;
    }
    field_9153.method_6311(Date.now() - field_9150);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_9153.method_6310(arg1[var3]);
        }
    }
    method_6893();
};

// 783 obf: g.esi.z
const method_6893 = () => {
    const var1 = Date.now();
    const var2 = field_9153!.getRecents();
    while (field_9154 < var2.length) {
        if (!field_9149) {
            field_9155 = setTimeout(method_6893, 1e3);
            return;
        }
        const var3 = var2[field_9154++];
        if (field_9144.getShader((var3.field_8528 as { id: number }).id, var3.field_8363) === undefined) {
            const var4 = method_6892((var3.field_8528 as { id: number }).id, var3.field_8363, true);
            if (var3.field_8478 !== undefined) {
                var4.method_6277(var3.field_8478);
            }
        }
        if (Date.now() - var1 >= field_9151) {
            field_9155 = setTimeout(method_6893, 1e3);
            return;
        }
    }
    field_9155 = undefined;
    field_9153 = undefined;
};

// 783 obf: g.esi.u
method_6891 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_6892 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_6892)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 783 obf: g.esi._ejk
ShaderManager.method_6319 = method_6891;

// 783 obf: g.esi.l
method_6892 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_6306(arg0);
    if (var2 === undefined) {
        throw new Error('2433 ' + arg0);
    }
    if (field_9146 > Date.now() - field_9147 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_9144.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_9144.getShader>) & typeof field_9144.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3 = Date.now();
            var1 = new GLProgram({
                field_8474: arg0,
                field_8390: field_9143,
                field_8475: (
                    var2 as typeof var2 & {
                        field_8475: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6225: () => unknown;
                        };
                    }
                ).field_8475,
                field_8476: (
                    var2 as typeof var2 & {
                        field_8476: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6225: () => unknown;
                        };
                    }
                ).field_8476,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_9146 = Date.now();
            (field_9144.method_6308 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_9144.method_6308)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4 = Date.now();
        var1 = new GLProgram({
            field_8474: arg0,
            field_8390: field_9143,
            field_8475: (
                var2 as typeof var2 & {
                    field_8475: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6225: () => unknown;
                    };
                }
            ).field_8475,
            field_8476: (
                var2 as typeof var2 & {
                    field_8476: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6225: () => unknown;
                    };
                }
            ).field_8476,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_9146 = Date.now();
        field_9144.method_6308(arg0, arg1, var1);
        return var1;
    }
};

// 783 obf: g.esi.s
const method_6894 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_9148;
    }
    if (arg0 !== field_9157 || (arg1.method_6237 as ((arg0: typeof field_9158) => boolean) & typeof arg1.method_6237)(field_9158) === false) {
        let var1 = field_9144.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_6892(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_9159!;
    }
};
// 783 obf: g.esi._ejp
ShaderManager.getShader = method_6894;

// 783 obf: g.esi._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_9159 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_9160 !== -1) {
                    var1 = field_9160;
                } else if (field_9159 !== undefined) {
                    var1 = field_9159.method_6285();
                }

                const var2 = arg0.method_6285();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_9143.incrementDisabledVAttAttrCount();
                    field_9143.gl.disableVertexAttribArray(var3);
                }
                if (field_9160 !== -1) {
                    var1 = -1;
                    field_9160 = -1;
                }
                if (arg0 !== field_9159) {
                    field_9143.gl.useProgram(arg0.method_6273());
                    arg0.method_6283();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_9143.incrementEnabledVAttAttrCount();
                    field_9143.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_9159 !== undefined) {
                    field_9160 = Math.max(field_9160, field_9159.method_6285());
                }
                field_9143.gl.useProgram(arg0.method_6273());
                arg0.method_6283();
            }
            arg0.method_6276();
            field_9157 = arg0.getID();
            field_9158 = arg0.getEffectList();
            field_9159 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_6281();
        }
    }
});

// 783 obf: g.esi._ejs
ShaderManager.method_6320 = (): void => {
    field_9157 = undefined;
    field_9158 = undefined;
    field_9159 = undefined;
};

// 783 obf: g.esi._eju
ShaderManager.method_6321 = (): void => {
    field_9144.clear();
    ShaderManager.method_6320();
};

// 783 obf: g.esi.A
const method_6895 = (): void => {
    ShaderManager.method_6320();
};
// 783 obf: g.esi._bfd
ShaderManager.mainDraw = method_6895;

// 783 obf: g.esi.B
const method_6896 = (): void => {};
// 783 obf: g.esi._bfc
ShaderManager.mainLogic = method_6896;
