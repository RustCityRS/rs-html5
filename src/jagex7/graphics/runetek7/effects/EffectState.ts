import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../RT7Core';
import type { Effect } from './Effect';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { vec3 } from '../../../glMatrix/vec3';
import { class_131 } from '../../../unidentified/class_131';
import { BloomEffect } from '../../postprocess/effects/BloomEffect';
import { ColourCorrectionEffect } from '../../postprocess/effects/ColourCorrectionEffect';
import { DepthOfFieldEffect } from '../../postprocess/effects/DepthOfFieldEffect';
import { FXAAEffect } from '../../postprocess/effects/FXAAEffect';
import { LevelsEffect } from '../../postprocess/effects/LevelsEffect';
import { TemporalAntialiasingEffect } from '../../postprocess/effects/TemporalAntialiasingEffect';
import { WobbleEffect } from '../../postprocess/effects/WobbleEffect';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { EffectId } from './EffectId';
import { FogEffect } from './fog/FogEffect';
import { GlobalEnvironmentMapping } from './globalenvironmentmapping/GlobalEnvironmentMapping';
import { PointLightEffect } from './lighting/PointLightEffect';
import { SSAOEffect } from './lighting/SSAOEffect';
import { LightScatteringEffect } from './lightscattering/LightScatteringEffect';
import { SunLightShadows } from './shadows/SunLightShadows';
import { SkyboxEffect } from './skybox/SkyboxEffect';
import { CutoutEffect } from './stippletransparency/CutoutEffect';
import { WaterExtinctionEffect } from './water/WaterExtinctionEffect';

// 780 obf: bootstrap.ba
export interface EffectState {
    // 780 obf: bootstrap.ba._vot
    method_721: () => void;

    // 780 obf: bootstrap.ba._vov
    method_722: () => void;

    // 780 obf: bootstrap.ba._bkr
    method_179: () => void;

    // 780 obf: bootstrap.ba._vox
    method_723: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: bootstrap.ba._vpa
    method_724: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: bootstrap.ba._vpc
    method_725: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: bootstrap.ba._vpe
    method_726: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: bootstrap.ba._vpg
    method_727: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: bootstrap.ba._voy
    method_677: () => void;

    // 780 obf: bootstrap.ba._ddm
    method_110: () => Float32Array;

    // 780 obf: bootstrap.ba._ddj
    method_108: () => Float32Array;

    // 780 obf: bootstrap.ba._ddk
    method_109: () => Float32Array;

    // 780 obf: bootstrap.ba._vpi
    method_728: () => Float32Array;

    // 780 obf: bootstrap.ba._vpk
    method_704: (arg0: GLProgram) => void;

    // 780 obf: bootstrap.ba._vpm
    method_729: () => boolean;

    // 780 obf: bootstrap.ba._vpn
    method_730: () => void;

    // 780 obf: bootstrap.ba._vpo
    method_731: () => void;

    // 780 obf: bootstrap.ba._how
    method_732: () => boolean;

    // 780 obf: bootstrap.ba._hov
    method_733: () => void;

    // 780 obf: bootstrap.ba._hou
    method_734: () => void;

    // 780 obf: bootstrap.ba._vpq
    method_169: (arg0: number) => void;

    // 780 obf: bootstrap.ba._vps
    method_168: (arg0: number) => void;

    // 780 obf: bootstrap.ba._vpt
    method_735: (arg0: number) => boolean;

    // 780 obf: bootstrap.ba._mce
    method_174: (arg0: number, arg1: unknown) => void;

    // 780 obf: bootstrap.ba._mcf
    method_176: (arg0: number, arg1: unknown) => void;

    // 780 obf: bootstrap.ba._mch
    method_178: (arg0: number) => boolean;

    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_384): PointLightEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_291): SSAOEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_385): SunLightShadows;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_386): FogEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_387): GlobalEnvironmentMapping;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_388): BloomEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_389): LevelsEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_390): ColourCorrectionEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_391): SkyboxEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_392): WaterExtinctionEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_393): class_131;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_297): CutoutEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_394): TemporalAntialiasingEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_395): DepthOfFieldEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_312): WobbleEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: typeof EffectId.field_313): LightScatteringEffect;
    // 780 obf: bootstrap.ba._kff
    method_703(arg0: number): Effect;

    // 780 obf: bootstrap.ba._vpv
    method_736: (
        arg0:
            | typeof EffectId.field_387
            | typeof EffectId.field_386
            | typeof EffectId.field_384
            | typeof EffectId.field_392
            | typeof EffectId.field_297
            | typeof EffectId.field_313,
        arg1: unknown
    ) => void;

    // 780 obf: bootstrap.ba._vpw
    method_737: () => unknown[];

    // 780 obf: bootstrap.ba._rn
    method_567: () => void;
}

// 780 obf: bootstrap.ba.a
// 780 obf: bootstrap.ba
export const EffectState = (arg0: {
    // 780 obf: bootstrap._bk
    field_266: typeof RT7Core & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
        gl: WebGLRenderingContext;
    } & {
        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        gl: {
            field_322: unknown;
            clearColor: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            clear: (arg0: unknown) => void;
            COLOR_BUFFER_BIT: unknown;
            depthFunc: (arg0: unknown) => void;
            LEQUAL: unknown;
            LESS: unknown;
            TEXTURE_2D: unknown;
            uniform1i: (arg0: unknown, arg1: unknown) => void;
            uniform1f: (arg0: unknown, arg1: number) => void;
            uniform2f: (arg0: unknown, arg1: number, arg2: number) => void;
            uniformMatrix4fv: (arg0: unknown, arg1: boolean, arg2: null) => void;
            vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
            FLOAT: unknown;
            drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
            TRIANGLES: unknown;
            UNSIGNED_SHORT: unknown;
        };
        viewportWidth: number;
        viewportHeight: number;
        bindOnscreenFramebuffer: (arg0: { method_575: () => unknown; method_574: () => void; method_582: () => void } | null) => void;
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_569: () => void;
        method_570: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_571: () => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setBlendState: (arg0: boolean) => void;
    } & {
        method_652: () => void;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_628: () => unknown;
        bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
    } & {
        method_701: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        method_702: () => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                method_582: () => void;
                getWidth: () => unknown;
                getHeight: () => unknown;
                method_574: () => void;
                method_575: () => unknown;
            } | null
        ) => void;
        method_572: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
    } & {
        method_568: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 780 obf: bootstrap._bo
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7424: (
        arg0: {
            // 780 obf: bootstrap._ekl
            field_279: Float32Array;
            // 780 obf: bootstrap._ekq
            field_823: number;
            // 780 obf: bootstrap._eko
            field_820: Float32Array;
            // 780 obf: bootstrap._ekn
            field_821: number;
            // 780 obf: bootstrap._eks
            field_822: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7425: (arg0: {
        // 780 obf: bootstrap._ekl
        field_279: Float32Array;
        // 780 obf: bootstrap._ekq
        field_823: number;
        // 780 obf: bootstrap._eko
        field_820: Float32Array;
        // 780 obf: bootstrap._ekn
        field_821: number;
        // 780 obf: bootstrap._eks
        field_822: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_266;
    let var5 = false;
    let var6 = null;
    let var7 = false;
    let var8 = 0;
    let var9 = true;
    let var10 = true;
    const var11 = new Float32Array([0, 0, 0, 1]);
    const var12 = new Float32Array([0.7, 0.7, 0.7]);
    const var13 = new Float32Array([0.9, 0.9, 0.9]);
    const var14 = new Float32Array([0, 0, 0]);
    const var15 = new Float32Array([0.3, 1, 0.3]);
    const var16 = {
        field_279: var11,
        field_821: -1,
        field_820: var11,
        field_823: -1,
        field_822: var11
    };
    const var17 = {
        field_279: var12,
        field_821: -1,
        field_820: var12,
        field_823: -1,
        field_822: var12
    };
    const var18 = {
        field_279: var13,
        field_821: -1,
        field_820: var13,
        field_823: -1,
        field_822: var13
    };
    const var19 = {
        field_279: var14,
        field_821: -1,
        field_820: var14,
        field_823: -1,
        field_822: var14
    };
    const var20 = {
        field_279: var15,
        field_821: -1,
        field_820: var15,
        field_823: -1,
        field_822: var15
    };
    const var21 = new Array<
        Effect & {
            // 780 obf: bootstrap._cxj
            method_264: () => void;

            // 780 obf: bootstrap.bind
            bind?: (
                arg0: GLProgram & {
                    // 780 obf: bootstrap._tfd
                    method_155: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
                } & {
                    // 780 obf: bootstrap._tek
                    method_149: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 780 obf: bootstrap._rn
            method_567?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_266 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_266;
        var21[EffectId.field_394] = new TemporalAntialiasingEffect({ field_266: var4 });
        var21[EffectId.field_387] = new GlobalEnvironmentMapping({ field_266: var4 });
        var21[EffectId.field_386] = new FogEffect({ field_266: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_266: var4
        });
        var21[EffectId.field_384] = new PointLightEffect({
            field_266: var4
        });
        var21[EffectId.field_291] = new SSAOEffect({
            field_266: var4
        });
        var21[EffectId.field_385] = new SunLightShadows({
            field_266: var4,
            field_864: var3
        });
        var21[EffectId.field_388] = new BloomEffect({
            field_266: var4
        });
        var21[EffectId.field_395] = new DepthOfFieldEffect({ field_266: var4 });
        var21[EffectId.field_312] = new WobbleEffect({
            field_266: var4
        });
        var21[EffectId.field_389] = new LevelsEffect({
            field_266: var4
        });
        var21[EffectId.field_390] = new ColourCorrectionEffect({
            field_266: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.field_391] = new SkyboxEffect({
            field_266: var4
        });
        var21[EffectId.field_392] = new WaterExtinctionEffect({ field_266: var4 });
        var21[EffectId.field_393] = new class_131({
            field_266: var4
        });
        var21[EffectId.field_297] = new CutoutEffect({
            field_266: var4
        });
        var21[EffectId.field_313] = new LightScatteringEffect({
            field_266: var4
        });
    } else {
        throw new Error('1505 ');
    }

    // 780 obf: bootstrap.ba._vot
    var3.method_721 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_279[0], var16.field_279[1], var16.field_279[2], var16.field_279[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_264();
        }
    };

    // 780 obf: bootstrap.ba._vov
    var3.method_722 = (): void => {
        var5 = false;
    };

    // 780 obf: bootstrap.ba._bkr
    var3.method_179 = (): void => {
        var3.method_723(var11, 0);
        var3.method_724(var12, 0);
        var3.method_725(var13, 0);
        var3.method_726(var14, 0);
        var3.method_727(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_179();
        }
    };

    // 780 obf: bootstrap.ba._vox
    var3.method_723 = (arg0: Float32Array, arg1: number): void => {
        method_7424(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_279[0], var16.field_279[1], var16.field_279[2], var16.field_279[3]);
        }
    };

    // 780 obf: bootstrap.ba._voy
    var3.method_677 = (): void => {
        var4.gl.clearColor(var16.field_279[0], var16.field_279[1], var16.field_279[2], var16.field_279[3]);
    };

    // 780 obf: bootstrap.ba._vpa
    var3.method_724 = (arg0: Float32Array, arg1: number): void => {
        method_7424(var17, new Float32Array(arg0), arg1);
    };

    // 780 obf: bootstrap.ba._ddm
    var3.method_110 = () => {
        return var17.field_279;
    };

    // 780 obf: bootstrap.ba._vpc
    var3.method_725 = (arg0: Float32Array, arg1: number): void => {
        method_7424(var18, new Float32Array(arg0), arg1);
    };

    // 780 obf: bootstrap.ba._ddj
    var3.method_108 = () => {
        return var18.field_279;
    };

    // 780 obf: bootstrap.ba._vpe
    var3.method_726 = (arg0: Float32Array, arg1: number): void => {
        method_7424(var19, new Float32Array(arg0), arg1);
    };

    // 780 obf: bootstrap.ba._ddk
    var3.method_109 = () => {
        return var19.field_279;
    };

    // 780 obf: bootstrap.ba._vpg
    var3.method_727 = (arg0: Float32Array, arg1: number): void => {
        (vec3.normalize as ((arg0_2: typeof arg0) => number[]) & typeof vec3.normalize)(arg0);
        method_7424(var20, new Float32Array(arg0), arg1);
    };

    // 780 obf: bootstrap.ba._vpi
    var3.method_728 = () => {
        return var20.field_279;
    };
    method_7424 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_279 = arg1;
            var7 = false;
            arg0.field_823 = 0;
        } else {
            arg0.field_820 = new Float32Array(arg0.field_279);
            arg0.field_821 = var8;
            arg0.field_822 = arg1;
            arg0.field_823 = var8 + arg2;
        }
    };

    // 780 obf: bootstrap.ba._vpk
    Object.defineProperty(var3, 'method_704', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_149(ShaderElement.field_70.id) !== undefined) {
                arg0.method_155(ShaderElement.field_70, var17.field_279);
            }
            if (arg0.method_149(ShaderElement.field_72.id) !== undefined) {
                arg0.method_155(ShaderElement.field_72, var18.field_279);
            }
            if (arg0.method_149(ShaderElement.field_73.id) !== undefined) {
                arg0.method_155(ShaderElement.field_73, var19.field_279);
            }
            arg0.method_155(ShaderElement.field_71, var20.field_279);
        }
    });

    // 780 obf: bootstrap.ba._vpm
    var3.method_729 = (): boolean => {
        return var9;
    };

    // 780 obf: bootstrap.ba._vpn
    var3.method_730 = (): void => {
        var9 = true;
    };

    // 780 obf: bootstrap.ba._vpo
    var3.method_731 = (): void => {
        var9 = false;
    };

    // 780 obf: bootstrap.ba._how
    var3.method_732 = (): boolean => {
        return var10;
    };

    // 780 obf: bootstrap.ba._hov
    var3.method_733 = (): void => {
        var10 = true;
    };

    // 780 obf: bootstrap.ba._hou
    var3.method_734 = (): void => {
        var10 = false;
    };

    // 780 obf: bootstrap.ba._vpq
    var3.method_169 = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 780 obf: bootstrap.ba._vps
    var3.method_168 = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 780 obf: bootstrap.ba._vpt
    var3.method_735 = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 780 obf: bootstrap.ba._mce
    var3.method_174 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_174(arg1);
    };

    // 780 obf: bootstrap.ba._mcf
    var3.method_176 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_176(arg1);
    };

    // 780 obf: bootstrap.ba._mch
    var3.method_178 = (arg0: number) => {
        return var21[arg0].method_178();
    };

    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_384): PointLightEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_291): SSAOEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_385): SunLightShadows;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_386): FogEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_387): GlobalEnvironmentMapping;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_388): BloomEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_389): LevelsEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_390): ColourCorrectionEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_391): SkyboxEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_392): WaterExtinctionEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_393): class_131;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_297): CutoutEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_394): TemporalAntialiasingEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_395): DepthOfFieldEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_312): WobbleEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: typeof EffectId.field_313): LightScatteringEffect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: number): Effect;
    // 780 obf: bootstrap.ba._kff
    function method_703(arg0: number) {
        return var21[arg0];
    }
    var3.method_703 = method_703;

    // 780 obf: bootstrap.ba._vpv
    Object.defineProperty(var3, 'method_736', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_387
                | typeof EffectId.field_386
                | typeof EffectId.field_384
                | typeof EffectId.field_392
                | typeof EffectId.field_297
                | typeof EffectId.field_313,
            arg1: GLProgram & {
                // 780 obf: bootstrap._tfd
                method_155: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
            } & {
                // 780 obf: bootstrap._tek
                method_149: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 780 obf: bootstrap.ba._vpw
    var3.method_737 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_394].isEnabled() && !var21[EffectId.field_394].method_172()) {
            var1.push(var21[EffectId.field_394]);
        }
        if (var21[EffectId.field_297].isEnabled() && !var21[EffectId.field_297].method_172()) {
            var1.push(var21[EffectId.field_297]);
        }
        if (var21[EffectId.field_291].isEnabled() && !var21[EffectId.field_291].method_172()) {
            var1.push(var21[EffectId.field_291]);
        }
        if (var21[EffectId.field_388].isEnabled() && !var21[EffectId.field_388].method_172()) {
            var1.push(var21[EffectId.field_388]);
        }
        if (var21[EffectId.field_395].isEnabled() && !var21[EffectId.field_395].method_172()) {
            var1.push(var21[EffectId.field_395]);
        }
        if (var21[EffectId.field_312].isEnabled() && !var21[EffectId.field_312].method_172()) {
            var1.push(var21[EffectId.field_312]);
        }
        if (var21[EffectId.field_389].isEnabled() && !var21[EffectId.field_389].method_172()) {
            var1.push(var21[EffectId.field_389]);
        }
        if (var21[EffectId.field_390].isEnabled() && !var21[EffectId.field_390].method_172()) {
            var1.push(var21[EffectId.field_390]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_172()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 780 obf: bootstrap.ba._rn
    var3.method_567 = (): void => {
        var8++;
        method_7425(var16);
        if (method_7425(var17)) {
            var7 = false;
        }
        if (method_7425(var18)) {
            var7 = false;
        }
        if (method_7425(var19)) {
            var7 = false;
        }
        if (method_7425(var20)) {
            var7 = false;
        }
        var21[EffectId.field_386].method_567!(var8);
        var21[EffectId.field_389].method_567!(var8);
        var21[EffectId.field_390].method_567!(var8);
        var21[EffectId.field_291].method_567!(var8);
        var21[EffectId.field_388].method_567!(var8);
        var21[EffectId.field_395].method_567!(var8);
        var21[EffectId.field_312].method_567!(var8);
        var21[EffectId.field_391].method_567!(var8);
    };
    method_7425 = (arg0) => {
        if (arg0.field_823 >= var8) {
            const var1 = (var8 - arg0.field_821) / (arg0.field_823 - arg0.field_821);
            for (let var2 = 0; var2 < arg0.field_820.length; var2++) {
                arg0.field_279[var2] = arg0.field_820[var2] + var1 * (arg0.field_822[var2] - arg0.field_820[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
