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

// 855 obf: h.emt
export interface EffectState {
    // 855 obf: h.emt._rxj
    method_6659: () => void;

    // 855 obf: h.emt._rxl
    method_6660: () => void;

    // 855 obf: h.emt._yh
    reset: () => void;

    // 855 obf: h.emt._rxn
    method_6661: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: h.emt._rxq
    method_6662: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: h.emt._rxs
    method_6663: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: h.emt._rxt
    method_6664: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: h.emt._rxu
    method_6665: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: h.emt._rxp
    method_6625: () => void;

    // 855 obf: h.emt._dvo
    method_6437: () => Float32Array;

    // 855 obf: h.emt._dvl
    method_6435: () => Float32Array;

    // 855 obf: h.emt._dvm
    method_6436: () => Float32Array;

    // 855 obf: h.emt._rxw
    method_6666: () => Float32Array;

    // 855 obf: h.emt._rxy
    method_6600: (arg0: GLProgram) => void;

    // 855 obf: h.emt._rxz
    method_6667: () => boolean;

    // 855 obf: h.emt._ryb
    method_6668: () => void;

    // 855 obf: h.emt._ryc
    method_6669: () => void;

    // 855 obf: h.emt._nig
    method_6670: () => boolean;

    // 855 obf: h.emt._nie
    method_6671: () => void;

    // 855 obf: h.emt._nic
    method_6672: () => void;

    // 855 obf: h.emt._rye
    enableEffect: (arg0: number) => void;

    // 855 obf: h.emt._ryg
    disableEffect: (arg0: number) => void;

    // 855 obf: h.emt._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 855 obf: h.emt._yd
    method_6552: (arg0: number, arg1: unknown) => void;

    // 855 obf: h.emt._ye
    method_6554: (arg0: number, arg1: unknown) => void;

    // 855 obf: h.emt._yg
    method_6556: (arg0: number) => boolean;

    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8648): SSAOEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8715): FogEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8693): GlobalEnvironmentMapping;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8716): BloomEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8717): ColourCorrectionEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8718): WaterExtinctionEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8719): PickingEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8650): CutoutEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8720): TemporalAntialiasingEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8721): DepthOfFieldEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.field_8662): WobbleEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 855 obf: h.emt._qow
    getEffect(arg0: number): Effect;

    // 855 obf: h.emt._ryi
    method_6673: (
        arg0:
            | typeof EffectId.field_8693
            | typeof EffectId.field_8715
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_8718
            | typeof EffectId.field_8650
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 855 obf: h.emt._ryk
    method_6674: () => unknown[];

    // 855 obf: h.emt._bfc
    mainLogic: () => void;
}

// 855 obf: h.emt.a
// 855 obf: h.emt
export const EffectState = (arg0: {
    // 855 obf: h._bi
    field_8698: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_6564: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_6462: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_6462: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 855 obf: h._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_8216: (
        arg0: {
            // 855 obf: h._gej
            field_8790: Float32Array;
            // 855 obf: h._gen
            field_8854: number;
            // 855 obf: h._gem
            field_8851: Float32Array;
            // 855 obf: h._gel
            field_8852: number;
            // 855 obf: h._geo
            field_8853: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_8217: (arg0: {
        // 855 obf: h._gej
        field_8790: Float32Array;
        // 855 obf: h._gen
        field_8854: number;
        // 855 obf: h._gem
        field_8851: Float32Array;
        // 855 obf: h._gel
        field_8852: number;
        // 855 obf: h._geo
        field_8853: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_8698;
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
        field_8790: var11,
        field_8852: -1,
        field_8851: var11,
        field_8854: -1,
        field_8853: var11
    };
    const var17 = {
        field_8790: var12,
        field_8852: -1,
        field_8851: var12,
        field_8854: -1,
        field_8853: var12
    };
    const var18 = {
        field_8790: var13,
        field_8852: -1,
        field_8851: var13,
        field_8854: -1,
        field_8853: var13
    };
    const var19 = {
        field_8790: var14,
        field_8852: -1,
        field_8851: var14,
        field_8854: -1,
        field_8853: var14
    };
    const var20 = {
        field_8790: var15,
        field_8852: -1,
        field_8851: var15,
        field_8854: -1,
        field_8853: var15
    };
    const var21 = new Array<
        Effect & {
            // 855 obf: h._cjs
            method_6560: () => void;

            // 855 obf: h.bind
            bind?: (
                arg0: GLProgram & {
                    // 855 obf: h._nke
                    method_6512: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 855 obf: h._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_8698 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_8698;
        var21[EffectId.field_8720] = new TemporalAntialiasingEffect({ field_8698: var4 });
        var21[EffectId.field_8693] = new GlobalEnvironmentMapping({ field_8698: var4 });
        var21[EffectId.field_8715] = new FogEffect({ field_8698: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_8698: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_8698: var4
        });
        var21[EffectId.field_8648] = new SSAOEffect({
            field_8698: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_8698: var4,
            field_8861: var3
        });
        var21[EffectId.field_8716] = new BloomEffect({
            field_8698: var4
        });
        var21[EffectId.field_8721] = new DepthOfFieldEffect({ field_8698: var4 });
        var21[EffectId.field_8662] = new WobbleEffect({
            field_8698: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_8698: var4
        });
        var21[EffectId.field_8717] = new ColourCorrectionEffect({
            field_8698: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_8698: var4
        });
        var21[EffectId.field_8718] = new WaterExtinctionEffect({ field_8698: var4 });
        var21[EffectId.field_8719] = new PickingEffect({ field_8698: var4 });
        var21[EffectId.field_8650] = new CutoutEffect({
            field_8698: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_8698: var4 });
    } else {
        throw new Error('2894 ');
    }

    // 855 obf: h.emt._rxj
    var3.method_6659 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_8790[0], var16.field_8790[1], var16.field_8790[2], var16.field_8790[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_6560();
        }
    };

    // 855 obf: h.emt._rxl
    var3.method_6660 = (): void => {
        var5 = false;
    };

    // 855 obf: h.emt._yh
    var3.reset = (): void => {
        var3.method_6661(var11, 0);
        var3.method_6662(var12, 0);
        var3.method_6663(var13, 0);
        var3.method_6664(var14, 0);
        var3.method_6665(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 855 obf: h.emt._rxn
    var3.method_6661 = (arg0: Float32Array, arg1: number): void => {
        method_8216(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_8790[0], var16.field_8790[1], var16.field_8790[2], var16.field_8790[3]);
        }
    };

    // 855 obf: h.emt._rxp
    var3.method_6625 = (): void => {
        var4.gl.clearColor(var16.field_8790[0], var16.field_8790[1], var16.field_8790[2], var16.field_8790[3]);
    };

    // 855 obf: h.emt._rxq
    var3.method_6662 = (arg0: Float32Array, arg1: number): void => {
        method_8216(var17, new Float32Array(arg0), arg1);
    };

    // 855 obf: h.emt._dvo
    var3.method_6437 = () => {
        return var17.field_8790;
    };

    // 855 obf: h.emt._rxs
    var3.method_6663 = (arg0: Float32Array, arg1: number): void => {
        method_8216(var18, new Float32Array(arg0), arg1);
    };

    // 855 obf: h.emt._dvl
    var3.method_6435 = () => {
        return var18.field_8790;
    };

    // 855 obf: h.emt._rxt
    var3.method_6664 = (arg0: Float32Array, arg1: number): void => {
        method_8216(var19, new Float32Array(arg0), arg1);
    };

    // 855 obf: h.emt._dvm
    var3.method_6436 = () => {
        return var19.field_8790;
    };

    // 855 obf: h.emt._rxu
    var3.method_6665 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_8216(var20, new Float32Array(arg0), arg1);
    };

    // 855 obf: h.emt._rxw
    var3.method_6666 = () => {
        return var20.field_8790;
    };
    method_8216 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_8790 = arg1;
            var7 = false;
            arg0.field_8854 = 0;
        } else {
            arg0.field_8851 = new Float32Array(arg0.field_8790);
            arg0.field_8852 = var8;
            arg0.field_8853 = arg1;
            arg0.field_8854 = var8 + arg2;
        }
    };

    // 855 obf: h.emt._rxy
    Object.defineProperty(var3, 'method_6600', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_6512(ShaderElement.field_8543.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8543, var17.field_8790);
            }
            if (arg0.method_6512(ShaderElement.field_8545.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8545, var18.field_8790);
            }
            if (arg0.method_6512(ShaderElement.field_8546.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8546, var19.field_8790);
            }
            arg0.setUniform(ShaderElement.field_8544, var20.field_8790);
        }
    });

    // 855 obf: h.emt._rxz
    var3.method_6667 = (): boolean => {
        return var9;
    };

    // 855 obf: h.emt._ryb
    var3.method_6668 = (): void => {
        var9 = true;
    };

    // 855 obf: h.emt._ryc
    var3.method_6669 = (): void => {
        var9 = false;
    };

    // 855 obf: h.emt._nig
    var3.method_6670 = (): boolean => {
        return var10;
    };

    // 855 obf: h.emt._nie
    var3.method_6671 = (): void => {
        var10 = true;
    };

    // 855 obf: h.emt._nic
    var3.method_6672 = (): void => {
        var10 = false;
    };

    // 855 obf: h.emt._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 855 obf: h.emt._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 855 obf: h.emt._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 855 obf: h.emt._yd
    var3.method_6552 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6552(arg1);
    };

    // 855 obf: h.emt._ye
    var3.method_6554 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6554(arg1);
    };

    // 855 obf: h.emt._yg
    var3.method_6556 = (arg0: number) => {
        return var21[arg0].method_6556();
    };

    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8648): SSAOEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8715): FogEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8693): GlobalEnvironmentMapping;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8716): BloomEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8717): ColourCorrectionEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8718): WaterExtinctionEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8719): PickingEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8650): CutoutEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8720): TemporalAntialiasingEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8721): DepthOfFieldEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.field_8662): WobbleEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: number): Effect;
    // 855 obf: h.emt._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 855 obf: h.emt._ryi
    Object.defineProperty(var3, 'method_6673', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_8693
                | typeof EffectId.field_8715
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_8718
                | typeof EffectId.field_8650
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 855 obf: h._nke
                method_6512: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 855 obf: h.emt._ryk
    var3.method_6674 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_8720].isEnabled() && !var21[EffectId.field_8720].method_6550()) {
            var1.push(var21[EffectId.field_8720]);
        }
        if (var21[EffectId.field_8650].isEnabled() && !var21[EffectId.field_8650].method_6550()) {
            var1.push(var21[EffectId.field_8650]);
        }
        if (var21[EffectId.field_8648].isEnabled() && !var21[EffectId.field_8648].method_6550()) {
            var1.push(var21[EffectId.field_8648]);
        }
        if (var21[EffectId.field_8716].isEnabled() && !var21[EffectId.field_8716].method_6550()) {
            var1.push(var21[EffectId.field_8716]);
        }
        if (var21[EffectId.field_8721].isEnabled() && !var21[EffectId.field_8721].method_6550()) {
            var1.push(var21[EffectId.field_8721]);
        }
        if (var21[EffectId.field_8662].isEnabled() && !var21[EffectId.field_8662].method_6550()) {
            var1.push(var21[EffectId.field_8662]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_6550()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_8717].isEnabled() && !var21[EffectId.field_8717].method_6550()) {
            var1.push(var21[EffectId.field_8717]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_6550()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 855 obf: h.emt._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_8217(var16);
        if (method_8217(var17)) {
            var7 = false;
        }
        if (method_8217(var18)) {
            var7 = false;
        }
        if (method_8217(var19)) {
            var7 = false;
        }
        if (method_8217(var20)) {
            var7 = false;
        }
        var21[EffectId.field_8715].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_8717].mainLogic!(var8);
        var21[EffectId.field_8648].mainLogic!(var8);
        var21[EffectId.field_8716].mainLogic!(var8);
        var21[EffectId.field_8721].mainLogic!(var8);
        var21[EffectId.field_8662].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_8217 = (arg0) => {
        if (arg0.field_8854 >= var8) {
            const var1 = (var8 - arg0.field_8852) / (arg0.field_8854 - arg0.field_8852);
            for (let var2 = 0; var2 < arg0.field_8851.length; var2++) {
                arg0.field_8790[var2] = arg0.field_8851[var2] + var1 * (arg0.field_8853[var2] - arg0.field_8851[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
