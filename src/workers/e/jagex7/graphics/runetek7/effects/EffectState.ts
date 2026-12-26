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

// 789 obf: e.dkj
export interface EffectState {
    // 789 obf: e.dkj._rxj
    method_5526: () => void;

    // 789 obf: e.dkj._rxl
    method_5527: () => void;

    // 789 obf: e.dkj._yh
    reset: () => void;

    // 789 obf: e.dkj._rxn
    method_5528: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: e.dkj._rxq
    method_5529: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: e.dkj._rxs
    method_5530: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: e.dkj._rxt
    method_5531: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: e.dkj._rxu
    method_5532: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: e.dkj._rxp
    method_5510: () => void;

    // 789 obf: e.dkj._dvo
    method_5533: () => Float32Array;

    // 789 obf: e.dkj._dvl
    method_5534: () => Float32Array;

    // 789 obf: e.dkj._dvm
    method_5535: () => Float32Array;

    // 789 obf: e.dkj._rxw
    method_5536: () => Float32Array;

    // 789 obf: e.dkj._rxy
    method_5486: (arg0: GLProgram) => void;

    // 789 obf: e.dkj._rxz
    method_5537: () => boolean;

    // 789 obf: e.dkj._ryb
    method_5538: () => void;

    // 789 obf: e.dkj._ryc
    method_5539: () => void;

    // 789 obf: e.dkj._nig
    method_5540: () => boolean;

    // 789 obf: e.dkj._nie
    method_5541: () => void;

    // 789 obf: e.dkj._nic
    method_5542: () => void;

    // 789 obf: e.dkj._rye
    enableEffect: (arg0: number) => void;

    // 789 obf: e.dkj._ryg
    disableEffect: (arg0: number) => void;

    // 789 obf: e.dkj._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 789 obf: e.dkj._yd
    method_5366: (arg0: number, arg1: unknown) => void;

    // 789 obf: e.dkj._ye
    method_5368: (arg0: number, arg1: unknown) => void;

    // 789 obf: e.dkj._yg
    method_5370: (arg0: number) => boolean;

    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_6989): SSAOEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7200): FogEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7201): GlobalEnvironmentMapping;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7202): BloomEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7203): ColourCorrectionEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7204): WaterExtinctionEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7205): PickingEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_6991): CutoutEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7172): TemporalAntialiasingEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7177): DepthOfFieldEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7003): WobbleEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 789 obf: e.dkj._qow
    getEffect(arg0: number): Effect;

    // 789 obf: e.dkj._ryi
    method_5543: (
        arg0:
            | typeof EffectId.field_7201
            | typeof EffectId.field_7200
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_7204
            | typeof EffectId.field_6991
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 789 obf: e.dkj._ryk
    method_5544: () => unknown[];

    // 789 obf: e.dkj._bfc
    mainLogic: () => void;
}

// 789 obf: e.dkj.a
// 789 obf: e.dkj
export const EffectState = (arg0: {
    // 789 obf: e._bi
    field_7184: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_5377: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_5376: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_5376: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 789 obf: e._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7923: (
        arg0: {
            // 789 obf: e._gej
            field_7189: Float32Array;
            // 789 obf: e._gen
            field_7308: number;
            // 789 obf: e._gem
            field_7305: Float32Array;
            // 789 obf: e._gel
            field_7306: number;
            // 789 obf: e._geo
            field_7307: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7924: (arg0: {
        // 789 obf: e._gej
        field_7189: Float32Array;
        // 789 obf: e._gen
        field_7308: number;
        // 789 obf: e._gem
        field_7305: Float32Array;
        // 789 obf: e._gel
        field_7306: number;
        // 789 obf: e._geo
        field_7307: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_7184;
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
        field_7189: var11,
        field_7306: -1,
        field_7305: var11,
        field_7308: -1,
        field_7307: var11
    };
    const var17 = {
        field_7189: var12,
        field_7306: -1,
        field_7305: var12,
        field_7308: -1,
        field_7307: var12
    };
    const var18 = {
        field_7189: var13,
        field_7306: -1,
        field_7305: var13,
        field_7308: -1,
        field_7307: var13
    };
    const var19 = {
        field_7189: var14,
        field_7306: -1,
        field_7305: var14,
        field_7308: -1,
        field_7307: var14
    };
    const var20 = {
        field_7189: var15,
        field_7306: -1,
        field_7305: var15,
        field_7308: -1,
        field_7307: var15
    };
    const var21 = new Array<
        Effect & {
            // 789 obf: e._cjs
            method_5384: () => void;

            // 789 obf: e.bind
            bind?: (
                arg0: GLProgram & {
                    // 789 obf: e._nke
                    method_5348: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 789 obf: e._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_7184 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_7184;
        var21[EffectId.field_7172] = new TemporalAntialiasingEffect({ field_7184: var4 });
        var21[EffectId.field_7201] = new GlobalEnvironmentMapping({ field_7184: var4 });
        var21[EffectId.field_7200] = new FogEffect({ field_7184: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_7184: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_7184: var4
        });
        var21[EffectId.field_6989] = new SSAOEffect({
            field_7184: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_7184: var4,
            field_7317: var3
        });
        var21[EffectId.field_7202] = new BloomEffect({
            field_7184: var4
        });
        var21[EffectId.field_7177] = new DepthOfFieldEffect({ field_7184: var4 });
        var21[EffectId.field_7003] = new WobbleEffect({
            field_7184: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_7184: var4
        });
        var21[EffectId.field_7203] = new ColourCorrectionEffect({
            field_7184: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_7184: var4
        });
        var21[EffectId.field_7204] = new WaterExtinctionEffect({ field_7184: var4 });
        var21[EffectId.field_7205] = new PickingEffect({ field_7184: var4 });
        var21[EffectId.field_6991] = new CutoutEffect({
            field_7184: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_7184: var4 });
    } else {
        throw new Error('2170 ');
    }

    // 789 obf: e.dkj._rxj
    var3.method_5526 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_7189[0], var16.field_7189[1], var16.field_7189[2], var16.field_7189[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_5384();
        }
    };

    // 789 obf: e.dkj._rxl
    var3.method_5527 = (): void => {
        var5 = false;
    };

    // 789 obf: e.dkj._yh
    var3.reset = (): void => {
        var3.method_5528(var11, 0);
        var3.method_5529(var12, 0);
        var3.method_5530(var13, 0);
        var3.method_5531(var14, 0);
        var3.method_5532(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 789 obf: e.dkj._rxn
    var3.method_5528 = (arg0: Float32Array, arg1: number): void => {
        method_7923(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_7189[0], var16.field_7189[1], var16.field_7189[2], var16.field_7189[3]);
        }
    };

    // 789 obf: e.dkj._rxp
    var3.method_5510 = (): void => {
        var4.gl.clearColor(var16.field_7189[0], var16.field_7189[1], var16.field_7189[2], var16.field_7189[3]);
    };

    // 789 obf: e.dkj._rxq
    var3.method_5529 = (arg0: Float32Array, arg1: number): void => {
        method_7923(var17, new Float32Array(arg0), arg1);
    };

    // 789 obf: e.dkj._dvo
    var3.method_5533 = () => {
        return var17.field_7189;
    };

    // 789 obf: e.dkj._rxs
    var3.method_5530 = (arg0: Float32Array, arg1: number): void => {
        method_7923(var18, new Float32Array(arg0), arg1);
    };

    // 789 obf: e.dkj._dvl
    var3.method_5534 = () => {
        return var18.field_7189;
    };

    // 789 obf: e.dkj._rxt
    var3.method_5531 = (arg0: Float32Array, arg1: number): void => {
        method_7923(var19, new Float32Array(arg0), arg1);
    };

    // 789 obf: e.dkj._dvm
    var3.method_5535 = () => {
        return var19.field_7189;
    };

    // 789 obf: e.dkj._rxu
    var3.method_5532 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_7923(var20, new Float32Array(arg0), arg1);
    };

    // 789 obf: e.dkj._rxw
    var3.method_5536 = () => {
        return var20.field_7189;
    };
    method_7923 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_7189 = arg1;
            var7 = false;
            arg0.field_7308 = 0;
        } else {
            arg0.field_7305 = new Float32Array(arg0.field_7189);
            arg0.field_7306 = var8;
            arg0.field_7307 = arg1;
            arg0.field_7308 = var8 + arg2;
        }
    };

    // 789 obf: e.dkj._rxy
    Object.defineProperty(var3, 'method_5486', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_5348(ShaderElement.field_7019.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7019, var17.field_7189);
            }
            if (arg0.method_5348(ShaderElement.field_7021.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7021, var18.field_7189);
            }
            if (arg0.method_5348(ShaderElement.field_7022.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7022, var19.field_7189);
            }
            arg0.setUniform(ShaderElement.field_7020, var20.field_7189);
        }
    });

    // 789 obf: e.dkj._rxz
    var3.method_5537 = (): boolean => {
        return var9;
    };

    // 789 obf: e.dkj._ryb
    var3.method_5538 = (): void => {
        var9 = true;
    };

    // 789 obf: e.dkj._ryc
    var3.method_5539 = (): void => {
        var9 = false;
    };

    // 789 obf: e.dkj._nig
    var3.method_5540 = (): boolean => {
        return var10;
    };

    // 789 obf: e.dkj._nie
    var3.method_5541 = (): void => {
        var10 = true;
    };

    // 789 obf: e.dkj._nic
    var3.method_5542 = (): void => {
        var10 = false;
    };

    // 789 obf: e.dkj._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 789 obf: e.dkj._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 789 obf: e.dkj._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 789 obf: e.dkj._yd
    var3.method_5366 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5366(arg1);
    };

    // 789 obf: e.dkj._ye
    var3.method_5368 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5368(arg1);
    };

    // 789 obf: e.dkj._yg
    var3.method_5370 = (arg0: number) => {
        return var21[arg0].method_5370();
    };

    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_6989): SSAOEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7200): FogEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7201): GlobalEnvironmentMapping;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7202): BloomEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7203): ColourCorrectionEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7204): WaterExtinctionEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7205): PickingEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_6991): CutoutEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7172): TemporalAntialiasingEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7177): DepthOfFieldEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7003): WobbleEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: number): Effect;
    // 789 obf: e.dkj._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 789 obf: e.dkj._ryi
    Object.defineProperty(var3, 'method_5543', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_7201
                | typeof EffectId.field_7200
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_7204
                | typeof EffectId.field_6991
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 789 obf: e._nke
                method_5348: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 789 obf: e.dkj._ryk
    var3.method_5544 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_7172].isEnabled() && !var21[EffectId.field_7172].method_5364()) {
            var1.push(var21[EffectId.field_7172]);
        }
        if (var21[EffectId.field_6991].isEnabled() && !var21[EffectId.field_6991].method_5364()) {
            var1.push(var21[EffectId.field_6991]);
        }
        if (var21[EffectId.field_6989].isEnabled() && !var21[EffectId.field_6989].method_5364()) {
            var1.push(var21[EffectId.field_6989]);
        }
        if (var21[EffectId.field_7202].isEnabled() && !var21[EffectId.field_7202].method_5364()) {
            var1.push(var21[EffectId.field_7202]);
        }
        if (var21[EffectId.field_7177].isEnabled() && !var21[EffectId.field_7177].method_5364()) {
            var1.push(var21[EffectId.field_7177]);
        }
        if (var21[EffectId.field_7003].isEnabled() && !var21[EffectId.field_7003].method_5364()) {
            var1.push(var21[EffectId.field_7003]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_5364()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_7203].isEnabled() && !var21[EffectId.field_7203].method_5364()) {
            var1.push(var21[EffectId.field_7203]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_5364()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 789 obf: e.dkj._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_7924(var16);
        if (method_7924(var17)) {
            var7 = false;
        }
        if (method_7924(var18)) {
            var7 = false;
        }
        if (method_7924(var19)) {
            var7 = false;
        }
        if (method_7924(var20)) {
            var7 = false;
        }
        var21[EffectId.field_7200].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_7203].mainLogic!(var8);
        var21[EffectId.field_6989].mainLogic!(var8);
        var21[EffectId.field_7202].mainLogic!(var8);
        var21[EffectId.field_7177].mainLogic!(var8);
        var21[EffectId.field_7003].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_7924 = (arg0) => {
        if (arg0.field_7308 >= var8) {
            const var1 = (var8 - arg0.field_7306) / (arg0.field_7308 - arg0.field_7306);
            for (let var2 = 0; var2 < arg0.field_7305.length; var2++) {
                arg0.field_7189[var2] = arg0.field_7305[var2] + var1 * (arg0.field_7307[var2] - arg0.field_7305[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
