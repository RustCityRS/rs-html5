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

// 831 obf: d.dkj
export interface EffectState {
    // 831 obf: d.dkj._rxj
    method_5654: () => void;

    // 831 obf: d.dkj._rxl
    method_5655: () => void;

    // 831 obf: d.dkj._yh
    reset: () => void;

    // 831 obf: d.dkj._rxn
    method_5656: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: d.dkj._rxq
    method_5657: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: d.dkj._rxs
    method_5658: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: d.dkj._rxt
    method_5659: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: d.dkj._rxu
    method_5660: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: d.dkj._rxp
    method_5638: () => void;

    // 831 obf: d.dkj._dvo
    method_5661: () => Float32Array;

    // 831 obf: d.dkj._dvl
    method_5662: () => Float32Array;

    // 831 obf: d.dkj._dvm
    method_5663: () => Float32Array;

    // 831 obf: d.dkj._rxw
    method_5664: () => Float32Array;

    // 831 obf: d.dkj._rxy
    method_5614: (arg0: GLProgram) => void;

    // 831 obf: d.dkj._rxz
    method_5665: () => boolean;

    // 831 obf: d.dkj._ryb
    method_5666: () => void;

    // 831 obf: d.dkj._ryc
    method_5667: () => void;

    // 831 obf: d.dkj._nig
    method_5668: () => boolean;

    // 831 obf: d.dkj._nie
    method_5669: () => void;

    // 831 obf: d.dkj._nic
    method_5670: () => void;

    // 831 obf: d.dkj._rye
    enableEffect: (arg0: number) => void;

    // 831 obf: d.dkj._ryg
    disableEffect: (arg0: number) => void;

    // 831 obf: d.dkj._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 831 obf: d.dkj._yd
    method_5495: (arg0: number, arg1: unknown) => void;

    // 831 obf: d.dkj._ye
    method_5497: (arg0: number, arg1: unknown) => void;

    // 831 obf: d.dkj._yg
    method_5499: (arg0: number) => boolean;

    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7256): SSAOEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7467): FogEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7468): GlobalEnvironmentMapping;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7469): BloomEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7470): ColourCorrectionEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7471): WaterExtinctionEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7472): PickingEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7258): CutoutEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7440): TemporalAntialiasingEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7445): DepthOfFieldEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.field_7270): WobbleEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 831 obf: d.dkj._qow
    getEffect(arg0: number): Effect;

    // 831 obf: d.dkj._ryi
    method_5671: (
        arg0:
            | typeof EffectId.field_7468
            | typeof EffectId.field_7467
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_7471
            | typeof EffectId.field_7258
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 831 obf: d.dkj._ryk
    method_5672: () => unknown[];

    // 831 obf: d.dkj._bfc
    mainLogic: () => void;
}

// 831 obf: d.dkj.a
// 831 obf: d.dkj
export const EffectState = (arg0: {
    // 831 obf: d._bi
    field_7452: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_5506: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_5505: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_5505: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 831 obf: d._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_8076: (
        arg0: {
            // 831 obf: d._gej
            field_7457: Float32Array;
            // 831 obf: d._gen
            field_7573: number;
            // 831 obf: d._gem
            field_7570: Float32Array;
            // 831 obf: d._gel
            field_7571: number;
            // 831 obf: d._geo
            field_7572: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_8077: (arg0: {
        // 831 obf: d._gej
        field_7457: Float32Array;
        // 831 obf: d._gen
        field_7573: number;
        // 831 obf: d._gem
        field_7570: Float32Array;
        // 831 obf: d._gel
        field_7571: number;
        // 831 obf: d._geo
        field_7572: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_7452;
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
        field_7457: var11,
        field_7571: -1,
        field_7570: var11,
        field_7573: -1,
        field_7572: var11
    };
    const var17 = {
        field_7457: var12,
        field_7571: -1,
        field_7570: var12,
        field_7573: -1,
        field_7572: var12
    };
    const var18 = {
        field_7457: var13,
        field_7571: -1,
        field_7570: var13,
        field_7573: -1,
        field_7572: var13
    };
    const var19 = {
        field_7457: var14,
        field_7571: -1,
        field_7570: var14,
        field_7573: -1,
        field_7572: var14
    };
    const var20 = {
        field_7457: var15,
        field_7571: -1,
        field_7570: var15,
        field_7573: -1,
        field_7572: var15
    };
    const var21 = new Array<
        Effect & {
            // 831 obf: d._cjs
            method_5514: () => void;

            // 831 obf: d.bind
            bind?: (
                arg0: GLProgram & {
                    // 831 obf: d._nke
                    method_5477: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 831 obf: d._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_7452 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_7452;
        var21[EffectId.field_7440] = new TemporalAntialiasingEffect({ field_7452: var4 });
        var21[EffectId.field_7468] = new GlobalEnvironmentMapping({ field_7452: var4 });
        var21[EffectId.field_7467] = new FogEffect({ field_7452: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_7452: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_7452: var4
        });
        var21[EffectId.field_7256] = new SSAOEffect({
            field_7452: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_7452: var4,
            field_7584: var3
        });
        var21[EffectId.field_7469] = new BloomEffect({
            field_7452: var4
        });
        var21[EffectId.field_7445] = new DepthOfFieldEffect({ field_7452: var4 });
        var21[EffectId.field_7270] = new WobbleEffect({
            field_7452: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_7452: var4
        });
        var21[EffectId.field_7470] = new ColourCorrectionEffect({
            field_7452: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_7452: var4
        });
        var21[EffectId.field_7471] = new WaterExtinctionEffect({ field_7452: var4 });
        var21[EffectId.field_7472] = new PickingEffect({ field_7452: var4 });
        var21[EffectId.field_7258] = new CutoutEffect({
            field_7452: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_7452: var4 });
    } else {
        throw new Error('2170 ');
    }

    // 831 obf: d.dkj._rxj
    var3.method_5654 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_7457[0], var16.field_7457[1], var16.field_7457[2], var16.field_7457[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_5514();
        }
    };

    // 831 obf: d.dkj._rxl
    var3.method_5655 = (): void => {
        var5 = false;
    };

    // 831 obf: d.dkj._yh
    var3.reset = (): void => {
        var3.method_5656(var11, 0);
        var3.method_5657(var12, 0);
        var3.method_5658(var13, 0);
        var3.method_5659(var14, 0);
        var3.method_5660(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 831 obf: d.dkj._rxn
    var3.method_5656 = (arg0: Float32Array, arg1: number): void => {
        method_8076(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_7457[0], var16.field_7457[1], var16.field_7457[2], var16.field_7457[3]);
        }
    };

    // 831 obf: d.dkj._rxp
    var3.method_5638 = (): void => {
        var4.gl.clearColor(var16.field_7457[0], var16.field_7457[1], var16.field_7457[2], var16.field_7457[3]);
    };

    // 831 obf: d.dkj._rxq
    var3.method_5657 = (arg0: Float32Array, arg1: number): void => {
        method_8076(var17, new Float32Array(arg0), arg1);
    };

    // 831 obf: d.dkj._dvo
    var3.method_5661 = () => {
        return var17.field_7457;
    };

    // 831 obf: d.dkj._rxs
    var3.method_5658 = (arg0: Float32Array, arg1: number): void => {
        method_8076(var18, new Float32Array(arg0), arg1);
    };

    // 831 obf: d.dkj._dvl
    var3.method_5662 = () => {
        return var18.field_7457;
    };

    // 831 obf: d.dkj._rxt
    var3.method_5659 = (arg0: Float32Array, arg1: number): void => {
        method_8076(var19, new Float32Array(arg0), arg1);
    };

    // 831 obf: d.dkj._dvm
    var3.method_5663 = () => {
        return var19.field_7457;
    };

    // 831 obf: d.dkj._rxu
    var3.method_5660 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_8076(var20, new Float32Array(arg0), arg1);
    };

    // 831 obf: d.dkj._rxw
    var3.method_5664 = () => {
        return var20.field_7457;
    };
    method_8076 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_7457 = arg1;
            var7 = false;
            arg0.field_7573 = 0;
        } else {
            arg0.field_7570 = new Float32Array(arg0.field_7457);
            arg0.field_7571 = var8;
            arg0.field_7572 = arg1;
            arg0.field_7573 = var8 + arg2;
        }
    };

    // 831 obf: d.dkj._rxy
    Object.defineProperty(var3, 'method_5614', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_5477(ShaderElement.field_7286.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7286, var17.field_7457);
            }
            if (arg0.method_5477(ShaderElement.field_7288.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7288, var18.field_7457);
            }
            if (arg0.method_5477(ShaderElement.field_7289.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7289, var19.field_7457);
            }
            arg0.setUniform(ShaderElement.field_7287, var20.field_7457);
        }
    });

    // 831 obf: d.dkj._rxz
    var3.method_5665 = (): boolean => {
        return var9;
    };

    // 831 obf: d.dkj._ryb
    var3.method_5666 = (): void => {
        var9 = true;
    };

    // 831 obf: d.dkj._ryc
    var3.method_5667 = (): void => {
        var9 = false;
    };

    // 831 obf: d.dkj._nig
    var3.method_5668 = (): boolean => {
        return var10;
    };

    // 831 obf: d.dkj._nie
    var3.method_5669 = (): void => {
        var10 = true;
    };

    // 831 obf: d.dkj._nic
    var3.method_5670 = (): void => {
        var10 = false;
    };

    // 831 obf: d.dkj._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 831 obf: d.dkj._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 831 obf: d.dkj._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 831 obf: d.dkj._yd
    var3.method_5495 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5495(arg1);
    };

    // 831 obf: d.dkj._ye
    var3.method_5497 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5497(arg1);
    };

    // 831 obf: d.dkj._yg
    var3.method_5499 = (arg0: number) => {
        return var21[arg0].method_5499();
    };

    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7256): SSAOEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7467): FogEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7468): GlobalEnvironmentMapping;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7469): BloomEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7470): ColourCorrectionEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7471): WaterExtinctionEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7472): PickingEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7258): CutoutEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7440): TemporalAntialiasingEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7445): DepthOfFieldEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7270): WobbleEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: number): Effect;
    // 831 obf: d.dkj._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 831 obf: d.dkj._ryi
    Object.defineProperty(var3, 'method_5671', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_7468
                | typeof EffectId.field_7467
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_7471
                | typeof EffectId.field_7258
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 831 obf: d._nke
                method_5477: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 831 obf: d.dkj._ryk
    var3.method_5672 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_7440].isEnabled() && !var21[EffectId.field_7440].method_5493()) {
            var1.push(var21[EffectId.field_7440]);
        }
        if (var21[EffectId.field_7258].isEnabled() && !var21[EffectId.field_7258].method_5493()) {
            var1.push(var21[EffectId.field_7258]);
        }
        if (var21[EffectId.field_7256].isEnabled() && !var21[EffectId.field_7256].method_5493()) {
            var1.push(var21[EffectId.field_7256]);
        }
        if (var21[EffectId.field_7469].isEnabled() && !var21[EffectId.field_7469].method_5493()) {
            var1.push(var21[EffectId.field_7469]);
        }
        if (var21[EffectId.field_7445].isEnabled() && !var21[EffectId.field_7445].method_5493()) {
            var1.push(var21[EffectId.field_7445]);
        }
        if (var21[EffectId.field_7270].isEnabled() && !var21[EffectId.field_7270].method_5493()) {
            var1.push(var21[EffectId.field_7270]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_5493()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_7470].isEnabled() && !var21[EffectId.field_7470].method_5493()) {
            var1.push(var21[EffectId.field_7470]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_5493()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 831 obf: d.dkj._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_8077(var16);
        if (method_8077(var17)) {
            var7 = false;
        }
        if (method_8077(var18)) {
            var7 = false;
        }
        if (method_8077(var19)) {
            var7 = false;
        }
        if (method_8077(var20)) {
            var7 = false;
        }
        var21[EffectId.field_7467].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_7470].mainLogic!(var8);
        var21[EffectId.field_7256].mainLogic!(var8);
        var21[EffectId.field_7469].mainLogic!(var8);
        var21[EffectId.field_7445].mainLogic!(var8);
        var21[EffectId.field_7270].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_8077 = (arg0) => {
        if (arg0.field_7573 >= var8) {
            const var1 = (var8 - arg0.field_7571) / (arg0.field_7573 - arg0.field_7571);
            for (let var2 = 0; var2 < arg0.field_7570.length; var2++) {
                arg0.field_7457[var2] = arg0.field_7570[var2] + var1 * (arg0.field_7572[var2] - arg0.field_7570[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
