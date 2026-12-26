import type { TextureManager } from './TextureManager';
import type { TextureAtlasesInfo } from './TextureAtlasesInfo';
import type { class_103 } from '../../../../unidentified/class_103';
import type { RT7Core } from '../../RT7Core';
import { AlphaMode } from '../../constants/AlphaMode';
import { EffectType } from '../../effects/EffectType';
import { MaterialManager } from '../MaterialManager';
import { ShaderElement } from '../shaders/ShaderElement';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { TextureInfo } from './TextureInfo';
import { TextureUnits } from './TextureUnits';

// 780 obf: bootstrap.vf.h
let method_4256: (arg0: TextureInfo[], arg1: boolean) => unknown;

// Candidate method: _wes = createTextureAtlasesInfoFromMaterials
// Candidate method: _weu = createTextureAtlasesInfoFromMaterialIDList
// Candidate method: _wew = bindTextureAtlases

// 780 obf: bootstrap.vf.m
const field_4794 = new Float32Array(3);
// 780 obf: bootstrap.vf.j
let field_4795: {
    // 780 obf: bootstrap._lqt
    method_608: () => boolean;

    // 780 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    // 780 obf: bootstrap.gl
    gl: WebGLRenderingContext;
};
// 780 obf: bootstrap.vf.f
let field_4796: unknown;
// 780 obf: bootstrap.vf.a
let method_4257: (arg0: {
    primaryTextureAtlas: { method_753: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { method_753: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 780 obf: bootstrap.vf.e
let field_4797 = 0;
// 780 obf: bootstrap.vf.c
const field_4798 = new Array<{
    method_762: (arg0: number) => void;
    method_452: () => void;
    isTextureAtlasUsed: () => boolean;
    method_607: () => void;
    method_763: () => void;
    method_614: () => boolean;
    method_758: (arg0: TextureInfo[]) => boolean;
    method_760: (arg0: TextureInfo[]) => boolean;
}>(0);
// 780 obf: bootstrap.vf.b
// 780 obf: bootstrap.vf
export class TextureAtlasManager {
    // 780 obf: bootstrap.vf.g
    static #field_4799 = false;

    // 780 obf: bootstrap.vf.k
    static readonly #method_4258 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_4256(arg0, false);
            if (var1 !== undefined) {
                (var1 as { method_753: (arg0: TextureInfo[]) => void }).method_753(arg0);
            }
            const var2 = method_4256(arg1, true);
            if (var2 !== undefined) {
                (var2 as { method_753: (arg0: TextureInfo[]) => void }).method_753(arg1);
            }
            return (
                method_4257 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_4257>) &
                    typeof method_4257
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 780 obf: bootstrap.vf.d
    static #method_4259(arg0: class_103, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_761();
        const var3 = arg0.method_71();
        if (var3 !== -1) {
            if (arg0.method_822() && field_4795.method_608()) {
                arg2.push(new TextureInfo(var3, var1, var2, arg0.method_114()));
            } else {
                arg1.push(new TextureInfo(var3, var1, var2, arg0.method_114()));
            }
        }
        const var4 = arg0.method_73();
        if (var4 !== -1) {
            arg1.push(new TextureInfo(var3, var1, var2, arg0.method_114()));
        }
        const var5 = arg0.method_74();
        if (var5 !== -1) {
            arg1.push(new TextureInfo(var5, var1, var2, arg0.method_114()));
        }
        const var6 = arg0.method_75();
        if (var6 !== -1) {
            arg1.push(new TextureInfo(var6, var1, var2, arg0.method_114()));
        }
        const var7 = arg0.method_76();
        if (var7 !== -1) {
            arg1.push(new TextureInfo(var7, var1, var2, arg0.method_114()));
        }
        const var8 = arg0.method_77();
        if (var8 !== -1) {
            arg1.push(new TextureInfo(var8, var1, var2, arg0.method_114()));
        }
        const var9 = arg0.method_78();
        if (var9 !== -1) {
            arg1.push(new TextureInfo(var9, var1, var2, arg0.method_114()));
        }
        const var10 = arg0.method_79();
        if (var10 !== -1) {
            arg1.push(new TextureInfo(var10, var1, var2, arg0.method_114()));
        }
        const var11 = arg0.method_80();
        if (var11 !== -1) {
            arg1.push(new TextureInfo(var11, var1, var2, arg0.method_114()));
        }
        const var12 = arg0.method_81();
        if (var12 !== -1) {
            arg1.push(new TextureInfo(var12, var1, var2, arg0.method_114()));
        }
        const var13 = arg0.method_82();
        if (var13 !== -1) {
            arg1.push(new TextureInfo(var13, var1, var2, arg0.method_114()));
        }
    }

    private constructor() {}

    // 780 obf: bootstrap.vf._brn
    static method_918(): number {
        return field_4798.length;
    }

    // 780 obf: bootstrap.vf._wep
    static method_963(): boolean {
        return TextureAtlasManager.#field_4799;
    }

    // 780 obf: bootstrap.vf._wer
    static method_964(arg0: boolean): void {
        TextureAtlasManager.#field_4799 = arg0;
    }

    // 780 obf: bootstrap.vf._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            method_608: () => boolean;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
        // 780 obf: bootstrap._brw
        field_926: typeof TextureManager;
        // 780 obf: bootstrap._sqi
        field_1070: unknown;
    }): void {
        field_4795 = arg0.field_266;
        field_4796 = arg0.field_926;
        method_4257 = arg0.field_1070 as (arg0: {
            primaryTextureAtlas: { method_753: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { method_753: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 780 obf: bootstrap.vf._wes
    static method_965(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4259(arg0[var3] as class_103, var1, var2);
        }
        return TextureAtlasManager.#method_4258(var1, var2);
    }

    // 780 obf: bootstrap.vf._weu
    static method_966(arg0: ArrayLike<number>): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_920, true, AlphaMode.field_923));
                continue;
            }
            const var5 = MaterialManager.method_801(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4259(var5, var1, var2);
        }
        return TextureAtlasManager.#method_4258(var1, var2);
    }

    // 780 obf: bootstrap.vf._wev
    static method_967(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: number;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 = 0; var1 < field_4798.length; var1++) {
            const var2: {
                // 780 obf: bootstrap._egc
                method_614: () => boolean;

                // 780 obf: bootstrap._jlx
                method_758: (arg0: TextureInfo[]) => boolean;

                // 780 obf: bootstrap._jmc
                method_760: (arg0: TextureInfo[]) => boolean;
            } = field_4798[var1];
            if (arg1 !== var2.method_614()) {
                continue;
            }
            if (var2.method_758(arg0)) {
                return var2;
            }
        }
        for (var1 = 0; var1 < field_4798.length; var1++) {
            const var3: {
                // 780 obf: bootstrap._egc
                method_614: () => boolean;

                // 780 obf: bootstrap._jlx
                method_758: (arg0: TextureInfo[]) => boolean;

                // 780 obf: bootstrap._jmc
                method_760: (arg0: TextureInfo[]) => boolean;
            } = field_4798[var1];
            if (arg1 !== var3.method_614()) {
                continue;
            }
            if (var3.method_760(arg0)) {
                return var3;
            }
        }
        var1 = field_4797++;
        const var4 = (
            TextureAtlas as ((arg0: {
                field_266: {
                    // 780 obf: bootstrap._lqt
                    method_608: () => unknown;

                    // 780 obf: bootstrap.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 780 obf: bootstrap.gl
                    gl: WebGLRenderingContext;
                };
                field_926: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_266: field_4795,
            field_926: field_4796,
            id: var1,
            floatTexels: arg1
        });
        if (!(var4.method_760 as ((arg0_2: typeof arg0) => boolean) & typeof var4.method_760)(arg0)) {
            throw new Error('1536 ' + (arg1 ? '1536 ' : '1536 ') + '1536 ');
        }
        (field_4798.push as ((arg0: typeof var4) => number) & typeof field_4798.push)(var4);
        return var4;
    }

    // 780 obf: bootstrap.vf._bsm
    static method_926: (arg0: number) => {
        method_762: (arg0: number) => void;
        method_452: () => void;
        isTextureAtlasUsed: () => boolean;
        method_607: () => void;
        method_763: () => void;
        method_614: () => boolean;
        method_758: (arg0: TextureInfo[]) => boolean;
        method_760: (arg0: TextureInfo[]) => boolean;
    };

    // 780 obf: bootstrap.vf._wew
    static method_968: (
        arg0: TextureAtlasesInfo,
        arg1: {
            // 780 obf: bootstrap._tfd
            method_155: (arg0: unknown, arg1: unknown) => void;

            // 780 obf: bootstrap._tdt
            method_137: () => { isEnabled: (arg0: number) => boolean };
        }
    ) => void;

    // 780 obf: bootstrap.vf._rn
    static method_567: () => void;

    // 780 obf: bootstrap.vf._jme
    static method_762: () => void;

    // 780 obf: bootstrap.vf._ij
    static mainDraw: () => void;

    // 780 obf: bootstrap.vf._jmg
    static method_763: () => void;
}
// 780 obf: bootstrap.vf.h
method_4256 = TextureAtlasManager.method_967;

// 780 obf: bootstrap.vf._bsm
TextureAtlasManager.method_926 = (arg0: number) => {
    return field_4798[arg0];
};

// 780 obf: bootstrap.vf._wew
TextureAtlasManager.method_968 = (
    arg0: TextureAtlasesInfo,
    arg1: {
        // 780 obf: bootstrap._tfd
        method_155: (arg0: unknown, arg1: unknown) => void;

        // 780 obf: bootstrap._tdt
        method_137: () => { isEnabled: (arg0: number) => boolean };
    }
): void => {
    let var1: TextureAtlas | undefined = undefined;
    let var2: TextureAtlas | undefined = undefined;
    if (arg0 !== undefined && arg0 !== null) {
        var1 = arg0.method_969() as TextureAtlas | undefined;
        var2 = arg0.method_970() as TextureAtlas | undefined;
    }
    if (var1 !== undefined) {
        const var3: unknown = field_4795.bindTexture(TextureUnits.field_798, var1.method_573(), field_4795.gl.TEXTURE_2D);
        arg1.method_155(ShaderElement.field_76, var3);
        field_4794[0] = var1.method_751();
        field_4794[1] = TextureAtlasSettings.field_920;
        field_4794[2] = var1.method_752() as number;
        arg1.method_155(ShaderElement.field_77, field_4794);
    }
    if (var2 !== undefined && arg1.method_137().isEnabled(EffectType.field_289)) {
        const var4: unknown = field_4795.bindTexture(TextureUnits.field_801, var2.method_573(), field_4795.gl.TEXTURE_2D);
        arg1.method_155(ShaderElement.field_78, var4);
        field_4794[0] = var2.method_751();
        field_4794[1] = TextureAtlasSettings.field_920;
        field_4794[2] = var2.method_752() as number;
        arg1.method_155(ShaderElement.field_79, field_4794);
    }
};

// 780 obf: bootstrap.vf._rn
TextureAtlasManager.method_567 = (): void => {};

// 780 obf: bootstrap.vf._jme
TextureAtlasManager.method_762 = (): void => {
    for (let var1 = 0; var1 < field_4798.length; var1++) {
        field_4798[var1].method_762(var1);
    }
};

// 780 obf: bootstrap.vf._ij
TextureAtlasManager.mainDraw = (): void => {
    for (let var1 = 0; var1 < field_4798.length; var1++) {
        field_4798[var1].method_452();
        if (!field_4798[var1].isTextureAtlasUsed()) {
            field_4798[var1].method_607();
            field_4798.splice(var1, 1);
            var1--;
        }
    }
};

// 780 obf: bootstrap.vf.i
const method_4260 = (): void => {
    for (let var1 = 0; var1 < field_4798.length; var1++) {
        field_4798[var1].method_763();
    }
};
// 780 obf: bootstrap.vf._jmg
TextureAtlasManager.method_763 = method_4260;
