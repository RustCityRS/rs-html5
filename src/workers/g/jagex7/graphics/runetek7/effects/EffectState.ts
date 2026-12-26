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

// 858 obf: g.emt
export interface EffectState {
    // 858 obf: g.emt._rxj
    method_5471: () => void;

    // 858 obf: g.emt._rxl
    method_5472: () => void;

    // 858 obf: g.emt._yh
    reset: () => void;

    // 858 obf: g.emt._rxn
    method_5473: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: g.emt._rxq
    method_5474: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: g.emt._rxs
    method_5475: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: g.emt._rxt
    method_5476: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: g.emt._rxu
    method_5477: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: g.emt._rxp
    method_5437: () => void;

    // 858 obf: g.emt._dvo
    method_5249: () => Float32Array;

    // 858 obf: g.emt._dvl
    method_5247: () => Float32Array;

    // 858 obf: g.emt._dvm
    method_5248: () => Float32Array;

    // 858 obf: g.emt._rxw
    method_5478: () => Float32Array;

    // 858 obf: g.emt._rxy
    method_5412: (arg0: GLProgram) => void;

    // 858 obf: g.emt._rxz
    method_5479: () => boolean;

    // 858 obf: g.emt._ryb
    method_5480: () => void;

    // 858 obf: g.emt._ryc
    method_5481: () => void;

    // 858 obf: g.emt._nig
    method_5482: () => boolean;

    // 858 obf: g.emt._nie
    method_5483: () => void;

    // 858 obf: g.emt._nic
    method_5484: () => void;

    // 858 obf: g.emt._rye
    enableEffect: (arg0: number) => void;

    // 858 obf: g.emt._ryg
    disableEffect: (arg0: number) => void;

    // 858 obf: g.emt._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 858 obf: g.emt._yd
    method_5364: (arg0: number, arg1: unknown) => void;

    // 858 obf: g.emt._ye
    method_5366: (arg0: number, arg1: unknown) => void;

    // 858 obf: g.emt._yg
    method_5368: (arg0: number) => boolean;

    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_6932): SSAOEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_6999): FogEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_6977): GlobalEnvironmentMapping;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_7000): BloomEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_7001): ColourCorrectionEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_7002): WaterExtinctionEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_7003): PickingEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_6934): CutoutEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_7004): TemporalAntialiasingEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_7005): DepthOfFieldEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_6946): WobbleEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 858 obf: g.emt._qow
    getEffect(arg0: number): Effect;

    // 858 obf: g.emt._ryi
    method_5485: (
        arg0:
            | typeof EffectId.field_6977
            | typeof EffectId.field_6999
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_7002
            | typeof EffectId.field_6934
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 858 obf: g.emt._ryk
    method_5486: () => unknown[];

    // 858 obf: g.emt._bfc
    mainLogic: () => void;
}

// 858 obf: g.emt.a
// 858 obf: g.emt
export const EffectState = (arg0: {
    // 858 obf: g._bi
    field_6982: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_5376: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_5274: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        viewportWidth: number;
        viewportHeight: number;
        bindOnscreenFramebuffer: (
            arg0: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
        ) => void;
    } & {
        disableScissorTest: () => void;
        bindOnscreenFramebuffer: (
            arg0: {
                incRefCount: () => void;
                decRefCount: () => void;
                getDepthTexture: () => unknown;
                getColorTexture: () => unknown;
            } | null
        ) => void;
        isDepthTextureSupported: () => unknown;
        bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
    } & {
        bindOnscreenFramebuffer: (arg0: null) => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                getDepthTexture: () => unknown;
                getColorTexture: () => unknown;
                incRefCount: () => void;
                decRefCount: () => void;
            } | null
        ) => void;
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
        method_5274: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 858 obf: g._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_6927: (
        arg0: {
            // 858 obf: g._gej
            field_7074: Float32Array;
            // 858 obf: g._gen
            field_7138: number;
            // 858 obf: g._gem
            field_7135: Float32Array;
            // 858 obf: g._gel
            field_7136: number;
            // 858 obf: g._geo
            field_7137: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_6928: (arg0: {
        // 858 obf: g._gej
        field_7074: Float32Array;
        // 858 obf: g._gen
        field_7138: number;
        // 858 obf: g._gem
        field_7135: Float32Array;
        // 858 obf: g._gel
        field_7136: number;
        // 858 obf: g._geo
        field_7137: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_6982;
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
        field_7074: var11,
        field_7136: -1,
        field_7135: var11,
        field_7138: -1,
        field_7137: var11
    };
    const var17 = {
        field_7074: var12,
        field_7136: -1,
        field_7135: var12,
        field_7138: -1,
        field_7137: var12
    };
    const var18 = {
        field_7074: var13,
        field_7136: -1,
        field_7135: var13,
        field_7138: -1,
        field_7137: var13
    };
    const var19 = {
        field_7074: var14,
        field_7136: -1,
        field_7135: var14,
        field_7138: -1,
        field_7137: var14
    };
    const var20 = {
        field_7074: var15,
        field_7136: -1,
        field_7135: var15,
        field_7138: -1,
        field_7137: var15
    };
    const var21 = new Array<
        Effect & {
            // 858 obf: g._cjs
            method_5372: () => void;

            // 858 obf: g.bind
            bind?: (
                arg0: GLProgram & {
                    // 858 obf: g._nke
                    method_5324: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 858 obf: g._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_6982 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_6982;
        var21[EffectId.field_7004] = new TemporalAntialiasingEffect({ field_6982: var4 });
        var21[EffectId.field_6977] = new GlobalEnvironmentMapping({ field_6982: var4 });
        var21[EffectId.field_6999] = new FogEffect({ field_6982: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_6982: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_6982: var4
        });
        var21[EffectId.field_6932] = new SSAOEffect({
            field_6982: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_6982: var4,
            field_7145: var3
        });
        var21[EffectId.field_7000] = new BloomEffect({
            field_6982: var4
        });
        var21[EffectId.field_7005] = new DepthOfFieldEffect({ field_6982: var4 });
        var21[EffectId.field_6946] = new WobbleEffect({
            field_6982: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_6982: var4
        });
        var21[EffectId.field_7001] = new ColourCorrectionEffect({
            field_6982: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_6982: var4
        });
        var21[EffectId.field_7002] = new WaterExtinctionEffect({ field_6982: var4 });
        var21[EffectId.field_7003] = new PickingEffect({ field_6982: var4 });
        var21[EffectId.field_6934] = new CutoutEffect({
            field_6982: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_6982: var4 });
    } else {
        throw new Error('2894 ');
    }

    // 858 obf: g.emt._rxj
    var3.method_5471 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_7074[0], var16.field_7074[1], var16.field_7074[2], var16.field_7074[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_5372();
        }
    };

    // 858 obf: g.emt._rxl
    var3.method_5472 = (): void => {
        var5 = false;
    };

    // 858 obf: g.emt._yh
    var3.reset = (): void => {
        var3.method_5473(var11, 0);
        var3.method_5474(var12, 0);
        var3.method_5475(var13, 0);
        var3.method_5476(var14, 0);
        var3.method_5477(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 858 obf: g.emt._rxn
    var3.method_5473 = (arg0: Float32Array, arg1: number): void => {
        method_6927(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_7074[0], var16.field_7074[1], var16.field_7074[2], var16.field_7074[3]);
        }
    };

    // 858 obf: g.emt._rxp
    var3.method_5437 = (): void => {
        var4.gl.clearColor(var16.field_7074[0], var16.field_7074[1], var16.field_7074[2], var16.field_7074[3]);
    };

    // 858 obf: g.emt._rxq
    var3.method_5474 = (arg0: Float32Array, arg1: number): void => {
        method_6927(var17, new Float32Array(arg0), arg1);
    };

    // 858 obf: g.emt._dvo
    var3.method_5249 = () => {
        return var17.field_7074;
    };

    // 858 obf: g.emt._rxs
    var3.method_5475 = (arg0: Float32Array, arg1: number): void => {
        method_6927(var18, new Float32Array(arg0), arg1);
    };

    // 858 obf: g.emt._dvl
    var3.method_5247 = () => {
        return var18.field_7074;
    };

    // 858 obf: g.emt._rxt
    var3.method_5476 = (arg0: Float32Array, arg1: number): void => {
        method_6927(var19, new Float32Array(arg0), arg1);
    };

    // 858 obf: g.emt._dvm
    var3.method_5248 = () => {
        return var19.field_7074;
    };

    // 858 obf: g.emt._rxu
    var3.method_5477 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_6927(var20, new Float32Array(arg0), arg1);
    };

    // 858 obf: g.emt._rxw
    var3.method_5478 = () => {
        return var20.field_7074;
    };
    method_6927 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_7074 = arg1;
            var7 = false;
            arg0.field_7138 = 0;
        } else {
            arg0.field_7135 = new Float32Array(arg0.field_7074);
            arg0.field_7136 = var8;
            arg0.field_7137 = arg1;
            arg0.field_7138 = var8 + arg2;
        }
    };

    // 858 obf: g.emt._rxy
    Object.defineProperty(var3, 'method_5412', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_5324(ShaderElement.field_6827.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_6827, var17.field_7074);
            }
            if (arg0.method_5324(ShaderElement.field_6829.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_6829, var18.field_7074);
            }
            if (arg0.method_5324(ShaderElement.field_6830.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_6830, var19.field_7074);
            }
            arg0.setUniform(ShaderElement.field_6828, var20.field_7074);
        }
    });

    // 858 obf: g.emt._rxz
    var3.method_5479 = (): boolean => {
        return var9;
    };

    // 858 obf: g.emt._ryb
    var3.method_5480 = (): void => {
        var9 = true;
    };

    // 858 obf: g.emt._ryc
    var3.method_5481 = (): void => {
        var9 = false;
    };

    // 858 obf: g.emt._nig
    var3.method_5482 = (): boolean => {
        return var10;
    };

    // 858 obf: g.emt._nie
    var3.method_5483 = (): void => {
        var10 = true;
    };

    // 858 obf: g.emt._nic
    var3.method_5484 = (): void => {
        var10 = false;
    };

    // 858 obf: g.emt._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 858 obf: g.emt._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 858 obf: g.emt._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 858 obf: g.emt._yd
    var3.method_5364 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5364(arg1);
    };

    // 858 obf: g.emt._ye
    var3.method_5366 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5366(arg1);
    };

    // 858 obf: g.emt._yg
    var3.method_5368 = (arg0: number) => {
        return var21[arg0].method_5368();
    };

    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_6932): SSAOEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_6999): FogEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_6977): GlobalEnvironmentMapping;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_7000): BloomEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_7001): ColourCorrectionEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_7002): WaterExtinctionEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_7003): PickingEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_6934): CutoutEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_7004): TemporalAntialiasingEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_7005): DepthOfFieldEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_6946): WobbleEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: number): Effect;
    // 858 obf: g.emt._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 858 obf: g.emt._ryi
    Object.defineProperty(var3, 'method_5485', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_6977
                | typeof EffectId.field_6999
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_7002
                | typeof EffectId.field_6934
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 858 obf: g._nke
                method_5324: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 858 obf: g.emt._ryk
    var3.method_5486 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_7004].isEnabled() && !var21[EffectId.field_7004].method_5362()) {
            var1.push(var21[EffectId.field_7004]);
        }
        if (var21[EffectId.field_6934].isEnabled() && !var21[EffectId.field_6934].method_5362()) {
            var1.push(var21[EffectId.field_6934]);
        }
        if (var21[EffectId.field_6932].isEnabled() && !var21[EffectId.field_6932].method_5362()) {
            var1.push(var21[EffectId.field_6932]);
        }
        if (var21[EffectId.field_7000].isEnabled() && !var21[EffectId.field_7000].method_5362()) {
            var1.push(var21[EffectId.field_7000]);
        }
        if (var21[EffectId.field_7005].isEnabled() && !var21[EffectId.field_7005].method_5362()) {
            var1.push(var21[EffectId.field_7005]);
        }
        if (var21[EffectId.field_6946].isEnabled() && !var21[EffectId.field_6946].method_5362()) {
            var1.push(var21[EffectId.field_6946]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_5362()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_7001].isEnabled() && !var21[EffectId.field_7001].method_5362()) {
            var1.push(var21[EffectId.field_7001]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_5362()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 858 obf: g.emt._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_6928(var16);
        if (method_6928(var17)) {
            var7 = false;
        }
        if (method_6928(var18)) {
            var7 = false;
        }
        if (method_6928(var19)) {
            var7 = false;
        }
        if (method_6928(var20)) {
            var7 = false;
        }
        var21[EffectId.field_6999].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_7001].mainLogic!(var8);
        var21[EffectId.field_6932].mainLogic!(var8);
        var21[EffectId.field_7000].mainLogic!(var8);
        var21[EffectId.field_7005].mainLogic!(var8);
        var21[EffectId.field_6946].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_6928 = (arg0) => {
        if (arg0.field_7138 >= var8) {
            const var1 = (var8 - arg0.field_7136) / (arg0.field_7138 - arg0.field_7136);
            for (let var2 = 0; var2 < arg0.field_7135.length; var2++) {
                arg0.field_7074[var2] = arg0.field_7135[var2] + var1 * (arg0.field_7137[var2] - arg0.field_7135[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
