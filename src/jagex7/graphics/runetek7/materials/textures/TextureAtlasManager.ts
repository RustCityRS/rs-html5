import type { TextureManager } from './TextureManager';
import type { TextureAtlasesInfo } from './TextureAtlasesInfo';
import type { class_114 } from '../../../../unidentified/class_114';
import type { RT7Core } from '../../RT7Core';
import { AlphaMode } from '../../constants/AlphaMode';
import { EffectType } from '../../effects/EffectType';
import { MaterialManager } from '../MaterialManager';
import { ShaderElement } from '../shaders/ShaderElement';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { TextureInfo } from './TextureInfo';
import { TextureUnits } from './TextureUnits';

// 783 obf: bootstrap.bsz.j
let method_4262: (arg0: TextureInfo[], arg1: boolean) => unknown;

// Candidate method: _wfi = createTextureAtlasesInfoFromMaterials
// Candidate method: _wfk = createTextureAtlasesInfoFromMaterialIDList
// Candidate method: _wfo = bindTextureAtlases

// 783 obf: bootstrap.bsz.m
const field_4743 = new Float32Array(3);
// 783 obf: bootstrap.bsz.a
let field_4744: {
    // 783 obf: bootstrap._lqd
    method_173: () => boolean;

    // 783 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    // 783 obf: bootstrap.gl
    gl: WebGLRenderingContext;
};
// 783 obf: bootstrap.bsz.b
let field_4745: unknown;
// 783 obf: bootstrap.bsz.c
let method_4263: (arg0: {
    primaryTextureAtlas: { method_812: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { method_812: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 783 obf: bootstrap.bsz.g
let field_4746 = 0;
// 783 obf: bootstrap.bsz.e
const field_4747 = new Array<{
    method_820: (arg0: number) => void;
    method_46: () => void;
    isTextureAtlasUsed: () => boolean;
    method_68: () => void;
    method_821: () => void;
    method_181: () => boolean;
    method_817: (arg0: TextureInfo[]) => boolean;
    method_819: (arg0: TextureInfo[]) => boolean;
}>(0);
// 783 obf: bootstrap.bsz.d
// 783 obf: bootstrap.bsz
export class TextureAtlasManager {
    // 783 obf: bootstrap.bsz.i
    static #field_4748 = false;

    // 783 obf: bootstrap.bsz.k
    static readonly #method_4264 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_4262(arg0, false);
            if (var1 !== undefined) {
                (var1 as { method_812: (arg0: TextureInfo[]) => void }).method_812(arg0);
            }
            const var2 = method_4262(arg1, true);
            if (var2 !== undefined) {
                (var2 as { method_812: (arg0: TextureInfo[]) => void }).method_812(arg1);
            }
            return (
                method_4263 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_4263>) &
                    typeof method_4263
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 783 obf: bootstrap.bsz.f
    static #method_4265(arg0: class_114, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_797();
        const var3 = arg0.method_822();
        if (var3 !== -1) {
            if (arg0.method_879() && field_4744.method_173()) {
                arg2.push(new TextureInfo(var3, var1, var2, arg0.method_864()));
            } else {
                arg1.push(new TextureInfo(var3, var1, var2, arg0.method_864()));
            }
        }
        const var4 = arg0.method_823();
        if (var4 !== -1) {
            arg1.push(new TextureInfo(var3, var1, var2, arg0.method_864()));
        }
        const var5 = arg0.method_824();
        if (var5 !== -1) {
            arg1.push(new TextureInfo(var5, var1, var2, arg0.method_864()));
        }
        const var6 = arg0.method_826();
        if (var6 !== -1) {
            arg1.push(new TextureInfo(var6, var1, var2, arg0.method_864()));
        }
        const var7 = arg0.method_827();
        if (var7 !== -1) {
            arg1.push(new TextureInfo(var7, var1, var2, arg0.method_864()));
        }
        const var8 = arg0.method_828();
        if (var8 !== -1) {
            arg1.push(new TextureInfo(var8, var1, var2, arg0.method_864()));
        }
        const var9 = arg0.method_829();
        if (var9 !== -1) {
            arg1.push(new TextureInfo(var9, var1, var2, arg0.method_864()));
        }
        const var10 = arg0.method_830();
        if (var10 !== -1) {
            arg1.push(new TextureInfo(var10, var1, var2, arg0.method_864()));
        }
        const var11 = arg0.method_831();
        if (var11 !== -1) {
            arg1.push(new TextureInfo(var11, var1, var2, arg0.method_864()));
        }
        const var12 = arg0.method_832();
        if (var12 !== -1) {
            arg1.push(new TextureInfo(var12, var1, var2, arg0.method_864()));
        }
        const var13 = arg0.method_833();
        if (var13 !== -1) {
            arg1.push(new TextureInfo(var13, var1, var2, arg0.method_864()));
        }
    }

    private constructor() {}

    // 783 obf: bootstrap.bsz._brg
    static method_907(): number {
        return field_4747.length;
    }

    // 783 obf: bootstrap.bsz._wfg
    static method_1057(): boolean {
        return TextureAtlasManager.#field_4748;
    }

    // 783 obf: bootstrap.bsz._wfh
    static method_1058(arg0: boolean): void {
        TextureAtlasManager.#field_4748 = arg0;
    }

    // 783 obf: bootstrap.bsz._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            method_173: () => boolean;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
        // 783 obf: bootstrap._brn
        field_938: typeof TextureManager;
        // 783 obf: bootstrap._srf
        field_1207: unknown;
    }): void {
        field_4744 = arg0.field_159;
        field_4745 = arg0.field_938;
        method_4263 = arg0.field_1207 as (arg0: {
            primaryTextureAtlas: { method_812: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { method_812: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 783 obf: bootstrap.bsz._wfi
    static method_1059(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4265(arg0[var3] as class_114, var1, var2);
        }
        return TextureAtlasManager.#method_4264(var1, var2);
    }

    // 783 obf: bootstrap.bsz._wfk
    static method_1060(arg0: ArrayLike<number>): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_1029, true, AlphaMode.field_935));
                continue;
            }
            const var5 = MaterialManager.method_901(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_4265(var5, var1, var2);
        }
        return TextureAtlasManager.#method_4264(var1, var2);
    }

    // 783 obf: bootstrap.bsz._wfm
    static method_1061(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: number;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 = 0; var1 < field_4747.length; var1++) {
            const var2: {
                // 783 obf: bootstrap._efq
                method_181: () => boolean;

                // 783 obf: bootstrap._jme
                method_817: (arg0: TextureInfo[]) => boolean;

                // 783 obf: bootstrap._jmi
                method_819: (arg0: TextureInfo[]) => boolean;
            } = field_4747[var1];
            if (arg1 !== var2.method_181()) {
                continue;
            }
            if (var2.method_817(arg0)) {
                return var2;
            }
        }
        for (var1 = 0; var1 < field_4747.length; var1++) {
            const var3: {
                // 783 obf: bootstrap._efq
                method_181: () => boolean;

                // 783 obf: bootstrap._jme
                method_817: (arg0: TextureInfo[]) => boolean;

                // 783 obf: bootstrap._jmi
                method_819: (arg0: TextureInfo[]) => boolean;
            } = field_4747[var1];
            if (arg1 !== var3.method_181()) {
                continue;
            }
            if (var3.method_819(arg0)) {
                return var3;
            }
        }
        var1 = field_4746++;
        const var4 = (
            TextureAtlas as ((arg0: {
                field_159: {
                    // 783 obf: bootstrap._lqd
                    method_173: () => unknown;

                    // 783 obf: bootstrap.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 783 obf: bootstrap.gl
                    gl: WebGLRenderingContext;
                };
                field_938: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_159: field_4744,
            field_938: field_4745,
            id: var1,
            floatTexels: arg1
        });
        if (!(var4.method_819 as ((arg0_2: typeof arg0) => boolean) & typeof var4.method_819)(arg0)) {
            throw new Error('1821 ' + (arg1 ? '1821 ' : '1821 ') + '1821 ');
        }
        (field_4747.push as ((arg0: typeof var4) => number) & typeof field_4747.push)(var4);
        return var4;
    }

    // 783 obf: bootstrap.bsz._bse
    static method_915: (arg0: number) => {
        method_820: (arg0: number) => void;
        method_46: () => void;
        isTextureAtlasUsed: () => boolean;
        method_68: () => void;
        method_821: () => void;
        method_181: () => boolean;
        method_817: (arg0: TextureInfo[]) => boolean;
        method_819: (arg0: TextureInfo[]) => boolean;
    };

    // 783 obf: bootstrap.bsz._wfo
    static method_1062: (
        arg0: TextureAtlasesInfo,
        arg1: {
            // 783 obf: bootstrap._tgh
            method_664: (arg0: unknown, arg1: unknown) => void;

            // 783 obf: bootstrap._tfa
            method_646: () => { isEnabled: (arg0: number) => boolean };
        }
    ) => void;

    // 783 obf: bootstrap.bsz._rq
    static method_698: () => void;

    // 783 obf: bootstrap.bsz._jmj
    static method_820: () => void;

    // 783 obf: bootstrap.bsz._io
    static mainDraw: () => void;

    // 783 obf: bootstrap.bsz._jmk
    static method_821: () => void;
}
// 783 obf: bootstrap.bsz.j
method_4262 = TextureAtlasManager.method_1061;

// 783 obf: bootstrap.bsz._bse
TextureAtlasManager.method_915 = (arg0: number) => {
    return field_4747[arg0];
};

// 783 obf: bootstrap.bsz._wfo
TextureAtlasManager.method_1062 = (
    arg0: TextureAtlasesInfo,
    arg1: {
        // 783 obf: bootstrap._tgh
        method_664: (arg0: unknown, arg1: unknown) => void;

        // 783 obf: bootstrap._tfa
        method_646: () => { isEnabled: (arg0: number) => boolean };
    }
): void => {
    let var1: TextureAtlas | undefined = undefined;
    let var2: TextureAtlas | undefined = undefined;
    if (arg0 !== undefined && arg0 !== null) {
        var1 = arg0.method_1063() as TextureAtlas | undefined;
        var2 = arg0.method_1064() as TextureAtlas | undefined;
    }
    if (var1 !== undefined) {
        const var3: unknown = field_4744.bindTexture(TextureUnits.field_139, var1.method_180(), field_4744.gl.TEXTURE_2D);
        arg1.method_664(ShaderElement.field_242, var3);
        field_4743[0] = var1.method_810();
        field_4743[1] = TextureAtlasSettings.field_1029;
        field_4743[2] = var1.method_811() as number;
        arg1.method_664(ShaderElement.field_243, field_4743);
    }
    if (var2 !== undefined && arg1.method_646().isEnabled(EffectType.field_401)) {
        const var4: unknown = field_4744.bindTexture(TextureUnits.field_142, var2.method_180(), field_4744.gl.TEXTURE_2D);
        arg1.method_664(ShaderElement.field_244, var4);
        field_4743[0] = var2.method_810();
        field_4743[1] = TextureAtlasSettings.field_1029;
        field_4743[2] = var2.method_811() as number;
        arg1.method_664(ShaderElement.field_245, field_4743);
    }
};

// 783 obf: bootstrap.bsz._rq
TextureAtlasManager.method_698 = (): void => {};

// 783 obf: bootstrap.bsz._jmj
TextureAtlasManager.method_820 = (): void => {
    for (let var1 = 0; var1 < field_4747.length; var1++) {
        field_4747[var1].method_820(var1);
    }
};

// 783 obf: bootstrap.bsz._io
TextureAtlasManager.mainDraw = (): void => {
    for (let var1 = 0; var1 < field_4747.length; var1++) {
        field_4747[var1].method_46();
        if (!field_4747[var1].isTextureAtlasUsed()) {
            field_4747[var1].method_68();
            field_4747.splice(var1, 1);
            var1--;
        }
    }
};

// 783 obf: bootstrap.bsz.h
const method_4266 = (): void => {
    for (let var1 = 0; var1 < field_4747.length; var1++) {
        field_4747[var1].method_821();
    }
};
// 783 obf: bootstrap.bsz._jmk
TextureAtlasManager.method_821 = method_4266;
