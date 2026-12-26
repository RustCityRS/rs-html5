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

// 822 obf: g.emt
export interface EffectState {
    // 822 obf: g.emt._rxj
    method_6670: () => void;

    // 822 obf: g.emt._rxl
    method_6671: () => void;

    // 822 obf: g.emt._yh
    reset: () => void;

    // 822 obf: g.emt._rxn
    method_6672: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: g.emt._rxq
    method_6673: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: g.emt._rxs
    method_6674: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: g.emt._rxt
    method_6675: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: g.emt._rxu
    method_6676: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: g.emt._rxp
    method_6636: () => void;

    // 822 obf: g.emt._dvo
    method_6448: () => Float32Array;

    // 822 obf: g.emt._dvl
    method_6446: () => Float32Array;

    // 822 obf: g.emt._dvm
    method_6447: () => Float32Array;

    // 822 obf: g.emt._rxw
    method_6677: () => Float32Array;

    // 822 obf: g.emt._rxy
    method_6611: (arg0: GLProgram) => void;

    // 822 obf: g.emt._rxz
    method_6678: () => boolean;

    // 822 obf: g.emt._ryb
    method_6679: () => void;

    // 822 obf: g.emt._ryc
    method_6680: () => void;

    // 822 obf: g.emt._nig
    method_6681: () => boolean;

    // 822 obf: g.emt._nie
    method_6682: () => void;

    // 822 obf: g.emt._nic
    method_6683: () => void;

    // 822 obf: g.emt._rye
    enableEffect: (arg0: number) => void;

    // 822 obf: g.emt._ryg
    disableEffect: (arg0: number) => void;

    // 822 obf: g.emt._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 822 obf: g.emt._yd
    method_6563: (arg0: number, arg1: unknown) => void;

    // 822 obf: g.emt._ye
    method_6565: (arg0: number, arg1: unknown) => void;

    // 822 obf: g.emt._yg
    method_6567: (arg0: number) => boolean;

    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8675): SSAOEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8742): FogEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8720): GlobalEnvironmentMapping;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8743): BloomEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8744): ColourCorrectionEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8745): WaterExtinctionEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8746): PickingEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8677): CutoutEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8747): TemporalAntialiasingEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8748): DepthOfFieldEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8689): WobbleEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 822 obf: g.emt._qow
    getEffect(arg0: number): Effect;

    // 822 obf: g.emt._ryi
    method_6684: (
        arg0:
            | typeof EffectId.field_8720
            | typeof EffectId.field_8742
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_8745
            | typeof EffectId.field_8677
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 822 obf: g.emt._ryk
    method_6685: () => unknown[];

    // 822 obf: g.emt._bfc
    mainLogic: () => void;
}

// 822 obf: g.emt.a
// 822 obf: g.emt
export const EffectState = (arg0: {
    // 822 obf: g._bi
    field_8725: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_6575: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_6473: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_6473: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 822 obf: g._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_8225: (
        arg0: {
            // 822 obf: g._gej
            field_8817: Float32Array;
            // 822 obf: g._gen
            field_8881: number;
            // 822 obf: g._gem
            field_8878: Float32Array;
            // 822 obf: g._gel
            field_8879: number;
            // 822 obf: g._geo
            field_8880: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_8226: (arg0: {
        // 822 obf: g._gej
        field_8817: Float32Array;
        // 822 obf: g._gen
        field_8881: number;
        // 822 obf: g._gem
        field_8878: Float32Array;
        // 822 obf: g._gel
        field_8879: number;
        // 822 obf: g._geo
        field_8880: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_8725;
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
        field_8817: var11,
        field_8879: -1,
        field_8878: var11,
        field_8881: -1,
        field_8880: var11
    };
    const var17 = {
        field_8817: var12,
        field_8879: -1,
        field_8878: var12,
        field_8881: -1,
        field_8880: var12
    };
    const var18 = {
        field_8817: var13,
        field_8879: -1,
        field_8878: var13,
        field_8881: -1,
        field_8880: var13
    };
    const var19 = {
        field_8817: var14,
        field_8879: -1,
        field_8878: var14,
        field_8881: -1,
        field_8880: var14
    };
    const var20 = {
        field_8817: var15,
        field_8879: -1,
        field_8878: var15,
        field_8881: -1,
        field_8880: var15
    };
    const var21 = new Array<
        Effect & {
            // 822 obf: g._cjs
            method_6571: () => void;

            // 822 obf: g.bind
            bind?: (
                arg0: GLProgram & {
                    // 822 obf: g._nke
                    method_6523: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 822 obf: g._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_8725 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_8725;
        var21[EffectId.field_8747] = new TemporalAntialiasingEffect({ field_8725: var4 });
        var21[EffectId.field_8720] = new GlobalEnvironmentMapping({ field_8725: var4 });
        var21[EffectId.field_8742] = new FogEffect({ field_8725: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_8725: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_8725: var4
        });
        var21[EffectId.field_8675] = new SSAOEffect({
            field_8725: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_8725: var4,
            field_8888: var3
        });
        var21[EffectId.field_8743] = new BloomEffect({
            field_8725: var4
        });
        var21[EffectId.field_8748] = new DepthOfFieldEffect({ field_8725: var4 });
        var21[EffectId.field_8689] = new WobbleEffect({
            field_8725: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_8725: var4
        });
        var21[EffectId.field_8744] = new ColourCorrectionEffect({
            field_8725: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_8725: var4
        });
        var21[EffectId.field_8745] = new WaterExtinctionEffect({ field_8725: var4 });
        var21[EffectId.field_8746] = new PickingEffect({ field_8725: var4 });
        var21[EffectId.field_8677] = new CutoutEffect({
            field_8725: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_8725: var4 });
    } else {
        throw new Error('2894 ');
    }

    // 822 obf: g.emt._rxj
    var3.method_6670 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_8817[0], var16.field_8817[1], var16.field_8817[2], var16.field_8817[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_6571();
        }
    };

    // 822 obf: g.emt._rxl
    var3.method_6671 = (): void => {
        var5 = false;
    };

    // 822 obf: g.emt._yh
    var3.reset = (): void => {
        var3.method_6672(var11, 0);
        var3.method_6673(var12, 0);
        var3.method_6674(var13, 0);
        var3.method_6675(var14, 0);
        var3.method_6676(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 822 obf: g.emt._rxn
    var3.method_6672 = (arg0: Float32Array, arg1: number): void => {
        method_8225(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_8817[0], var16.field_8817[1], var16.field_8817[2], var16.field_8817[3]);
        }
    };

    // 822 obf: g.emt._rxp
    var3.method_6636 = (): void => {
        var4.gl.clearColor(var16.field_8817[0], var16.field_8817[1], var16.field_8817[2], var16.field_8817[3]);
    };

    // 822 obf: g.emt._rxq
    var3.method_6673 = (arg0: Float32Array, arg1: number): void => {
        method_8225(var17, new Float32Array(arg0), arg1);
    };

    // 822 obf: g.emt._dvo
    var3.method_6448 = () => {
        return var17.field_8817;
    };

    // 822 obf: g.emt._rxs
    var3.method_6674 = (arg0: Float32Array, arg1: number): void => {
        method_8225(var18, new Float32Array(arg0), arg1);
    };

    // 822 obf: g.emt._dvl
    var3.method_6446 = () => {
        return var18.field_8817;
    };

    // 822 obf: g.emt._rxt
    var3.method_6675 = (arg0: Float32Array, arg1: number): void => {
        method_8225(var19, new Float32Array(arg0), arg1);
    };

    // 822 obf: g.emt._dvm
    var3.method_6447 = () => {
        return var19.field_8817;
    };

    // 822 obf: g.emt._rxu
    var3.method_6676 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_8225(var20, new Float32Array(arg0), arg1);
    };

    // 822 obf: g.emt._rxw
    var3.method_6677 = () => {
        return var20.field_8817;
    };
    method_8225 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_8817 = arg1;
            var7 = false;
            arg0.field_8881 = 0;
        } else {
            arg0.field_8878 = new Float32Array(arg0.field_8817);
            arg0.field_8879 = var8;
            arg0.field_8880 = arg1;
            arg0.field_8881 = var8 + arg2;
        }
    };

    // 822 obf: g.emt._rxy
    Object.defineProperty(var3, 'method_6611', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_6523(ShaderElement.field_8571.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8571, var17.field_8817);
            }
            if (arg0.method_6523(ShaderElement.field_8573.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8573, var18.field_8817);
            }
            if (arg0.method_6523(ShaderElement.field_8574.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8574, var19.field_8817);
            }
            arg0.setUniform(ShaderElement.field_8572, var20.field_8817);
        }
    });

    // 822 obf: g.emt._rxz
    var3.method_6678 = (): boolean => {
        return var9;
    };

    // 822 obf: g.emt._ryb
    var3.method_6679 = (): void => {
        var9 = true;
    };

    // 822 obf: g.emt._ryc
    var3.method_6680 = (): void => {
        var9 = false;
    };

    // 822 obf: g.emt._nig
    var3.method_6681 = (): boolean => {
        return var10;
    };

    // 822 obf: g.emt._nie
    var3.method_6682 = (): void => {
        var10 = true;
    };

    // 822 obf: g.emt._nic
    var3.method_6683 = (): void => {
        var10 = false;
    };

    // 822 obf: g.emt._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 822 obf: g.emt._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 822 obf: g.emt._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 822 obf: g.emt._yd
    var3.method_6563 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6563(arg1);
    };

    // 822 obf: g.emt._ye
    var3.method_6565 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6565(arg1);
    };

    // 822 obf: g.emt._yg
    var3.method_6567 = (arg0: number) => {
        return var21[arg0].method_6567();
    };

    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8675): SSAOEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8742): FogEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8720): GlobalEnvironmentMapping;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8743): BloomEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8744): ColourCorrectionEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8745): WaterExtinctionEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8746): PickingEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8677): CutoutEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8747): TemporalAntialiasingEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8748): DepthOfFieldEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8689): WobbleEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: number): Effect;
    // 822 obf: g.emt._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 822 obf: g.emt._ryi
    Object.defineProperty(var3, 'method_6684', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_8720
                | typeof EffectId.field_8742
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_8745
                | typeof EffectId.field_8677
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 822 obf: g._nke
                method_6523: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 822 obf: g.emt._ryk
    var3.method_6685 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_8747].isEnabled() && !var21[EffectId.field_8747].method_6561()) {
            var1.push(var21[EffectId.field_8747]);
        }
        if (var21[EffectId.field_8677].isEnabled() && !var21[EffectId.field_8677].method_6561()) {
            var1.push(var21[EffectId.field_8677]);
        }
        if (var21[EffectId.field_8675].isEnabled() && !var21[EffectId.field_8675].method_6561()) {
            var1.push(var21[EffectId.field_8675]);
        }
        if (var21[EffectId.field_8743].isEnabled() && !var21[EffectId.field_8743].method_6561()) {
            var1.push(var21[EffectId.field_8743]);
        }
        if (var21[EffectId.field_8748].isEnabled() && !var21[EffectId.field_8748].method_6561()) {
            var1.push(var21[EffectId.field_8748]);
        }
        if (var21[EffectId.field_8689].isEnabled() && !var21[EffectId.field_8689].method_6561()) {
            var1.push(var21[EffectId.field_8689]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_6561()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_8744].isEnabled() && !var21[EffectId.field_8744].method_6561()) {
            var1.push(var21[EffectId.field_8744]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_6561()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 822 obf: g.emt._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_8226(var16);
        if (method_8226(var17)) {
            var7 = false;
        }
        if (method_8226(var18)) {
            var7 = false;
        }
        if (method_8226(var19)) {
            var7 = false;
        }
        if (method_8226(var20)) {
            var7 = false;
        }
        var21[EffectId.field_8742].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_8744].mainLogic!(var8);
        var21[EffectId.field_8675].mainLogic!(var8);
        var21[EffectId.field_8743].mainLogic!(var8);
        var21[EffectId.field_8748].mainLogic!(var8);
        var21[EffectId.field_8689].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_8226 = (arg0) => {
        if (arg0.field_8881 >= var8) {
            const var1 = (var8 - arg0.field_8879) / (arg0.field_8881 - arg0.field_8879);
            for (let var2 = 0; var2 < arg0.field_8878.length; var2++) {
                arg0.field_8817[var2] = arg0.field_8878[var2] + var1 * (arg0.field_8880[var2] - arg0.field_8878[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
