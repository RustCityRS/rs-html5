import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 822 obf: e.eig.y
let method_6168: () => ShaderHistory;
// 822 obf: e.eig.b
let method_6169: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 822 obf: e.eig.u
let method_6170: () => void;
// 822 obf: e.eig.l
let method_6171: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 822 obf: e.eig.t
const field_7921 = false;
// 822 obf: e.eig.o
let field_7922: {
    // 822 obf: e._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 822 obf: e.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 822 obf: e._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 822 obf: e.eig.i
const field_7923 = new ShaderCache();
// 822 obf: e.eig.j
const field_7924 = false;
// 822 obf: e.eig.h
let field_7925 = 0;
// 822 obf: e.eig.c
const field_7926 = 250;
// 822 obf: e.eig.k
const field_7927 = new EffectList();
// 822 obf: e.eig.x
let field_7928 = true;

// 822 obf: e.eig.E
const field_7929 = 2592e5;
// 822 obf: e.eig.d
let field_7930 = 500;

// 822 obf: e.eig.g
let field_7931: string;
// 822 obf: e.eig.m
let field_7932: ShaderHistory | undefined = undefined;
// 822 obf: e.eig.D
let field_7933 = 0;
// 822 obf: e.eig.n
let field_7934: number | undefined = undefined;
// 822 obf: e.eig.e
const field_7935 = '0.3';
// 822 obf: e.eig.v
let field_7936: number | undefined = undefined;
// 822 obf: e.eig.C
let field_7937: unknown = undefined;
// 822 obf: e.eig.a
let field_7938: GLProgram | undefined = undefined;
// 822 obf: e.eig.q
let field_7939 = -1;

// 822 obf: e.eig.r
// 822 obf: e.eig
export class ShaderManager {
    private constructor() {}

    // 822 obf: e.eig._ejd
    static method_5503(arg0: boolean): void {
        field_7928 = arg0;
    }

    // 822 obf: e.eig._ejf
    static method_5504(arg0: number): void {
        field_7930 = arg0;
    }

    // 822 obf: e.eig._bg
    static init(arg0: {
        // 822 obf: e._bi
        field_7407: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 822 obf: e._taf
        field_7414: unknown;
        // 822 obf: e._tah
        field_7415: {
            getSize: () => number;
            method_5485: (arg0: number) => void;
            method_5484: (arg0: unknown) => void;
            getRecents: () => { field_7403: { id: unknown }; field_7404: unknown; field_7405: unknown }[];
        };
        // 822 obf: e._taj
        field_7416: unknown[];
    }): void {
        field_7922 = arg0.field_7407;
        method_6170();
        if (arg0.field_7414) {
            method_6169(arg0.field_7415 as ShaderHistory, arg0.field_7416);
        }
    }

    // 822 obf: e.eig._jl
    static resetPool(): void {
        if (field_7922 !== undefined) {
            const var1 = method_6168();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_5486();
            localStorage[var2 + 'usedShadersVersion'] = field_7935;
        }
    }

    // 822 obf: e.eig._ejg
    static method_5505(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_7923.method_5483();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_5494: () => unknown }).method_5494();
                if ((var5 as number) > Date.now() - field_7929) {
                    (var1.method_5482 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_5482)(
                        ShaderType.method_5481((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 822 obf: e.eig._ejh
    static method_5506(): boolean {
        return field_7934 !== undefined;
    }

    // 822 obf: e.eig._eji
    static method_5507(): number {
        return Math.floor((field_7933 * 100) / field_7932!.getSize());
    }

    // 822 obf: e.eig._ejj
    static method_5508(): boolean {
        return field_7925 > Date.now() - field_7926;
    }

    // 822 obf: e.eig._ejk
    static method_5509: () => void;

    // 822 obf: e.eig._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 822 obf: e.eig._ejq
    static bindShader: (
        arg0: {
            method_5501: () => number;
            method_5489: () => unknown;
            method_5499: () => void;
            method_5492: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_5497: () => void;
        },
        arg1: boolean
    ) => void;

    // 822 obf: e.eig._ejs
    static method_5510: () => void;

    // 822 obf: e.eig._eju
    static method_5511: () => void;

    // 822 obf: e.eig._bfd
    static mainDraw: () => void;

    // 822 obf: e.eig._bfc
    static mainLogic: () => void;
}

// 822 obf: e.eig.y
method_6168 = ShaderManager.method_5505;

// 822 obf: e.eig.b
method_6169 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_7931 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_7931 !== undefined && var2 === field_7935) {
        field_7932 = new ShaderHistory(field_7931);
        if (field_7932.getSize() < 1) {
            field_7932 = arg0;
        }
    } else {
        field_7932 = arg0;
    }
    if (field_7932 === undefined) {
        return;
    }
    field_7932.method_5485(Date.now() - field_7929);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_7932.method_5484(arg1[var3]);
        }
    }
    method_6172();
};

// 822 obf: e.eig.z
const method_6172 = () => {
    const var1 = Date.now();
    const var2 = field_7932!.getRecents();
    while (field_7933 < var2.length) {
        if (!field_7928) {
            field_7934 = setTimeout(method_6172, 1e3);
            return;
        }
        const var3 = var2[field_7933++];
        if (field_7923.getShader((var3.field_7403 as { id: number }).id, var3.field_7404) === undefined) {
            const var4 = method_6171((var3.field_7403 as { id: number }).id, var3.field_7404, true);
            if (var3.field_7405 !== undefined) {
                var4.method_5493(var3.field_7405);
            }
        }
        if (Date.now() - var1 >= field_7930) {
            field_7934 = setTimeout(method_6172, 1e3);
            return;
        }
    }
    field_7934 = undefined;
    field_7932 = undefined;
};

// 822 obf: e.eig.u
method_6170 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_6171 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_6171)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 822 obf: e.eig._ejk
ShaderManager.method_5509 = method_6170;

// 822 obf: e.eig.l
method_6171 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_5481(arg0);
    if (var2 === undefined) {
        throw new Error('1709 ' + arg0);
    }
    if (field_7925 > Date.now() - field_7926 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_7923.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_7923.getShader>) & typeof field_7923.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3: number = Date.now();
            var1 = new GLProgram({
                field_7406: arg0,
                field_7407: field_7922,
                field_7381: (
                    var2 as typeof var2 & {
                        field_7381: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5469: () => unknown;
                        };
                    }
                ).field_7381,
                field_7382: (
                    var2 as typeof var2 & {
                        field_7382: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5469: () => unknown;
                        };
                    }
                ).field_7382,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_7925 = Date.now();
            (field_7923.method_5482 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_7923.method_5482)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4: number = Date.now();
        var1 = new GLProgram({
            field_7406: arg0,
            field_7407: field_7922,
            field_7381: (
                var2 as typeof var2 & {
                    field_7381: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5469: () => unknown;
                    };
                }
            ).field_7381,
            field_7382: (
                var2 as typeof var2 & {
                    field_7382: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5469: () => unknown;
                    };
                }
            ).field_7382,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_7925 = Date.now();
        field_7923.method_5482(arg0, arg1, var1);
        return var1;
    }
};

// 822 obf: e.eig.s
const method_6173 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_7927;
    }
    if (arg0 !== field_7936 || (arg1.method_5472 as ((arg0: typeof field_7937) => boolean) & typeof arg1.method_5472)(field_7937) === false) {
        let var1 = field_7923.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_6171(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_7938!;
    }
};
// 822 obf: e.eig._ejp
ShaderManager.getShader = method_6173;

// 822 obf: e.eig._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_7938 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_7939 !== -1) {
                    var1 = field_7939;
                } else if (field_7938 !== undefined) {
                    var1 = field_7938.method_5501();
                }

                const var2 = arg0.method_5501();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_7922.incrementDisabledVAttAttrCount();
                    field_7922.gl.disableVertexAttribArray(var3);
                }
                if (field_7939 !== -1) {
                    var1 = -1;
                    field_7939 = -1;
                }
                if (arg0 !== field_7938) {
                    field_7922.gl.useProgram(arg0.method_5489());
                    arg0.method_5499();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_7922.incrementEnabledVAttAttrCount();
                    field_7922.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_7938 !== undefined) {
                    field_7939 = Math.max(field_7939, field_7938.method_5501());
                }
                field_7922.gl.useProgram(arg0.method_5489());
                arg0.method_5499();
            }
            arg0.method_5492();
            field_7936 = arg0.getID();
            field_7937 = arg0.getEffectList();
            field_7938 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_5497();
        }
    }
});

// 822 obf: e.eig._ejs
ShaderManager.method_5510 = (): void => {
    field_7936 = undefined;
    field_7937 = undefined;
    field_7938 = undefined;
};

// 822 obf: e.eig._eju
ShaderManager.method_5511 = (): void => {
    field_7923.clear();
    ShaderManager.method_5510();
};

// 822 obf: e.eig.A
const method_6174 = (): void => {
    ShaderManager.method_5510();
};
// 822 obf: e.eig._bfd
ShaderManager.mainDraw = method_6174;

// 822 obf: e.eig.B
const method_6175 = (): void => {};
// 822 obf: e.eig._bfc
ShaderManager.mainLogic = method_6175;
