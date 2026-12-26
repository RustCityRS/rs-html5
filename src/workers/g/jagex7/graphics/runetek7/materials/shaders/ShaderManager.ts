import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 822 obf: g.esi.y
let method_7128: () => ShaderHistory;
// 822 obf: g.esi.b
let method_7129: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 822 obf: g.esi.u
let method_7130: () => void;
// 822 obf: g.esi.l
let method_7131: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 822 obf: g.esi.t
const field_9482 = false;
// 822 obf: g.esi.o
let field_9483: {
    // 822 obf: g._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 822 obf: g.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 822 obf: g._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 822 obf: g.esi.i
const field_9484 = new ShaderCache();
// 822 obf: g.esi.j
const field_9485 = false;
// 822 obf: g.esi.h
let field_9486 = 0;
// 822 obf: g.esi.c
const field_9487 = 250;
// 822 obf: g.esi.k
const field_9488 = new EffectList();
// 822 obf: g.esi.x
let field_9489 = true;

// 822 obf: g.esi.E
const field_9490 = 2592e5;
// 822 obf: g.esi.d
let field_9491 = 500;

// 822 obf: g.esi.g
let field_9492: string;
// 822 obf: g.esi.m
let field_9493: ShaderHistory | undefined = undefined;
// 822 obf: g.esi.D
let field_9494 = 0;
// 822 obf: g.esi.n
let field_9495: number | undefined = undefined;
// 822 obf: g.esi.e
const field_9496 = '0.3';
// 822 obf: g.esi.v
let field_9497: number | undefined = undefined;
// 822 obf: g.esi.C
let field_9498: unknown = undefined;
// 822 obf: g.esi.a
let field_9499: GLProgram | undefined = undefined;
// 822 obf: g.esi.q
let field_9500 = -1;

// 822 obf: g.esi.r
// 822 obf: g.esi
export class ShaderManager {
    private constructor() {}

    // 822 obf: g.esi._ejd
    static method_6552(arg0: boolean): void {
        field_9489 = arg0;
    }

    // 822 obf: g.esi._ejf
    static method_6553(arg0: number): void {
        field_9491 = arg0;
    }

    // 822 obf: g.esi._bg
    static init(arg0: {
        // 822 obf: g._bi
        field_8725: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 822 obf: g._taf
        field_8864: unknown;
        // 822 obf: g._tah
        field_8865: {
            getSize: () => number;
            method_6550: (arg0: number) => void;
            method_6549: (arg0: unknown) => void;
            getRecents: () => { field_8863: { id: unknown }; field_8698: unknown; field_8813: unknown }[];
        };
        // 822 obf: g._taj
        field_8866: unknown[];
    }): void {
        field_9483 = arg0.field_8725;
        method_7130();
        if (arg0.field_8864) {
            method_7129(arg0.field_8865 as ShaderHistory, arg0.field_8866);
        }
    }

    // 822 obf: g.esi._jl
    static resetPool(): void {
        if (field_9483 !== undefined) {
            const var1 = method_7128();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_6551();
            localStorage[var2 + 'usedShadersVersion'] = field_9496;
        }
    }

    // 822 obf: g.esi._ejg
    static method_6554(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_9484.method_6548();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_6517: () => number }).method_6517();
                if (var5 > Date.now() - field_9490) {
                    var1.method_6547(
                        ShaderType.method_6545((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 822 obf: g.esi._ejh
    static method_6555(): boolean {
        return field_9495 !== undefined;
    }

    // 822 obf: g.esi._eji
    static method_6556(): number {
        return Math.floor((field_9494 * 100) / field_9493!.getSize());
    }

    // 822 obf: g.esi._ejj
    static method_6557(): boolean {
        return field_9486 > Date.now() - field_9487;
    }

    // 822 obf: g.esi._ejk
    static method_6558: () => void;

    // 822 obf: g.esi._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 822 obf: g.esi._ejq
    static bindShader: (
        arg0: {
            method_6524: () => number;
            method_6512: () => unknown;
            method_6522: () => void;
            method_6515: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_6520: () => void;
        },
        arg1: boolean
    ) => void;

    // 822 obf: g.esi._ejs
    static method_6559: () => void;

    // 822 obf: g.esi._eju
    static method_6560: () => void;

    // 822 obf: g.esi._bfd
    static mainDraw: () => void;

    // 822 obf: g.esi._bfc
    static mainLogic: () => void;
}

// 822 obf: g.esi.y
method_7128 = ShaderManager.method_6554;

// 822 obf: g.esi.b
method_7129 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_9492 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_9492 !== undefined && var2 === field_9496) {
        field_9493 = new ShaderHistory(field_9492);
        if (field_9493.getSize() < 1) {
            field_9493 = arg0;
        }
    } else {
        field_9493 = arg0;
    }
    if (field_9493 === undefined) {
        return;
    }
    field_9493.method_6550(Date.now() - field_9490);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_9493.method_6549(arg1[var3]);
        }
    }
    method_7132();
};

// 822 obf: g.esi.z
const method_7132 = () => {
    const var1 = Date.now();
    const var2 = field_9493!.getRecents();
    while (field_9494 < var2.length) {
        if (!field_9489) {
            field_9495 = setTimeout(method_7132, 1e3);
            return;
        }
        const var3 = var2[field_9494++];
        if (field_9484.getShader((var3.field_8863 as { id: number }).id, var3.field_8698) === undefined) {
            const var4 = method_7131((var3.field_8863 as { id: number }).id, var3.field_8698, true);
            if (var3.field_8813 !== undefined) {
                var4.method_6516(var3.field_8813);
            }
        }
        if (Date.now() - var1 >= field_9491) {
            field_9495 = setTimeout(method_7132, 1e3);
            return;
        }
    }
    field_9495 = undefined;
    field_9493 = undefined;
};

// 822 obf: g.esi.u
method_7130 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_7131 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_7131)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 822 obf: g.esi._ejk
ShaderManager.method_6558 = method_7130;

// 822 obf: g.esi.l
method_7131 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_6545(arg0);
    if (var2 === undefined) {
        throw new Error('2433 ' + arg0);
    }
    if (field_9486 > Date.now() - field_9487 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_9484.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_9484.getShader>) & typeof field_9484.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3 = Date.now();
            var1 = new GLProgram({
                field_8809: arg0,
                field_8725: field_9483,
                field_8810: (
                    var2 as typeof var2 & {
                        field_8810: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6464: () => unknown;
                        };
                    }
                ).field_8810,
                field_8811: (
                    var2 as typeof var2 & {
                        field_8811: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_6464: () => unknown;
                        };
                    }
                ).field_8811,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_9486 = Date.now();
            (field_9484.method_6547 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_9484.method_6547)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4 = Date.now();
        var1 = new GLProgram({
            field_8809: arg0,
            field_8725: field_9483,
            field_8810: (
                var2 as typeof var2 & {
                    field_8810: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6464: () => unknown;
                    };
                }
            ).field_8810,
            field_8811: (
                var2 as typeof var2 & {
                    field_8811: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_6464: () => unknown;
                    };
                }
            ).field_8811,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_9486 = Date.now();
        field_9484.method_6547(arg0, arg1, var1);
        return var1;
    }
};

// 822 obf: g.esi.s
const method_7133 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_9488;
    }
    if (arg0 !== field_9497 || (arg1.method_6476 as ((arg0: typeof field_9498) => boolean) & typeof arg1.method_6476)(field_9498) === false) {
        let var1 = field_9484.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_7131(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_9499!;
    }
};
// 822 obf: g.esi._ejp
ShaderManager.getShader = method_7133;

// 822 obf: g.esi._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_9499 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_9500 !== -1) {
                    var1 = field_9500;
                } else if (field_9499 !== undefined) {
                    var1 = field_9499.method_6524();
                }

                const var2 = arg0.method_6524();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_9483.incrementDisabledVAttAttrCount();
                    field_9483.gl.disableVertexAttribArray(var3);
                }
                if (field_9500 !== -1) {
                    var1 = -1;
                    field_9500 = -1;
                }
                if (arg0 !== field_9499) {
                    field_9483.gl.useProgram(arg0.method_6512());
                    arg0.method_6522();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_9483.incrementEnabledVAttAttrCount();
                    field_9483.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_9499 !== undefined) {
                    field_9500 = Math.max(field_9500, field_9499.method_6524());
                }
                field_9483.gl.useProgram(arg0.method_6512());
                arg0.method_6522();
            }
            arg0.method_6515();
            field_9497 = arg0.getID();
            field_9498 = arg0.getEffectList();
            field_9499 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_6520();
        }
    }
});

// 822 obf: g.esi._ejs
ShaderManager.method_6559 = (): void => {
    field_9497 = undefined;
    field_9498 = undefined;
    field_9499 = undefined;
};

// 822 obf: g.esi._eju
ShaderManager.method_6560 = (): void => {
    field_9484.clear();
    ShaderManager.method_6559();
};

// 822 obf: g.esi.A
const method_7134 = (): void => {
    ShaderManager.method_6559();
};
// 822 obf: g.esi._bfd
ShaderManager.mainDraw = method_7134;

// 822 obf: g.esi.B
const method_7135 = (): void => {};
// 822 obf: g.esi._bfc
ShaderManager.mainLogic = method_7135;
