import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

// 789 obf: e.eig.y
let method_6013: () => ShaderHistory;
// 789 obf: e.eig.b
let method_6014: (arg0: ShaderHistory, arg1?: unknown[]) => void;
// 789 obf: e.eig.u
let method_6015: () => void;
// 789 obf: e.eig.l
let method_6016: (arg0: number, arg1: EffectList, arg2: boolean) => GLProgram;

// 789 obf: e.eig.t
const field_7694 = false;
// 789 obf: e.eig.o
let field_7695: {
    // 789 obf: e._dmm
    incrementDisabledVAttAttrCount: () => void;
    // 789 obf: e.gl
    gl: {
        disableVertexAttribArray: (arg0: number) => void;
        useProgram: (arg0: unknown) => void;
        enableVertexAttribArray: (arg0: number) => void;
    };

    // 789 obf: e._dmk
    incrementEnabledVAttAttrCount: () => void;
};
// 789 obf: e.eig.i
const field_7696 = new ShaderCache();
// 789 obf: e.eig.j
const field_7697 = false;
// 789 obf: e.eig.h
let field_7698 = 0;
// 789 obf: e.eig.c
const field_7699 = 250;
// 789 obf: e.eig.k
const field_7700 = new EffectList();
// 789 obf: e.eig.x
let field_7701 = true;

// 789 obf: e.eig.E
const field_7702 = 2592e5;
// 789 obf: e.eig.d
let field_7703 = 500;

// 789 obf: e.eig.g
let field_7704: string;
// 789 obf: e.eig.m
let field_7705: ShaderHistory | undefined = undefined;
// 789 obf: e.eig.D
let field_7706 = 0;
// 789 obf: e.eig.n
let field_7707: number | undefined = undefined;
// 789 obf: e.eig.e
const field_7708 = '0.3';
// 789 obf: e.eig.v
let field_7709: number | undefined = undefined;
// 789 obf: e.eig.C
let field_7710: unknown = undefined;
// 789 obf: e.eig.a
let field_7711: GLProgram | undefined = undefined;
// 789 obf: e.eig.q
let field_7712 = -1;

// 789 obf: e.eig.r
// 789 obf: e.eig
export class ShaderManager {
    private constructor() {}

    // 789 obf: e.eig._ejd
    static method_5351(arg0: boolean): void {
        field_7701 = arg0;
    }

    // 789 obf: e.eig._ejf
    static method_5352(arg0: number): void {
        field_7703 = arg0;
    }

    // 789 obf: e.eig._bg
    static init(arg0: {
        // 789 obf: e._bi
        field_7184: {
            incrementDisabledVAttAttrCount: () => void;
            gl: {
                disableVertexAttribArray: (arg0: number) => void;
                useProgram: (arg0: unknown) => void;
                enableVertexAttribArray: (arg0: number) => void;
            };
            incrementEnabledVAttAttrCount: () => void;
        };
        // 789 obf: e._taf
        field_7191: unknown;
        // 789 obf: e._tah
        field_7192: {
            getSize: () => number;
            method_5333: (arg0: number) => void;
            method_5332: (arg0: unknown) => void;
            getRecents: () => { field_7180: { id: unknown }; field_7181: unknown; field_7182: unknown }[];
        };
        // 789 obf: e._taj
        field_7193: unknown[];
    }): void {
        field_7695 = arg0.field_7184;
        method_6015();
        if (arg0.field_7191) {
            method_6014(arg0.field_7192 as ShaderHistory, arg0.field_7193);
        }
    }

    // 789 obf: e.eig._jl
    static resetPool(): void {
        if (field_7695 !== undefined) {
            const var1 = method_6013();
            const var2 = LocalStoragePath.resolve();
            localStorage[var2 + 'usedShaders'] = var1.method_5334();
            localStorage[var2 + 'usedShadersVersion'] = field_7708;
        }
    }

    // 789 obf: e.eig._ejg
    static method_5353(): ShaderHistory {
        const var1 = new ShaderHistory();
        const var2 = field_7696.method_5331();
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3];
            try {
                const var5 = (var4 as { method_5342: () => unknown }).method_5342();
                if ((var5 as number) > Date.now() - field_7702) {
                    (var1.method_5330 as ((arg0: unknown, arg1: EffectList, arg2: typeof var5) => void) & typeof var1.method_5330)(
                        ShaderType.method_5329((var4 as { getID: () => number }).getID()),
                        (var4 as { getEffectList: () => EffectList }).getEffectList(),
                        var5
                    );
                }
            } catch ($ex) {}
        }
        return var1;
    }

    // 789 obf: e.eig._ejh
    static method_5354(): boolean {
        return field_7707 !== undefined;
    }

    // 789 obf: e.eig._eji
    static method_5355(): number {
        return Math.floor((field_7706 * 100) / field_7705!.getSize());
    }

    // 789 obf: e.eig._ejj
    static method_5356(): boolean {
        return field_7698 > Date.now() - field_7699;
    }

    // 789 obf: e.eig._ejk
    static method_5357: () => void;

    // 789 obf: e.eig._ejp
    static getShader: (arg0: number, arg1?: EffectList) => GLProgram;

    // 789 obf: e.eig._ejq
    static bindShader: (
        arg0: {
            method_5349: () => number;
            method_5337: () => unknown;
            method_5347: () => void;
            method_5340: () => void;
            getID: () => number;
            getEffectList: () => unknown;
            method_5345: () => void;
        },
        arg1: boolean
    ) => void;

    // 789 obf: e.eig._ejs
    static method_5358: () => void;

    // 789 obf: e.eig._eju
    static method_5359: () => void;

    // 789 obf: e.eig._bfd
    static mainDraw: () => void;

    // 789 obf: e.eig._bfc
    static mainLogic: () => void;
}

// 789 obf: e.eig.y
method_6013 = ShaderManager.method_5353;

// 789 obf: e.eig.b
method_6014 = (arg0, arg1?: unknown[]) => {
    const var1 = LocalStoragePath.resolve();
    field_7704 = localStorage[var1 + 'usedShaders'];
    const var2: string | undefined = localStorage[var1 + 'usedShadersVersion'];
    if (field_7704 !== undefined && var2 === field_7708) {
        field_7705 = new ShaderHistory(field_7704);
        if (field_7705.getSize() < 1) {
            field_7705 = arg0;
        }
    } else {
        field_7705 = arg0;
    }
    if (field_7705 === undefined) {
        return;
    }
    field_7705.method_5333(Date.now() - field_7702);
    if (arg1 !== undefined) {
        for (let var3 = 0; var3 < arg1.length; var3++) {
            field_7705.method_5332(arg1[var3]);
        }
    }
    method_6017();
};

// 789 obf: e.eig.z
const method_6017 = () => {
    const var1 = Date.now();
    const var2 = field_7705!.getRecents();
    while (field_7706 < var2.length) {
        if (!field_7701) {
            field_7707 = setTimeout(method_6017, 1e3);
            return;
        }
        const var3 = var2[field_7706++];
        if (field_7696.getShader((var3.field_7180 as { id: number }).id, var3.field_7181) === undefined) {
            const var4 = method_6016((var3.field_7180 as { id: number }).id, var3.field_7181, true);
            if (var3.field_7182 !== undefined) {
                var4.method_5341(var3.field_7182);
            }
        }
        if (Date.now() - var1 >= field_7703) {
            field_7707 = setTimeout(method_6017, 1e3);
            return;
        }
    }
    field_7707 = undefined;
    field_7705 = undefined;
};

// 789 obf: e.eig.u
method_6015 = (): void => {
    let var1 = 0;
    for (const var2 in ShaderType) {
        const var3 = (ShaderType as typeof ShaderType & Record<string, unknown>)[var2];
        const var4 = (var3 as { effectList$1: unknown }).effectList$1;
        if (var4 !== undefined) {
            (method_6016 as ((arg0: number, arg1: typeof var4, arg2: boolean) => GLProgram) & typeof method_6016)(
                (var3 as { id: number }).id,
                var4,
                true
            );
            var1++;
        }
    }
};
// 789 obf: e.eig._ejk
ShaderManager.method_5357 = method_6015;

// 789 obf: e.eig.l
method_6016 = (arg0: number, arg1: EffectList, arg2: boolean) => {
    let var1: GLProgram | undefined;

    const var2 = ShaderType.method_5329(arg0);
    if (var2 === undefined) {
        throw new Error('1709 ' + arg0);
    }
    if (field_7698 > Date.now() - field_7699 && (var2 as typeof var2 & { effectList$1: unknown }).effectList$1 !== undefined && !arg2) {
        var1 = (
            field_7696.getShader as ((arg0: number, arg1: unknown) => ReturnType<typeof field_7696.getShader>) & typeof field_7696.getShader
        )(arg0, (var2 as typeof var2 & { effectList$1: unknown }).effectList$1);
        if (var1 === undefined) {
            const var3: number = Date.now();
            var1 = new GLProgram({
                field_7183: arg0,
                field_7184: field_7695,
                field_7158: (
                    var2 as typeof var2 & {
                        field_7158: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5317: () => unknown;
                        };
                    }
                ).field_7158,
                field_7159: (
                    var2 as typeof var2 & {
                        field_7159: {
                            getSource: (arg0: unknown) => unknown;
                            getShaderConstants: (arg0: unknown) => unknown[];
                            method_5317: () => unknown;
                        };
                    }
                ).field_7159,
                effectList$0: arg1.derive((var2 as typeof var2 & { effectList$1: number[] }).effectList$1, true)
            });
            field_7698 = Date.now();
            (field_7696.method_5330 as ((arg0: number, arg1: unknown, arg2: typeof var1) => void) & typeof field_7696.method_5330)(
                arg0,
                (var2 as typeof var2 & { effectList$1: unknown }).effectList$1,
                var1
            );
        }
        return var1;
    } else {
        const var4: number = Date.now();
        var1 = new GLProgram({
            field_7183: arg0,
            field_7184: field_7695,
            field_7158: (
                var2 as typeof var2 & {
                    field_7158: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5317: () => unknown;
                    };
                }
            ).field_7158,
            field_7159: (
                var2 as typeof var2 & {
                    field_7159: {
                        getSource: (arg0: unknown) => unknown;
                        getShaderConstants: (arg0: unknown) => unknown[];
                        method_5317: () => unknown;
                    };
                }
            ).field_7159,
            effectList$0: (arg1.derive as ((arg0: undefined, arg1: boolean) => EffectList) & typeof arg1.derive)(undefined, true)
        });
        field_7698 = Date.now();
        field_7696.method_5330(arg0, arg1, var1);
        return var1;
    }
};

// 789 obf: e.eig.s
const method_6018 = (arg0: number, arg1?: EffectList) => {
    if (arg1 === undefined) {
        arg1 = field_7700;
    }
    if (arg0 !== field_7709 || (arg1.method_5320 as ((arg0: typeof field_7710) => boolean) & typeof arg1.method_5320)(field_7710) === false) {
        let var1 = field_7696.getShader(arg0, arg1);
        if (var1 === undefined) {
            var1 = method_6016(arg0, arg1, false);
        }
        return var1;
    } else {
        return field_7711!;
    }
};
// 789 obf: e.eig._ejp
ShaderManager.getShader = method_6018;

// 789 obf: e.eig._ejq
Object.defineProperty(ShaderManager, 'bindShader', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: GLProgram, arg1: boolean): void => {
        if (arg0 !== field_7711 || arg1) {
            if (arg1) {
                let var1 = -1;
                if (field_7712 !== -1) {
                    var1 = field_7712;
                } else if (field_7711 !== undefined) {
                    var1 = field_7711.method_5349();
                }

                const var2 = arg0.method_5349();
                for (let var3 = var2 + 1; var3 <= var1; var3++) {
                    field_7695.incrementDisabledVAttAttrCount();
                    field_7695.gl.disableVertexAttribArray(var3);
                }
                if (field_7712 !== -1) {
                    var1 = -1;
                    field_7712 = -1;
                }
                if (arg0 !== field_7711) {
                    field_7695.gl.useProgram(arg0.method_5337());
                    arg0.method_5347();
                }
                for (let var4 = var1 + 1; var4 <= var2; var4++) {
                    field_7695.incrementEnabledVAttAttrCount();
                    field_7695.gl.enableVertexAttribArray(var4);
                }
            } else {
                if (field_7711 !== undefined) {
                    field_7712 = Math.max(field_7712, field_7711.method_5349());
                }
                field_7695.gl.useProgram(arg0.method_5337());
                arg0.method_5347();
            }
            arg0.method_5340();
            field_7709 = arg0.getID();
            field_7710 = arg0.getEffectList();
            field_7711 = arg0;
        }
        if (arg0 !== undefined) {
            arg0.method_5345();
        }
    }
});

// 789 obf: e.eig._ejs
ShaderManager.method_5358 = (): void => {
    field_7709 = undefined;
    field_7710 = undefined;
    field_7711 = undefined;
};

// 789 obf: e.eig._eju
ShaderManager.method_5359 = (): void => {
    field_7696.clear();
    ShaderManager.method_5358();
};

// 789 obf: e.eig.A
const method_6019 = (): void => {
    ShaderManager.method_5358();
};
// 789 obf: e.eig._bfd
ShaderManager.mainDraw = method_6019;

// 789 obf: e.eig.B
const method_6020 = (): void => {};
// 789 obf: e.eig._bfc
ShaderManager.mainLogic = method_6020;
