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

// 783 obf: g.emt
export interface EffectState {
    // 783 obf: g.emt._rxj
    method_6431: () => void;

    // 783 obf: g.emt._rxl
    method_6432: () => void;

    // 783 obf: g.emt._yh
    reset: () => void;

    // 783 obf: g.emt._rxn
    method_6433: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: g.emt._rxq
    method_6434: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: g.emt._rxs
    method_6435: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: g.emt._rxt
    method_6436: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: g.emt._rxu
    method_6437: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: g.emt._rxp
    method_6397: () => void;

    // 783 obf: g.emt._dvo
    method_6209: () => Float32Array;

    // 783 obf: g.emt._dvl
    method_6207: () => Float32Array;

    // 783 obf: g.emt._dvm
    method_6208: () => Float32Array;

    // 783 obf: g.emt._rxw
    method_6438: () => Float32Array;

    // 783 obf: g.emt._rxy
    method_6372: (arg0: GLProgram) => void;

    // 783 obf: g.emt._rxz
    method_6439: () => boolean;

    // 783 obf: g.emt._ryb
    method_6440: () => void;

    // 783 obf: g.emt._ryc
    method_6441: () => void;

    // 783 obf: g.emt._nig
    method_6442: () => boolean;

    // 783 obf: g.emt._nie
    method_6443: () => void;

    // 783 obf: g.emt._nic
    method_6444: () => void;

    // 783 obf: g.emt._rye
    enableEffect: (arg0: number) => void;

    // 783 obf: g.emt._ryg
    disableEffect: (arg0: number) => void;

    // 783 obf: g.emt._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 783 obf: g.emt._yd
    method_6324: (arg0: number, arg1: unknown) => void;

    // 783 obf: g.emt._ye
    method_6326: (arg0: number, arg1: unknown) => void;

    // 783 obf: g.emt._yg
    method_6328: (arg0: number) => boolean;

    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8340): SSAOEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8407): FogEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8385): GlobalEnvironmentMapping;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8408): BloomEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8409): ColourCorrectionEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8410): WaterExtinctionEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8411): PickingEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8342): CutoutEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8412): TemporalAntialiasingEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8413): DepthOfFieldEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8354): WobbleEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 783 obf: g.emt._qow
    getEffect(arg0: number): Effect;

    // 783 obf: g.emt._ryi
    method_6445: (
        arg0:
            | typeof EffectId.field_8385
            | typeof EffectId.field_8407
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_8410
            | typeof EffectId.field_8342
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 783 obf: g.emt._ryk
    method_6446: () => unknown[];

    // 783 obf: g.emt._bfc
    mainLogic: () => void;
}

// 783 obf: g.emt.a
// 783 obf: g.emt
export const EffectState = (arg0: {
    // 783 obf: g._bi
    field_8390: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_6336: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_6234: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_6234: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 783 obf: g._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7948: (
        arg0: {
            // 783 obf: g._gej
            field_8482: Float32Array;
            // 783 obf: g._gen
            field_8546: number;
            // 783 obf: g._gem
            field_8543: Float32Array;
            // 783 obf: g._gel
            field_8544: number;
            // 783 obf: g._geo
            field_8545: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7949: (arg0: {
        // 783 obf: g._gej
        field_8482: Float32Array;
        // 783 obf: g._gen
        field_8546: number;
        // 783 obf: g._gem
        field_8543: Float32Array;
        // 783 obf: g._gel
        field_8544: number;
        // 783 obf: g._geo
        field_8545: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_8390;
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
        field_8482: var11,
        field_8544: -1,
        field_8543: var11,
        field_8546: -1,
        field_8545: var11
    };
    const var17 = {
        field_8482: var12,
        field_8544: -1,
        field_8543: var12,
        field_8546: -1,
        field_8545: var12
    };
    const var18 = {
        field_8482: var13,
        field_8544: -1,
        field_8543: var13,
        field_8546: -1,
        field_8545: var13
    };
    const var19 = {
        field_8482: var14,
        field_8544: -1,
        field_8543: var14,
        field_8546: -1,
        field_8545: var14
    };
    const var20 = {
        field_8482: var15,
        field_8544: -1,
        field_8543: var15,
        field_8546: -1,
        field_8545: var15
    };
    const var21 = new Array<
        Effect & {
            // 783 obf: g._cjs
            method_6332: () => void;

            // 783 obf: g.bind
            bind?: (
                arg0: GLProgram & {
                    // 783 obf: g._nke
                    method_6284: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 783 obf: g._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_8390 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_8390;
        var21[EffectId.field_8412] = new TemporalAntialiasingEffect({ field_8390: var4 });
        var21[EffectId.field_8385] = new GlobalEnvironmentMapping({ field_8390: var4 });
        var21[EffectId.field_8407] = new FogEffect({ field_8390: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_8390: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_8390: var4
        });
        var21[EffectId.field_8340] = new SSAOEffect({
            field_8390: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_8390: var4,
            field_8553: var3
        });
        var21[EffectId.field_8408] = new BloomEffect({
            field_8390: var4
        });
        var21[EffectId.field_8413] = new DepthOfFieldEffect({ field_8390: var4 });
        var21[EffectId.field_8354] = new WobbleEffect({
            field_8390: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_8390: var4
        });
        var21[EffectId.field_8409] = new ColourCorrectionEffect({
            field_8390: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_8390: var4
        });
        var21[EffectId.field_8410] = new WaterExtinctionEffect({ field_8390: var4 });
        var21[EffectId.field_8411] = new PickingEffect({ field_8390: var4 });
        var21[EffectId.field_8342] = new CutoutEffect({
            field_8390: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_8390: var4 });
    } else {
        throw new Error('2894 ');
    }

    // 783 obf: g.emt._rxj
    var3.method_6431 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_8482[0], var16.field_8482[1], var16.field_8482[2], var16.field_8482[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_6332();
        }
    };

    // 783 obf: g.emt._rxl
    var3.method_6432 = (): void => {
        var5 = false;
    };

    // 783 obf: g.emt._yh
    var3.reset = (): void => {
        var3.method_6433(var11, 0);
        var3.method_6434(var12, 0);
        var3.method_6435(var13, 0);
        var3.method_6436(var14, 0);
        var3.method_6437(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 783 obf: g.emt._rxn
    var3.method_6433 = (arg0: Float32Array, arg1: number): void => {
        method_7948(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_8482[0], var16.field_8482[1], var16.field_8482[2], var16.field_8482[3]);
        }
    };

    // 783 obf: g.emt._rxp
    var3.method_6397 = (): void => {
        var4.gl.clearColor(var16.field_8482[0], var16.field_8482[1], var16.field_8482[2], var16.field_8482[3]);
    };

    // 783 obf: g.emt._rxq
    var3.method_6434 = (arg0: Float32Array, arg1: number): void => {
        method_7948(var17, new Float32Array(arg0), arg1);
    };

    // 783 obf: g.emt._dvo
    var3.method_6209 = () => {
        return var17.field_8482;
    };

    // 783 obf: g.emt._rxs
    var3.method_6435 = (arg0: Float32Array, arg1: number): void => {
        method_7948(var18, new Float32Array(arg0), arg1);
    };

    // 783 obf: g.emt._dvl
    var3.method_6207 = () => {
        return var18.field_8482;
    };

    // 783 obf: g.emt._rxt
    var3.method_6436 = (arg0: Float32Array, arg1: number): void => {
        method_7948(var19, new Float32Array(arg0), arg1);
    };

    // 783 obf: g.emt._dvm
    var3.method_6208 = () => {
        return var19.field_8482;
    };

    // 783 obf: g.emt._rxu
    var3.method_6437 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_7948(var20, new Float32Array(arg0), arg1);
    };

    // 783 obf: g.emt._rxw
    var3.method_6438 = () => {
        return var20.field_8482;
    };
    method_7948 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_8482 = arg1;
            var7 = false;
            arg0.field_8546 = 0;
        } else {
            arg0.field_8543 = new Float32Array(arg0.field_8482);
            arg0.field_8544 = var8;
            arg0.field_8545 = arg1;
            arg0.field_8546 = var8 + arg2;
        }
    };

    // 783 obf: g.emt._rxy
    Object.defineProperty(var3, 'method_6372', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_6284(ShaderElement.field_8235.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8235, var17.field_8482);
            }
            if (arg0.method_6284(ShaderElement.field_8237.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8237, var18.field_8482);
            }
            if (arg0.method_6284(ShaderElement.field_8238.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8238, var19.field_8482);
            }
            arg0.setUniform(ShaderElement.field_8236, var20.field_8482);
        }
    });

    // 783 obf: g.emt._rxz
    var3.method_6439 = (): boolean => {
        return var9;
    };

    // 783 obf: g.emt._ryb
    var3.method_6440 = (): void => {
        var9 = true;
    };

    // 783 obf: g.emt._ryc
    var3.method_6441 = (): void => {
        var9 = false;
    };

    // 783 obf: g.emt._nig
    var3.method_6442 = (): boolean => {
        return var10;
    };

    // 783 obf: g.emt._nie
    var3.method_6443 = (): void => {
        var10 = true;
    };

    // 783 obf: g.emt._nic
    var3.method_6444 = (): void => {
        var10 = false;
    };

    // 783 obf: g.emt._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 783 obf: g.emt._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 783 obf: g.emt._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 783 obf: g.emt._yd
    var3.method_6324 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6324(arg1);
    };

    // 783 obf: g.emt._ye
    var3.method_6326 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6326(arg1);
    };

    // 783 obf: g.emt._yg
    var3.method_6328 = (arg0: number) => {
        return var21[arg0].method_6328();
    };

    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8340): SSAOEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8407): FogEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8385): GlobalEnvironmentMapping;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8408): BloomEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8409): ColourCorrectionEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8410): WaterExtinctionEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8411): PickingEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8342): CutoutEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8412): TemporalAntialiasingEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8413): DepthOfFieldEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8354): WobbleEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: number): Effect;
    // 783 obf: g.emt._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 783 obf: g.emt._ryi
    Object.defineProperty(var3, 'method_6445', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_8385
                | typeof EffectId.field_8407
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_8410
                | typeof EffectId.field_8342
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 783 obf: g._nke
                method_6284: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 783 obf: g.emt._ryk
    var3.method_6446 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_8412].isEnabled() && !var21[EffectId.field_8412].method_6322()) {
            var1.push(var21[EffectId.field_8412]);
        }
        if (var21[EffectId.field_8342].isEnabled() && !var21[EffectId.field_8342].method_6322()) {
            var1.push(var21[EffectId.field_8342]);
        }
        if (var21[EffectId.field_8340].isEnabled() && !var21[EffectId.field_8340].method_6322()) {
            var1.push(var21[EffectId.field_8340]);
        }
        if (var21[EffectId.field_8408].isEnabled() && !var21[EffectId.field_8408].method_6322()) {
            var1.push(var21[EffectId.field_8408]);
        }
        if (var21[EffectId.field_8413].isEnabled() && !var21[EffectId.field_8413].method_6322()) {
            var1.push(var21[EffectId.field_8413]);
        }
        if (var21[EffectId.field_8354].isEnabled() && !var21[EffectId.field_8354].method_6322()) {
            var1.push(var21[EffectId.field_8354]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_6322()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_8409].isEnabled() && !var21[EffectId.field_8409].method_6322()) {
            var1.push(var21[EffectId.field_8409]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_6322()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 783 obf: g.emt._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_7949(var16);
        if (method_7949(var17)) {
            var7 = false;
        }
        if (method_7949(var18)) {
            var7 = false;
        }
        if (method_7949(var19)) {
            var7 = false;
        }
        if (method_7949(var20)) {
            var7 = false;
        }
        var21[EffectId.field_8407].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_8409].mainLogic!(var8);
        var21[EffectId.field_8340].mainLogic!(var8);
        var21[EffectId.field_8408].mainLogic!(var8);
        var21[EffectId.field_8413].mainLogic!(var8);
        var21[EffectId.field_8354].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_7949 = (arg0) => {
        if (arg0.field_8546 >= var8) {
            const var1 = (var8 - arg0.field_8544) / (arg0.field_8546 - arg0.field_8544);
            for (let var2 = 0; var2 < arg0.field_8543.length; var2++) {
                arg0.field_8482[var2] = arg0.field_8543[var2] + var1 * (arg0.field_8545[var2] - arg0.field_8543[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
