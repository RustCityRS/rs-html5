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

// 831 obf: f.emt
export interface EffectState {
    // 831 obf: f.emt._rxj
    method_6647: () => void;

    // 831 obf: f.emt._rxl
    method_6648: () => void;

    // 831 obf: f.emt._yh
    reset: () => void;

    // 831 obf: f.emt._rxn
    method_6649: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: f.emt._rxq
    method_6650: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: f.emt._rxs
    method_6651: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: f.emt._rxt
    method_6652: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: f.emt._rxu
    method_6653: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: f.emt._rxp
    method_6613: () => void;

    // 831 obf: f.emt._dvo
    method_6425: () => Float32Array;

    // 831 obf: f.emt._dvl
    method_6423: () => Float32Array;

    // 831 obf: f.emt._dvm
    method_6424: () => Float32Array;

    // 831 obf: f.emt._rxw
    method_6654: () => Float32Array;

    // 831 obf: f.emt._rxy
    method_6588: (arg0: GLProgram) => void;

    // 831 obf: f.emt._rxz
    method_6655: () => boolean;

    // 831 obf: f.emt._ryb
    method_6656: () => void;

    // 831 obf: f.emt._ryc
    method_6657: () => void;

    // 831 obf: f.emt._nig
    method_6658: () => boolean;

    // 831 obf: f.emt._nie
    method_6659: () => void;

    // 831 obf: f.emt._nic
    method_6660: () => void;

    // 831 obf: f.emt._rye
    enableEffect: (arg0: number) => void;

    // 831 obf: f.emt._ryg
    disableEffect: (arg0: number) => void;

    // 831 obf: f.emt._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 831 obf: f.emt._yd
    method_6540: (arg0: number, arg1: unknown) => void;

    // 831 obf: f.emt._ye
    method_6542: (arg0: number, arg1: unknown) => void;

    // 831 obf: f.emt._yg
    method_6544: (arg0: number) => boolean;

    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8720): SSAOEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8785): FogEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8765): GlobalEnvironmentMapping;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8786): BloomEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8787): ColourCorrectionEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8788): WaterExtinctionEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8789): PickingEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8722): CutoutEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8790): TemporalAntialiasingEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8791): DepthOfFieldEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.field_8734): WobbleEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 831 obf: f.emt._qow
    getEffect(arg0: number): Effect;

    // 831 obf: f.emt._ryi
    method_6661: (
        arg0:
            | typeof EffectId.field_8765
            | typeof EffectId.field_8785
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_8788
            | typeof EffectId.field_8722
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 831 obf: f.emt._ryk
    method_6662: () => unknown[];

    // 831 obf: f.emt._bfc
    mainLogic: () => void;
}

// 831 obf: f.emt.a
// 831 obf: f.emt
export const EffectState = (arg0: {
    // 831 obf: f._bi
    field_8768: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_6552: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_6450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_6450: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 831 obf: f._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_8201: (
        arg0: {
            // 831 obf: f._gej
            field_8860: Float32Array;
            // 831 obf: f._gen
            field_8924: number;
            // 831 obf: f._gem
            field_8921: Float32Array;
            // 831 obf: f._gel
            field_8922: number;
            // 831 obf: f._geo
            field_8923: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_8202: (arg0: {
        // 831 obf: f._gej
        field_8860: Float32Array;
        // 831 obf: f._gen
        field_8924: number;
        // 831 obf: f._gem
        field_8921: Float32Array;
        // 831 obf: f._gel
        field_8922: number;
        // 831 obf: f._geo
        field_8923: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_8768;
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
        field_8860: var11,
        field_8922: -1,
        field_8921: var11,
        field_8924: -1,
        field_8923: var11
    };
    const var17 = {
        field_8860: var12,
        field_8922: -1,
        field_8921: var12,
        field_8924: -1,
        field_8923: var12
    };
    const var18 = {
        field_8860: var13,
        field_8922: -1,
        field_8921: var13,
        field_8924: -1,
        field_8923: var13
    };
    const var19 = {
        field_8860: var14,
        field_8922: -1,
        field_8921: var14,
        field_8924: -1,
        field_8923: var14
    };
    const var20 = {
        field_8860: var15,
        field_8922: -1,
        field_8921: var15,
        field_8924: -1,
        field_8923: var15
    };
    const var21 = new Array<
        Effect & {
            // 831 obf: f._cjs
            method_6548: () => void;

            // 831 obf: f.bind
            bind?: (
                arg0: GLProgram & {
                    // 831 obf: f._nke
                    method_6500: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 831 obf: f._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_8768 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_8768;
        var21[EffectId.field_8790] = new TemporalAntialiasingEffect({ field_8768: var4 });
        var21[EffectId.field_8765] = new GlobalEnvironmentMapping({ field_8768: var4 });
        var21[EffectId.field_8785] = new FogEffect({ field_8768: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_8768: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_8768: var4
        });
        var21[EffectId.field_8720] = new SSAOEffect({
            field_8768: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_8768: var4,
            field_8931: var3
        });
        var21[EffectId.field_8786] = new BloomEffect({
            field_8768: var4
        });
        var21[EffectId.field_8791] = new DepthOfFieldEffect({ field_8768: var4 });
        var21[EffectId.field_8734] = new WobbleEffect({
            field_8768: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_8768: var4
        });
        var21[EffectId.field_8787] = new ColourCorrectionEffect({
            field_8768: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_8768: var4
        });
        var21[EffectId.field_8788] = new WaterExtinctionEffect({ field_8768: var4 });
        var21[EffectId.field_8789] = new PickingEffect({ field_8768: var4 });
        var21[EffectId.field_8722] = new CutoutEffect({
            field_8768: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_8768: var4 });
    } else {
        throw new Error('2894 ');
    }

    // 831 obf: f.emt._rxj
    var3.method_6647 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_8860[0], var16.field_8860[1], var16.field_8860[2], var16.field_8860[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_6548();
        }
    };

    // 831 obf: f.emt._rxl
    var3.method_6648 = (): void => {
        var5 = false;
    };

    // 831 obf: f.emt._yh
    var3.reset = (): void => {
        var3.method_6649(var11, 0);
        var3.method_6650(var12, 0);
        var3.method_6651(var13, 0);
        var3.method_6652(var14, 0);
        var3.method_6653(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 831 obf: f.emt._rxn
    var3.method_6649 = (arg0: Float32Array, arg1: number): void => {
        method_8201(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_8860[0], var16.field_8860[1], var16.field_8860[2], var16.field_8860[3]);
        }
    };

    // 831 obf: f.emt._rxp
    var3.method_6613 = (): void => {
        var4.gl.clearColor(var16.field_8860[0], var16.field_8860[1], var16.field_8860[2], var16.field_8860[3]);
    };

    // 831 obf: f.emt._rxq
    var3.method_6650 = (arg0: Float32Array, arg1: number): void => {
        method_8201(var17, new Float32Array(arg0), arg1);
    };

    // 831 obf: f.emt._dvo
    var3.method_6425 = () => {
        return var17.field_8860;
    };

    // 831 obf: f.emt._rxs
    var3.method_6651 = (arg0: Float32Array, arg1: number): void => {
        method_8201(var18, new Float32Array(arg0), arg1);
    };

    // 831 obf: f.emt._dvl
    var3.method_6423 = () => {
        return var18.field_8860;
    };

    // 831 obf: f.emt._rxt
    var3.method_6652 = (arg0: Float32Array, arg1: number): void => {
        method_8201(var19, new Float32Array(arg0), arg1);
    };

    // 831 obf: f.emt._dvm
    var3.method_6424 = () => {
        return var19.field_8860;
    };

    // 831 obf: f.emt._rxu
    var3.method_6653 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_8201(var20, new Float32Array(arg0), arg1);
    };

    // 831 obf: f.emt._rxw
    var3.method_6654 = () => {
        return var20.field_8860;
    };
    method_8201 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_8860 = arg1;
            var7 = false;
            arg0.field_8924 = 0;
        } else {
            arg0.field_8921 = new Float32Array(arg0.field_8860);
            arg0.field_8922 = var8;
            arg0.field_8923 = arg1;
            arg0.field_8924 = var8 + arg2;
        }
    };

    // 831 obf: f.emt._rxy
    Object.defineProperty(var3, 'method_6588', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_6500(ShaderElement.field_8615.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8615, var17.field_8860);
            }
            if (arg0.method_6500(ShaderElement.field_8617.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8617, var18.field_8860);
            }
            if (arg0.method_6500(ShaderElement.field_8618.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8618, var19.field_8860);
            }
            arg0.setUniform(ShaderElement.field_8616, var20.field_8860);
        }
    });

    // 831 obf: f.emt._rxz
    var3.method_6655 = (): boolean => {
        return var9;
    };

    // 831 obf: f.emt._ryb
    var3.method_6656 = (): void => {
        var9 = true;
    };

    // 831 obf: f.emt._ryc
    var3.method_6657 = (): void => {
        var9 = false;
    };

    // 831 obf: f.emt._nig
    var3.method_6658 = (): boolean => {
        return var10;
    };

    // 831 obf: f.emt._nie
    var3.method_6659 = (): void => {
        var10 = true;
    };

    // 831 obf: f.emt._nic
    var3.method_6660 = (): void => {
        var10 = false;
    };

    // 831 obf: f.emt._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 831 obf: f.emt._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 831 obf: f.emt._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 831 obf: f.emt._yd
    var3.method_6540 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6540(arg1);
    };

    // 831 obf: f.emt._ye
    var3.method_6542 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6542(arg1);
    };

    // 831 obf: f.emt._yg
    var3.method_6544 = (arg0: number) => {
        return var21[arg0].method_6544();
    };

    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8720): SSAOEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8785): FogEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8765): GlobalEnvironmentMapping;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8786): BloomEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8787): ColourCorrectionEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8788): WaterExtinctionEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8789): PickingEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8722): CutoutEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8790): TemporalAntialiasingEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8791): DepthOfFieldEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.field_8734): WobbleEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: number): Effect;
    // 831 obf: f.emt._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 831 obf: f.emt._ryi
    Object.defineProperty(var3, 'method_6661', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_8765
                | typeof EffectId.field_8785
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_8788
                | typeof EffectId.field_8722
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 831 obf: f._nke
                method_6500: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 831 obf: f.emt._ryk
    var3.method_6662 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_8790].isEnabled() && !var21[EffectId.field_8790].method_6538()) {
            var1.push(var21[EffectId.field_8790]);
        }
        if (var21[EffectId.field_8722].isEnabled() && !var21[EffectId.field_8722].method_6538()) {
            var1.push(var21[EffectId.field_8722]);
        }
        if (var21[EffectId.field_8720].isEnabled() && !var21[EffectId.field_8720].method_6538()) {
            var1.push(var21[EffectId.field_8720]);
        }
        if (var21[EffectId.field_8786].isEnabled() && !var21[EffectId.field_8786].method_6538()) {
            var1.push(var21[EffectId.field_8786]);
        }
        if (var21[EffectId.field_8791].isEnabled() && !var21[EffectId.field_8791].method_6538()) {
            var1.push(var21[EffectId.field_8791]);
        }
        if (var21[EffectId.field_8734].isEnabled() && !var21[EffectId.field_8734].method_6538()) {
            var1.push(var21[EffectId.field_8734]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_6538()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_8787].isEnabled() && !var21[EffectId.field_8787].method_6538()) {
            var1.push(var21[EffectId.field_8787]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_6538()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 831 obf: f.emt._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_8202(var16);
        if (method_8202(var17)) {
            var7 = false;
        }
        if (method_8202(var18)) {
            var7 = false;
        }
        if (method_8202(var19)) {
            var7 = false;
        }
        if (method_8202(var20)) {
            var7 = false;
        }
        var21[EffectId.field_8785].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_8787].mainLogic!(var8);
        var21[EffectId.field_8720].mainLogic!(var8);
        var21[EffectId.field_8786].mainLogic!(var8);
        var21[EffectId.field_8791].mainLogic!(var8);
        var21[EffectId.field_8734].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_8202 = (arg0) => {
        if (arg0.field_8924 >= var8) {
            const var1 = (var8 - arg0.field_8922) / (arg0.field_8924 - arg0.field_8922);
            for (let var2 = 0; var2 < arg0.field_8921.length; var2++) {
                arg0.field_8860[var2] = arg0.field_8921[var2] + var1 * (arg0.field_8923[var2] - arg0.field_8921[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
