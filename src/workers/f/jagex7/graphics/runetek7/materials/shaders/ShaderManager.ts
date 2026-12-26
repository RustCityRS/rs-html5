import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 858 obf: f.eig.y
let method_4969: () => ShaderHistory;
// 858 obf: f.eig.b
let method_4970: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 858 obf: f.eig.u
let method_4971: () => void;
// 858 obf: f.eig.l
let method_4972: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 858 obf: f.eig.t
const field_6177 = false;
// 858 obf: f.eig.o
let field_6178: {
    // 858 obf: f._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 858 obf: f.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 858 obf: f._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 858 obf: f.eig.i
const field_6179 = new ShaderCache();
// 858 obf: f.eig.j
const field_6180 = false;
// 858 obf: f.eig.h
let field_6181 = 0;
// 858 obf: f.eig.c
const field_6182 = 250;
// 858 obf: f.eig.k
const field_6183 = new EffectList();
// 858 obf: f.eig.x
let field_6184 = true;

// 858 obf: f.eig.E
const field_6185 = 2592e5;
// 858 obf: f.eig.d
let field_6186 = 500;

// 858 obf: f.eig.g
let field_6187: string;
// 858 obf: f.eig.m
let field_6188: ShaderHistory | undefined = undefined;
// 858 obf: f.eig.D
let field_6189 = 0;
// 858 obf: f.eig.n
let field_6190: number | undefined = undefined;
// 858 obf: f.eig.e
const field_6191 = '0.3';
// 858 obf: f.eig.v
let field_6192: number | undefined = undefined;
// 858 obf: f.eig.C
let field_6193: unknown = undefined;
// 858 obf: f.eig.a
let field_6194: GLProgram | undefined = undefined;
// 858 obf: f.eig.q
let field_6195 = -1;

// 858 obf: f.eig.r
// 858 obf: f.eig
export class ShaderManager {
    private constructor() {}

    // 858 obf: f.eig._ejd
    static method_4298(arg0: boolean): void {
        field_6184 = arg0;
    }

    // 858 obf: f.eig._ejf
    static method_4299(arg0: number): void {
        field_6186 = arg0;
    }

    // 858 obf: f.eig._bg
    static init(arg0: {
        // 858 obf: f._bi
        field_5656: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 858 obf: f._taf
        field_5663: unknown;
        // 858 obf: f._tah
        field_5664: {
            getSize: () => number;
            method_4280: (arg0: number) => void;
            method_4279: (arg0: unknown) => void;
            getRecents: () => { field_5652: { id: unknown }; field_5653: unknown; field_5654: unknown }[];
        };
        // 858 obf: f._taj
        field_5665: unknown[];
    }): void {
        field_6178 = arg0.field_5656;
        method_4971();
        if (arg0.field_5663) {
            method_4970(arg0.field_5664 as ShaderHistory, arg0.field_5665);
        }
    }

    // 858 obf: f.eig._jl
    static resetPool(): void {
        if (field_6178 !== undefined) {
            const var1 = method_4969();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_4281();
            localStorage[var2 + 'usedShadersVersion'] = field_6191;
        }
    }

    // 858 obf: f.eig._ejg
    static method_4300(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_6179.method_4278();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_4289: () => unknown }).method_4289();
                if ((var5 as number) > Date.now() - field_6185) {
                    (var1.method_4277 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_4277)(
                        ShaderType.method_4276((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 858 obf: f.eig._ejh
    static method_4301(): boolean {
        return field_6190 !== undefined;
    }

    // 858 obf: f.eig._eji
    static method_4302(): number {
        return Math.floor((field_6189 * 100) / field_6188!.getSize());
    }

    // 858 obf: f.eig._ejj
    static method_4303(): boolean {
        return field_6181 > Date.now() - field_6182;
    }

    // 858 obf: f.eig._ejk
    static method_4304: () => void;

    // 858 obf: f.eig._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 858 obf: f.eig._ejq
    static bindShader: (
        arg0: {
            method_4296: () => number;
            method_4284: () => unknown;
            method_4294: () => void;
            method_4287: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_4292: () => void;
        },
        arg1: boolean
    ) => void;

    // 858 obf: f.eig._ejs
    static method_4305: () => void;

    // 858 obf: f.eig._eju
    static method_4306: () => void;

    // 858 obf: f.eig._bfd
    static mainDraw: () => void;

    // 858 obf: f.eig._bfc
    static mainLogic: () => void;
}

// 858 obf: f.eig.y
method_4969 = ShaderManager.method_4300;

// 858 obf: f.eig.b
method_4970 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_6187 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_6187 !== undefined && var2 === field_6191) {
        field_6188 = new ShaderHistory(field_6187);
        if (field_6188.getSize() < 1) {
            field_6188 = arg0;
        }
    } else {
        field_6188 = arg0;
    }
    if (field_6188 === undefined) {
        return;
    }
    field_6188.method_4280(Date.now() - field_6185);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_6188.method_4279(arg1[var3]);
        }
    }
    method_4973();
};

// 858 obf: f.eig.z
const method_4973 = () => {
    const var1 = Date.now();
    const var2 = field_6188!.getRecents();
    while (field_6189 < var2.length) {
        if (!field_6184) {
            field_6190 = setTimeout(method_4973, 1e3);
            return;
        }
        const var3 = var2[field_6189++];
        if (field_6179.getShader((var3.field_5652 as { id: number }).id, var3.field_5653) === undefined) {
            const var4 = method_4972((var3.field_5652 as { id: number }).id, var3.field_5653, true);
            if (var3.field_5654 !== undefined) {
                var4.method_4288(var3.field_5654);
            }
        }
        if (Date.now() - var1 >= field_6186) {
            field_6190 = setTimeout(method_4973, 1e3);
            return;
        }
    }
    field_6190 = undefined;
    field_6188 = undefined;
};

// 858 obf: f.eig.u
method_4971 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_4972 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_4972)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 858 obf: f.eig._ejk
ShaderManager.method_4304 = method_4971;

// 858 obf: f.eig.l
method_4972 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_4276(arg0);
    if (var2 === undefined) {
        throw new Error('1709 ' + arg0);
    }
    if (field_6181 > Date.now() - field_6182 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_6179.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_6179.getShader>) & typeof field_6179.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3: number = Date.now();
            var1 = new GLProgram({
                field_5655: arg0,
                field_5656: field_6178,
                field_5630: (
                    var2 as typeof var2 & {
                        field_5630: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_4264: () => unknown;
                        };
                    }
                ).field_5630,
                field_5631: (
                    var2 as typeof var2 & {
                        field_5631: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_4264: () => unknown;
                        };
                    }
                ).field_5631,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_6181 = Date.now();
            (field_6179.method_4277 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_6179.method_4277)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4: number = Date.now();
        var1 = new GLProgram({
            field_5655: arg0,
            field_5656: field_6178,
            field_5630: (
                var2 as typeof var2 & {
                    field_5630: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_4264: () => unknown;
                    };
                }
            ).field_5630,
            field_5631: (
                var2 as typeof var2 & {
                    field_5631: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_4264: () => unknown;
                    };
                }
            ).field_5631,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_6181 = Date.now();
        field_6179.method_4277(arg0, arg1, var1);
        return var1;
    }
};

// 858 obf: f.eig.s
const method_4974 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_6183;
    }
    if (arg0 !== field_6192 || (arg1.method_4267 as ((arg0: typeof field_6193) => boolean) & typeof arg1.method_4267)(field_6193) === false) {
        let var1 = field_6179.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_4972(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_6194!;
    }
};
// 858 obf: f.eig._ejp
ShaderManager.getShader = method_4974;

// 858 obf: f.eig._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_6194 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_6195 !== -1) {
                    var1 = field_6195;
                } else if (field_6194 !== undefined) {
                    var1 = field_6194.method_4296();
                }

                const var2 = arg0.method_4296();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_6178.incrementDisabledVAttAttrCount();
                    field_6178.gl.disableVertexAttribArray(var3);
                }
                if (field_6195 !== -1) {
                    var1 = -1;
                    field_6195 = -1;
                }
                if (arg0 !== field_6194) {
                    field_6178.gl.useProgram(arg0.method_4284());
                    arg0.method_4294();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_6178.incrementEnabledVAttAttrCount();
                    field_6178.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_6194 !== undefined) {
                    field_6195 = Math.max(field_6195, field_6194.method_4296());
                }
                field_6178.gl.useProgram(arg0.method_4284());
                arg0.method_4294();
            }
            arg0.method_4287();
            field_6192 = arg0.getID();
            field_6193 = arg0.getEffectList();
            field_6194 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_4292();
        }
    }
});

// 858 obf: f.eig._ejs
ShaderManager.method_4305 = (): void => {
    field_6192 = undefined;
    field_6193 = undefined;
    field_6194 = undefined;
};

// 858 obf: f.eig._eju
ShaderManager.method_4306 = (): void => {
    field_6179.clear();
    ShaderManager.method_4305();
};

// 858 obf: f.eig.A
const method_4975 = (): void => {
    ShaderManager.method_4305();
};
// 858 obf: f.eig._bfd
ShaderManager.mainDraw = method_4975;

// 858 obf: f.eig.B
const method_4976 = (): void => {};
// 858 obf: f.eig._bfc
ShaderManager.mainLogic = method_4976;
