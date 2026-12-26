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

// 855 obf: f.dkj
export interface EffectState {
    // 855 obf: f.dkj._rxj
    method_5672: () => void;

    // 855 obf: f.dkj._rxl
    method_5673: () => void;

    // 855 obf: f.dkj._yh
    reset: () => void;

    // 855 obf: f.dkj._rxn
    method_5674: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: f.dkj._rxq
    method_5675: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: f.dkj._rxs
    method_5676: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: f.dkj._rxt
    method_5677: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: f.dkj._rxu
    method_5678: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: f.dkj._rxp
    method_5656: () => void;

    // 855 obf: f.dkj._dvo
    method_5679: () => Float32Array;

    // 855 obf: f.dkj._dvl
    method_5680: () => Float32Array;

    // 855 obf: f.dkj._dvm
    method_5681: () => Float32Array;

    // 855 obf: f.dkj._rxw
    method_5682: () => Float32Array;

    // 855 obf: f.dkj._rxy
    method_5634: (arg0: GLProgram) => void;

    // 855 obf: f.dkj._rxz
    method_5683: () => boolean;

    // 855 obf: f.dkj._ryb
    method_5684: () => void;

    // 855 obf: f.dkj._ryc
    method_5685: () => void;

    // 855 obf: f.dkj._nig
    method_5686: () => boolean;

    // 855 obf: f.dkj._nie
    method_5687: () => void;

    // 855 obf: f.dkj._nic
    method_5688: () => void;

    // 855 obf: f.dkj._rye
    enableEffect: (arg0: number) => void;

    // 855 obf: f.dkj._ryg
    disableEffect: (arg0: number) => void;

    // 855 obf: f.dkj._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 855 obf: f.dkj._yd
    method_5514: (arg0: number, arg1: unknown) => void;

    // 855 obf: f.dkj._ye
    method_5516: (arg0: number, arg1: unknown) => void;

    // 855 obf: f.dkj._yg
    method_5518: (arg0: number) => boolean;

    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7181): SSAOEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7390): FogEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7391): GlobalEnvironmentMapping;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7392): BloomEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7393): ColourCorrectionEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7394): WaterExtinctionEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7395): PickingEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7183): CutoutEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7363): TemporalAntialiasingEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId._internal_ob): DepthOfFieldEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId._internal_od): WobbleEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 855 obf: f.dkj._qow
    getEffect(arg0: number): Effect;

    // 855 obf: f.dkj._ryi
    method_5689: (
        arg0:
            | typeof EffectId.field_7391
            | typeof EffectId.field_7390
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_7394
            | typeof EffectId.field_7183
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 855 obf: f.dkj._ryk
    method_5690: () => unknown[];

    // 855 obf: f.dkj._bfc
    mainLogic: () => void;
}

// 855 obf: f.dkj.a
// 855 obf: f.dkj
export const EffectState = (arg0: {
    // 855 obf: f._bi
    field_7374: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_5525: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_5524: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_5524: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 855 obf: f._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_8091: (
        arg0: {
            // 855 obf: f._gej
            field_7379: Float32Array;
            // 855 obf: f._gen
            field_7498: number;
            // 855 obf: f._gem
            field_7495: Float32Array;
            // 855 obf: f._gel
            field_7496: number;
            // 855 obf: f._geo
            field_7497: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_8092: (arg0: {
        // 855 obf: f._gej
        field_7379: Float32Array;
        // 855 obf: f._gen
        field_7498: number;
        // 855 obf: f._gem
        field_7495: Float32Array;
        // 855 obf: f._gel
        field_7496: number;
        // 855 obf: f._geo
        field_7497: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_7374;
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
        field_7379: var11,
        field_7496: -1,
        field_7495: var11,
        field_7498: -1,
        field_7497: var11
    };
    const var17 = {
        field_7379: var12,
        field_7496: -1,
        field_7495: var12,
        field_7498: -1,
        field_7497: var12
    };
    const var18 = {
        field_7379: var13,
        field_7496: -1,
        field_7495: var13,
        field_7498: -1,
        field_7497: var13
    };
    const var19 = {
        field_7379: var14,
        field_7496: -1,
        field_7495: var14,
        field_7498: -1,
        field_7497: var14
    };
    const var20 = {
        field_7379: var15,
        field_7496: -1,
        field_7495: var15,
        field_7498: -1,
        field_7497: var15
    };
    const var21 = new Array<
        Effect & {
            // 855 obf: f._cjs
            method_5533: () => void;

            // 855 obf: f.bind
            bind?: (
                arg0: GLProgram & {
                    // 855 obf: f._nke
                    method_5496: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 855 obf: f._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_7374 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_7374;
        var21[EffectId.field_7363] = new TemporalAntialiasingEffect({ field_7374: var4 });
        var21[EffectId.field_7391] = new GlobalEnvironmentMapping({ field_7374: var4 });
        var21[EffectId.field_7390] = new FogEffect({ field_7374: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_7374: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_7374: var4
        });
        var21[EffectId.field_7181] = new SSAOEffect({
            field_7374: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_7374: var4,
            field_7509: var3
        });
        var21[EffectId.field_7392] = new BloomEffect({
            field_7374: var4
        });
        var21[EffectId._internal_ob] = new DepthOfFieldEffect({ field_7374: var4 });
        var21[EffectId._internal_od] = new WobbleEffect({
            field_7374: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_7374: var4
        });
        var21[EffectId.field_7393] = new ColourCorrectionEffect({
            field_7374: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_7374: var4
        });
        var21[EffectId.field_7394] = new WaterExtinctionEffect({ field_7374: var4 });
        var21[EffectId.field_7395] = new PickingEffect({ field_7374: var4 });
        var21[EffectId.field_7183] = new CutoutEffect({
            field_7374: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_7374: var4 });
    } else {
        throw new Error('2170 ');
    }

    // 855 obf: f.dkj._rxj
    var3.method_5672 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_7379[0], var16.field_7379[1], var16.field_7379[2], var16.field_7379[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_5533();
        }
    };

    // 855 obf: f.dkj._rxl
    var3.method_5673 = (): void => {
        var5 = false;
    };

    // 855 obf: f.dkj._yh
    var3.reset = (): void => {
        var3.method_5674(var11, 0);
        var3.method_5675(var12, 0);
        var3.method_5676(var13, 0);
        var3.method_5677(var14, 0);
        var3.method_5678(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 855 obf: f.dkj._rxn
    var3.method_5674 = (arg0: Float32Array, arg1: number): void => {
        method_8091(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_7379[0], var16.field_7379[1], var16.field_7379[2], var16.field_7379[3]);
        }
    };

    // 855 obf: f.dkj._rxp
    var3.method_5656 = (): void => {
        var4.gl.clearColor(var16.field_7379[0], var16.field_7379[1], var16.field_7379[2], var16.field_7379[3]);
    };

    // 855 obf: f.dkj._rxq
    var3.method_5675 = (arg0: Float32Array, arg1: number): void => {
        method_8091(var17, new Float32Array(arg0), arg1);
    };

    // 855 obf: f.dkj._dvo
    var3.method_5679 = () => {
        return var17.field_7379;
    };

    // 855 obf: f.dkj._rxs
    var3.method_5676 = (arg0: Float32Array, arg1: number): void => {
        method_8091(var18, new Float32Array(arg0), arg1);
    };

    // 855 obf: f.dkj._dvl
    var3.method_5680 = () => {
        return var18.field_7379;
    };

    // 855 obf: f.dkj._rxt
    var3.method_5677 = (arg0: Float32Array, arg1: number): void => {
        method_8091(var19, new Float32Array(arg0), arg1);
    };

    // 855 obf: f.dkj._dvm
    var3.method_5681 = () => {
        return var19.field_7379;
    };

    // 855 obf: f.dkj._rxu
    var3.method_5678 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_8091(var20, new Float32Array(arg0), arg1);
    };

    // 855 obf: f.dkj._rxw
    var3.method_5682 = () => {
        return var20.field_7379;
    };
    method_8091 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_7379 = arg1;
            var7 = false;
            arg0.field_7498 = 0;
        } else {
            arg0.field_7495 = new Float32Array(arg0.field_7379);
            arg0.field_7496 = var8;
            arg0.field_7497 = arg1;
            arg0.field_7498 = var8 + arg2;
        }
    };

    // 855 obf: f.dkj._rxy
    Object.defineProperty(var3, 'method_5634', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_5496(ShaderElement.field_7209.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7209, var17.field_7379);
            }
            if (arg0.method_5496(ShaderElement.field_7211.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7211, var18.field_7379);
            }
            if (arg0.method_5496(ShaderElement.field_7212.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7212, var19.field_7379);
            }
            arg0.setUniform(ShaderElement.field_7210, var20.field_7379);
        }
    });

    // 855 obf: f.dkj._rxz
    var3.method_5683 = (): boolean => {
        return var9;
    };

    // 855 obf: f.dkj._ryb
    var3.method_5684 = (): void => {
        var9 = true;
    };

    // 855 obf: f.dkj._ryc
    var3.method_5685 = (): void => {
        var9 = false;
    };

    // 855 obf: f.dkj._nig
    var3.method_5686 = (): boolean => {
        return var10;
    };

    // 855 obf: f.dkj._nie
    var3.method_5687 = (): void => {
        var10 = true;
    };

    // 855 obf: f.dkj._nic
    var3.method_5688 = (): void => {
        var10 = false;
    };

    // 855 obf: f.dkj._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 855 obf: f.dkj._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 855 obf: f.dkj._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 855 obf: f.dkj._yd
    var3.method_5514 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5514(arg1);
    };

    // 855 obf: f.dkj._ye
    var3.method_5516 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5516(arg1);
    };

    // 855 obf: f.dkj._yg
    var3.method_5518 = (arg0: number) => {
        return var21[arg0].method_5518();
    };

    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7181): SSAOEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7390): FogEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7391): GlobalEnvironmentMapping;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7392): BloomEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7393): ColourCorrectionEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7394): WaterExtinctionEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7395): PickingEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7183): CutoutEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7363): TemporalAntialiasingEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId._internal_ob): DepthOfFieldEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId._internal_od): WobbleEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: number): Effect;
    // 855 obf: f.dkj._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 855 obf: f.dkj._ryi
    Object.defineProperty(var3, 'method_5689', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_7391
                | typeof EffectId.field_7390
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_7394
                | typeof EffectId.field_7183
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 855 obf: f._nke
                method_5496: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 855 obf: f.dkj._ryk
    var3.method_5690 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_7363].isEnabled() && !var21[EffectId.field_7363].method_5512()) {
            var1.push(var21[EffectId.field_7363]);
        }
        if (var21[EffectId.field_7183].isEnabled() && !var21[EffectId.field_7183].method_5512()) {
            var1.push(var21[EffectId.field_7183]);
        }
        if (var21[EffectId.field_7181].isEnabled() && !var21[EffectId.field_7181].method_5512()) {
            var1.push(var21[EffectId.field_7181]);
        }
        if (var21[EffectId.field_7392].isEnabled() && !var21[EffectId.field_7392].method_5512()) {
            var1.push(var21[EffectId.field_7392]);
        }
        if (var21[EffectId._internal_ob].isEnabled() && !var21[EffectId._internal_ob].method_5512()) {
            var1.push(var21[EffectId._internal_ob]);
        }
        if (var21[EffectId._internal_od].isEnabled() && !var21[EffectId._internal_od].method_5512()) {
            var1.push(var21[EffectId._internal_od]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_5512()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_7393].isEnabled() && !var21[EffectId.field_7393].method_5512()) {
            var1.push(var21[EffectId.field_7393]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_5512()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 855 obf: f.dkj._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_8092(var16);
        if (method_8092(var17)) {
            var7 = false;
        }
        if (method_8092(var18)) {
            var7 = false;
        }
        if (method_8092(var19)) {
            var7 = false;
        }
        if (method_8092(var20)) {
            var7 = false;
        }
        var21[EffectId.field_7390].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_7393].mainLogic!(var8);
        var21[EffectId.field_7181].mainLogic!(var8);
        var21[EffectId.field_7392].mainLogic!(var8);
        var21[EffectId._internal_ob].mainLogic!(var8);
        var21[EffectId._internal_od].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_8092 = (arg0) => {
        if (arg0.field_7498 >= var8) {
            const var1 = (var8 - arg0.field_7496) / (arg0.field_7498 - arg0.field_7496);
            for (let var2 = 0; var2 < arg0.field_7495.length; var2++) {
                arg0.field_7379[var2] = arg0.field_7495[var2] + var1 * (arg0.field_7497[var2] - arg0.field_7495[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
