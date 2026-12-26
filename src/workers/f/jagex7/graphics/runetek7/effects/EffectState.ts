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

// 789 obf: f.emt
export interface EffectState {
    // 789 obf: f.emt._rxj
    method_6515: () => void;

    // 789 obf: f.emt._rxl
    method_6516: () => void;

    // 789 obf: f.emt._yh
    reset: () => void;

    // 789 obf: f.emt._rxn
    method_6517: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: f.emt._rxq
    method_6518: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: f.emt._rxs
    method_6519: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: f.emt._rxt
    method_6520: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: f.emt._rxu
    method_6521: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: f.emt._rxp
    method_6481: () => void;

    // 789 obf: f.emt._dvo
    method_6293: () => Float32Array;

    // 789 obf: f.emt._dvl
    method_6291: () => Float32Array;

    // 789 obf: f.emt._dvm
    method_6292: () => Float32Array;

    // 789 obf: f.emt._rxw
    method_6522: () => Float32Array;

    // 789 obf: f.emt._rxy
    method_6456: (arg0: GLProgram) => void;

    // 789 obf: f.emt._rxz
    method_6523: () => boolean;

    // 789 obf: f.emt._ryb
    method_6524: () => void;

    // 789 obf: f.emt._ryc
    method_6525: () => void;

    // 789 obf: f.emt._nig
    method_6526: () => boolean;

    // 789 obf: f.emt._nie
    method_6527: () => void;

    // 789 obf: f.emt._nic
    method_6528: () => void;

    // 789 obf: f.emt._rye
    enableEffect: (arg0: number) => void;

    // 789 obf: f.emt._ryg
    disableEffect: (arg0: number) => void;

    // 789 obf: f.emt._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 789 obf: f.emt._yd
    method_6408: (arg0: number, arg1: unknown) => void;

    // 789 obf: f.emt._ye
    method_6410: (arg0: number, arg1: unknown) => void;

    // 789 obf: f.emt._yg
    method_6412: (arg0: number) => boolean;

    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8448): SSAOEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8515): FogEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8493): GlobalEnvironmentMapping;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8516): BloomEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8517): ColourCorrectionEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8518): WaterExtinctionEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8519): PickingEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8450): CutoutEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8520): TemporalAntialiasingEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8521): DepthOfFieldEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8462): WobbleEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 789 obf: f.emt._qow
    getEffect(arg0: number): Effect;

    // 789 obf: f.emt._ryi
    method_6529: (
        arg0:
            | typeof EffectId.field_8493
            | typeof EffectId.field_8515
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_8518
            | typeof EffectId.field_8450
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 789 obf: f.emt._ryk
    method_6530: () => unknown[];

    // 789 obf: f.emt._bfc
    mainLogic: () => void;
}

// 789 obf: f.emt.a
// 789 obf: f.emt
export const EffectState = (arg0: {
    // 789 obf: f._bi
    field_8498: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_6420: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_6318: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_6318: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 789 obf: f._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_8048: (
        arg0: {
            // 789 obf: f._gej
            field_8590: Float32Array;
            // 789 obf: f._gen
            field_8654: number;
            // 789 obf: f._gem
            field_8651: Float32Array;
            // 789 obf: f._gel
            field_8652: number;
            // 789 obf: f._geo
            field_8653: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_8049: (arg0: {
        // 789 obf: f._gej
        field_8590: Float32Array;
        // 789 obf: f._gen
        field_8654: number;
        // 789 obf: f._gem
        field_8651: Float32Array;
        // 789 obf: f._gel
        field_8652: number;
        // 789 obf: f._geo
        field_8653: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_8498;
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
        field_8590: var11,
        field_8652: -1,
        field_8651: var11,
        field_8654: -1,
        field_8653: var11
    };
    const var17 = {
        field_8590: var12,
        field_8652: -1,
        field_8651: var12,
        field_8654: -1,
        field_8653: var12
    };
    const var18 = {
        field_8590: var13,
        field_8652: -1,
        field_8651: var13,
        field_8654: -1,
        field_8653: var13
    };
    const var19 = {
        field_8590: var14,
        field_8652: -1,
        field_8651: var14,
        field_8654: -1,
        field_8653: var14
    };
    const var20 = {
        field_8590: var15,
        field_8652: -1,
        field_8651: var15,
        field_8654: -1,
        field_8653: var15
    };
    const var21 = new Array<
        Effect & {
            // 789 obf: f._cjs
            method_6416: () => void;

            // 789 obf: f.bind
            bind?: (
                arg0: GLProgram & {
                    // 789 obf: f._nke
                    method_6368: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 789 obf: f._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_8498 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_8498;
        var21[EffectId.field_8520] = new TemporalAntialiasingEffect({ field_8498: var4 });
        var21[EffectId.field_8493] = new GlobalEnvironmentMapping({ field_8498: var4 });
        var21[EffectId.field_8515] = new FogEffect({ field_8498: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_8498: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_8498: var4
        });
        var21[EffectId.field_8448] = new SSAOEffect({
            field_8498: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_8498: var4,
            field_8659: var3
        });
        var21[EffectId.field_8516] = new BloomEffect({
            field_8498: var4
        });
        var21[EffectId.field_8521] = new DepthOfFieldEffect({ field_8498: var4 });
        var21[EffectId.field_8462] = new WobbleEffect({
            field_8498: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_8498: var4
        });
        var21[EffectId.field_8517] = new ColourCorrectionEffect({
            field_8498: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_8498: var4
        });
        var21[EffectId.field_8518] = new WaterExtinctionEffect({ field_8498: var4 });
        var21[EffectId.field_8519] = new PickingEffect({ field_8498: var4 });
        var21[EffectId.field_8450] = new CutoutEffect({
            field_8498: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_8498: var4 });
    } else {
        throw new Error('2894 ');
    }

    // 789 obf: f.emt._rxj
    var3.method_6515 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_8590[0], var16.field_8590[1], var16.field_8590[2], var16.field_8590[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_6416();
        }
    };

    // 789 obf: f.emt._rxl
    var3.method_6516 = (): void => {
        var5 = false;
    };

    // 789 obf: f.emt._yh
    var3.reset = (): void => {
        var3.method_6517(var11, 0);
        var3.method_6518(var12, 0);
        var3.method_6519(var13, 0);
        var3.method_6520(var14, 0);
        var3.method_6521(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 789 obf: f.emt._rxn
    var3.method_6517 = (arg0: Float32Array, arg1: number): void => {
        method_8048(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_8590[0], var16.field_8590[1], var16.field_8590[2], var16.field_8590[3]);
        }
    };

    // 789 obf: f.emt._rxp
    var3.method_6481 = (): void => {
        var4.gl.clearColor(var16.field_8590[0], var16.field_8590[1], var16.field_8590[2], var16.field_8590[3]);
    };

    // 789 obf: f.emt._rxq
    var3.method_6518 = (arg0: Float32Array, arg1: number): void => {
        method_8048(var17, new Float32Array(arg0), arg1);
    };

    // 789 obf: f.emt._dvo
    var3.method_6293 = () => {
        return var17.field_8590;
    };

    // 789 obf: f.emt._rxs
    var3.method_6519 = (arg0: Float32Array, arg1: number): void => {
        method_8048(var18, new Float32Array(arg0), arg1);
    };

    // 789 obf: f.emt._dvl
    var3.method_6291 = () => {
        return var18.field_8590;
    };

    // 789 obf: f.emt._rxt
    var3.method_6520 = (arg0: Float32Array, arg1: number): void => {
        method_8048(var19, new Float32Array(arg0), arg1);
    };

    // 789 obf: f.emt._dvm
    var3.method_6292 = () => {
        return var19.field_8590;
    };

    // 789 obf: f.emt._rxu
    var3.method_6521 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_8048(var20, new Float32Array(arg0), arg1);
    };

    // 789 obf: f.emt._rxw
    var3.method_6522 = () => {
        return var20.field_8590;
    };
    method_8048 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_8590 = arg1;
            var7 = false;
            arg0.field_8654 = 0;
        } else {
            arg0.field_8651 = new Float32Array(arg0.field_8590);
            arg0.field_8652 = var8;
            arg0.field_8653 = arg1;
            arg0.field_8654 = var8 + arg2;
        }
    };

    // 789 obf: f.emt._rxy
    Object.defineProperty(var3, 'method_6456', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_6368(ShaderElement.field_8344.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8344, var17.field_8590);
            }
            if (arg0.method_6368(ShaderElement.field_8346.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8346, var18.field_8590);
            }
            if (arg0.method_6368(ShaderElement.field_8347.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8347, var19.field_8590);
            }
            arg0.setUniform(ShaderElement.field_8345, var20.field_8590);
        }
    });

    // 789 obf: f.emt._rxz
    var3.method_6523 = (): boolean => {
        return var9;
    };

    // 789 obf: f.emt._ryb
    var3.method_6524 = (): void => {
        var9 = true;
    };

    // 789 obf: f.emt._ryc
    var3.method_6525 = (): void => {
        var9 = false;
    };

    // 789 obf: f.emt._nig
    var3.method_6526 = (): boolean => {
        return var10;
    };

    // 789 obf: f.emt._nie
    var3.method_6527 = (): void => {
        var10 = true;
    };

    // 789 obf: f.emt._nic
    var3.method_6528 = (): void => {
        var10 = false;
    };

    // 789 obf: f.emt._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 789 obf: f.emt._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 789 obf: f.emt._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 789 obf: f.emt._yd
    var3.method_6408 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6408(arg1);
    };

    // 789 obf: f.emt._ye
    var3.method_6410 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6410(arg1);
    };

    // 789 obf: f.emt._yg
    var3.method_6412 = (arg0: number) => {
        return var21[arg0].method_6412();
    };

    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8448): SSAOEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8515): FogEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8493): GlobalEnvironmentMapping;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8516): BloomEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8517): ColourCorrectionEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8518): WaterExtinctionEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8519): PickingEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8450): CutoutEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8520): TemporalAntialiasingEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8521): DepthOfFieldEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8462): WobbleEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: number): Effect;
    // 789 obf: f.emt._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 789 obf: f.emt._ryi
    Object.defineProperty(var3, 'method_6529', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_8493
                | typeof EffectId.field_8515
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_8518
                | typeof EffectId.field_8450
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 789 obf: f._nke
                method_6368: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 789 obf: f.emt._ryk
    var3.method_6530 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_8520].isEnabled() && !var21[EffectId.field_8520].method_6406()) {
            var1.push(var21[EffectId.field_8520]);
        }
        if (var21[EffectId.field_8450].isEnabled() && !var21[EffectId.field_8450].method_6406()) {
            var1.push(var21[EffectId.field_8450]);
        }
        if (var21[EffectId.field_8448].isEnabled() && !var21[EffectId.field_8448].method_6406()) {
            var1.push(var21[EffectId.field_8448]);
        }
        if (var21[EffectId.field_8516].isEnabled() && !var21[EffectId.field_8516].method_6406()) {
            var1.push(var21[EffectId.field_8516]);
        }
        if (var21[EffectId.field_8521].isEnabled() && !var21[EffectId.field_8521].method_6406()) {
            var1.push(var21[EffectId.field_8521]);
        }
        if (var21[EffectId.field_8462].isEnabled() && !var21[EffectId.field_8462].method_6406()) {
            var1.push(var21[EffectId.field_8462]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_6406()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_8517].isEnabled() && !var21[EffectId.field_8517].method_6406()) {
            var1.push(var21[EffectId.field_8517]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_6406()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 789 obf: f.emt._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_8049(var16);
        if (method_8049(var17)) {
            var7 = false;
        }
        if (method_8049(var18)) {
            var7 = false;
        }
        if (method_8049(var19)) {
            var7 = false;
        }
        if (method_8049(var20)) {
            var7 = false;
        }
        var21[EffectId.field_8515].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_8517].mainLogic!(var8);
        var21[EffectId.field_8448].mainLogic!(var8);
        var21[EffectId.field_8516].mainLogic!(var8);
        var21[EffectId.field_8521].mainLogic!(var8);
        var21[EffectId.field_8462].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_8049 = (arg0) => {
        if (arg0.field_8654 >= var8) {
            const var1 = (var8 - arg0.field_8652) / (arg0.field_8654 - arg0.field_8652);
            for (let var2 = 0; var2 < arg0.field_8651.length; var2++) {
                arg0.field_8590[var2] = arg0.field_8651[var2] + var1 * (arg0.field_8653[var2] - arg0.field_8651[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
