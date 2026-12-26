import type { TextureManager } from './TextureManager';
import type { TextureAtlasesInfo } from './TextureAtlasesInfo';
import type { class_55 } from '../../../../unidentified/class_55';
import type { RT7Core } from '../../RT7Core';
import { AlphaMode } from '../../constants/AlphaMode';
import { EffectType } from '../../effects/EffectType';
import { MaterialManager } from '../MaterialManager';
import { ShaderElement } from '../shaders/ShaderElement';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { TextureInfo } from './TextureInfo';
import { TextureUnits } from './TextureUnits';

// 831 obf: bootstrap.ur.e
let method_4377: (arg0: TextureInfo[], arg1: boolean) => unknown;

// Candidate method: _xvl = createTextureAtlasesInfoFromMaterials
// Candidate method: _xvn = createTextureAtlasesInfoFromMaterialIDList
// Candidate method: _xvq = bindTextureAtlases

// 831 obf: bootstrap.ur.m
const field_4881 = new Float32Array(3);
// 831 obf: bootstrap.ur.a
let field_4882: {
    // 831 obf: bootstrap._mgu
    method_435: () => boolean;

    // 831 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    // 831 obf: bootstrap.gl
    gl: WebGLRenderingContext;
};
// 831 obf: bootstrap.ur.d
let field_4883: unknown;
// 831 obf: bootstrap.ur.j
let method_4378: (arg0: {
    primaryTextureAtlas: { method_770: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { method_770: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 831 obf: bootstrap.ur.g
const field_4884 = {};
// 831 obf: bootstrap.ur.c
// 831 obf: bootstrap.ur
export class TextureAtlasManager {
    // 831 obf: bootstrap.ur.i
    static #field_4885 = false;

    // 831 obf: bootstrap.ur.k
    static readonly #method_4379 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_4377(arg0, false);
            if (var1 !== undefined) {
                (var1 as { method_770: (arg0: TextureInfo[]) => void }).method_770(arg0);
            }
            const var2 = method_4377(arg1, true);
            if (var2 !== undefined) {
                (var2 as { method_770: (arg0: TextureInfo[]) => void }).method_770(arg1);
            }
            return (
                method_4378 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_4378>) &
                    typeof method_4378
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 831 obf: bootstrap.ur.h
    static #method_4380(arg0: class_55, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_750();
        const var3 = arg0.method_678();
        if (var3 !== -1) {
            if (arg0.method_744() && field_4882.method_435()) {
                arg2.push(new TextureInfo(var3, var1, var2, arg0.method_717()));
            } else {
                arg1.push(new TextureInfo(var3, var1, var2, arg0.method_717()));
            }
        }
        const var4 = arg0.method_680();
        if (var4 !== -1) {
            arg1.push(new TextureInfo(var3, var1, var2, arg0.method_717()));
        }
        const var5 = arg0.method_681();
        if (var5 !== -1) {
            arg1.push(new TextureInfo(var5, var1, var2, arg0.method_717()));
        }
        const var6 = arg0.method_682();
        if (var6 !== -1) {
            arg1.push(new TextureInfo(var6, var1, var2, arg0.method_717()));
        }
        const var7 = arg0.method_683();
        if (var7 !== -1) {
            arg1.push(new TextureInfo(var7, var1, var2, arg0.method_717()));
        }
        const var8 = arg0.method_684();
        if (var8 !== -1) {
            arg1.push(new TextureInfo(var8, var1, var2, arg0.method_717()));
        }
        const var9 = arg0.method_685();
        if (var9 !== -1) {
            arg1.push(new TextureInfo(var9, var1, var2, arg0.method_717()));
        }
        const var10 = arg0.method_686();
        if (var10 !== -1) {
            arg1.push(new TextureInfo(var10, var1, var2, arg0.method_717()));
        }
        const var11 = arg0.method_687();
        if (var11 !== -1) {
            arg1.push(new TextureInfo(var11, var1, var2, arg0.method_717()));
        }
        const var12 = arg0.method_688();
        if (var12 !== -1) {
            arg1.push(new TextureInfo(var12, var1, var2, arg0.method_717()));
        }
        const var13 = arg0.method_689();
        if (var13 !== -1) {
            arg1.push(new TextureInfo(var13, var1, var2, arg0.method_717()));
        }
    }

    private constructor() {}

    // 831 obf: bootstrap.ur._xvh
    static method_817(): unknown {
        return field_4884;
    }

    // 831 obf: bootstrap.ur._xvi
    static method_818(): boolean {
        return TextureAtlasManager.#field_4885;
    }

    // 831 obf: bootstrap.ur._xvj
    static method_819(arg0: boolean): void {
        TextureAtlasManager.#field_4885 = arg0;
    }

    // 831 obf: bootstrap.ur._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            method_435: () => boolean;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
        // 831 obf: bootstrap._bsv
        field_1252: typeof TextureManager;
        // 831 obf: bootstrap._tzx
        field_1330: unknown;
    }): void {
        field_4882 = arg0.field_936;
        field_4883 = arg0.field_1252;
        method_4378 = arg0.field_1330 as (arg0: {
            primaryTextureAtlas: { method_770: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { method_770: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 831 obf: bootstrap.ur._xvl
    static method_820(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4380(arg0[var3] as class_55, var1, var2);
        }
        return TextureAtlasManager.#method_4379(var1, var2);
    }

    // 831 obf: bootstrap.ur._xvn
    static method_821(arg0: ArrayLike<number>): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_893, true, AlphaMode.field_1159));
                continue;
            }
            const var5 = MaterialManager.method_756(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4380(var5, var1, var2);
        }
        return TextureAtlasManager.#method_4379(var1, var2);
    }

    // 831 obf: bootstrap.ur._xvo
    static method_822(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_4884) {
            const var2: {
                // 831 obf: bootstrap._elb
                method_443: () => boolean;

                // 831 obf: bootstrap._jyy
                method_775: (arg0: TextureInfo[]) => unknown;

                // 831 obf: bootstrap._jzd
                method_777: (arg0: TextureInfo[]) => unknown;
            } = (
                field_4884 as typeof field_4884 &
                    Array<{
                        // 831 obf: bootstrap._elb
                        method_443: () => boolean;

                        // 831 obf: bootstrap._jyy
                        method_775: (arg0: TextureInfo[]) => unknown;

                        // 831 obf: bootstrap._jzd
                        method_777: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 831 obf: bootstrap._elb
                    method_443: () => boolean;

                    // 831 obf: bootstrap._jyy
                    method_775: (arg0: TextureInfo[]) => unknown;

                    // 831 obf: bootstrap._jzd
                    method_777: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 831 obf: bootstrap._elb
                            method_443: () => boolean;

                            // 831 obf: bootstrap._jyy
                            method_775: (arg0: TextureInfo[]) => unknown;

                            // 831 obf: bootstrap._jzd
                            method_777: (arg0: TextureInfo[]) => unknown;
                        }
                    >
            )[var1];
            if (arg1 !== var2.method_443()) {
                continue;
            }
            if (var2.method_775(arg0)) {
                return var2;
            }
        }
        for (var1 in field_4884) {
            const var3: {
                // 831 obf: bootstrap._elb
                method_443: () => boolean;

                // 831 obf: bootstrap._jyy
                method_775: (arg0: TextureInfo[]) => unknown;

                // 831 obf: bootstrap._jzd
                method_777: (arg0: TextureInfo[]) => unknown;
            } = (
                field_4884 as typeof field_4884 &
                    Array<{
                        // 831 obf: bootstrap._elb
                        method_443: () => boolean;

                        // 831 obf: bootstrap._jyy
                        method_775: (arg0: TextureInfo[]) => unknown;

                        // 831 obf: bootstrap._jzd
                        method_777: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 831 obf: bootstrap._elb
                    method_443: () => boolean;

                    // 831 obf: bootstrap._jyy
                    method_775: (arg0: TextureInfo[]) => unknown;

                    // 831 obf: bootstrap._jzd
                    method_777: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 831 obf: bootstrap._elb
                            method_443: () => boolean;

                            // 831 obf: bootstrap._jyy
                            method_775: (arg0: TextureInfo[]) => unknown;

                            // 831 obf: bootstrap._jzd
                            method_777: (arg0: TextureInfo[]) => unknown;
                        }
                    >
            )[var1];
            if (arg1 !== var3.method_443()) {
                continue;
            }
            if (var3.method_777(arg0)) {
                return var3;
            }
        }
        let var4 = 0;
        while ((field_4884 as typeof field_4884 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_936: {
                    // 831 obf: bootstrap._mgu
                    method_435: () => unknown;

                    // 831 obf: bootstrap.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 831 obf: bootstrap.gl
                    gl: WebGLRenderingContext;
                };
                field_1252: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_936: field_4882,
            field_1252: field_4883,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.method_777 as ((arg0_2: typeof arg0) => boolean) & typeof var5.method_777)(arg0)) {
            throw new Error('942 ' + (arg1 ? '942 ' : '942 ') + '942 ');
        }
        (field_4884 as typeof field_4884 & unknown[])[var4] = var5;
        return var5;
    }

    // 831 obf: bootstrap.ur._btl
    static method_808: (arg0: number) => {
        method_778: (arg0: number) => void;
        service: () => void;
        isTextureAtlasUsed: () => unknown;
        method_420: () => void;
        method_779: () => void;
        method_443: () => boolean;
        method_775: (arg0: unknown[]) => unknown;
        method_777: (arg0: unknown[]) => unknown;
    };

    // 831 obf: bootstrap.ur._xvq
    static method_823: (
        arg0: TextureAtlasesInfo,
        arg1: {
            // 831 obf: bootstrap._uqh
            method_364: (arg0: unknown, arg1: unknown) => void;

            // 831 obf: bootstrap._uov
            method_398: () => { isEnabled: (arg0: number) => boolean };
        }
    ) => void;

    // 831 obf: bootstrap.ur._sg
    static method_434: () => void;

    // 831 obf: bootstrap.ur._jze
    static method_778: () => void;

    // 831 obf: bootstrap.ur._iv
    static mainDraw: () => void;

    // 831 obf: bootstrap.ur._jzg
    static method_779: () => void;
}
// 831 obf: bootstrap.ur.e
method_4377 = TextureAtlasManager.method_822;

// 831 obf: bootstrap.ur._btl
TextureAtlasManager.method_808 = (arg0: number) => {
    return (
        field_4884 as typeof field_4884 &
            {
                method_778: (arg0: number) => void;
                service: () => void;
                isTextureAtlasUsed: () => unknown;
                method_420: () => void;
                method_779: () => void;
                method_443: () => boolean;
                method_775: (arg0: unknown[]) => unknown;
                method_777: (arg0: unknown[]) => unknown;
            }[]
    )[arg0];
};

// 831 obf: bootstrap.ur._xvq
TextureAtlasManager.method_823 = (
    arg0: TextureAtlasesInfo,
    arg1: {
        // 831 obf: bootstrap._uqh
        method_364: (arg0: unknown, arg1: unknown) => void;

        // 831 obf: bootstrap._uov
        method_398: () => { isEnabled: (arg0: number) => boolean };
    }
): void => {
    let var1: TextureAtlas | undefined = undefined;
    let var2: TextureAtlas | undefined = undefined;
    if (arg0 !== undefined && arg0 !== null) {
        var1 = arg0.method_824() as TextureAtlas | undefined;
        var2 = arg0.method_825() as TextureAtlas | undefined;
    }
    if (var1 !== undefined) {
        const var3: unknown = field_4882.bindTexture(TextureUnits.field_1029, var1.method_442(), field_4882.gl.TEXTURE_2D);
        arg1.method_364(ShaderElement.field_721, var3);
        field_4881[0] = var1.method_768();
        field_4881[1] = TextureAtlasSettings.field_893;
        field_4881[2] = var1.method_769() as number;
        arg1.method_364(ShaderElement.field_722, field_4881);
    }
    if (var2 !== undefined && arg1.method_398().isEnabled(EffectType.field_667)) {
        const var4: unknown = field_4882.bindTexture(TextureUnits.field_1032, var2.method_442(), field_4882.gl.TEXTURE_2D);
        arg1.method_364(ShaderElement.field_723, var4);
        field_4881[0] = var2.method_768();
        field_4881[1] = TextureAtlasSettings.field_893;
        field_4881[2] = var2.method_769() as number;
        arg1.method_364(ShaderElement.field_724, field_4881);
    }
};

// 831 obf: bootstrap.ur._sg
TextureAtlasManager.method_434 = (): void => {};

// 831 obf: bootstrap.ur._jze
TextureAtlasManager.method_778 = (): void => {
    for (const var1 in field_4884) {
        (field_4884 as typeof field_4884 & Record<string, { method_778: (arg0: string) => void }>)[var1].method_778(var1);
    }
};

// 831 obf: bootstrap.ur._iv
TextureAtlasManager.mainDraw = (): void => {
    for (const var1 in field_4884) {
        (field_4884 as typeof field_4884 & Record<string, { service: () => void }>)[var1].service();
        if (!(field_4884 as typeof field_4884 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
            (field_4884 as typeof field_4884 & Record<string, { method_420: () => void }>)[var1].method_420();
            delete (field_4884 as typeof field_4884 & Record<string, unknown>)[var1];
        }
    }
};

// 831 obf: bootstrap.ur.b
const method_4381 = (): void => {
    for (const var1 in field_4884) {
        (field_4884 as typeof field_4884 & Record<string, { method_779: () => void }>)[var1].method_779();
    }
};
// 831 obf: bootstrap.ur._jzg
TextureAtlasManager.method_779 = method_4381;
