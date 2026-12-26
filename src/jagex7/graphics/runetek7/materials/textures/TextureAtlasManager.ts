import type { TextureAtlasesInfo } from './TextureAtlasesInfo';
import type { RT7Core } from '../../RT7Core';
import type { Material } from '../Material';
import { AlphaMode } from '../../constants/AlphaMode';
import { EffectType } from '../../effects/EffectType';
import { MaterialManager } from '../MaterialManager';
import { ShaderElement } from '../shaders/ShaderElement';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { TextureInfo } from './TextureInfo';
import { TextureUnits } from './TextureUnits';

// 855 obf: bootstrap.su.e
let method_4350: (arg0: TextureInfo[], arg1: boolean) => unknown;

// Candidate method: _xzy = createTextureAtlasesInfoFromMaterials
// Candidate method: _xzz = createTextureAtlasesInfoFromMaterialIDList
// Candidate method: _yac = bindTextureAtlases

// 855 obf: bootstrap.su.k
const field_4743 = new Float32Array(3);
// 855 obf: bootstrap.su.m
let field_4744: {
    // 855 obf: bootstrap._mfy
    method_94: () => boolean;

    // 855 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    // 855 obf: bootstrap.gl
    gl: WebGLRenderingContext;
};
// 855 obf: bootstrap.su.h
let field_4745: unknown;
// 855 obf: bootstrap.su.c
let method_4351: (arg0: {
    primaryTextureAtlas: { method_191: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { method_191: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 855 obf: bootstrap.su.d
const field_4746 = {};
// 855 obf: bootstrap.su.b
// 855 obf: bootstrap.su
export class TextureAtlasManager {
    // 855 obf: bootstrap.su.i
    static #field_4747 = false;

    // 855 obf: bootstrap.su.j
    static readonly #method_4352 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_4350(arg0, false);
            if (var1 !== undefined) {
                (var1 as { method_191: (arg0: TextureInfo[]) => void }).method_191(arg0);
            }
            const var2 = method_4350(arg1, true);
            if (var2 !== undefined) {
                (var2 as { method_191: (arg0: TextureInfo[]) => void }).method_191(arg1);
            }
            return (
                method_4351 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_4351>) &
                    typeof method_4351
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 855 obf: bootstrap.su.g
    static #method_4353(arg0: Material, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_72();
        if (arg0.method_26()) {
            if (arg0.method_66() && field_4744.method_94()) {
                arg2.push(new TextureInfo(arg0.getID(), var1, var2, arg0.method_52()));
            } else {
                arg1.push(new TextureInfo(arg0.getID(), var1, var2, arg0.method_52()));
            }
        }
    }

    private constructor() {}

    // 855 obf: bootstrap.su._xzt
    static method_761(): unknown {
        return field_4746;
    }

    // 855 obf: bootstrap.su._xzv
    static method_762(): boolean {
        return TextureAtlasManager.#field_4747;
    }

    // 855 obf: bootstrap.su._xzx
    static method_763(arg0: boolean): void {
        TextureAtlasManager.#field_4747 = arg0;
    }

    // 855 obf: bootstrap.su._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            method_94: () => boolean;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
        // 855 obf: bootstrap._brx
        field_135: unknown;
        // 855 obf: bootstrap._ubw
        field_868: unknown;
    }): void {
        field_4744 = arg0.field_129;
        field_4745 = arg0.field_135;
        method_4351 = arg0.field_868 as (arg0: {
            primaryTextureAtlas: { method_191: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { method_191: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 855 obf: bootstrap.su._xzy
    static method_764(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4353(arg0[var3] as Material, var1, var2);
        }
        return TextureAtlasManager.#method_4352(var1, var2);
    }

    // 855 obf: bootstrap.su._xzz
    static method_765(arg0: ArrayLike<number>): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_86, true, AlphaMode.field_45));
                continue;
            }
            const var5 = MaterialManager.method_177(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4353(var5, var1, var2);
        }
        return TextureAtlasManager.#method_4352(var1, var2);
    }

    // 855 obf: bootstrap.su._yaa
    static method_766(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_4746) {
            const var2: {
                // 855 obf: bootstrap._eho
                method_102: () => boolean;

                // 855 obf: bootstrap._jwv
                method_196: (arg0: TextureInfo[]) => unknown;

                // 855 obf: bootstrap._jxa
                method_198: (arg0: TextureInfo[]) => unknown;
            } = (
                field_4746 as typeof field_4746 &
                    Array<{
                        // 855 obf: bootstrap._eho
                        method_102: () => boolean;

                        // 855 obf: bootstrap._jwv
                        method_196: (arg0: TextureInfo[]) => unknown;

                        // 855 obf: bootstrap._jxa
                        method_198: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 855 obf: bootstrap._eho
                    method_102: () => boolean;

                    // 855 obf: bootstrap._jwv
                    method_196: (arg0: TextureInfo[]) => unknown;

                    // 855 obf: bootstrap._jxa
                    method_198: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 855 obf: bootstrap._eho
                            method_102: () => boolean;

                            // 855 obf: bootstrap._jwv
                            method_196: (arg0: TextureInfo[]) => unknown;

                            // 855 obf: bootstrap._jxa
                            method_198: (arg0: TextureInfo[]) => unknown;
                        }
                    >
            )[var1];
            if (arg1 !== var2.method_102()) {
                continue;
            }
            if (var2.method_196(arg0)) {
                return var2;
            }
        }
        for (var1 in field_4746) {
            const var3: {
                // 855 obf: bootstrap._eho
                method_102: () => boolean;

                // 855 obf: bootstrap._jwv
                method_196: (arg0: TextureInfo[]) => unknown;

                // 855 obf: bootstrap._jxa
                method_198: (arg0: TextureInfo[]) => unknown;
            } = (
                field_4746 as typeof field_4746 &
                    Array<{
                        // 855 obf: bootstrap._eho
                        method_102: () => boolean;

                        // 855 obf: bootstrap._jwv
                        method_196: (arg0: TextureInfo[]) => unknown;

                        // 855 obf: bootstrap._jxa
                        method_198: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 855 obf: bootstrap._eho
                    method_102: () => boolean;

                    // 855 obf: bootstrap._jwv
                    method_196: (arg0: TextureInfo[]) => unknown;

                    // 855 obf: bootstrap._jxa
                    method_198: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 855 obf: bootstrap._eho
                            method_102: () => boolean;

                            // 855 obf: bootstrap._jwv
                            method_196: (arg0: TextureInfo[]) => unknown;

                            // 855 obf: bootstrap._jxa
                            method_198: (arg0: TextureInfo[]) => unknown;
                        }
                    >
            )[var1];
            if (arg1 !== var3.method_102()) {
                continue;
            }
            if (var3.method_198(arg0)) {
                return var3;
            }
        }
        let var4 = 0;
        while ((field_4746 as typeof field_4746 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_129: {
                    // 855 obf: bootstrap._mfy
                    method_94: () => unknown;

                    // 855 obf: bootstrap.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 855 obf: bootstrap.gl
                    gl: WebGLRenderingContext;
                };
                field_135: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_129: field_4744,
            field_135: field_4745,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.method_198 as ((arg0_2: typeof arg0) => boolean) & typeof var5.method_198)(arg0)) {
            throw new Error('1750 ' + (arg1 ? '1750 ' : '1750 ') + '1750 ');
        }
        (field_4746 as typeof field_4746 & unknown[])[var4] = var5;
        return var5;
    }

    // 855 obf: bootstrap.su._bsm
    static method_214: (arg0: number) => {
        method_199: (arg0: number) => void;
        service: () => void;
        isTextureAtlasUsed: () => unknown;
        method_93: () => void;
        method_200: () => void;
        method_102: () => boolean;
        method_196: (arg0: unknown[]) => unknown;
        method_198: (arg0: unknown[]) => unknown;
    };

    // 855 obf: bootstrap.su._yac
    static method_767: (
        arg0: TextureAtlasesInfo,
        arg1: {
            // 855 obf: bootstrap._usz
            method_413: (arg0: unknown, arg1: unknown) => void;

            // 855 obf: bootstrap._urt
            method_395: () => { isEnabled: (arg0: number) => boolean };
        }
    ) => void;

    // 855 obf: bootstrap.su._rw
    static method_124: () => void;

    // 855 obf: bootstrap.su._jxc
    static method_199: () => void;

    // 855 obf: bootstrap.su._iu
    static mainDraw: () => void;

    // 855 obf: bootstrap.su._jxd
    static method_200: () => void;
}
// 855 obf: bootstrap.su.e
method_4350 = TextureAtlasManager.method_766;

// 855 obf: bootstrap.su._bsm
TextureAtlasManager.method_214 = (arg0: number) => {
    return (
        field_4746 as typeof field_4746 &
            {
                method_199: (arg0: number) => void;
                service: () => void;
                isTextureAtlasUsed: () => unknown;
                method_93: () => void;
                method_200: () => void;
                method_102: () => boolean;
                method_196: (arg0: unknown[]) => unknown;
                method_198: (arg0: unknown[]) => unknown;
            }[]
    )[arg0];
};

// 855 obf: bootstrap.su._yac
TextureAtlasManager.method_767 = (
    arg0: TextureAtlasesInfo,
    arg1: {
        // 855 obf: bootstrap._usz
        method_413: (arg0: unknown, arg1: unknown) => void;

        // 855 obf: bootstrap._urt
        method_395: () => { isEnabled: (arg0: number) => boolean };
    }
): void => {
    let var1: TextureAtlas | undefined = undefined;
    let var2: TextureAtlas | undefined = undefined;
    if (arg0 !== undefined && arg0 !== null) {
        var1 = arg0.method_768() as TextureAtlas | undefined;
        var2 = arg0.method_769() as TextureAtlas | undefined;
    }
    if (var1 !== undefined) {
        const var3: unknown = field_4744.bindTexture(TextureUnits.field_91, var1.method_101(), field_4744.gl.TEXTURE_2D);
        arg1.method_413(ShaderElement.field_184, var3);
        field_4743[0] = var1.method_189();
        field_4743[1] = TextureAtlasSettings.field_86;
        field_4743[2] = var1.method_190() as number;
        arg1.method_413(ShaderElement.field_185, field_4743);
    }
    if (var2 !== undefined && arg1.method_395().isEnabled(EffectType.field_627)) {
        const var4: unknown = field_4744.bindTexture(TextureUnits.field_94, var2.method_101(), field_4744.gl.TEXTURE_2D);
        arg1.method_413(ShaderElement.field_186, var4);
        field_4743[0] = var2.method_189();
        field_4743[1] = TextureAtlasSettings.field_86;
        field_4743[2] = var2.method_190() as number;
        arg1.method_413(ShaderElement.field_187, field_4743);
    }
};

// 855 obf: bootstrap.su._rw
TextureAtlasManager.method_124 = (): void => {};

// 855 obf: bootstrap.su._jxc
TextureAtlasManager.method_199 = (): void => {
    for (const var1 in field_4746) {
        (field_4746 as typeof field_4746 & Record<string, { method_199: (arg0: string) => void }>)[var1].method_199(var1);
    }
};

// 855 obf: bootstrap.su._iu
TextureAtlasManager.mainDraw = (): void => {
    for (const var1 in field_4746) {
        (field_4746 as typeof field_4746 & Record<string, { service: () => void }>)[var1].service();
        if (!(field_4746 as typeof field_4746 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
            (field_4746 as typeof field_4746 & Record<string, { method_93: () => void }>)[var1].method_93();
            delete (field_4746 as typeof field_4746 & Record<string, unknown>)[var1];
        }
    }
};

// 855 obf: bootstrap.su.a
const method_4354 = (): void => {
    for (const var1 in field_4746) {
        (field_4746 as typeof field_4746 & Record<string, { method_200: () => void }>)[var1].method_200();
    }
};
// 855 obf: bootstrap.su._jxd
TextureAtlasManager.method_200 = method_4354;
