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

// 780 obf: g.emt
export interface EffectState {
    // 780 obf: g.emt._rxj
    method_6404: () => void;

    // 780 obf: g.emt._rxl
    method_6405: () => void;

    // 780 obf: g.emt._yh
    reset: () => void;

    // 780 obf: g.emt._rxn
    method_6406: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: g.emt._rxq
    method_6407: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: g.emt._rxs
    method_6408: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: g.emt._rxt
    method_6409: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: g.emt._rxu
    method_6410: (arg0: Float32Array, arg1: number) => void;

    // 780 obf: g.emt._rxp
    method_6370: () => void;

    // 780 obf: g.emt._dvo
    method_6182: () => Float32Array;

    // 780 obf: g.emt._dvl
    method_6180: () => Float32Array;

    // 780 obf: g.emt._dvm
    method_6181: () => Float32Array;

    // 780 obf: g.emt._rxw
    method_6411: () => Float32Array;

    // 780 obf: g.emt._rxy
    method_6345: (arg0: GLProgram) => void;

    // 780 obf: g.emt._rxz
    method_6412: () => boolean;

    // 780 obf: g.emt._ryb
    method_6413: () => void;

    // 780 obf: g.emt._ryc
    method_6414: () => void;

    // 780 obf: g.emt._nig
    method_6415: () => boolean;

    // 780 obf: g.emt._nie
    method_6416: () => void;

    // 780 obf: g.emt._nic
    method_6417: () => void;

    // 780 obf: g.emt._rye
    enableEffect: (arg0: number) => void;

    // 780 obf: g.emt._ryg
    disableEffect: (arg0: number) => void;

    // 780 obf: g.emt._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 780 obf: g.emt._yd
    method_6297: (arg0: number, arg1: unknown) => void;

    // 780 obf: g.emt._ye
    method_6299: (arg0: number, arg1: unknown) => void;

    // 780 obf: g.emt._yg
    method_6301: (arg0: number) => boolean;

    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8312): SSAOEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8379): FogEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8357): GlobalEnvironmentMapping;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8380): BloomEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8381): ColourCorrectionEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8382): WaterExtinctionEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8383): PickingEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8314): CutoutEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8384): TemporalAntialiasingEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8385): DepthOfFieldEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8326): WobbleEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 780 obf: g.emt._qow
    getEffect(arg0: number): Effect;

    // 780 obf: g.emt._ryi
    method_6418: (
        arg0:
            | typeof EffectId.field_8357
            | typeof EffectId.field_8379
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_8382
            | typeof EffectId.field_8314
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 780 obf: g.emt._ryk
    method_6419: () => unknown[];

    // 780 obf: g.emt._bfc
    mainLogic: () => void;
}

// 780 obf: g.emt.a
// 780 obf: g.emt
export const EffectState = (arg0: {
    // 780 obf: g._bi
    field_8362: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_6309: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_6207: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_6207: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 780 obf: g._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7912: (
        arg0: {
            // 780 obf: g._gej
            field_8454: Float32Array;
            // 780 obf: g._gen
            field_8518: number;
            // 780 obf: g._gem
            field_8515: Float32Array;
            // 780 obf: g._gel
            field_8516: number;
            // 780 obf: g._geo
            field_8517: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7913: (arg0: {
        // 780 obf: g._gej
        field_8454: Float32Array;
        // 780 obf: g._gen
        field_8518: number;
        // 780 obf: g._gem
        field_8515: Float32Array;
        // 780 obf: g._gel
        field_8516: number;
        // 780 obf: g._geo
        field_8517: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_8362;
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
        field_8454: var11,
        field_8516: -1,
        field_8515: var11,
        field_8518: -1,
        field_8517: var11
    };
    const var17 = {
        field_8454: var12,
        field_8516: -1,
        field_8515: var12,
        field_8518: -1,
        field_8517: var12
    };
    const var18 = {
        field_8454: var13,
        field_8516: -1,
        field_8515: var13,
        field_8518: -1,
        field_8517: var13
    };
    const var19 = {
        field_8454: var14,
        field_8516: -1,
        field_8515: var14,
        field_8518: -1,
        field_8517: var14
    };
    const var20 = {
        field_8454: var15,
        field_8516: -1,
        field_8515: var15,
        field_8518: -1,
        field_8517: var15
    };
    const var21 = new Array<
        Effect & {
            // 780 obf: g._cjs
            method_6305: () => void;

            // 780 obf: g.bind
            bind?: (
                arg0: GLProgram & {
                    // 780 obf: g._nke
                    method_6257: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 780 obf: g._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_8362 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_8362;
        var21[EffectId.field_8384] = new TemporalAntialiasingEffect({ field_8362: var4 });
        var21[EffectId.field_8357] = new GlobalEnvironmentMapping({ field_8362: var4 });
        var21[EffectId.field_8379] = new FogEffect({ field_8362: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_8362: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_8362: var4
        });
        var21[EffectId.field_8312] = new SSAOEffect({
            field_8362: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_8362: var4,
            field_8525: var3
        });
        var21[EffectId.field_8380] = new BloomEffect({
            field_8362: var4
        });
        var21[EffectId.field_8385] = new DepthOfFieldEffect({ field_8362: var4 });
        var21[EffectId.field_8326] = new WobbleEffect({
            field_8362: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_8362: var4
        });
        var21[EffectId.field_8381] = new ColourCorrectionEffect({
            field_8362: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_8362: var4
        });
        var21[EffectId.field_8382] = new WaterExtinctionEffect({ field_8362: var4 });
        var21[EffectId.field_8383] = new PickingEffect({ field_8362: var4 });
        var21[EffectId.field_8314] = new CutoutEffect({
            field_8362: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_8362: var4 });
    } else {
        throw new Error('2894 ');
    }

    // 780 obf: g.emt._rxj
    var3.method_6404 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_8454[0], var16.field_8454[1], var16.field_8454[2], var16.field_8454[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_6305();
        }
    };

    // 780 obf: g.emt._rxl
    var3.method_6405 = (): void => {
        var5 = false;
    };

    // 780 obf: g.emt._yh
    var3.reset = (): void => {
        var3.method_6406(var11, 0);
        var3.method_6407(var12, 0);
        var3.method_6408(var13, 0);
        var3.method_6409(var14, 0);
        var3.method_6410(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 780 obf: g.emt._rxn
    var3.method_6406 = (arg0: Float32Array, arg1: number): void => {
        method_7912(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_8454[0], var16.field_8454[1], var16.field_8454[2], var16.field_8454[3]);
        }
    };

    // 780 obf: g.emt._rxp
    var3.method_6370 = (): void => {
        var4.gl.clearColor(var16.field_8454[0], var16.field_8454[1], var16.field_8454[2], var16.field_8454[3]);
    };

    // 780 obf: g.emt._rxq
    var3.method_6407 = (arg0: Float32Array, arg1: number): void => {
        method_7912(var17, new Float32Array(arg0), arg1);
    };

    // 780 obf: g.emt._dvo
    var3.method_6182 = () => {
        return var17.field_8454;
    };

    // 780 obf: g.emt._rxs
    var3.method_6408 = (arg0: Float32Array, arg1: number): void => {
        method_7912(var18, new Float32Array(arg0), arg1);
    };

    // 780 obf: g.emt._dvl
    var3.method_6180 = () => {
        return var18.field_8454;
    };

    // 780 obf: g.emt._rxt
    var3.method_6409 = (arg0: Float32Array, arg1: number): void => {
        method_7912(var19, new Float32Array(arg0), arg1);
    };

    // 780 obf: g.emt._dvm
    var3.method_6181 = () => {
        return var19.field_8454;
    };

    // 780 obf: g.emt._rxu
    var3.method_6410 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_7912(var20, new Float32Array(arg0), arg1);
    };

    // 780 obf: g.emt._rxw
    var3.method_6411 = () => {
        return var20.field_8454;
    };
    method_7912 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_8454 = arg1;
            var7 = false;
            arg0.field_8518 = 0;
        } else {
            arg0.field_8515 = new Float32Array(arg0.field_8454);
            arg0.field_8516 = var8;
            arg0.field_8517 = arg1;
            arg0.field_8518 = var8 + arg2;
        }
    };

    // 780 obf: g.emt._rxy
    Object.defineProperty(var3, 'method_6345', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_6257(ShaderElement.field_8207.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8207, var17.field_8454);
            }
            if (arg0.method_6257(ShaderElement.field_8209.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8209, var18.field_8454);
            }
            if (arg0.method_6257(ShaderElement.field_8210.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8210, var19.field_8454);
            }
            arg0.setUniform(ShaderElement.field_8208, var20.field_8454);
        }
    });

    // 780 obf: g.emt._rxz
    var3.method_6412 = (): boolean => {
        return var9;
    };

    // 780 obf: g.emt._ryb
    var3.method_6413 = (): void => {
        var9 = true;
    };

    // 780 obf: g.emt._ryc
    var3.method_6414 = (): void => {
        var9 = false;
    };

    // 780 obf: g.emt._nig
    var3.method_6415 = (): boolean => {
        return var10;
    };

    // 780 obf: g.emt._nie
    var3.method_6416 = (): void => {
        var10 = true;
    };

    // 780 obf: g.emt._nic
    var3.method_6417 = (): void => {
        var10 = false;
    };

    // 780 obf: g.emt._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 780 obf: g.emt._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 780 obf: g.emt._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 780 obf: g.emt._yd
    var3.method_6297 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6297(arg1);
    };

    // 780 obf: g.emt._ye
    var3.method_6299 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6299(arg1);
    };

    // 780 obf: g.emt._yg
    var3.method_6301 = (arg0: number) => {
        return var21[arg0].method_6301();
    };

    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8312): SSAOEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8379): FogEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8357): GlobalEnvironmentMapping;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8380): BloomEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8381): ColourCorrectionEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8382): WaterExtinctionEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8383): PickingEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8314): CutoutEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8384): TemporalAntialiasingEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8385): DepthOfFieldEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8326): WobbleEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: number): Effect;
    // 780 obf: g.emt._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 780 obf: g.emt._ryi
    Object.defineProperty(var3, 'method_6418', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_8357
                | typeof EffectId.field_8379
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_8382
                | typeof EffectId.field_8314
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 780 obf: g._nke
                method_6257: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 780 obf: g.emt._ryk
    var3.method_6419 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_8384].isEnabled() && !var21[EffectId.field_8384].method_6295()) {
            var1.push(var21[EffectId.field_8384]);
        }
        if (var21[EffectId.field_8314].isEnabled() && !var21[EffectId.field_8314].method_6295()) {
            var1.push(var21[EffectId.field_8314]);
        }
        if (var21[EffectId.field_8312].isEnabled() && !var21[EffectId.field_8312].method_6295()) {
            var1.push(var21[EffectId.field_8312]);
        }
        if (var21[EffectId.field_8380].isEnabled() && !var21[EffectId.field_8380].method_6295()) {
            var1.push(var21[EffectId.field_8380]);
        }
        if (var21[EffectId.field_8385].isEnabled() && !var21[EffectId.field_8385].method_6295()) {
            var1.push(var21[EffectId.field_8385]);
        }
        if (var21[EffectId.field_8326].isEnabled() && !var21[EffectId.field_8326].method_6295()) {
            var1.push(var21[EffectId.field_8326]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_6295()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_8381].isEnabled() && !var21[EffectId.field_8381].method_6295()) {
            var1.push(var21[EffectId.field_8381]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_6295()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 780 obf: g.emt._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_7913(var16);
        if (method_7913(var17)) {
            var7 = false;
        }
        if (method_7913(var18)) {
            var7 = false;
        }
        if (method_7913(var19)) {
            var7 = false;
        }
        if (method_7913(var20)) {
            var7 = false;
        }
        var21[EffectId.field_8379].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_8381].mainLogic!(var8);
        var21[EffectId.field_8312].mainLogic!(var8);
        var21[EffectId.field_8380].mainLogic!(var8);
        var21[EffectId.field_8385].mainLogic!(var8);
        var21[EffectId.field_8326].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_7913 = (arg0) => {
        if (arg0.field_8518 >= var8) {
            const var1 = (var8 - arg0.field_8516) / (arg0.field_8518 - arg0.field_8516);
            for (let var2 = 0; var2 < arg0.field_8515.length; var2++) {
                arg0.field_8454[var2] = arg0.field_8515[var2] + var1 * (arg0.field_8517[var2] - arg0.field_8515[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
