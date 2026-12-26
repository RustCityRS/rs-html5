import type { TextureManager } from './TextureManager';
import type { TextureAtlasesInfo } from './TextureAtlasesInfo';
import type { class_145 } from '../../../../unidentified/class_145';
import type { RT7Core } from '../../RT7Core';
import { AlphaMode } from '../../constants/AlphaMode';
import { EffectType } from '../../effects/EffectType';
import { MaterialManager } from '../MaterialManager';
import { ShaderElement } from '../shaders/ShaderElement';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { TextureInfo } from './TextureInfo';
import { TextureUnits } from './TextureUnits';

// 789 obf: bootstrap.bs.i
let method_4158: (arg0: TextureInfo[], arg1: boolean) => unknown;

// Candidate method: _wsu = createTextureAtlasesInfoFromMaterials
// Candidate method: _wsv = createTextureAtlasesInfoFromMaterialIDList
// Candidate method: _wsx = bindTextureAtlases

// 789 obf: bootstrap.bs.k
const field_4587 = new Float32Array(3);
// 789 obf: bootstrap.bs.m
let field_4588: {
    // 789 obf: bootstrap._lvd
    method_171: () => boolean;

    // 789 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    // 789 obf: bootstrap.gl
    gl: WebGLRenderingContext;
};
// 789 obf: bootstrap.bs.f
let field_4589: unknown;
// 789 obf: bootstrap.bs.a
let method_4159: (arg0: {
    primaryTextureAtlas: { method_199: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { method_199: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 789 obf: bootstrap.bs.g
let field_4590 = 0;
// 789 obf: bootstrap.bs.c
const field_4591 = new Array<{
    method_207: (arg0: number) => void;
    method_138: () => void;
    isTextureAtlasUsed: () => boolean;
    method_135: () => void;
    method_208: () => void;
    method_179: () => boolean;
    method_204: (arg0: TextureInfo[]) => boolean;
    method_206: (arg0: TextureInfo[]) => boolean;
}>(0);
// 789 obf: bootstrap.bs.b
// 789 obf: bootstrap.bs
export class TextureAtlasManager {
    // 789 obf: bootstrap.bs.h
    static #field_4592 = false;

    // 789 obf: bootstrap.bs.j
    static readonly #method_4160 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_4158(arg0, false);
            if (var1 !== undefined) {
                (var1 as { method_199: (arg0: TextureInfo[]) => void }).method_199(arg0);
            }
            const var2 = method_4158(arg1, true);
            if (var2 !== undefined) {
                (var2 as { method_199: (arg0: TextureInfo[]) => void }).method_199(arg1);
            }
            return (
                method_4159 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_4159>) &
                    typeof method_4159
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 789 obf: bootstrap.bs.e
    static #method_4161(arg0: class_145, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_126();
        const var3 = arg0.method_49();
        if (var3 !== -1) {
            if (arg0.method_120() && field_4588.method_171()) {
                arg2.push(new TextureInfo(var3, var1, var2, arg0.method_92()));
            } else {
                arg1.push(new TextureInfo(var3, var1, var2, arg0.method_92()));
            }
        }
        const var4 = arg0.method_51();
        if (var4 !== -1) {
            arg1.push(new TextureInfo(var3, var1, var2, arg0.method_92()));
        }
        const var5 = arg0.method_52();
        if (var5 !== -1) {
            arg1.push(new TextureInfo(var5, var1, var2, arg0.method_92()));
        }
        const var6 = arg0.method_53();
        if (var6 !== -1) {
            arg1.push(new TextureInfo(var6, var1, var2, arg0.method_92()));
        }
        const var7 = arg0.method_54();
        if (var7 !== -1) {
            arg1.push(new TextureInfo(var7, var1, var2, arg0.method_92()));
        }
        const var8 = arg0.method_55();
        if (var8 !== -1) {
            arg1.push(new TextureInfo(var8, var1, var2, arg0.method_92()));
        }
        const var9 = arg0.method_56();
        if (var9 !== -1) {
            arg1.push(new TextureInfo(var9, var1, var2, arg0.method_92()));
        }
        const var10 = arg0.method_57();
        if (var10 !== -1) {
            arg1.push(new TextureInfo(var10, var1, var2, arg0.method_92()));
        }
        const var11 = arg0.method_58();
        if (var11 !== -1) {
            arg1.push(new TextureInfo(var11, var1, var2, arg0.method_92()));
        }
        const var12 = arg0.method_59();
        if (var12 !== -1) {
            arg1.push(new TextureInfo(var12, var1, var2, arg0.method_92()));
        }
        const var13 = arg0.method_60();
        if (var13 !== -1) {
            arg1.push(new TextureInfo(var13, var1, var2, arg0.method_92()));
        }
    }

    private constructor() {}

    // 789 obf: bootstrap.bs._brq
    static method_251(): number {
        return field_4591.length;
    }

    // 789 obf: bootstrap.bs._wsr
    static method_547(): boolean {
        return TextureAtlasManager.#field_4592;
    }

    // 789 obf: bootstrap.bs._wst
    static method_548(arg0: boolean): void {
        TextureAtlasManager.#field_4592 = arg0;
    }

    // 789 obf: bootstrap.bs._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            method_171: () => boolean;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
        // 789 obf: bootstrap._bry
        field_264: typeof TextureManager;
        // 789 obf: bootstrap._tbs
        field_720: unknown;
    }): void {
        field_4588 = arg0.field_259;
        field_4589 = arg0.field_264;
        method_4159 = arg0.field_720 as (arg0: {
            primaryTextureAtlas: { method_199: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { method_199: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 789 obf: bootstrap.bs._wsu
    static method_549(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4161(arg0[var3] as class_145, var1, var2);
        }
        return TextureAtlasManager.#method_4160(var1, var2);
    }

    // 789 obf: bootstrap.bs._wsv
    static method_550(arg0: ArrayLike<number>): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_215, true, AlphaMode.field_194));
                continue;
            }
            const var5 = MaterialManager.method_141(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4161(var5, var1, var2);
        }
        return TextureAtlasManager.#method_4160(var1, var2);
    }

    // 789 obf: bootstrap.bs._wsw
    static method_551(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: number;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 = 0; var1 < field_4591.length; var1++) {
            const var2: {
                // 789 obf: bootstrap._eie
                method_179: () => boolean;

                // 789 obf: bootstrap._joo
                method_204: (arg0: TextureInfo[]) => boolean;

                // 789 obf: bootstrap._jou
                method_206: (arg0: TextureInfo[]) => boolean;
            } = field_4591[var1];
            if (arg1 !== var2.method_179()) {
                continue;
            }
            if (var2.method_204(arg0)) {
                return var2;
            }
        }
        for (var1 = 0; var1 < field_4591.length; var1++) {
            const var3: {
                // 789 obf: bootstrap._eie
                method_179: () => boolean;

                // 789 obf: bootstrap._joo
                method_204: (arg0: TextureInfo[]) => boolean;

                // 789 obf: bootstrap._jou
                method_206: (arg0: TextureInfo[]) => boolean;
            } = field_4591[var1];
            if (arg1 !== var3.method_179()) {
                continue;
            }
            if (var3.method_206(arg0)) {
                return var3;
            }
        }
        var1 = field_4590++;
        const var4 = (
            TextureAtlas as ((arg0: {
                field_259: {
                    // 789 obf: bootstrap._lvd
                    method_171: () => unknown;

                    // 789 obf: bootstrap.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 789 obf: bootstrap.gl
                    gl: WebGLRenderingContext;
                };
                field_264: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_259: field_4588,
            field_264: field_4589,
            id: var1,
            floatTexels: arg1
        });
        if (!(var4.method_206 as ((arg0_2: typeof arg0) => boolean) & typeof var4.method_206)(arg0)) {
            throw new Error('1362 ' + (arg1 ? '1362 ' : '1362 ') + '1362 ');
        }
        (field_4591.push as ((arg0: typeof var4) => number) & typeof field_4591.push)(var4);
        return var4;
    }

    // 789 obf: bootstrap.bs._bsn
    static method_259: (arg0: number) => {
        method_207: (arg0: number) => void;
        method_138: () => void;
        isTextureAtlasUsed: () => boolean;
        method_135: () => void;
        method_208: () => void;
        method_179: () => boolean;
        method_204: (arg0: TextureInfo[]) => boolean;
        method_206: (arg0: TextureInfo[]) => boolean;
    };

    // 789 obf: bootstrap.bs._wsx
    static method_552: (
        arg0: TextureAtlasesInfo,
        arg1: {
            // 789 obf: bootstrap._trg
            method_494: (arg0: unknown, arg1: unknown) => void;

            // 789 obf: bootstrap._tpw
            method_476: () => { isEnabled: (arg0: number) => boolean };
        }
    ) => void;

    // 789 obf: bootstrap.bs._rm
    static method_142: () => void;

    // 789 obf: bootstrap.bs._jov
    static method_207: () => void;

    // 789 obf: bootstrap.bs._it
    static mainDraw: () => void;

    // 789 obf: bootstrap.bs._jow
    static method_208: () => void;
}
// 789 obf: bootstrap.bs.i
method_4158 = TextureAtlasManager.method_551;

// 789 obf: bootstrap.bs._bsn
TextureAtlasManager.method_259 = (arg0: number) => {
    return field_4591[arg0];
};

// 789 obf: bootstrap.bs._wsx
TextureAtlasManager.method_552 = (
    arg0: TextureAtlasesInfo,
    arg1: {
        // 789 obf: bootstrap._trg
        method_494: (arg0: unknown, arg1: unknown) => void;

        // 789 obf: bootstrap._tpw
        method_476: () => { isEnabled: (arg0: number) => boolean };
    }
): void => {
    let var1: TextureAtlas | undefined = undefined;
    let var2: TextureAtlas | undefined = undefined;
    if (arg0 !== undefined && arg0 !== null) {
        var1 = arg0.method_553() as TextureAtlas | undefined;
        var2 = arg0.method_554() as TextureAtlas | undefined;
    }
    if (var1 !== undefined) {
        const var3: unknown = field_4588.bindTexture(TextureUnits.field_239, var1.method_178(), field_4588.gl.TEXTURE_2D);
        arg1.method_494(ShaderElement.field_353, var3);
        field_4587[0] = var1.method_197();
        field_4587[1] = TextureAtlasSettings.field_215;
        field_4587[2] = var1.method_198() as number;
        arg1.method_494(ShaderElement.field_354, field_4587);
    }
    if (var2 !== undefined && arg1.method_476().isEnabled(EffectType.field_598)) {
        const var4: unknown = field_4588.bindTexture(TextureUnits.field_242, var2.method_178(), field_4588.gl.TEXTURE_2D);
        arg1.method_494(ShaderElement.field_355, var4);
        field_4587[0] = var2.method_197();
        field_4587[1] = TextureAtlasSettings.field_215;
        field_4587[2] = var2.method_198() as number;
        arg1.method_494(ShaderElement.field_356, field_4587);
    }
};

// 789 obf: bootstrap.bs._rm
TextureAtlasManager.method_142 = (): void => {};

// 789 obf: bootstrap.bs._jov
TextureAtlasManager.method_207 = (): void => {
    for (let var1 = 0; var1 < field_4591.length; var1++) {
        field_4591[var1].method_207(var1);
    }
};

// 789 obf: bootstrap.bs._it
TextureAtlasManager.mainDraw = (): void => {
    for (let var1 = 0; var1 < field_4591.length; var1++) {
        field_4591[var1].method_138();
        if (!field_4591[var1].isTextureAtlasUsed()) {
            field_4591[var1].method_135();
            field_4591.splice(var1, 1);
            var1--;
        }
    }
};

// 789 obf: bootstrap.bs.d
const method_4162 = (): void => {
    for (let var1 = 0; var1 < field_4591.length; var1++) {
        field_4591[var1].method_208();
    }
};
// 789 obf: bootstrap.bs._jow
TextureAtlasManager.method_208 = method_4162;
