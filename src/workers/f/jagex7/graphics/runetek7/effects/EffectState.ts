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

// 858 obf: f.dkj
export interface EffectState {
    // 858 obf: f.dkj._rxj
    method_4474: () => void;

    // 858 obf: f.dkj._rxl
    method_4475: () => void;

    // 858 obf: f.dkj._yh
    reset: () => void;

    // 858 obf: f.dkj._rxn
    method_4476: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: f.dkj._rxq
    method_4477: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: f.dkj._rxs
    method_4478: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: f.dkj._rxt
    method_4479: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: f.dkj._rxu
    method_4480: (arg0: Float32Array, arg1: number) => void;

    // 858 obf: f.dkj._rxp
    method_4458: () => void;

    // 858 obf: f.dkj._dvo
    method_4481: () => Float32Array;

    // 858 obf: f.dkj._dvl
    method_4482: () => Float32Array;

    // 858 obf: f.dkj._dvm
    method_4483: () => Float32Array;

    // 858 obf: f.dkj._rxw
    method_4484: () => Float32Array;

    // 858 obf: f.dkj._rxy
    method_4434: (arg0: GLProgram) => void;

    // 858 obf: f.dkj._rxz
    method_4485: () => boolean;

    // 858 obf: f.dkj._ryb
    method_4486: () => void;

    // 858 obf: f.dkj._ryc
    method_4487: () => void;

    // 858 obf: f.dkj._nig
    method_4488: () => boolean;

    // 858 obf: f.dkj._nie
    method_4489: () => void;

    // 858 obf: f.dkj._nic
    method_4490: () => void;

    // 858 obf: f.dkj._rye
    enableEffect: (arg0: number) => void;

    // 858 obf: f.dkj._ryg
    disableEffect: (arg0: number) => void;

    // 858 obf: f.dkj._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 858 obf: f.dkj._yd
    method_4313: (arg0: number, arg1: unknown) => void;

    // 858 obf: f.dkj._ye
    method_4315: (arg0: number, arg1: unknown) => void;

    // 858 obf: f.dkj._yg
    method_4317: (arg0: number) => boolean;

    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5460): SSAOEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5672): FogEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5673): GlobalEnvironmentMapping;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5674): BloomEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5675): ColourCorrectionEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5676): WaterExtinctionEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5677): PickingEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5462): CutoutEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5644): TemporalAntialiasingEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5649): DepthOfFieldEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_5474): WobbleEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 858 obf: f.dkj._qow
    getEffect(arg0: number): Effect;

    // 858 obf: f.dkj._ryi
    method_4491: (
        arg0:
            | typeof EffectId.field_5673
            | typeof EffectId.field_5672
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_5676
            | typeof EffectId.field_5462
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 858 obf: f.dkj._ryk
    method_4492: () => unknown[];

    // 858 obf: f.dkj._bfc
    mainLogic: () => void;
}

// 858 obf: f.dkj.a
// 858 obf: f.dkj
export const EffectState = (arg0: {
    // 858 obf: f._bi
    field_5656: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_4324: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_4323: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_4323: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 858 obf: f._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_6802: (
        arg0: {
            // 858 obf: f._gej
            field_5661: Float32Array;
            // 858 obf: f._gen
            field_5780: number;
            // 858 obf: f._gem
            field_5777: Float32Array;
            // 858 obf: f._gel
            field_5778: number;
            // 858 obf: f._geo
            field_5779: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_6803: (arg0: {
        // 858 obf: f._gej
        field_5661: Float32Array;
        // 858 obf: f._gen
        field_5780: number;
        // 858 obf: f._gem
        field_5777: Float32Array;
        // 858 obf: f._gel
        field_5778: number;
        // 858 obf: f._geo
        field_5779: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_5656;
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
        field_5661: var11,
        field_5778: -1,
        field_5777: var11,
        field_5780: -1,
        field_5779: var11
    };
    const var17 = {
        field_5661: var12,
        field_5778: -1,
        field_5777: var12,
        field_5780: -1,
        field_5779: var12
    };
    const var18 = {
        field_5661: var13,
        field_5778: -1,
        field_5777: var13,
        field_5780: -1,
        field_5779: var13
    };
    const var19 = {
        field_5661: var14,
        field_5778: -1,
        field_5777: var14,
        field_5780: -1,
        field_5779: var14
    };
    const var20 = {
        field_5661: var15,
        field_5778: -1,
        field_5777: var15,
        field_5780: -1,
        field_5779: var15
    };
    const var21 = new Array<
        Effect & {
            // 858 obf: f._cjs
            method_4332: () => void;

            // 858 obf: f.bind
            bind?: (
                arg0: GLProgram & {
                    // 858 obf: f._nke
                    method_4295: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 858 obf: f._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_5656 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_5656;
        var21[EffectId.field_5644] = new TemporalAntialiasingEffect({ field_5656: var4 });
        var21[EffectId.field_5673] = new GlobalEnvironmentMapping({ field_5656: var4 });
        var21[EffectId.field_5672] = new FogEffect({ field_5656: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_5656: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_5656: var4
        });
        var21[EffectId.field_5460] = new SSAOEffect({
            field_5656: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_5656: var4,
            field_5791: var3
        });
        var21[EffectId.field_5674] = new BloomEffect({
            field_5656: var4
        });
        var21[EffectId.field_5649] = new DepthOfFieldEffect({ field_5656: var4 });
        var21[EffectId.field_5474] = new WobbleEffect({
            field_5656: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_5656: var4
        });
        var21[EffectId.field_5675] = new ColourCorrectionEffect({
            field_5656: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_5656: var4
        });
        var21[EffectId.field_5676] = new WaterExtinctionEffect({ field_5656: var4 });
        var21[EffectId.field_5677] = new PickingEffect({ field_5656: var4 });
        var21[EffectId.field_5462] = new CutoutEffect({
            field_5656: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_5656: var4 });
    } else {
        throw new Error('2170 ');
    }

    // 858 obf: f.dkj._rxj
    var3.method_4474 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_5661[0], var16.field_5661[1], var16.field_5661[2], var16.field_5661[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_4332();
        }
    };

    // 858 obf: f.dkj._rxl
    var3.method_4475 = (): void => {
        var5 = false;
    };

    // 858 obf: f.dkj._yh
    var3.reset = (): void => {
        var3.method_4476(var11, 0);
        var3.method_4477(var12, 0);
        var3.method_4478(var13, 0);
        var3.method_4479(var14, 0);
        var3.method_4480(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 858 obf: f.dkj._rxn
    var3.method_4476 = (arg0: Float32Array, arg1: number): void => {
        method_6802(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_5661[0], var16.field_5661[1], var16.field_5661[2], var16.field_5661[3]);
        }
    };

    // 858 obf: f.dkj._rxp
    var3.method_4458 = (): void => {
        var4.gl.clearColor(var16.field_5661[0], var16.field_5661[1], var16.field_5661[2], var16.field_5661[3]);
    };

    // 858 obf: f.dkj._rxq
    var3.method_4477 = (arg0: Float32Array, arg1: number): void => {
        method_6802(var17, new Float32Array(arg0), arg1);
    };

    // 858 obf: f.dkj._dvo
    var3.method_4481 = () => {
        return var17.field_5661;
    };

    // 858 obf: f.dkj._rxs
    var3.method_4478 = (arg0: Float32Array, arg1: number): void => {
        method_6802(var18, new Float32Array(arg0), arg1);
    };

    // 858 obf: f.dkj._dvl
    var3.method_4482 = () => {
        return var18.field_5661;
    };

    // 858 obf: f.dkj._rxt
    var3.method_4479 = (arg0: Float32Array, arg1: number): void => {
        method_6802(var19, new Float32Array(arg0), arg1);
    };

    // 858 obf: f.dkj._dvm
    var3.method_4483 = () => {
        return var19.field_5661;
    };

    // 858 obf: f.dkj._rxu
    var3.method_4480 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_6802(var20, new Float32Array(arg0), arg1);
    };

    // 858 obf: f.dkj._rxw
    var3.method_4484 = () => {
        return var20.field_5661;
    };
    method_6802 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_5661 = arg1;
            var7 = false;
            arg0.field_5780 = 0;
        } else {
            arg0.field_5777 = new Float32Array(arg0.field_5661);
            arg0.field_5778 = var8;
            arg0.field_5779 = arg1;
            arg0.field_5780 = var8 + arg2;
        }
    };

    // 858 obf: f.dkj._rxy
    Object.defineProperty(var3, 'method_4434', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_4295(ShaderElement.field_5490.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_5490, var17.field_5661);
            }
            if (arg0.method_4295(ShaderElement.field_5492.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_5492, var18.field_5661);
            }
            if (arg0.method_4295(ShaderElement.field_5493.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_5493, var19.field_5661);
            }
            arg0.setUniform(ShaderElement.field_5491, var20.field_5661);
        }
    });

    // 858 obf: f.dkj._rxz
    var3.method_4485 = (): boolean => {
        return var9;
    };

    // 858 obf: f.dkj._ryb
    var3.method_4486 = (): void => {
        var9 = true;
    };

    // 858 obf: f.dkj._ryc
    var3.method_4487 = (): void => {
        var9 = false;
    };

    // 858 obf: f.dkj._nig
    var3.method_4488 = (): boolean => {
        return var10;
    };

    // 858 obf: f.dkj._nie
    var3.method_4489 = (): void => {
        var10 = true;
    };

    // 858 obf: f.dkj._nic
    var3.method_4490 = (): void => {
        var10 = false;
    };

    // 858 obf: f.dkj._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 858 obf: f.dkj._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 858 obf: f.dkj._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 858 obf: f.dkj._yd
    var3.method_4313 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_4313(arg1);
    };

    // 858 obf: f.dkj._ye
    var3.method_4315 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_4315(arg1);
    };

    // 858 obf: f.dkj._yg
    var3.method_4317 = (arg0: number) => {
        return var21[arg0].method_4317();
    };

    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5460): SSAOEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5672): FogEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5673): GlobalEnvironmentMapping;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5674): BloomEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5675): ColourCorrectionEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5676): WaterExtinctionEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5677): PickingEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5462): CutoutEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5644): TemporalAntialiasingEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5649): DepthOfFieldEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_5474): WobbleEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: number): Effect;
    // 858 obf: f.dkj._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 858 obf: f.dkj._ryi
    Object.defineProperty(var3, 'method_4491', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_5673
                | typeof EffectId.field_5672
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_5676
                | typeof EffectId.field_5462
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 858 obf: f._nke
                method_4295: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 858 obf: f.dkj._ryk
    var3.method_4492 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_5644].isEnabled() && !var21[EffectId.field_5644].method_4311()) {
            var1.push(var21[EffectId.field_5644]);
        }
        if (var21[EffectId.field_5462].isEnabled() && !var21[EffectId.field_5462].method_4311()) {
            var1.push(var21[EffectId.field_5462]);
        }
        if (var21[EffectId.field_5460].isEnabled() && !var21[EffectId.field_5460].method_4311()) {
            var1.push(var21[EffectId.field_5460]);
        }
        if (var21[EffectId.field_5674].isEnabled() && !var21[EffectId.field_5674].method_4311()) {
            var1.push(var21[EffectId.field_5674]);
        }
        if (var21[EffectId.field_5649].isEnabled() && !var21[EffectId.field_5649].method_4311()) {
            var1.push(var21[EffectId.field_5649]);
        }
        if (var21[EffectId.field_5474].isEnabled() && !var21[EffectId.field_5474].method_4311()) {
            var1.push(var21[EffectId.field_5474]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_4311()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_5675].isEnabled() && !var21[EffectId.field_5675].method_4311()) {
            var1.push(var21[EffectId.field_5675]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_4311()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 858 obf: f.dkj._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_6803(var16);
        if (method_6803(var17)) {
            var7 = false;
        }
        if (method_6803(var18)) {
            var7 = false;
        }
        if (method_6803(var19)) {
            var7 = false;
        }
        if (method_6803(var20)) {
            var7 = false;
        }
        var21[EffectId.field_5672].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_5675].mainLogic!(var8);
        var21[EffectId.field_5460].mainLogic!(var8);
        var21[EffectId.field_5674].mainLogic!(var8);
        var21[EffectId.field_5649].mainLogic!(var8);
        var21[EffectId.field_5474].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_6803 = (arg0) => {
        if (arg0.field_5780 >= var8) {
            const var1 = (var8 - arg0.field_5778) / (arg0.field_5780 - arg0.field_5778);
            for (let var2 = 0; var2 < arg0.field_5777.length; var2++) {
                arg0.field_5661[var2] = arg0.field_5777[var2] + var1 * (arg0.field_5779[var2] - arg0.field_5777[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
