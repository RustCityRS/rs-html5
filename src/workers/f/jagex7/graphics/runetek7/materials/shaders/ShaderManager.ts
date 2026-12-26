import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 789 obf: f.esi.y
let method_6973: () => ShaderHistory;
// 789 obf: f.esi.b
let method_6974: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 789 obf: f.esi.u
let method_6975: () => void;
// 789 obf: f.esi.l
let method_6976: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 789 obf: f.esi.t
const field_9253 = false;
// 789 obf: f.esi.o
let field_9254: {
    // 789 obf: f._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 789 obf: f.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 789 obf: f._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 789 obf: f.esi.i
const field_9255 = new ShaderCache();
// 789 obf: f.esi.j
const field_9256 = false;
// 789 obf: f.esi.h
let field_9257 = 0;
// 789 obf: f.esi.c
const field_9258 = 250;
// 789 obf: f.esi.k
const field_9259 = new EffectList();
// 789 obf: f.esi.x
let field_9260 = true;

// 789 obf: f.esi.E
const field_9261 = 2592e5;
// 789 obf: f.esi.d
let field_9262 = 500;

// 789 obf: f.esi.g
let field_9263: string;
// 789 obf: f.esi.m
let field_9264: ShaderHistory | undefined = undefined;
// 789 obf: f.esi.D
let field_9265 = 0;
// 789 obf: f.esi.n
let field_9266: number | undefined = undefined;
// 789 obf: f.esi.e
const field_9267 = '0.3';
// 789 obf: f.esi.v
let field_9268: number | undefined = undefined;
// 789 obf: f.esi.C
let field_9269: unknown = undefined;
// 789 obf: f.esi.a
let field_9270: GLProgram | undefined = undefined;
// 789 obf: f.esi.q
let field_9271 = -1;

// 789 obf: f.esi.r
// 789 obf: f.esi
export class ShaderManager {
    private constructor() {}

    // 789 obf: f.esi._ejd
    static method_6397(arg0: boolean): void {
        field_9260 = arg0;
    }

    // 789 obf: f.esi._ejf
    static method_6398(arg0: number): void {
        field_9262 = arg0;
    }

    // 789 obf: f.esi._bg
    static init(arg0: {
        // 789 obf: f._bi
        field_8498: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 789 obf: f._taf
        field_8637: unknown;
        // 789 obf: f._tah
        field_8638: {
            getSize: () => number;
            method_6395: (arg0: number) => void;
            method_6394: (arg0: unknown) => void;
            getRecents: () => { field_8636: { id: unknown }; field_8471: unknown; field_8586: unknown }[];
        };
        // 789 obf: f._taj
        field_8639: unknown[];
    }): void {
        field_9254 = arg0.field_8498;
        method_6975();
        if (arg0.field_8637) {
            method_6974(arg0.field_8638 as ShaderHistory, arg0.field_8639);
        }
    }

    // 789 obf: f.esi._jl
    static resetPool(): void {
        if (field_9254 !== undefined) {
            const var1 = method_6973();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_6396();
            localStorage[var2 + 'usedShadersVersion'] = field_9267;
        }
    }

    // 789 obf: f.esi._ejg
    static method_6399(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_9255.method_6393();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_6362: () => number }).method_6362();
                if (var5 > Date.now() - field_9261) {
                    var1.method_6392(
                        ShaderType.method_6390((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 789 obf: f.esi._ejh
    static method_6400(): boolean {
        return field_9266 !== undefined;
    }

    // 789 obf: f.esi._eji
    static method_6401(): number {
        return Math.floor((field_9265 * 100) / field_9264!.getSize());
    }

    // 789 obf: f.esi._ejj
    static method_6402(): boolean {
        return field_9257 > Date.now() - field_9258;
    }

    // 789 obf: f.esi._ejk
    static method_6403: () => void;

    // 789 obf: f.esi._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 789 obf: f.esi._ejq
    static bindShader: (
        arg0: {
            method_6369: () => number;
            method_6357: () => unknown;
            method_6367: () => void;
            method_6360: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_6365: () => void;
        },
        arg1: boolean
    ) => void;

    // 789 obf: f.esi._ejs
    static method_6404: () => void;

    // 789 obf: f.esi._eju
    static method_6405: () => void;

    // 789 obf: f.esi._bfd
    static mainDraw: () => void;

    // 789 obf: f.esi._bfc
    static mainLogic: () => void;
}

// 789 obf: f.esi.y
method_6973 = ShaderManager.method_6399;

// 789 obf: f.esi.b
method_6974 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_9263 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_9263 !== undefined && var2 === field_9267) {
        field_9264 = new ShaderHistory(field_9263);
        if (field_9264.getSize() < 1) {
            field_9264 = arg0;
        }
    } else {
        field_9264 = arg0;
    }
    if (field_9264 === undefined) {
        return;
    }
    field_9264.method_6395(Date.now() - field_9261);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_9264.method_6394(arg1[var3]);
        }
    }
    method_6977();
};

// 789 obf: f.esi.z
const method_6977 = () => {
    const var1 = Date.now();
    const var2 = field_9264!.getRecents();
    while (field_9265 < var2.length) {
        if (!field_9260) {
            field_9266 = setTimeout(method_6977, 1e3);
            return;
        }
        const var3 = var2[field_9265++];
        if (field_9255.getShader((var3.field_8636 as { id: number }).id, var3.field_8471) === undefined) {
            const var4 = method_6976((var3.field_8636 as { id: number }).id, var3.field_8471, true);
            if (var3.field_8586 !== undefined) {
                var4.method_6361(var3.field_8586);
            }
        }
        if (Date.now() - var1 >= field_9262) {
            field_9266 = setTimeout(method_6977, 1e3);
            return;
        }
    }
    field_9266 = undefined;
    field_9264 = undefined;
};

// 789 obf: f.esi.u
method_6975 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_6976 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_6976)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 789 obf: f.esi._ejk
ShaderManager.method_6403 = method_6975;

// 789 obf: f.esi.l
method_6976 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_6390(arg0);
    if (var2 === undefined) {
        throw new Error('2433 ' + arg0);
    }
    if (field_9257 > Date.now() - field_9258 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_9255.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_9255.getShader>) & typeof field_9255.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3 = Date.now();
            var1 = new GLProgram({
                field_8582: arg0,
                field_8498: field_9254,
                field_8583: (
                    var2 as typeof var2 & {
                        field_8583: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6309: () => unknown;
                        };
                    }
                ).field_8583,
                field_8584: (
                    var2 as typeof var2 & {
                        field_8584: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6309: () => unknown;
                        };
                    }
                ).field_8584,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_9257 = Date.now();
            (field_9255.method_6392 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_9255.method_6392)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4 = Date.now();
        var1 = new GLProgram({
            field_8582: arg0,
            field_8498: field_9254,
            field_8583: (
                var2 as typeof var2 & {
                    field_8583: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6309: () => unknown;
                    };
                }
            ).field_8583,
            field_8584: (
                var2 as typeof var2 & {
                    field_8584: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6309: () => unknown;
                    };
                }
            ).field_8584,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_9257 = Date.now();
        field_9255.method_6392(arg0, arg1, var1);
        return var1;
    }
};

// 789 obf: f.esi.s
const method_6978 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_9259;
    }
    if (arg0 !== field_9268 || (arg1.method_6321 as ((arg0: typeof field_9269) => boolean) & typeof arg1.method_6321)(field_9269) === false) {
        let var1 = field_9255.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_6976(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_9270!;
    }
};
// 789 obf: f.esi._ejp
ShaderManager.getShader = method_6978;

// 789 obf: f.esi._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_9270 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_9271 !== -1) {
                    var1 = field_9271;
                } else if (field_9270 !== undefined) {
                    var1 = field_9270.method_6369();
                }

                const var2 = arg0.method_6369();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_9254.incrementDisabledVAttAttrCount();
                    field_9254.gl.disableVertexAttribArray(var3);
                }
                if (field_9271 !== -1) {
                    var1 = -1;
                    field_9271 = -1;
                }
                if (arg0 !== field_9270) {
                    field_9254.gl.useProgram(arg0.method_6357());
                    arg0.method_6367();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_9254.incrementEnabledVAttAttrCount();
                    field_9254.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_9270 !== undefined) {
                    field_9271 = Math.max(field_9271, field_9270.method_6369());
                }
                field_9254.gl.useProgram(arg0.method_6357());
                arg0.method_6367();
            }
            arg0.method_6360();
            field_9268 = arg0.getID();
            field_9269 = arg0.getEffectList();
            field_9270 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_6365();
        }
    }
});

// 789 obf: f.esi._ejs
ShaderManager.method_6404 = (): void => {
    field_9268 = undefined;
    field_9269 = undefined;
    field_9270 = undefined;
};

// 789 obf: f.esi._eju
ShaderManager.method_6405 = (): void => {
    field_9255.clear();
    ShaderManager.method_6404();
};

// 789 obf: f.esi.A
const method_6979 = (): void => {
    ShaderManager.method_6404();
};
// 789 obf: f.esi._bfd
ShaderManager.mainDraw = method_6979;

// 789 obf: f.esi.B
const method_6980 = (): void => {};
// 789 obf: f.esi._bfc
ShaderManager.mainLogic = method_6980;
