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

// 854 obf: f.dkj
export interface EffectState {
    // 854 obf: f.dkj._rxj
    method_5665: () => void;

    // 854 obf: f.dkj._rxl
    method_5666: () => void;

    // 854 obf: f.dkj._yh
    reset: () => void;

    // 854 obf: f.dkj._rxn
    method_5667: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: f.dkj._rxq
    method_5668: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: f.dkj._rxs
    method_5669: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: f.dkj._rxt
    method_5670: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: f.dkj._rxu
    method_5671: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: f.dkj._rxp
    method_5649: () => void;

    // 854 obf: f.dkj._dvo
    method_5672: () => Float32Array;

    // 854 obf: f.dkj._dvl
    method_5673: () => Float32Array;

    // 854 obf: f.dkj._dvm
    method_5674: () => Float32Array;

    // 854 obf: f.dkj._rxw
    method_5675: () => Float32Array;

    // 854 obf: f.dkj._rxy
    method_5626: (arg0: GLProgram) => void;

    // 854 obf: f.dkj._rxz
    method_5676: () => boolean;

    // 854 obf: f.dkj._ryb
    method_5677: () => void;

    // 854 obf: f.dkj._ryc
    method_5678: () => void;

    // 854 obf: f.dkj._nig
    method_5679: () => boolean;

    // 854 obf: f.dkj._nie
    method_5680: () => void;

    // 854 obf: f.dkj._nic
    method_5681: () => void;

    // 854 obf: f.dkj._rye
    enableEffect: (arg0: number) => void;

    // 854 obf: f.dkj._ryg
    disableEffect: (arg0: number) => void;

    // 854 obf: f.dkj._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 854 obf: f.dkj._yd
    method_5505: (arg0: number, arg1: unknown) => void;

    // 854 obf: f.dkj._ye
    method_5507: (arg0: number, arg1: unknown) => void;

    // 854 obf: f.dkj._yg
    method_5509: (arg0: number) => boolean;

    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId._internal_nv): SSAOEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7400): FogEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7401): GlobalEnvironmentMapping;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7402): BloomEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7403): ColourCorrectionEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7404): WaterExtinctionEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7405): PickingEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7192): CutoutEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7372): TemporalAntialiasingEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7377): DepthOfFieldEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.field_7204): WobbleEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 854 obf: f.dkj._qow
    getEffect(arg0: number): Effect;

    // 854 obf: f.dkj._ryi
    method_5682: (
        arg0:
            | typeof EffectId.field_7401
            | typeof EffectId.field_7400
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_7404
            | typeof EffectId.field_7192
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 854 obf: f.dkj._ryk
    method_5683: () => unknown[];

    // 854 obf: f.dkj._bfc
    mainLogic: () => void;
}

// 854 obf: f.dkj.a
// 854 obf: f.dkj
export const EffectState = (arg0: {
    // 854 obf: f._bi
    field_7384: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_5516: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_5515: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_5515: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 854 obf: f._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_8090: (
        arg0: {
            // 854 obf: f._gej
            field_7389: Float32Array;
            // 854 obf: f._gen
            field_7505: number;
            // 854 obf: f._gem
            field_7502: Float32Array;
            // 854 obf: f._gel
            field_7503: number;
            // 854 obf: f._geo
            field_7504: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_8091: (arg0: {
        // 854 obf: f._gej
        field_7389: Float32Array;
        // 854 obf: f._gen
        field_7505: number;
        // 854 obf: f._gem
        field_7502: Float32Array;
        // 854 obf: f._gel
        field_7503: number;
        // 854 obf: f._geo
        field_7504: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_7384;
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
        field_7389: var11,
        field_7503: -1,
        field_7502: var11,
        field_7505: -1,
        field_7504: var11
    };
    const var17 = {
        field_7389: var12,
        field_7503: -1,
        field_7502: var12,
        field_7505: -1,
        field_7504: var12
    };
    const var18 = {
        field_7389: var13,
        field_7503: -1,
        field_7502: var13,
        field_7505: -1,
        field_7504: var13
    };
    const var19 = {
        field_7389: var14,
        field_7503: -1,
        field_7502: var14,
        field_7505: -1,
        field_7504: var14
    };
    const var20 = {
        field_7389: var15,
        field_7503: -1,
        field_7502: var15,
        field_7505: -1,
        field_7504: var15
    };
    const var21 = new Array<
        Effect & {
            // 854 obf: f._cjs
            method_5524: () => void;

            // 854 obf: f.bind
            bind?: (
                arg0: GLProgram & {
                    // 854 obf: f._nke
                    method_5488: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 854 obf: f._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_7384 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_7384;
        var21[EffectId.field_7372] = new TemporalAntialiasingEffect({ field_7384: var4 });
        var21[EffectId.field_7401] = new GlobalEnvironmentMapping({ field_7384: var4 });
        var21[EffectId.field_7400] = new FogEffect({ field_7384: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_7384: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_7384: var4
        });
        var21[EffectId._internal_nv] = new SSAOEffect({
            field_7384: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_7384: var4,
            field_7516: var3
        });
        var21[EffectId.field_7402] = new BloomEffect({
            field_7384: var4
        });
        var21[EffectId.field_7377] = new DepthOfFieldEffect({ field_7384: var4 });
        var21[EffectId.field_7204] = new WobbleEffect({
            field_7384: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_7384: var4
        });
        var21[EffectId.field_7403] = new ColourCorrectionEffect({
            field_7384: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_7384: var4
        });
        var21[EffectId.field_7404] = new WaterExtinctionEffect({ field_7384: var4 });
        var21[EffectId.field_7405] = new PickingEffect({ field_7384: var4 });
        var21[EffectId.field_7192] = new CutoutEffect({
            field_7384: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_7384: var4 });
    } else {
        throw new Error('2170 ');
    }

    // 854 obf: f.dkj._rxj
    var3.method_5665 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_7389[0], var16.field_7389[1], var16.field_7389[2], var16.field_7389[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_5524();
        }
    };

    // 854 obf: f.dkj._rxl
    var3.method_5666 = (): void => {
        var5 = false;
    };

    // 854 obf: f.dkj._yh
    var3.reset = (): void => {
        var3.method_5667(var11, 0);
        var3.method_5668(var12, 0);
        var3.method_5669(var13, 0);
        var3.method_5670(var14, 0);
        var3.method_5671(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 854 obf: f.dkj._rxn
    var3.method_5667 = (arg0: Float32Array, arg1: number): void => {
        method_8090(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_7389[0], var16.field_7389[1], var16.field_7389[2], var16.field_7389[3]);
        }
    };

    // 854 obf: f.dkj._rxp
    var3.method_5649 = (): void => {
        var4.gl.clearColor(var16.field_7389[0], var16.field_7389[1], var16.field_7389[2], var16.field_7389[3]);
    };

    // 854 obf: f.dkj._rxq
    var3.method_5668 = (arg0: Float32Array, arg1: number): void => {
        method_8090(var17, new Float32Array(arg0), arg1);
    };

    // 854 obf: f.dkj._dvo
    var3.method_5672 = () => {
        return var17.field_7389;
    };

    // 854 obf: f.dkj._rxs
    var3.method_5669 = (arg0: Float32Array, arg1: number): void => {
        method_8090(var18, new Float32Array(arg0), arg1);
    };

    // 854 obf: f.dkj._dvl
    var3.method_5673 = () => {
        return var18.field_7389;
    };

    // 854 obf: f.dkj._rxt
    var3.method_5670 = (arg0: Float32Array, arg1: number): void => {
        method_8090(var19, new Float32Array(arg0), arg1);
    };

    // 854 obf: f.dkj._dvm
    var3.method_5674 = () => {
        return var19.field_7389;
    };

    // 854 obf: f.dkj._rxu
    var3.method_5671 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_8090(var20, new Float32Array(arg0), arg1);
    };

    // 854 obf: f.dkj._rxw
    var3.method_5675 = () => {
        return var20.field_7389;
    };
    method_8090 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_7389 = arg1;
            var7 = false;
            arg0.field_7505 = 0;
        } else {
            arg0.field_7502 = new Float32Array(arg0.field_7389);
            arg0.field_7503 = var8;
            arg0.field_7504 = arg1;
            arg0.field_7505 = var8 + arg2;
        }
    };

    // 854 obf: f.dkj._rxy
    Object.defineProperty(var3, 'method_5626', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_5488(ShaderElement.field_7220.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7220, var17.field_7389);
            }
            if (arg0.method_5488(ShaderElement.field_7222.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7222, var18.field_7389);
            }
            if (arg0.method_5488(ShaderElement.field_7223.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_7223, var19.field_7389);
            }
            arg0.setUniform(ShaderElement.field_7221, var20.field_7389);
        }
    });

    // 854 obf: f.dkj._rxz
    var3.method_5676 = (): boolean => {
        return var9;
    };

    // 854 obf: f.dkj._ryb
    var3.method_5677 = (): void => {
        var9 = true;
    };

    // 854 obf: f.dkj._ryc
    var3.method_5678 = (): void => {
        var9 = false;
    };

    // 854 obf: f.dkj._nig
    var3.method_5679 = (): boolean => {
        return var10;
    };

    // 854 obf: f.dkj._nie
    var3.method_5680 = (): void => {
        var10 = true;
    };

    // 854 obf: f.dkj._nic
    var3.method_5681 = (): void => {
        var10 = false;
    };

    // 854 obf: f.dkj._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 854 obf: f.dkj._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 854 obf: f.dkj._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 854 obf: f.dkj._yd
    var3.method_5505 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5505(arg1);
    };

    // 854 obf: f.dkj._ye
    var3.method_5507 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5507(arg1);
    };

    // 854 obf: f.dkj._yg
    var3.method_5509 = (arg0: number) => {
        return var21[arg0].method_5509();
    };

    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId._internal_nv): SSAOEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7400): FogEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7401): GlobalEnvironmentMapping;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7402): BloomEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7403): ColourCorrectionEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7404): WaterExtinctionEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7405): PickingEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7192): CutoutEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7372): TemporalAntialiasingEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7377): DepthOfFieldEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7204): WobbleEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: number): Effect;
    // 854 obf: f.dkj._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 854 obf: f.dkj._ryi
    Object.defineProperty(var3, 'method_5682', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_7401
                | typeof EffectId.field_7400
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_7404
                | typeof EffectId.field_7192
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 854 obf: f._nke
                method_5488: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 854 obf: f.dkj._ryk
    var3.method_5683 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_7372].isEnabled() && !var21[EffectId.field_7372].method_5503()) {
            var1.push(var21[EffectId.field_7372]);
        }
        if (var21[EffectId.field_7192].isEnabled() && !var21[EffectId.field_7192].method_5503()) {
            var1.push(var21[EffectId.field_7192]);
        }
        if (var21[EffectId._internal_nv].isEnabled() && !var21[EffectId._internal_nv].method_5503()) {
            var1.push(var21[EffectId._internal_nv]);
        }
        if (var21[EffectId.field_7402].isEnabled() && !var21[EffectId.field_7402].method_5503()) {
            var1.push(var21[EffectId.field_7402]);
        }
        if (var21[EffectId.field_7377].isEnabled() && !var21[EffectId.field_7377].method_5503()) {
            var1.push(var21[EffectId.field_7377]);
        }
        if (var21[EffectId.field_7204].isEnabled() && !var21[EffectId.field_7204].method_5503()) {
            var1.push(var21[EffectId.field_7204]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_5503()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_7403].isEnabled() && !var21[EffectId.field_7403].method_5503()) {
            var1.push(var21[EffectId.field_7403]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_5503()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 854 obf: f.dkj._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_8091(var16);
        if (method_8091(var17)) {
            var7 = false;
        }
        if (method_8091(var18)) {
            var7 = false;
        }
        if (method_8091(var19)) {
            var7 = false;
        }
        if (method_8091(var20)) {
            var7 = false;
        }
        var21[EffectId.field_7400].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_7403].mainLogic!(var8);
        var21[EffectId._internal_nv].mainLogic!(var8);
        var21[EffectId.field_7402].mainLogic!(var8);
        var21[EffectId.field_7377].mainLogic!(var8);
        var21[EffectId.field_7204].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_8091 = (arg0) => {
        if (arg0.field_7505 >= var8) {
            const var1 = (var8 - arg0.field_7503) / (arg0.field_7505 - arg0.field_7503);
            for (let var2 = 0; var2 < arg0.field_7502.length; var2++) {
                arg0.field_7389[var2] = arg0.field_7502[var2] + var1 * (arg0.field_7504[var2] - arg0.field_7502[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
