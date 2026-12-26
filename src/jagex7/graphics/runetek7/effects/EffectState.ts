import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../RT7Core';
import type { Effect } from './Effect';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { vec3 } from '../../../glMatrix/vec3';
import { BloomEffect } from '../../postprocess/effects/BloomEffect';
import { ColourCorrectionEffect } from '../../postprocess/effects/ColourCorrectionEffect';
import { DepthOfFieldEffect } from '../../postprocess/effects/DepthOfFieldEffect';
import { FXAAEffect } from '../../postprocess/effects/FXAAEffect';
import { LevelsEffect } from '../../postprocess/effects/LevelsEffect';
import { TemporalAntialiasingEffect } from '../../postprocess/effects/TemporalAntialiasingEffect';
import { WobbleEffect } from '../../postprocess/effects/WobbleEffect';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { PickingEffect } from '../picking/PickingEffect';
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

// 858 obf: bootstrap.bjo
export interface EffectState {
    // 858 obf: bootstrap.bjo._xjf
    method_435: () => void;

    // 858 obf: bootstrap.bjo._xjg
    method_436: () => void;

    // 858 obf: bootstrap.bjo._bff
    reset: () => void;

    // 858 obf: bootstrap.bjo._xjh
    method_437: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: bootstrap.bjo._xjk
    method_438: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: bootstrap.bjo._xjm
    method_439: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: bootstrap.bjo._xjn
    method_440: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: bootstrap.bjo._xjp
    method_441: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: bootstrap.bjo._xji
    method_228: () => void;

    // 858 obf: bootstrap.bjo._ddo
    method_116: () => Float32Array;

    // 858 obf: bootstrap.bjo._ddm
    method_114: () => Float32Array;

    // 858 obf: bootstrap.bjo._ddn
    method_115: () => Float32Array;

    // 858 obf: bootstrap.bjo._xjr
    method_442: () => Float32Array;

    // 858 obf: bootstrap.bjo._xjt
    method_432: (arg0: GLProgram) => void;

    // 858 obf: bootstrap.bjo._xjv
    method_443: () => boolean;

    // 858 obf: bootstrap.bjo._xjx
    method_444: () => void;

    // 858 obf: bootstrap.bjo._xjz
    method_445: () => void;

    // 858 obf: bootstrap.bjo._hyz
    method_272: () => boolean;

    // 858 obf: bootstrap.bjo._hyx
    method_271: () => void;

    // 858 obf: bootstrap.bjo._hyv
    method_270: () => void;

    // 858 obf: bootstrap.bjo._xkb
    enableEffect: (arg0: number) => void;

    // 858 obf: bootstrap.bjo._xkc
    disableEffect: (arg0: number) => void;

    // 858 obf: bootstrap.bjo._xke
    isEffectEnabled: (arg0: number) => boolean;

    // 858 obf: bootstrap.bjo._mqq
    method_181: (arg0: number, arg1: unknown) => void;

    // 858 obf: bootstrap.bjo._mqs
    method_183: (arg0: number, arg1: unknown) => void;

    // 858 obf: bootstrap.bjo._mqu
    method_185: (arg0: number) => boolean;

    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_209): SSAOEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_344): FogEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_324): GlobalEnvironmentMapping;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_345): BloomEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_346): ColourCorrectionEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_347): WaterExtinctionEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_348): PickingEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_211): CutoutEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_306): TemporalAntialiasingEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_249): DepthOfFieldEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.field_223): WobbleEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 858 obf: bootstrap.bjo._krk
    getEffect(arg0: number): Effect;

    // 858 obf: bootstrap.bjo._xkg
    method_446: (
        arg0:
            | typeof EffectId.field_324
            | typeof EffectId.field_344
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_347
            | typeof EffectId.field_211
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 858 obf: bootstrap.bjo._xki
    method_447: () => unknown[];

    // 858 obf: bootstrap.bjo._rv
    mainLogic: () => void;
}

// 858 obf: bootstrap.bjo.a
// 858 obf: bootstrap.bjo
export const EffectState = (arg0: {
    // 858 obf: bootstrap._bg
    field_33: typeof RT7Core & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
        gl: WebGLRenderingContext;
    } & {
        method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        viewportWidth: number;
        viewportHeight: number;
        bindOnscreenFramebuffer: (
            arg0: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
        ) => void;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        enableDepth: () => void;
        disableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        method_194: () => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setBlendState: (arg0: boolean) => void;
    } & {
        disableScissorTest: () => void;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        isDepthTextureSupported: () => unknown;
        bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
    } & {
        disableDepthMask: () => void;
        enableDepthMask: () => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                decRefCount: () => void;
                getWidth: () => unknown;
                getHeight: () => unknown;
                incRefCount: () => void;
                getColorTexture: () => unknown;
            } | null
        ) => void;
        setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
    } & {
        method_193: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 858 obf: bootstrap._bi
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_6345: (
        arg0: {
            // 858 obf: bootstrap._emg
            field_335: Float32Array;
            // 858 obf: bootstrap._eml
            field_74: number;
            // 858 obf: bootstrap._emk
            field_357: Float32Array;
            // 858 obf: bootstrap._emi
            field_358: number;
            // 858 obf: bootstrap._emm
            field_359: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_6346: (arg0: {
        // 858 obf: bootstrap._emg
        field_335: Float32Array;
        // 858 obf: bootstrap._eml
        field_74: number;
        // 858 obf: bootstrap._emk
        field_357: Float32Array;
        // 858 obf: bootstrap._emi
        field_358: number;
        // 858 obf: bootstrap._emm
        field_359: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_33;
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
        field_335: var11,
        field_358: -1,
        field_357: var11,
        field_74: -1,
        field_359: var11
    };
    const var17 = {
        field_335: var12,
        field_358: -1,
        field_357: var12,
        field_74: -1,
        field_359: var12
    };
    const var18 = {
        field_335: var13,
        field_358: -1,
        field_357: var13,
        field_74: -1,
        field_359: var13
    };
    const var19 = {
        field_335: var14,
        field_358: -1,
        field_357: var14,
        field_74: -1,
        field_359: var14
    };
    const var20 = {
        field_335: var15,
        field_358: -1,
        field_357: var15,
        field_74: -1,
        field_359: var15
    };
    const var21 = new Array<
        Effect & {
            // 858 obf: bootstrap._czt
            method_204: () => void;

            // 858 obf: bootstrap.bind
            bind?: (
                arg0: GLProgram & {
                    // 858 obf: bootstrap._urm
                    setUniform: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
                } & {
                    // 858 obf: bootstrap._uqw
                    method_175: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 858 obf: bootstrap._rv
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_33 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_33;
        var21[EffectId.field_306] = new TemporalAntialiasingEffect({ field_33: var4 });
        var21[EffectId.field_324] = new GlobalEnvironmentMapping({ field_33: var4 });
        var21[EffectId.field_344] = new FogEffect({ field_33: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_33: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_33: var4
        });
        var21[EffectId.field_209] = new SSAOEffect({
            field_33: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_33: var4,
            field_350: var3
        });
        var21[EffectId.field_345] = new BloomEffect({
            field_33: var4
        });
        var21[EffectId.field_249] = new DepthOfFieldEffect({ field_33: var4 });
        var21[EffectId.field_223] = new WobbleEffect({
            field_33: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_33: var4
        });
        var21[EffectId.field_346] = new ColourCorrectionEffect({
            field_33: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_33: var4
        });
        var21[EffectId.field_347] = new WaterExtinctionEffect({ field_33: var4 });
        var21[EffectId.field_348] = new PickingEffect({ field_33: var4 });
        var21[EffectId.field_211] = new CutoutEffect({
            field_33: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_33: var4 });
    } else {
        throw new Error('1794 ');
    }

    // 858 obf: bootstrap.bjo._xjf
    var3.method_435 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_335[0], var16.field_335[1], var16.field_335[2], var16.field_335[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_204();
        }
    };

    // 858 obf: bootstrap.bjo._xjg
    var3.method_436 = (): void => {
        var5 = false;
    };

    // 858 obf: bootstrap.bjo._bff
    var3.reset = (): void => {
        var3.method_437(var11, 0);
        var3.method_438(var12, 0);
        var3.method_439(var13, 0);
        var3.method_440(var14, 0);
        var3.method_441(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 858 obf: bootstrap.bjo._xjh
    var3.method_437 = (arg0: Float32Array, arg1: number): void => {
        method_6345(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_335[0], var16.field_335[1], var16.field_335[2], var16.field_335[3]);
        }
    };

    // 858 obf: bootstrap.bjo._xji
    var3.method_228 = (): void => {
        var4.gl.clearColor(var16.field_335[0], var16.field_335[1], var16.field_335[2], var16.field_335[3]);
    };

    // 858 obf: bootstrap.bjo._xjk
    var3.method_438 = (arg0: Float32Array, arg1: number): void => {
        method_6345(var17, new Float32Array(arg0), arg1);
    };

    // 858 obf: bootstrap.bjo._ddo
    var3.method_116 = () => {
        return var17.field_335;
    };

    // 858 obf: bootstrap.bjo._xjm
    var3.method_439 = (arg0: Float32Array, arg1: number): void => {
        method_6345(var18, new Float32Array(arg0), arg1);
    };

    // 858 obf: bootstrap.bjo._ddm
    var3.method_114 = () => {
        return var18.field_335;
    };

    // 858 obf: bootstrap.bjo._xjn
    var3.method_440 = (arg0: Float32Array, arg1: number): void => {
        method_6345(var19, new Float32Array(arg0), arg1);
    };

    // 858 obf: bootstrap.bjo._ddn
    var3.method_115 = () => {
        return var19.field_335;
    };

    // 858 obf: bootstrap.bjo._xjp
    var3.method_441 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_6345(var20, new Float32Array(arg0), arg1);
    };

    // 858 obf: bootstrap.bjo._xjr
    var3.method_442 = () => {
        return var20.field_335;
    };
    method_6345 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_335 = arg1;
            var7 = false;
            arg0.field_74 = 0;
        } else {
            arg0.field_357 = new Float32Array(arg0.field_335);
            arg0.field_358 = var8;
            arg0.field_359 = arg1;
            arg0.field_74 = var8 + arg2;
        }
    };

    // 858 obf: bootstrap.bjo._xjt
    Object.defineProperty(var3, 'method_432', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_175(ShaderElement.field_104.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_104, var17.field_335);
            }
            if (arg0.method_175(ShaderElement.field_106.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_106, var18.field_335);
            }
            if (arg0.method_175(ShaderElement.field_107.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_107, var19.field_335);
            }
            arg0.setUniform(ShaderElement.field_105, var20.field_335);
        }
    });

    // 858 obf: bootstrap.bjo._xjv
    var3.method_443 = (): boolean => {
        return var9;
    };

    // 858 obf: bootstrap.bjo._xjx
    var3.method_444 = (): void => {
        var9 = true;
    };

    // 858 obf: bootstrap.bjo._xjz
    var3.method_445 = (): void => {
        var9 = false;
    };

    // 858 obf: bootstrap.bjo._hyz
    var3.method_272 = (): boolean => {
        return var10;
    };

    // 858 obf: bootstrap.bjo._hyx
    var3.method_271 = (): void => {
        var10 = true;
    };

    // 858 obf: bootstrap.bjo._hyv
    var3.method_270 = (): void => {
        var10 = false;
    };

    // 858 obf: bootstrap.bjo._xkb
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 858 obf: bootstrap.bjo._xkc
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 858 obf: bootstrap.bjo._xke
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 858 obf: bootstrap.bjo._mqq
    var3.method_181 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_181(arg1);
    };

    // 858 obf: bootstrap.bjo._mqs
    var3.method_183 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_183(arg1);
    };

    // 858 obf: bootstrap.bjo._mqu
    var3.method_185 = (arg0: number) => {
        return var21[arg0].method_185();
    };

    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_209): SSAOEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_344): FogEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_324): GlobalEnvironmentMapping;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_345): BloomEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_346): ColourCorrectionEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_347): WaterExtinctionEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_348): PickingEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_211): CutoutEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_306): TemporalAntialiasingEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_249): DepthOfFieldEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.field_223): WobbleEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: number): Effect;
    // 858 obf: bootstrap.bjo._krk
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 858 obf: bootstrap.bjo._xkg
    Object.defineProperty(var3, 'method_446', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_324
                | typeof EffectId.field_344
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_347
                | typeof EffectId.field_211
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 858 obf: bootstrap._urm
                setUniform: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
            } & {
                // 858 obf: bootstrap._uqw
                method_175: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 858 obf: bootstrap.bjo._xki
    var3.method_447 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_306].isEnabled() && !var21[EffectId.field_306].method_179()) {
            var1.push(var21[EffectId.field_306]);
        }
        if (var21[EffectId.field_211].isEnabled() && !var21[EffectId.field_211].method_179()) {
            var1.push(var21[EffectId.field_211]);
        }
        if (var21[EffectId.field_209].isEnabled() && !var21[EffectId.field_209].method_179()) {
            var1.push(var21[EffectId.field_209]);
        }
        if (var21[EffectId.field_345].isEnabled() && !var21[EffectId.field_345].method_179()) {
            var1.push(var21[EffectId.field_345]);
        }
        if (var21[EffectId.field_249].isEnabled() && !var21[EffectId.field_249].method_179()) {
            var1.push(var21[EffectId.field_249]);
        }
        if (var21[EffectId.field_223].isEnabled() && !var21[EffectId.field_223].method_179()) {
            var1.push(var21[EffectId.field_223]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_179()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_346].isEnabled() && !var21[EffectId.field_346].method_179()) {
            var1.push(var21[EffectId.field_346]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_179()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 858 obf: bootstrap.bjo._rv
    var3.mainLogic = (): void => {
        var8++;
        method_6346(var16);
        if (method_6346(var17)) {
            var7 = false;
        }
        if (method_6346(var18)) {
            var7 = false;
        }
        if (method_6346(var19)) {
            var7 = false;
        }
        if (method_6346(var20)) {
            var7 = false;
        }
        var21[EffectId.field_344].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_346].mainLogic!(var8);
        var21[EffectId.field_209].mainLogic!(var8);
        var21[EffectId.field_345].mainLogic!(var8);
        var21[EffectId.field_249].mainLogic!(var8);
        var21[EffectId.field_223].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_6346 = (arg0) => {
        if (arg0.field_74 >= var8) {
            const var1 = (var8 - arg0.field_358) / (arg0.field_74 - arg0.field_358);
            for (let var2 = 0; var2 < arg0.field_357.length; var2++) {
                arg0.field_335[var2] = arg0.field_357[var2] + var1 * (arg0.field_359[var2] - arg0.field_357[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
