import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 780 obf: g.esi.y
let method_6862: () => ShaderHistory;
// 780 obf: g.esi.b
let method_6863: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 780 obf: g.esi.u
let method_6864: () => void;
// 780 obf: g.esi.l
let method_6865: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 780 obf: g.esi.t
const field_9113 = false;
// 780 obf: g.esi.o
let field_9114: {
    // 780 obf: g._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 780 obf: g.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 780 obf: g._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 780 obf: g.esi.i
const field_9115 = new ShaderCache();
// 780 obf: g.esi.j
const field_9116 = false;
// 780 obf: g.esi.h
let field_9117 = 0;
// 780 obf: g.esi.c
const field_9118 = 250;
// 780 obf: g.esi.k
const field_9119 = new EffectList();
// 780 obf: g.esi.x
let field_9120 = true;

// 780 obf: g.esi.E
const field_9121 = 2592e5;
// 780 obf: g.esi.d
let field_9122 = 500;

// 780 obf: g.esi.g
let field_9123: string;
// 780 obf: g.esi.m
let field_9124: ShaderHistory | undefined = undefined;
// 780 obf: g.esi.D
let field_9125 = 0;
// 780 obf: g.esi.n
let field_9126: number | undefined = undefined;
// 780 obf: g.esi.e
const field_9127 = '0.3';
// 780 obf: g.esi.v
let field_9128: number | undefined = undefined;
// 780 obf: g.esi.C
let field_9129: unknown = undefined;
// 780 obf: g.esi.a
let field_9130: GLProgram | undefined = undefined;
// 780 obf: g.esi.q
let field_9131 = -1;

// 780 obf: g.esi.r
// 780 obf: g.esi
export class ShaderManager {
    private constructor() {}

    // 780 obf: g.esi._ejd
    static method_6286(arg0: boolean): void {
        field_9120 = arg0;
    }

    // 780 obf: g.esi._ejf
    static method_6287(arg0: number): void {
        field_9122 = arg0;
    }

    // 780 obf: g.esi._bg
    static init(arg0: {
        // 780 obf: g._bi
        field_8362: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 780 obf: g._taf
        field_8501: unknown;
        // 780 obf: g._tah
        field_8502: {
            getSize: () => number;
            method_6284: (arg0: number) => void;
            method_6283: (arg0: unknown) => void;
            getRecents: () => { field_8500: { id: unknown }; field_8335: unknown; field_8450: unknown }[];
        };
        // 780 obf: g._taj
        field_8503: unknown[];
    }): void {
        field_9114 = arg0.field_8362;
        method_6864();
        if (arg0.field_8501) {
            method_6863(arg0.field_8502 as ShaderHistory, arg0.field_8503);
        }
    }

    // 780 obf: g.esi._jl
    static resetPool(): void {
        if (field_9114 !== undefined) {
            const var1 = method_6862();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_6285();
            localStorage[var2 + 'usedShadersVersion'] = field_9127;
        }
    }

    // 780 obf: g.esi._ejg
    static method_6288(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_9115.method_6282();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_6251: () => number }).method_6251();
                if (var5 > Date.now() - field_9121) {
                    var1.method_6281(
                        ShaderType.method_6279((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 780 obf: g.esi._ejh
    static method_6289(): boolean {
        return field_9126 !== undefined;
    }

    // 780 obf: g.esi._eji
    static method_6290(): number {
        return Math.floor((field_9125 * 100) / field_9124!.getSize());
    }

    // 780 obf: g.esi._ejj
    static method_6291(): boolean {
        return field_9117 > Date.now() - field_9118;
    }

    // 780 obf: g.esi._ejk
    static method_6292: () => void;

    // 780 obf: g.esi._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 780 obf: g.esi._ejq
    static bindShader: (
        arg0: {
            method_6258: () => number;
            method_6246: () => unknown;
            method_6256: () => void;
            method_6249: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_6254: () => void;
        },
        arg1: boolean
    ) => void;

    // 780 obf: g.esi._ejs
    static method_6293: () => void;

    // 780 obf: g.esi._eju
    static method_6294: () => void;

    // 780 obf: g.esi._bfd
    static mainDraw: () => void;

    // 780 obf: g.esi._bfc
    static mainLogic: () => void;
}

// 780 obf: g.esi.y
method_6862 = ShaderManager.method_6288;

// 780 obf: g.esi.b
method_6863 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_9123 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_9123 !== undefined && var2 === field_9127) {
        field_9124 = new ShaderHistory(field_9123);
        if (field_9124.getSize() < 1) {
            field_9124 = arg0;
        }
    } else {
        field_9124 = arg0;
    }
    if (field_9124 === undefined) {
        return;
    }
    field_9124.method_6284(Date.now() - field_9121);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_9124.method_6283(arg1[var3]);
        }
    }
    method_6866();
};

// 780 obf: g.esi.z
const method_6866 = () => {
    const var1 = Date.now();
    const var2 = field_9124!.getRecents();
    while (field_9125 < var2.length) {
        if (!field_9120) {
            field_9126 = setTimeout(method_6866, 1e3);
            return;
        }
        const var3 = var2[field_9125++];
        if (field_9115.getShader((var3.field_8500 as { id: number }).id, var3.field_8335) === undefined) {
            const var4 = method_6865((var3.field_8500 as { id: number }).id, var3.field_8335, true);
            if (var3.field_8450 !== undefined) {
                var4.method_6250(var3.field_8450);
            }
        }
        if (Date.now() - var1 >= field_9122) {
            field_9126 = setTimeout(method_6866, 1e3);
            return;
        }
    }
    field_9126 = undefined;
    field_9124 = undefined;
};

// 780 obf: g.esi.u
method_6864 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_6865 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_6865)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 780 obf: g.esi._ejk
ShaderManager.method_6292 = method_6864;

// 780 obf: g.esi.l
method_6865 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_6279(arg0);
    if (var2 === undefined) {
        throw new Error('2433 ' + arg0);
    }
    if (field_9117 > Date.now() - field_9118 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_9115.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_9115.getShader>) & typeof field_9115.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3 = Date.now();
            var1 = new GLProgram({
                field_8446: arg0,
                field_8362: field_9114,
                field_8447: (
                    var2 as typeof var2 & {
                        field_8447: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6198: () => unknown;
                        };
                    }
                ).field_8447,
                field_8448: (
                    var2 as typeof var2 & {
                        field_8448: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6198: () => unknown;
                        };
                    }
                ).field_8448,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_9117 = Date.now();
            (field_9115.method_6281 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_9115.method_6281)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4 = Date.now();
        var1 = new GLProgram({
            field_8446: arg0,
            field_8362: field_9114,
            field_8447: (
                var2 as typeof var2 & {
                    field_8447: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6198: () => unknown;
                    };
                }
            ).field_8447,
            field_8448: (
                var2 as typeof var2 & {
                    field_8448: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6198: () => unknown;
                    };
                }
            ).field_8448,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_9117 = Date.now();
        field_9115.method_6281(arg0, arg1, var1);
        return var1;
    }
};

// 780 obf: g.esi.s
const method_6867 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_9119;
    }
    if (arg0 !== field_9128 || (arg1.method_6210 as ((arg0: typeof field_9129) => boolean) & typeof arg1.method_6210)(field_9129) === false) {
        let var1 = field_9115.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_6865(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_9130!;
    }
};
// 780 obf: g.esi._ejp
ShaderManager.getShader = method_6867;

// 780 obf: g.esi._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_9130 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_9131 !== -1) {
                    var1 = field_9131;
                } else if (field_9130 !== undefined) {
                    var1 = field_9130.method_6258();
                }

                const var2 = arg0.method_6258();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_9114.incrementDisabledVAttAttrCount();
                    field_9114.gl.disableVertexAttribArray(var3);
                }
                if (field_9131 !== -1) {
                    var1 = -1;
                    field_9131 = -1;
                }
                if (arg0 !== field_9130) {
                    field_9114.gl.useProgram(arg0.method_6246());
                    arg0.method_6256();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_9114.incrementEnabledVAttAttrCount();
                    field_9114.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_9130 !== undefined) {
                    field_9131 = Math.max(field_9131, field_9130.method_6258());
                }
                field_9114.gl.useProgram(arg0.method_6246());
                arg0.method_6256();
            }
            arg0.method_6249();
            field_9128 = arg0.getID();
            field_9129 = arg0.getEffectList();
            field_9130 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_6254();
        }
    }
});

// 780 obf: g.esi._ejs
ShaderManager.method_6293 = (): void => {
    field_9128 = undefined;
    field_9129 = undefined;
    field_9130 = undefined;
};

// 780 obf: g.esi._eju
ShaderManager.method_6294 = (): void => {
    field_9115.clear();
    ShaderManager.method_6293();
};

// 780 obf: g.esi.A
const method_6868 = (): void => {
    ShaderManager.method_6293();
};
// 780 obf: g.esi._bfd
ShaderManager.mainDraw = method_6868;

// 780 obf: g.esi.B
const method_6869 = (): void => {};
// 780 obf: g.esi._bfc
ShaderManager.mainLogic = method_6869;
