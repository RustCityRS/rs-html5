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

// 854 obf: bootstrap.dg.d
let method_4224: (arg0: TextureInfo[], arg1: boolean) => unknown;

// Candidate method: _xyx = createTextureAtlasesInfoFromMaterials
// Candidate method: _xyz = createTextureAtlasesInfoFromMaterialIDList
// Candidate method: _xzd = bindTextureAtlases

// 854 obf: bootstrap.dg.j
const field_4625 = new Float32Array(3);
// 854 obf: bootstrap.dg.m
let field_4626: {
    // 854 obf: bootstrap._mfo
    method_305: () => boolean;

    // 854 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    // 854 obf: bootstrap.gl
    gl: WebGLRenderingContext;
};
// 854 obf: bootstrap.dg.k
let field_4627: unknown;
// 854 obf: bootstrap.dg.a
let method_4225: (arg0: {
    primaryTextureAtlas: { method_437: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { method_437: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 854 obf: bootstrap.dg.c
const field_4628 = {};
// 854 obf: bootstrap.dg.b
// 854 obf: bootstrap.dg
export class TextureAtlasManager {
    // 854 obf: bootstrap.dg.g
    static #field_4629 = false;

    // 854 obf: bootstrap.dg.i
    static readonly #method_4226 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_4224(arg0, false);
            if (var1 !== undefined) {
                (var1 as { method_437: (arg0: TextureInfo[]) => void }).method_437(arg0);
            }
            const var2 = method_4224(arg1, true);
            if (var2 !== undefined) {
                (var2 as { method_437: (arg0: TextureInfo[]) => void }).method_437(arg1);
            }
            return (
                method_4225 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_4225>) &
                    typeof method_4225
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 854 obf: bootstrap.dg.e
    static #method_4227(arg0: Material, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_405();
        if (arg0.method_395()) {
            if (arg0.method_416() && field_4626.method_305()) {
                arg2.push(new TextureInfo(arg0.getID(), var1, var2, arg0.method_379()));
            } else {
                arg1.push(new TextureInfo(arg0.getID(), var1, var2, arg0.method_379()));
            }
        }
    }

    private constructor() {}

    // 854 obf: bootstrap.dg._xys
    static method_450(): unknown {
        return field_4628;
    }

    // 854 obf: bootstrap.dg._xyt
    static method_451(): boolean {
        return TextureAtlasManager.#field_4629;
    }

    // 854 obf: bootstrap.dg._xyv
    static method_452(arg0: boolean): void {
        TextureAtlasManager.#field_4629 = arg0;
    }

    // 854 obf: bootstrap.dg._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            method_305: () => boolean;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
        // 854 obf: bootstrap._bsh
        field_520: unknown;
        // 854 obf: bootstrap._uby
        field_522: unknown;
    }): void {
        field_4626 = arg0.field_261;
        field_4627 = arg0.field_520;
        method_4225 = arg0.field_522 as (arg0: {
            primaryTextureAtlas: { method_437: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { method_437: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 854 obf: bootstrap.dg._xyx
    static method_453(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4227(arg0[var3] as Material, var1, var2);
        }
        return TextureAtlasManager.#method_4226(var1, var2);
    }

    // 854 obf: bootstrap.dg._xyz
    static method_454(arg0: ArrayLike<number>): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_460, true, AlphaMode.field_495));
                continue;
            }
            const var5 = MaterialManager.method_449(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4227(var5, var1, var2);
        }
        return TextureAtlasManager.#method_4226(var1, var2);
    }

    // 854 obf: bootstrap.dg._xzb
    static method_455(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_4628) {
            const var2: {
                // 854 obf: bootstrap._eik
                method_312: () => boolean;

                // 854 obf: bootstrap._jwm
                method_442: (arg0: TextureInfo[]) => unknown;

                // 854 obf: bootstrap._jwq
                method_444: (arg0: TextureInfo[]) => unknown;
            } = (
                field_4628 as typeof field_4628 &
                    Array<{
                        // 854 obf: bootstrap._eik
                        method_312: () => boolean;

                        // 854 obf: bootstrap._jwm
                        method_442: (arg0: TextureInfo[]) => unknown;

                        // 854 obf: bootstrap._jwq
                        method_444: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 854 obf: bootstrap._eik
                    method_312: () => boolean;

                    // 854 obf: bootstrap._jwm
                    method_442: (arg0: TextureInfo[]) => unknown;

                    // 854 obf: bootstrap._jwq
                    method_444: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 854 obf: bootstrap._eik
                            method_312: () => boolean;

                            // 854 obf: bootstrap._jwm
                            method_442: (arg0: TextureInfo[]) => unknown;

                            // 854 obf: bootstrap._jwq
                            method_444: (arg0: TextureInfo[]) => unknown;
                        }
                    >
            )[var1];
            if (arg1 !== var2.method_312()) {
                continue;
            }
            if (var2.method_442(arg0)) {
                return var2;
            }
        }
        for (var1 in field_4628) {
            const var3: {
                // 854 obf: bootstrap._eik
                method_312: () => boolean;

                // 854 obf: bootstrap._jwm
                method_442: (arg0: TextureInfo[]) => unknown;

                // 854 obf: bootstrap._jwq
                method_444: (arg0: TextureInfo[]) => unknown;
            } = (
                field_4628 as typeof field_4628 &
                    Array<{
                        // 854 obf: bootstrap._eik
                        method_312: () => boolean;

                        // 854 obf: bootstrap._jwm
                        method_442: (arg0: TextureInfo[]) => unknown;

                        // 854 obf: bootstrap._jwq
                        method_444: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 854 obf: bootstrap._eik
                    method_312: () => boolean;

                    // 854 obf: bootstrap._jwm
                    method_442: (arg0: TextureInfo[]) => unknown;

                    // 854 obf: bootstrap._jwq
                    method_444: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 854 obf: bootstrap._eik
                            method_312: () => boolean;

                            // 854 obf: bootstrap._jwm
                            method_442: (arg0: TextureInfo[]) => unknown;

                            // 854 obf: bootstrap._jwq
                            method_444: (arg0: TextureInfo[]) => unknown;
                        }
                    >
            )[var1];
            if (arg1 !== var3.method_312()) {
                continue;
            }
            if (var3.method_444(arg0)) {
                return var3;
            }
        }
        let var4 = 0;
        while ((field_4628 as typeof field_4628 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_261: {
                    // 854 obf: bootstrap._mfo
                    method_305: () => unknown;

                    // 854 obf: bootstrap.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 854 obf: bootstrap.gl
                    gl: WebGLRenderingContext;
                };
                field_520: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_261: field_4626,
            field_520: field_4627,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.method_444 as ((arg0_2: typeof arg0) => boolean) & typeof var5.method_444)(arg0)) {
            throw new Error('1959 ' + (arg1 ? '1959 ' : '1959 ') + '1959 ');
        }
        (field_4628 as typeof field_4628 & unknown[])[var4] = var5;
        return var5;
    }

    // 854 obf: bootstrap.dg._bsz
    static method_456: (arg0: number) => {
        method_445: (arg0: number) => void;
        service: () => void;
        isTextureAtlasUsed: () => unknown;
        method_302: () => void;
        method_446: () => void;
        method_312: () => boolean;
        method_442: (arg0: unknown[]) => unknown;
        method_444: (arg0: unknown[]) => unknown;
    };

    // 854 obf: bootstrap.dg._xzd
    static method_457: (
        arg0: TextureAtlasesInfo,
        arg1: {
            // 854 obf: bootstrap._utc
            method_133: (arg0: unknown, arg1: unknown) => void;

            // 854 obf: bootstrap._urq
            method_262: () => { isEnabled: (arg0: number) => boolean };
        }
    ) => void;

    // 854 obf: bootstrap.dg._rz
    static method_291: () => void;

    // 854 obf: bootstrap.dg._jwr
    static method_445: () => void;

    // 854 obf: bootstrap.dg._jg
    static mainDraw: () => void;

    // 854 obf: bootstrap.dg._jwt
    static method_446: () => void;
}
// 854 obf: bootstrap.dg.d
method_4224 = TextureAtlasManager.method_455;

// 854 obf: bootstrap.dg._bsz
TextureAtlasManager.method_456 = (arg0: number) => {
    return (
        field_4628 as typeof field_4628 &
            {
                method_445: (arg0: number) => void;
                service: () => void;
                isTextureAtlasUsed: () => unknown;
                method_302: () => void;
                method_446: () => void;
                method_312: () => boolean;
                method_442: (arg0: unknown[]) => unknown;
                method_444: (arg0: unknown[]) => unknown;
            }[]
    )[arg0];
};

// 854 obf: bootstrap.dg._xzd
TextureAtlasManager.method_457 = (
    arg0: TextureAtlasesInfo,
    arg1: {
        // 854 obf: bootstrap._utc
        method_133: (arg0: unknown, arg1: unknown) => void;

        // 854 obf: bootstrap._urq
        method_262: () => { isEnabled: (arg0: number) => boolean };
    }
): void => {
    let var1: TextureAtlas | undefined = undefined;
    let var2: TextureAtlas | undefined = undefined;
    if (arg0 !== undefined && arg0 !== null) {
        var1 = arg0.method_458() as TextureAtlas | undefined;
        var2 = arg0.method_459() as TextureAtlas | undefined;
    }
    if (var1 !== undefined) {
        const var3: unknown = field_4626.bindTexture(TextureUnits.field_242, var1.method_130(), field_4626.gl.TEXTURE_2D);
        arg1.method_133(ShaderElement.field_114, var3);
        field_4625[0] = var1.method_435();
        field_4625[1] = TextureAtlasSettings.field_460;
        field_4625[2] = var1.method_436() as number;
        arg1.method_133(ShaderElement.field_115, field_4625);
    }
    if (var2 !== undefined && arg1.method_262().isEnabled(EffectType.field_310)) {
        const var4: unknown = field_4626.bindTexture(TextureUnits.field_245, var2.method_130(), field_4626.gl.TEXTURE_2D);
        arg1.method_133(ShaderElement.field_116, var4);
        field_4625[0] = var2.method_435();
        field_4625[1] = TextureAtlasSettings.field_460;
        field_4625[2] = var2.method_436() as number;
        arg1.method_133(ShaderElement.field_117, field_4625);
    }
};

// 854 obf: bootstrap.dg._rz
TextureAtlasManager.method_291 = (): void => {};

// 854 obf: bootstrap.dg._jwr
TextureAtlasManager.method_445 = (): void => {
    for (const var1 in field_4628) {
        (field_4628 as typeof field_4628 & Record<string, { method_445: (arg0: string) => void }>)[var1].method_445(var1);
    }
};

// 854 obf: bootstrap.dg._jg
TextureAtlasManager.mainDraw = (): void => {
    for (const var1 in field_4628) {
        (field_4628 as typeof field_4628 & Record<string, { service: () => void }>)[var1].service();
        if (!(field_4628 as typeof field_4628 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
            (field_4628 as typeof field_4628 & Record<string, { method_302: () => void }>)[var1].method_302();
            delete (field_4628 as typeof field_4628 & Record<string, unknown>)[var1];
        }
    }
};

// 854 obf: bootstrap.dg.h
const method_4228 = (): void => {
    for (const var1 in field_4628) {
        (field_4628 as typeof field_4628 & Record<string, { method_446: () => void }>)[var1].method_446();
    }
};
// 854 obf: bootstrap.dg._jwt
TextureAtlasManager.method_446 = method_4228;
