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

// 780 obf: e.dkj
export interface EffectState {
    // 780 obf: e.dkj._rxj
    method_5413: () => void;

    // 780 obf: e.dkj._rxl
    method_5414: () => void;

    // 780 obf: e.dkj._yh
    reset: () => void;

    // 780 obf: e.dkj._rxn
    method_5415: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: e.dkj._rxq
    method_5416: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: e.dkj._rxs
    method_5417: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: e.dkj._rxt
    method_5418: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: e.dkj._rxu
    method_5419: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: e.dkj._rxp
    method_5397: () => void;

    // 780 obf: e.dkj._dvo
    method_5420: () => Float32Array;

    // 780 obf: e.dkj._dvl
    method_5421: () => Float32Array;

    // 780 obf: e.dkj._dvm
    method_5422: () => Float32Array;

    // 780 obf: e.dkj._rxw
    method_5423: () => Float32Array;

    // 780 obf: e.dkj._rxy
    method_5373: (arg0: GLProgram) => void;

    // 780 obf: e.dkj._rxz
    method_5424: () => boolean;

    // 780 obf: e.dkj._ryb
    method_5425: () => void;

    // 780 obf: e.dkj._ryc
    method_5426: () => void;

    // 780 obf: e.dkj._nig
    method_5427: () => boolean;

    // 780 obf: e.dkj._nie
    method_5428: () => void;

    // 780 obf: e.dkj._nic
    method_5429: () => void;

    // 780 obf: e.dkj._rye
    enableEffect: (arg0: number) => void;

    // 780 obf: e.dkj._ryg
    disableEffect: (arg0: number) => void;

    // 780 obf: e.dkj._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 780 obf: e.dkj._yd
    method_5253: (arg0: number, arg1: unknown) => void;

    // 780 obf: e.dkj._ye
    method_5255: (arg0: number, arg1: unknown) => void;

    // 780 obf: e.dkj._yg
    method_5257: (arg0: number) => boolean;

    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_6847): SSAOEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7056): FogEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7057): GlobalEnvironmentMapping;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7058): BloomEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7059): ColourCorrectionEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7060): WaterExtinctionEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7061): PickingEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_6849): CutoutEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7029): TemporalAntialiasingEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7033): DepthOfFieldEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_6861): WobbleEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 780 obf: e.dkj._qow
    getEffect(arg0: number): Effect;

    // 780 obf: e.dkj._ryi
    method_5430: (
        arg0:
            | typeof EffectId.field_7057
            | typeof EffectId.field_7056
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_7060
            | typeof EffectId.field_6849
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 780 obf: e.dkj._ryk
    method_5431: () => unknown[];

    // 780 obf: e.dkj._bfc
    mainLogic: () => void;
}

// 780 obf: e.dkj.a
// 780 obf: e.dkj
export const EffectState = (arg0: {
    // 780 obf: e._bi
    field_7040: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_5264: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_5263: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_5263: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 780 obf: e._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7787: (
        arg0: {
            // 780 obf: e._gej
            field_7045: Float32Array;
            // 780 obf: e._gen
            field_7163: number;
            // 780 obf: e._gem
            field_7160: Float32Array;
            // 780 obf: e._gel
            field_7161: number;
            // 780 obf: e._geo
            field_7162: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7788: (arg0: {
        // 780 obf: e._gej
        field_7045: Float32Array;
        // 780 obf: e._gen
        field_7163: number;
        // 780 obf: e._gem
        field_7160: Float32Array;
        // 780 obf: e._gel
        field_7161: number;
        // 780 obf: e._geo
        field_7162: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_7040;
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
        field_7045: var11,
        field_7161: -1,
        field_7160: var11,
        field_7163: -1,
        field_7162: var11
    };
    const var17 = {
        field_7045: var12,
        field_7161: -1,
        field_7160: var12,
        field_7163: -1,
        field_7162: var12
    };
    const var18 = {
        field_7045: var13,
        field_7161: -1,
        field_7160: var13,
        field_7163: -1,
        field_7162: var13
    };
    const var19 = {
        field_7045: var14,
        field_7161: -1,
        field_7160: var14,
        field_7163: -1,
        field_7162: var14
    };
    const var20 = {
        field_7045: var15,
        field_7161: -1,
        field_7160: var15,
        field_7163: -1,
        field_7162: var15
    };
    const var21 = new Array<
        Effect & {
            // 780 obf: e._cjs
            method_5272: () => void;

            // 780 obf: e.bind
            bind?: (
                arg0: GLProgram & {
                    // 780 obf: e._nke
                    method_5235: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 780 obf: e._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_7040 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_7040;
        var21[EffectId.field_7029] = new TemporalAntialiasingEffect({ field_7040: var4 });
        var21[EffectId.field_7057] = new GlobalEnvironmentMapping({ field_7040: var4 });
        var21[EffectId.field_7056] = new FogEffect({ field_7040: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_7040: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_7040: var4
        });
        var21[EffectId.field_6847] = new SSAOEffect({
            field_7040: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_7040: var4,
            field_7174: var3
        });
        var21[EffectId.field_7058] = new BloomEffect({
            field_7040: var4
        });
        var21[EffectId.field_7033] = new DepthOfFieldEffect({ field_7040: var4 });
        var21[EffectId.field_6861] = new WobbleEffect({
            field_7040: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_7040: var4
        });
        var21[EffectId.field_7059] = new ColourCorrectionEffect({
            field_7040: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_7040: var4
        });
        var21[EffectId.field_7060] = new WaterExtinctionEffect({ field_7040: var4 });
        var21[EffectId.field_7061] = new PickingEffect({ field_7040: var4 });
        var21[EffectId.field_6849] = new CutoutEffect({
            field_7040: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_7040: var4 });
    } else {
        throw new Error('2170 ');
    }

    // 780 obf: e.dkj._rxj
    var3.method_5413 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_7045[0], var16.field_7045[1], var16.field_7045[2], var16.field_7045[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_5272();
        }
    };

    // 780 obf: e.dkj._rxl
    var3.method_5414 = (): void => {
        var5 = false;
    };

    // 780 obf: e.dkj._yh
    var3.reset = (): void => {
        var3.method_5415(var11, 0);
        var3.method_5416(var12, 0);
        var3.method_5417(var13, 0);
        var3.method_5418(var14, 0);
        var3.method_5419(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 780 obf: e.dkj._rxn
    var3.method_5415 = (arg0: Float32Array, arg1: number): void => {
        method_7787(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_7045[0], var16.field_7045[1], var16.field_7045[2], var16.field_7045[3]);
        }
    };

    // 780 obf: e.dkj._rxp
    var3.method_5397 = (): void => {
        var4.gl.clearColor(var16.field_7045[0], var16.field_7045[1], var16.field_7045[2], var16.field_7045[3]);
    };

    // 780 obf: e.dkj._rxq
    var3.method_5416 = (arg0: Float32Array, arg1: number): void => {
        method_7787(var17, new Float32Array(arg0), arg1);
    };

    // 780 obf: e.dkj._dvo
    var3.method_5420 = () => {
        return var17.field_7045;
    };

    // 780 obf: e.dkj._rxs
    var3.method_5417 = (arg0: Float32Array, arg1: number): void => {
        method_7787(var18, new Float32Array(arg0), arg1);
    };

    // 780 obf: e.dkj._dvl
    var3.method_5421 = () => {
        return var18.field_7045;
    };

    // 780 obf: e.dkj._rxt
    var3.method_5418 = (arg0: Float32Array, arg1: number): void => {
        method_7787(var19, new Float32Array(arg0), arg1);
    };

    // 780 obf: e.dkj._dvm
    var3.method_5422 = () => {
        return var19.field_7045;
    };

    // 780 obf: e.dkj._rxu
    var3.method_5419 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_7787(var20, new Float32Array(arg0), arg1);
    };

    // 780 obf: e.dkj._rxw
    var3.method_5423 = () => {
        return var20.field_7045;
    };
    method_7787 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_7045 = arg1;
            var7 = false;
            arg0.field_7163 = 0;
        } else {
            arg0.field_7160 = new Float32Array(arg0.field_7045);
            arg0.field_7161 = var8;
            arg0.field_7162 = arg1;
            arg0.field_7163 = var8 + arg2;
        }
    };

    // 780 obf: e.dkj._rxy
    Object.defineProperty(var3, 'method_5373', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_5235(ShaderElement.field_6877.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_6877, var17.field_7045);
            }
            if (arg0.method_5235(ShaderElement.field_6879.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_6879, var18.field_7045);
            }
            if (arg0.method_5235(ShaderElement.field_6880.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_6880, var19.field_7045);
            }
            arg0.setUniform(ShaderElement.field_6878, var20.field_7045);
        }
    });

    // 780 obf: e.dkj._rxz
    var3.method_5424 = (): boolean => {
        return var9;
    };

    // 780 obf: e.dkj._ryb
    var3.method_5425 = (): void => {
        var9 = true;
    };

    // 780 obf: e.dkj._ryc
    var3.method_5426 = (): void => {
        var9 = false;
    };

    // 780 obf: e.dkj._nig
    var3.method_5427 = (): boolean => {
        return var10;
    };

    // 780 obf: e.dkj._nie
    var3.method_5428 = (): void => {
        var10 = true;
    };

    // 780 obf: e.dkj._nic
    var3.method_5429 = (): void => {
        var10 = false;
    };

    // 780 obf: e.dkj._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 780 obf: e.dkj._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 780 obf: e.dkj._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 780 obf: e.dkj._yd
    var3.method_5253 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5253(arg1);
    };

    // 780 obf: e.dkj._ye
    var3.method_5255 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5255(arg1);
    };

    // 780 obf: e.dkj._yg
    var3.method_5257 = (arg0: number) => {
        return var21[arg0].method_5257();
    };

    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_6847): SSAOEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7056): FogEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7057): GlobalEnvironmentMapping;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7058): BloomEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7059): ColourCorrectionEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7060): WaterExtinctionEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7061): PickingEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_6849): CutoutEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7029): TemporalAntialiasingEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7033): DepthOfFieldEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_6861): WobbleEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: number): Effect;
    // 780 obf: e.dkj._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 780 obf: e.dkj._ryi
    Object.defineProperty(var3, 'method_5430', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_7057
                | typeof EffectId.field_7056
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_7060
                | typeof EffectId.field_6849
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 780 obf: e._nke
                method_5235: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 780 obf: e.dkj._ryk
    var3.method_5431 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_7029].isEnabled() && !var21[EffectId.field_7029].method_5251()) {
            var1.push(var21[EffectId.field_7029]);
        }
        if (var21[EffectId.field_6849].isEnabled() && !var21[EffectId.field_6849].method_5251()) {
            var1.push(var21[EffectId.field_6849]);
        }
        if (var21[EffectId.field_6847].isEnabled() && !var21[EffectId.field_6847].method_5251()) {
            var1.push(var21[EffectId.field_6847]);
        }
        if (var21[EffectId.field_7058].isEnabled() && !var21[EffectId.field_7058].method_5251()) {
            var1.push(var21[EffectId.field_7058]);
        }
        if (var21[EffectId.field_7033].isEnabled() && !var21[EffectId.field_7033].method_5251()) {
            var1.push(var21[EffectId.field_7033]);
        }
        if (var21[EffectId.field_6861].isEnabled() && !var21[EffectId.field_6861].method_5251()) {
            var1.push(var21[EffectId.field_6861]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_5251()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_7059].isEnabled() && !var21[EffectId.field_7059].method_5251()) {
            var1.push(var21[EffectId.field_7059]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_5251()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 780 obf: e.dkj._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_7788(var16);
        if (method_7788(var17)) {
            var7 = false;
        }
        if (method_7788(var18)) {
            var7 = false;
        }
        if (method_7788(var19)) {
            var7 = false;
        }
        if (method_7788(var20)) {
            var7 = false;
        }
        var21[EffectId.field_7056].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_7059].mainLogic!(var8);
        var21[EffectId.field_6847].mainLogic!(var8);
        var21[EffectId.field_7058].mainLogic!(var8);
        var21[EffectId.field_7033].mainLogic!(var8);
        var21[EffectId.field_6861].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_7788 = (arg0) => {
        if (arg0.field_7163 >= var8) {
            const var1 = (var8 - arg0.field_7161) / (arg0.field_7163 - arg0.field_7161);
            for (let var2 = 0; var2 < arg0.field_7160.length; var2++) {
                arg0.field_7045[var2] = arg0.field_7160[var2] + var1 * (arg0.field_7162[var2] - arg0.field_7160[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
