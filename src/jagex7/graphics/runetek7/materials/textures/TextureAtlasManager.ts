import type { TextureManager } from './TextureManager';
import type { TextureAtlasesInfo } from './TextureAtlasesInfo';
import type { class_149 } from '../../../../unidentified/class_149';
import type { RT7Core } from '../../RT7Core';
import { AlphaMode } from '../../constants/AlphaMode';
import { EffectType } from '../../effects/EffectType';
import { MaterialManager } from '../MaterialManager';
import { ShaderElement } from '../shaders/ShaderElement';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { TextureInfo } from './TextureInfo';
import { TextureUnits } from './TextureUnits';

// 822 obf: bootstrap.sk.i
let method_4068: (arg0: TextureInfo[], arg1: boolean) => unknown;

// Candidate method: _xku = createTextureAtlasesInfoFromMaterials
// Candidate method: _xkw = createTextureAtlasesInfoFromMaterialIDList
// Candidate method: _xla = bindTextureAtlases

// 822 obf: bootstrap.sk.k
const field_4414 = new Float32Array(3);
// 822 obf: bootstrap.sk.m
let field_4415: {
    // 822 obf: bootstrap._mao
    method_158: () => boolean;

    // 822 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    // 822 obf: bootstrap.gl
    gl: WebGLRenderingContext;
};
// 822 obf: bootstrap.sk.b
let field_4416: unknown;
// 822 obf: bootstrap.sk.c
let method_4069: (arg0: {
    primaryTextureAtlas: { method_183: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { method_183: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 822 obf: bootstrap.sk.e
const field_4417 = {};
// 822 obf: bootstrap.sk.d
// 822 obf: bootstrap.sk
export class TextureAtlasManager {
    // 822 obf: bootstrap.sk.h
    static #field_4418 = false;

    // 822 obf: bootstrap.sk.j
    static readonly #method_4070 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_4068(arg0, false);
            if (var1 !== undefined) {
                (var1 as { method_183: (arg0: TextureInfo[]) => void }).method_183(arg0);
            }
            const var2 = method_4068(arg1, true);
            if (var2 !== undefined) {
                (var2 as { method_183: (arg0: TextureInfo[]) => void }).method_183(arg1);
            }
            return (
                method_4069 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_4069>) &
                    typeof method_4069
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 822 obf: bootstrap.sk.g
    static #method_4071(arg0: class_149, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_112();
        const var3 = arg0.method_48();
        if (var3 !== -1) {
            if (arg0.method_106() && field_4415.method_158()) {
                arg2.push(new TextureInfo(var3, var1, var2, arg0.method_91()));
            } else {
                arg1.push(new TextureInfo(var3, var1, var2, arg0.method_91()));
            }
        }
        const var4 = arg0.method_49();
        if (var4 !== -1) {
            arg1.push(new TextureInfo(var3, var1, var2, arg0.method_91()));
        }
        const var5 = arg0.method_50();
        if (var5 !== -1) {
            arg1.push(new TextureInfo(var5, var1, var2, arg0.method_91()));
        }
        const var6 = arg0.method_52();
        if (var6 !== -1) {
            arg1.push(new TextureInfo(var6, var1, var2, arg0.method_91()));
        }
        const var7 = arg0.method_53();
        if (var7 !== -1) {
            arg1.push(new TextureInfo(var7, var1, var2, arg0.method_91()));
        }
        const var8 = arg0.method_54();
        if (var8 !== -1) {
            arg1.push(new TextureInfo(var8, var1, var2, arg0.method_91()));
        }
        const var9 = arg0.method_55();
        if (var9 !== -1) {
            arg1.push(new TextureInfo(var9, var1, var2, arg0.method_91()));
        }
        const var10 = arg0.method_56();
        if (var10 !== -1) {
            arg1.push(new TextureInfo(var10, var1, var2, arg0.method_91()));
        }
        const var11 = arg0.method_57();
        if (var11 !== -1) {
            arg1.push(new TextureInfo(var11, var1, var2, arg0.method_91()));
        }
        const var12 = arg0.method_58();
        if (var12 !== -1) {
            arg1.push(new TextureInfo(var12, var1, var2, arg0.method_91()));
        }
        const var13 = arg0.method_59();
        if (var13 !== -1) {
            arg1.push(new TextureInfo(var13, var1, var2, arg0.method_91()));
        }
    }

    private constructor() {}

    // 822 obf: bootstrap.sk._xkq
    static method_199(): unknown {
        return field_4417;
    }

    // 822 obf: bootstrap.sk._xks
    static method_200(): boolean {
        return TextureAtlasManager.#field_4418;
    }

    // 822 obf: bootstrap.sk._xkt
    static method_201(arg0: boolean): void {
        TextureAtlasManager.#field_4418 = arg0;
    }

    // 822 obf: bootstrap.sk._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            method_158: () => boolean;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
        // 822 obf: bootstrap._bsb
        field_241: typeof TextureManager;
        // 822 obf: bootstrap._tpv
        field_382: unknown;
    }): void {
        field_4415 = arg0.field_236;
        field_4416 = arg0.field_241;
        method_4069 = arg0.field_382 as (arg0: {
            primaryTextureAtlas: { method_183: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { method_183: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 822 obf: bootstrap.sk._xku
    static method_202(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4071(arg0[var3] as class_149, var1, var2);
        }
        return TextureAtlasManager.#method_4070(var1, var2);
    }

    // 822 obf: bootstrap.sk._xkw
    static method_203(arg0: ArrayLike<number>): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_208, true, AlphaMode.field_57));
                continue;
            }
            const var5 = MaterialManager.method_195(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4071(var5, var1, var2);
        }
        return TextureAtlasManager.#method_4070(var1, var2);
    }

    // 822 obf: bootstrap.sk._xky
    static method_204(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_4417) {
            const var2: {
                // 822 obf: bootstrap._eks
                method_166: () => boolean;

                // 822 obf: bootstrap._jtg
                method_188: (arg0: TextureInfo[]) => unknown;

                // 822 obf: bootstrap._jtk
                method_190: (arg0: TextureInfo[]) => unknown;
            } = (
                field_4417 as typeof field_4417 &
                    Array<{
                        // 822 obf: bootstrap._eks
                        method_166: () => boolean;

                        // 822 obf: bootstrap._jtg
                        method_188: (arg0: TextureInfo[]) => unknown;

                        // 822 obf: bootstrap._jtk
                        method_190: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 822 obf: bootstrap._eks
                    method_166: () => boolean;

                    // 822 obf: bootstrap._jtg
                    method_188: (arg0: TextureInfo[]) => unknown;

                    // 822 obf: bootstrap._jtk
                    method_190: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 822 obf: bootstrap._eks
                            method_166: () => boolean;

                            // 822 obf: bootstrap._jtg
                            method_188: (arg0: TextureInfo[]) => unknown;

                            // 822 obf: bootstrap._jtk
                            method_190: (arg0: TextureInfo[]) => unknown;
                        }
                    >
            )[var1];
            if (arg1 !== var2.method_166()) {
                continue;
            }
            if (var2.method_188(arg0)) {
                return var2;
            }
        }
        for (var1 in field_4417) {
            const var3: {
                // 822 obf: bootstrap._eks
                method_166: () => boolean;

                // 822 obf: bootstrap._jtg
                method_188: (arg0: TextureInfo[]) => unknown;

                // 822 obf: bootstrap._jtk
                method_190: (arg0: TextureInfo[]) => unknown;
            } = (
                field_4417 as typeof field_4417 &
                    Array<{
                        // 822 obf: bootstrap._eks
                        method_166: () => boolean;

                        // 822 obf: bootstrap._jtg
                        method_188: (arg0: TextureInfo[]) => unknown;

                        // 822 obf: bootstrap._jtk
                        method_190: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 822 obf: bootstrap._eks
                    method_166: () => boolean;

                    // 822 obf: bootstrap._jtg
                    method_188: (arg0: TextureInfo[]) => unknown;

                    // 822 obf: bootstrap._jtk
                    method_190: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 822 obf: bootstrap._eks
                            method_166: () => boolean;

                            // 822 obf: bootstrap._jtg
                            method_188: (arg0: TextureInfo[]) => unknown;

                            // 822 obf: bootstrap._jtk
                            method_190: (arg0: TextureInfo[]) => unknown;
                        }
                    >
            )[var1];
            if (arg1 !== var3.method_166()) {
                continue;
            }
            if (var3.method_190(arg0)) {
                return var3;
            }
        }
        let var4 = 0;
        while ((field_4417 as typeof field_4417 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_236: {
                    // 822 obf: bootstrap._mao
                    method_158: () => unknown;

                    // 822 obf: bootstrap.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 822 obf: bootstrap.gl
                    gl: WebGLRenderingContext;
                };
                field_241: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_236: field_4415,
            field_241: field_4416,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.method_190 as ((arg0_2: typeof arg0) => boolean) & typeof var5.method_190)(arg0)) {
            throw new Error('1680 ' + (arg1 ? '1680 ' : '1680 ') + '1680 ');
        }
        (field_4417 as typeof field_4417 & unknown[])[var4] = var5;
        return var5;
    }

    // 822 obf: bootstrap.sk._bsu
    static method_205: (arg0: number) => {
        method_191: (arg0: number) => void;
        service: () => void;
        isTextureAtlasUsed: () => unknown;
        method_150: () => void;
        method_192: () => void;
        method_166: () => boolean;
        method_188: (arg0: unknown[]) => unknown;
        method_190: (arg0: unknown[]) => unknown;
    };

    // 822 obf: bootstrap.sk._xla
    static method_206: (
        arg0: TextureAtlasesInfo,
        arg1: {
            // 822 obf: bootstrap._ugc
            method_197: (arg0: unknown, arg1: unknown) => void;

            // 822 obf: bootstrap._ueu
            method_198: () => { isEnabled: (arg0: number) => boolean };
        }
    ) => void;

    // 822 obf: bootstrap.sk._rt
    static method_196: () => void;

    // 822 obf: bootstrap.sk._jtm
    static method_191: () => void;

    // 822 obf: bootstrap.sk._jf
    static mainDraw: () => void;

    // 822 obf: bootstrap.sk._jto
    static method_192: () => void;
}
// 822 obf: bootstrap.sk.i
method_4068 = TextureAtlasManager.method_204;

// 822 obf: bootstrap.sk._bsu
TextureAtlasManager.method_205 = (arg0: number) => {
    return (
        field_4417 as typeof field_4417 &
            {
                method_191: (arg0: number) => void;
                service: () => void;
                isTextureAtlasUsed: () => unknown;
                method_150: () => void;
                method_192: () => void;
                method_166: () => boolean;
                method_188: (arg0: unknown[]) => unknown;
                method_190: (arg0: unknown[]) => unknown;
            }[]
    )[arg0];
};

// 822 obf: bootstrap.sk._xla
TextureAtlasManager.method_206 = (
    arg0: TextureAtlasesInfo,
    arg1: {
        // 822 obf: bootstrap._ugc
        method_197: (arg0: unknown, arg1: unknown) => void;

        // 822 obf: bootstrap._ueu
        method_198: () => { isEnabled: (arg0: number) => boolean };
    }
): void => {
    let var1: TextureAtlas | undefined = undefined;
    let var2: TextureAtlas | undefined = undefined;
    if (arg0 !== undefined && arg0 !== null) {
        var1 = arg0.method_207() as TextureAtlas | undefined;
        var2 = arg0.method_208() as TextureAtlas | undefined;
    }
    if (var1 !== undefined) {
        const var3: unknown = field_4415.bindTexture(TextureUnits.field_213, var1.method_165(), field_4415.gl.TEXTURE_2D);
        arg1.method_197(ShaderElement.field_256, var3);
        field_4414[0] = var1.method_181();
        field_4414[1] = TextureAtlasSettings.field_208;
        field_4414[2] = var1.method_182() as number;
        arg1.method_197(ShaderElement.field_257, field_4414);
    }
    if (var2 !== undefined && arg1.method_198().isEnabled(EffectType.field_125)) {
        const var4: unknown = field_4415.bindTexture(TextureUnits.field_216, var2.method_165(), field_4415.gl.TEXTURE_2D);
        arg1.method_197(ShaderElement.field_258, var4);
        field_4414[0] = var2.method_181();
        field_4414[1] = TextureAtlasSettings.field_208;
        field_4414[2] = var2.method_182() as number;
        arg1.method_197(ShaderElement.field_259, field_4414);
    }
};

// 822 obf: bootstrap.sk._rt
TextureAtlasManager.method_196 = (): void => {};

// 822 obf: bootstrap.sk._jtm
TextureAtlasManager.method_191 = (): void => {
    for (const var1 in field_4417) {
        (field_4417 as typeof field_4417 & Record<string, { method_191: (arg0: string) => void }>)[var1].method_191(var1);
    }
};

// 822 obf: bootstrap.sk._jf
TextureAtlasManager.mainDraw = (): void => {
    for (const var1 in field_4417) {
        (field_4417 as typeof field_4417 & Record<string, { service: () => void }>)[var1].service();
        if (!(field_4417 as typeof field_4417 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
            (field_4417 as typeof field_4417 & Record<string, { method_150: () => void }>)[var1].method_150();
            delete (field_4417 as typeof field_4417 & Record<string, unknown>)[var1];
        }
    }
};

// 822 obf: bootstrap.sk.a
const method_4072 = (): void => {
    for (const var1 in field_4417) {
        (field_4417 as typeof field_4417 & Record<string, { method_192: () => void }>)[var1].method_192();
    }
};
// 822 obf: bootstrap.sk._jto
TextureAtlasManager.method_192 = method_4072;
