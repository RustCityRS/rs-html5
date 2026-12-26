import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 855 obf: h.esi.y
let method_7115: () => ShaderHistory;
// 855 obf: h.esi.b
let method_7116: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 855 obf: h.esi.u
let method_7117: () => void;
// 855 obf: h.esi.l
let method_7118: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 855 obf: h.esi.t
const field_9455 = false;
// 855 obf: h.esi.o
let field_9456: {
    // 855 obf: h._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 855 obf: h.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 855 obf: h._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 855 obf: h.esi.i
const field_9457 = new ShaderCache();
// 855 obf: h.esi.j
const field_9458 = false;
// 855 obf: h.esi.h
let field_9459 = 0;
// 855 obf: h.esi.c
const field_9460 = 250;
// 855 obf: h.esi.k
const field_9461 = new EffectList();
// 855 obf: h.esi.x
let field_9462 = true;

// 855 obf: h.esi.E
const field_9463 = 2592e5;
// 855 obf: h.esi.d
let field_9464 = 500;

// 855 obf: h.esi.g
let field_9465: string;
// 855 obf: h.esi.m
let field_9466: ShaderHistory | undefined = undefined;
// 855 obf: h.esi.D
let field_9467 = 0;
// 855 obf: h.esi.n
let field_9468: number | undefined = undefined;
// 855 obf: h.esi.e
const field_9469 = '0.3';
// 855 obf: h.esi.v
let field_9470: number | undefined = undefined;
// 855 obf: h.esi.C
let field_9471: unknown = undefined;
// 855 obf: h.esi.a
let field_9472: GLProgram | undefined = undefined;
// 855 obf: h.esi.q
let field_9473 = -1;

// 855 obf: h.esi.r
// 855 obf: h.esi
export class ShaderManager {
    private constructor() {}

    // 855 obf: h.esi._ejd
    static method_6541(arg0: boolean): void {
        field_9462 = arg0;
    }

    // 855 obf: h.esi._ejf
    static method_6542(arg0: number): void {
        field_9464 = arg0;
    }

    // 855 obf: h.esi._bg
    static init(arg0: {
        // 855 obf: h._bi
        field_8698: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 855 obf: h._taf
        field_8837: unknown;
        // 855 obf: h._tah
        field_8838: {
            getSize: () => number;
            method_6539: (arg0: number) => void;
            method_6538: (arg0: unknown) => void;
            getRecents: () => { field_8836: { id: unknown }; field_8671: unknown; field_8786: unknown }[];
        };
        // 855 obf: h._taj
        field_8839: unknown[];
    }): void {
        field_9456 = arg0.field_8698;
        method_7117();
        if (arg0.field_8837) {
            method_7116(arg0.field_8838 as ShaderHistory, arg0.field_8839);
        }
    }

    // 855 obf: h.esi._jl
    static resetPool(): void {
        if (field_9456 !== undefined) {
            const var1 = method_7115();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_6540();
            localStorage[var2 + 'usedShadersVersion'] = field_9469;
        }
    }

    // 855 obf: h.esi._ejg
    static method_6543(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_9457.method_6537();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_6506: () => number }).method_6506();
                if (var5 > Date.now() - field_9463) {
                    var1.method_6536(
                        ShaderType.method_6534((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 855 obf: h.esi._ejh
    static method_6544(): boolean {
        return field_9468 !== undefined;
    }

    // 855 obf: h.esi._eji
    static method_6545(): number {
        return Math.floor((field_9467 * 100) / field_9466!.getSize());
    }

    // 855 obf: h.esi._ejj
    static method_6546(): boolean {
        return field_9459 > Date.now() - field_9460;
    }

    // 855 obf: h.esi._ejk
    static method_6547: () => void;

    // 855 obf: h.esi._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 855 obf: h.esi._ejq
    static bindShader: (
        arg0: {
            method_6513: () => number;
            method_6501: () => unknown;
            method_6511: () => void;
            method_6504: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_6509: () => void;
        },
        arg1: boolean
    ) => void;

    // 855 obf: h.esi._ejs
    static method_6548: () => void;

    // 855 obf: h.esi._eju
    static method_6549: () => void;

    // 855 obf: h.esi._bfd
    static mainDraw: () => void;

    // 855 obf: h.esi._bfc
    static mainLogic: () => void;
}

// 855 obf: h.esi.y
method_7115 = ShaderManager.method_6543;

// 855 obf: h.esi.b
method_7116 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_9465 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_9465 !== undefined && var2 === field_9469) {
        field_9466 = new ShaderHistory(field_9465);
        if (field_9466.getSize() < 1) {
            field_9466 = arg0;
        }
    } else {
        field_9466 = arg0;
    }
    if (field_9466 === undefined) {
        return;
    }
    field_9466.method_6539(Date.now() - field_9463);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_9466.method_6538(arg1[var3]);
        }
    }
    method_7119();
};

// 855 obf: h.esi.z
const method_7119 = () => {
    const var1 = Date.now();
    const var2 = field_9466!.getRecents();
    while (field_9467 < var2.length) {
        if (!field_9462) {
            field_9468 = setTimeout(method_7119, 1e3);
            return;
        }
        const var3 = var2[field_9467++];
        if (field_9457.getShader((var3.field_8836 as { id: number }).id, var3.field_8671) === undefined) {
            const var4 = method_7118((var3.field_8836 as { id: number }).id, var3.field_8671, true);
            if (var3.field_8786 !== undefined) {
                var4.method_6505(var3.field_8786);
            }
        }
        if (Date.now() - var1 >= field_9464) {
            field_9468 = setTimeout(method_7119, 1e3);
            return;
        }
    }
    field_9468 = undefined;
    field_9466 = undefined;
};

// 855 obf: h.esi.u
method_7117 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_7118 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_7118)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 855 obf: h.esi._ejk
ShaderManager.method_6547 = method_7117;

// 855 obf: h.esi.l
method_7118 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_6534(arg0);
    if (var2 === undefined) {
        throw new Error('2433 ' + arg0);
    }
    if (field_9459 > Date.now() - field_9460 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_9457.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_9457.getShader>) & typeof field_9457.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3 = Date.now();
            var1 = new GLProgram({
                field_8782: arg0,
                field_8698: field_9456,
                field_8783: (
                    var2 as typeof var2 & {
                        field_8783: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6453: () => unknown;
                        };
                    }
                ).field_8783,
                field_8784: (
                    var2 as typeof var2 & {
                        field_8784: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6453: () => unknown;
                        };
                    }
                ).field_8784,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_9459 = Date.now();
            (field_9457.method_6536 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_9457.method_6536)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4 = Date.now();
        var1 = new GLProgram({
            field_8782: arg0,
            field_8698: field_9456,
            field_8783: (
                var2 as typeof var2 & {
                    field_8783: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6453: () => unknown;
                    };
                }
            ).field_8783,
            field_8784: (
                var2 as typeof var2 & {
                    field_8784: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6453: () => unknown;
                    };
                }
            ).field_8784,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_9459 = Date.now();
        field_9457.method_6536(arg0, arg1, var1);
        return var1;
    }
};

// 855 obf: h.esi.s
const method_7120 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_9461;
    }
    if (arg0 !== field_9470 || (arg1.method_6465 as ((arg0: typeof field_9471) => boolean) & typeof arg1.method_6465)(field_9471) === false) {
        let var1 = field_9457.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_7118(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_9472!;
    }
};
// 855 obf: h.esi._ejp
ShaderManager.getShader = method_7120;

// 855 obf: h.esi._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_9472 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_9473 !== -1) {
                    var1 = field_9473;
                } else if (field_9472 !== undefined) {
                    var1 = field_9472.method_6513();
                }

                const var2 = arg0.method_6513();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_9456.incrementDisabledVAttAttrCount();
                    field_9456.gl.disableVertexAttribArray(var3);
                }
                if (field_9473 !== -1) {
                    var1 = -1;
                    field_9473 = -1;
                }
                if (arg0 !== field_9472) {
                    field_9456.gl.useProgram(arg0.method_6501());
                    arg0.method_6511();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_9456.incrementEnabledVAttAttrCount();
                    field_9456.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_9472 !== undefined) {
                    field_9473 = Math.max(field_9473, field_9472.method_6513());
                }
                field_9456.gl.useProgram(arg0.method_6501());
                arg0.method_6511();
            }
            arg0.method_6504();
            field_9470 = arg0.getID();
            field_9471 = arg0.getEffectList();
            field_9472 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_6509();
        }
    }
});

// 855 obf: h.esi._ejs
ShaderManager.method_6548 = (): void => {
    field_9470 = undefined;
    field_9471 = undefined;
    field_9472 = undefined;
};

// 855 obf: h.esi._eju
ShaderManager.method_6549 = (): void => {
    field_9457.clear();
    ShaderManager.method_6548();
};

// 855 obf: h.esi.A
const method_7121 = (): void => {
    ShaderManager.method_6548();
};
// 855 obf: h.esi._bfd
ShaderManager.mainDraw = method_7121;

// 855 obf: h.esi.B
const method_7122 = (): void => {};
// 855 obf: h.esi._bfc
ShaderManager.mainLogic = method_7122;
