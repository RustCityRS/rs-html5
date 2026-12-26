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

// 822 obf: e.dkj
export interface EffectState {
    // 822 obf: e.dkj._rxj
    method_5677: () => void;

    // 822 obf: e.dkj._rxl
    method_5678: () => void;

    // 822 obf: e.dkj._yh
    reset: () => void;

    // 822 obf: e.dkj._rxn
    method_5679: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: e.dkj._rxq
    method_5680: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: e.dkj._rxs
    method_5681: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: e.dkj._rxt
    method_5682: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: e.dkj._rxu
    method_5683: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: e.dkj._rxp
    method_5661: () => void;

    // 822 obf: e.dkj._dvo
    method_5684: () => Float32Array;

    // 822 obf: e.dkj._dvl
    method_5685: () => Float32Array;

    // 822 obf: e.dkj._dvm
    method_5686: () => Float32Array;

    // 822 obf: e.dkj._rxw
    method_5687: () => Float32Array;

    // 822 obf: e.dkj._rxy
    method_5638: (arg0: GLProgram) => void;

    // 822 obf: e.dkj._rxz
    method_5688: () => boolean;

    // 822 obf: e.dkj._ryb
    method_5689: () => void;

    // 822 obf: e.dkj._ryc
    method_5690: () => void;

    // 822 obf: e.dkj._nig
    method_5691: () => boolean;

    // 822 obf: e.dkj._nie
    method_5692: () => void;

    // 822 obf: e.dkj._nic
    method_5693: () => void;

    // 822 obf: e.dkj._rye
    enableEffect: (arg0: number) => void;

    // 822 obf: e.dkj._ryg
    disableEffect: (arg0: number) => void;

    // 822 obf: e.dkj._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 822 obf: e.dkj._yd
    method_5518: (arg0: number, arg1: unknown) => void;

    // 822 obf: e.dkj._ye
    method_5520: (arg0: number, arg1: unknown) => void;

    // 822 obf: e.dkj._yg
    method_5522: (arg0: number) => boolean;

    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7212): SSAOEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7423): FogEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7424): GlobalEnvironmentMapping;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7425): BloomEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7426): ColourCorrectionEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7427): WaterExtinctionEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7428): PickingEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7214): CutoutEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7395): TemporalAntialiasingEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7400): DepthOfFieldEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7226): WobbleEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 822 obf: e.dkj._qow
    getEffect(arg0: number): Effect;

    // 822 obf: e.dkj._ryi
    method_5694: (
        arg0:
            | typeof EffectId.field_7424
            | typeof EffectId.field_7423
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_7427
            | typeof EffectId.field_7214
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 822 obf: e.dkj._ryk
    method_5695: () => unknown[];

    // 822 obf: e.dkj._bfc
    mainLogic: () => void;
}

// 822 obf: e.dkj.a
// 822 obf: e.dkj
export const EffectState = (arg0: {
    // 822 obf: e._bi
    field_7407: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_5529: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_5528: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_5528: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 822 obf: e._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_8100: (
        arg0: {
            // 822 obf: e._gej
            field_7412: Float32Array;
            // 822 obf: e._gen
            field_7526: number;
            // 822 obf: e._gem
            field_7523: Float32Array;
            // 822 obf: e._gel
            field_7524: number;
            // 822 obf: e._geo
            field_7525: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_8101: (arg0: {
        // 822 obf: e._gej
        field_7412: Float32Array;
        // 822 obf: e._gen
        field_7526: number;
        // 822 obf: e._gem
        field_7523: Float32Array;
        // 822 obf: e._gel
        field_7524: number;
        // 822 obf: e._geo
        field_7525: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_7407;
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
        field_7412: var11,
        field_7524: -1,
        field_7523: var11,
        field_7526: -1,
        field_7525: var11
    };
    const var17 = {
        field_7412: var12,
        field_7524: -1,
        field_7523: var12,
        field_7526: -1,
        field_7525: var12
    };
    const var18 = {
        field_7412: var13,
        field_7524: -1,
        field_7523: var13,
        field_7526: -1,
        field_7525: var13
    };
    const var19 = {
        field_7412: var14,
        field_7524: -1,
        field_7523: var14,
        field_7526: -1,
        field_7525: var14
    };
    const var20 = {
        field_7412: var15,
        field_7524: -1,
        field_7523: var15,
        field_7526: -1,
        field_7525: var15
    };
    const var21 = new Array<
        Effect & {
            // 822 obf: e._cjs
            method_5537: () => void;

            // 822 obf: e.bind
            bind?: (
                arg0: GLProgram & {
                    // 822 obf: e._nke
                    method_5500: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 822 obf: e._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_7407 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_7407;
        var21[EffectId.field_7395] = new TemporalAntialiasingEffect({ field_7407: var4 });
        var21[EffectId.field_7424] = new GlobalEnvironmentMapping({ field_7407: var4 });
        var21[EffectId.field_7423] = new FogEffect({ field_7407: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_7407: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_7407: var4
        });
        var21[EffectId.field_7212] = new SSAOEffect({
            field_7407: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_7407: var4,
            field_7537: var3
        });
        var21[EffectId.field_7425] = new BloomEffect({
            field_7407: var4
        });
        var21[EffectId.field_7400] = new DepthOfFieldEffect({ field_7407: var4 });
        var21[EffectId.field_7226] = new WobbleEffect({
            field_7407: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_7407: var4
        });
        var21[EffectId.field_7426] = new ColourCorrectionEffect({
            field_7407: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_7407: var4
        });
        var21[EffectId.field_7427] = new WaterExtinctionEffect({ field_7407: var4 });
        var21[EffectId.field_7428] = new PickingEffect({ field_7407: var4 });
        var21[EffectId.field_7214] = new CutoutEffect({
            field_7407: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_7407: var4 });
    } else {
        throw new Error('2170 ');
    }

    // 822 obf: e.dkj._rxj
    var3.method_5677 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_7412[0], var16.field_7412[1], var16.field_7412[2], var16.field_7412[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_5537();
        }
    };

    // 822 obf: e.dkj._rxl
    var3.method_5678 = (): void => {
        var5 = false;
    };

    // 822 obf: e.dkj._yh
    var3.reset = (): void => {
        var3.method_5679(var11, 0);
        var3.method_5680(var12, 0);
        var3.method_5681(var13, 0);
        var3.method_5682(var14, 0);
        var3.method_5683(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 822 obf: e.dkj._rxn
    var3.method_5679 = (arg0: Float32Array, arg1: number): void => {
        method_8100(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_7412[0], var16.field_7412[1], var16.field_7412[2], var16.field_7412[3]);
        }
    };

    // 822 obf: e.dkj._rxp
    var3.method_5661 = (): void => {
        var4.gl.clearColor(var16.field_7412[0], var16.field_7412[1], var16.field_7412[2], var16.field_7412[3]);
    };

    // 822 obf: e.dkj._rxq
    var3.method_5680 = (arg0: Float32Array, arg1: number): void => {
        method_8100(var17, new Float32Array(arg0), arg1);
    };

    // 822 obf: e.dkj._dvo
    var3.method_5684 = () => {
        return var17.field_7412;
    };

    // 822 obf: e.dkj._rxs
    var3.method_5681 = (arg0: Float32Array, arg1: number): void => {
        method_8100(var18, new Float32Array(arg0), arg1);
    };

    // 822 obf: e.dkj._dvl
    var3.method_5685 = () => {
        return var18.field_7412;
    };

    // 822 obf: e.dkj._rxt
    var3.method_5682 = (arg0: Float32Array, arg1: number): void => {
        method_8100(var19, new Float32Array(arg0), arg1);
    };

    // 822 obf: e.dkj._dvm
    var3.method_5686 = () => {
        return var19.field_7412;
    };

    // 822 obf: e.dkj._rxu
    var3.method_5683 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_8100(var20, new Float32Array(arg0), arg1);
    };

    // 822 obf: e.dkj._rxw
    var3.method_5687 = () => {
        return var20.field_7412;
    };
    method_8100 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_7412 = arg1;
            var7 = false;
            arg0.field_7526 = 0;
        } else {
            arg0.field_7523 = new Float32Array(arg0.field_7412);
            arg0.field_7524 = var8;
            arg0.field_7525 = arg1;
            arg0.field_7526 = var8 + arg2;
        }
    };

    // 822 obf: e.dkj._rxy
    Object.defineProperty(var3, 'method_5638', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_5500(ShaderElement.field_7242.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7242, var17.field_7412);
            }
            if (arg0.method_5500(ShaderElement.field_7244.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7244, var18.field_7412);
            }
            if (arg0.method_5500(ShaderElement.field_7245.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7245, var19.field_7412);
            }
            arg0.setUniform(ShaderElement.field_7243, var20.field_7412);
        }
    });

    // 822 obf: e.dkj._rxz
    var3.method_5688 = (): boolean => {
        return var9;
    };

    // 822 obf: e.dkj._ryb
    var3.method_5689 = (): void => {
        var9 = true;
    };

    // 822 obf: e.dkj._ryc
    var3.method_5690 = (): void => {
        var9 = false;
    };

    // 822 obf: e.dkj._nig
    var3.method_5691 = (): boolean => {
        return var10;
    };

    // 822 obf: e.dkj._nie
    var3.method_5692 = (): void => {
        var10 = true;
    };

    // 822 obf: e.dkj._nic
    var3.method_5693 = (): void => {
        var10 = false;
    };

    // 822 obf: e.dkj._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 822 obf: e.dkj._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 822 obf: e.dkj._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 822 obf: e.dkj._yd
    var3.method_5518 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5518(arg1);
    };

    // 822 obf: e.dkj._ye
    var3.method_5520 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5520(arg1);
    };

    // 822 obf: e.dkj._yg
    var3.method_5522 = (arg0: number) => {
        return var21[arg0].method_5522();
    };

    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7212): SSAOEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7423): FogEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7424): GlobalEnvironmentMapping;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7425): BloomEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7426): ColourCorrectionEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7427): WaterExtinctionEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7428): PickingEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7214): CutoutEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7395): TemporalAntialiasingEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7400): DepthOfFieldEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7226): WobbleEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: number): Effect;
    // 822 obf: e.dkj._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 822 obf: e.dkj._ryi
    Object.defineProperty(var3, 'method_5694', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_7424
                | typeof EffectId.field_7423
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_7427
                | typeof EffectId.field_7214
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 822 obf: e._nke
                method_5500: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 822 obf: e.dkj._ryk
    var3.method_5695 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_7395].isEnabled() && !var21[EffectId.field_7395].method_5516()) {
            var1.push(var21[EffectId.field_7395]);
        }
        if (var21[EffectId.field_7214].isEnabled() && !var21[EffectId.field_7214].method_5516()) {
            var1.push(var21[EffectId.field_7214]);
        }
        if (var21[EffectId.field_7212].isEnabled() && !var21[EffectId.field_7212].method_5516()) {
            var1.push(var21[EffectId.field_7212]);
        }
        if (var21[EffectId.field_7425].isEnabled() && !var21[EffectId.field_7425].method_5516()) {
            var1.push(var21[EffectId.field_7425]);
        }
        if (var21[EffectId.field_7400].isEnabled() && !var21[EffectId.field_7400].method_5516()) {
            var1.push(var21[EffectId.field_7400]);
        }
        if (var21[EffectId.field_7226].isEnabled() && !var21[EffectId.field_7226].method_5516()) {
            var1.push(var21[EffectId.field_7226]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_5516()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_7426].isEnabled() && !var21[EffectId.field_7426].method_5516()) {
            var1.push(var21[EffectId.field_7426]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_5516()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 822 obf: e.dkj._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_8101(var16);
        if (method_8101(var17)) {
            var7 = false;
        }
        if (method_8101(var18)) {
            var7 = false;
        }
        if (method_8101(var19)) {
            var7 = false;
        }
        if (method_8101(var20)) {
            var7 = false;
        }
        var21[EffectId.field_7423].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_7426].mainLogic!(var8);
        var21[EffectId.field_7212].mainLogic!(var8);
        var21[EffectId.field_7425].mainLogic!(var8);
        var21[EffectId.field_7400].mainLogic!(var8);
        var21[EffectId.field_7226].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_8101 = (arg0) => {
        if (arg0.field_7526 >= var8) {
            const var1 = (var8 - arg0.field_7524) / (arg0.field_7526 - arg0.field_7524);
            for (let var2 = 0; var2 < arg0.field_7523.length; var2++) {
                arg0.field_7412[var2] = arg0.field_7523[var2] + var1 * (arg0.field_7525[var2] - arg0.field_7523[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
