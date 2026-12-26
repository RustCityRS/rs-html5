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

// 854 obf: g.emt
export interface EffectState {
    // 854 obf: g.emt._rxj
    method_6654: () => void;

    // 854 obf: g.emt._rxl
    method_6655: () => void;

    // 854 obf: g.emt._yh
    reset: () => void;

    // 854 obf: g.emt._rxn
    method_6656: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: g.emt._rxq
    method_6657: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: g.emt._rxs
    method_6658: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: g.emt._rxt
    method_6659: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: g.emt._rxu
    method_6660: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: g.emt._rxp
    method_6620: () => void;

    // 854 obf: g.emt._dvo
    method_6432: () => Float32Array;

    // 854 obf: g.emt._dvl
    method_6430: () => Float32Array;

    // 854 obf: g.emt._dvm
    method_6431: () => Float32Array;

    // 854 obf: g.emt._rxw
    method_6661: () => Float32Array;

    // 854 obf: g.emt._rxy
    method_6595: (arg0: GLProgram) => void;

    // 854 obf: g.emt._rxz
    method_6662: () => boolean;

    // 854 obf: g.emt._ryb
    method_6663: () => void;

    // 854 obf: g.emt._ryc
    method_6664: () => void;

    // 854 obf: g.emt._nig
    method_6665: () => boolean;

    // 854 obf: g.emt._nie
    method_6666: () => void;

    // 854 obf: g.emt._nic
    method_6667: () => void;

    // 854 obf: g.emt._rye
    enableEffect: (arg0: number) => void;

    // 854 obf: g.emt._ryg
    disableEffect: (arg0: number) => void;

    // 854 obf: g.emt._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 854 obf: g.emt._yd
    method_6547: (arg0: number, arg1: unknown) => void;

    // 854 obf: g.emt._ye
    method_6549: (arg0: number, arg1: unknown) => void;

    // 854 obf: g.emt._yg
    method_6551: (arg0: number) => boolean;

    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8655): SSAOEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8721): FogEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8699): GlobalEnvironmentMapping;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8722): BloomEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8723): ColourCorrectionEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8724): WaterExtinctionEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8725): PickingEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8657): CutoutEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8726): TemporalAntialiasingEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8727): DepthOfFieldEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.field_8669): WobbleEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 854 obf: g.emt._qow
    getEffect(arg0: number): Effect;

    // 854 obf: g.emt._ryi
    method_6668: (
        arg0:
            | typeof EffectId.field_8699
            | typeof EffectId.field_8721
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_8724
            | typeof EffectId.field_8657
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 854 obf: g.emt._ryk
    method_6669: () => unknown[];

    // 854 obf: g.emt._bfc
    mainLogic: () => void;
}

// 854 obf: g.emt.a
// 854 obf: g.emt
export const EffectState = (arg0: {
    // 854 obf: g._bi
    field_8704: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_6559: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_6457: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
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
        method_6457: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 854 obf: g._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_8215: (
        arg0: {
            // 854 obf: g._gej
            field_8796: Float32Array;
            // 854 obf: g._gen
            field_8860: number;
            // 854 obf: g._gem
            field_8857: Float32Array;
            // 854 obf: g._gel
            field_8858: number;
            // 854 obf: g._geo
            field_8859: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_8216: (arg0: {
        // 854 obf: g._gej
        field_8796: Float32Array;
        // 854 obf: g._gen
        field_8860: number;
        // 854 obf: g._gem
        field_8857: Float32Array;
        // 854 obf: g._gel
        field_8858: number;
        // 854 obf: g._geo
        field_8859: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_8704;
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
        field_8796: var11,
        field_8858: -1,
        field_8857: var11,
        field_8860: -1,
        field_8859: var11
    };
    const var17 = {
        field_8796: var12,
        field_8858: -1,
        field_8857: var12,
        field_8860: -1,
        field_8859: var12
    };
    const var18 = {
        field_8796: var13,
        field_8858: -1,
        field_8857: var13,
        field_8860: -1,
        field_8859: var13
    };
    const var19 = {
        field_8796: var14,
        field_8858: -1,
        field_8857: var14,
        field_8860: -1,
        field_8859: var14
    };
    const var20 = {
        field_8796: var15,
        field_8858: -1,
        field_8857: var15,
        field_8860: -1,
        field_8859: var15
    };
    const var21 = new Array<
        Effect & {
            // 854 obf: g._cjs
            method_6555: () => void;

            // 854 obf: g.bind
            bind?: (
                arg0: GLProgram & {
                    // 854 obf: g._nke
                    method_6507: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 854 obf: g._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_8704 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_8704;
        var21[EffectId.field_8726] = new TemporalAntialiasingEffect({ field_8704: var4 });
        var21[EffectId.field_8699] = new GlobalEnvironmentMapping({ field_8704: var4 });
        var21[EffectId.field_8721] = new FogEffect({ field_8704: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_8704: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_8704: var4
        });
        var21[EffectId.field_8655] = new SSAOEffect({
            field_8704: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_8704: var4,
            field_8867: var3
        });
        var21[EffectId.field_8722] = new BloomEffect({
            field_8704: var4
        });
        var21[EffectId.field_8727] = new DepthOfFieldEffect({ field_8704: var4 });
        var21[EffectId.field_8669] = new WobbleEffect({
            field_8704: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_8704: var4
        });
        var21[EffectId.field_8723] = new ColourCorrectionEffect({
            field_8704: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_8704: var4
        });
        var21[EffectId.field_8724] = new WaterExtinctionEffect({ field_8704: var4 });
        var21[EffectId.field_8725] = new PickingEffect({ field_8704: var4 });
        var21[EffectId.field_8657] = new CutoutEffect({
            field_8704: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_8704: var4 });
    } else {
        throw new Error('2894 ');
    }

    // 854 obf: g.emt._rxj
    var3.method_6654 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_8796[0], var16.field_8796[1], var16.field_8796[2], var16.field_8796[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_6555();
        }
    };

    // 854 obf: g.emt._rxl
    var3.method_6655 = (): void => {
        var5 = false;
    };

    // 854 obf: g.emt._yh
    var3.reset = (): void => {
        var3.method_6656(var11, 0);
        var3.method_6657(var12, 0);
        var3.method_6658(var13, 0);
        var3.method_6659(var14, 0);
        var3.method_6660(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 854 obf: g.emt._rxn
    var3.method_6656 = (arg0: Float32Array, arg1: number): void => {
        method_8215(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_8796[0], var16.field_8796[1], var16.field_8796[2], var16.field_8796[3]);
        }
    };

    // 854 obf: g.emt._rxp
    var3.method_6620 = (): void => {
        var4.gl.clearColor(var16.field_8796[0], var16.field_8796[1], var16.field_8796[2], var16.field_8796[3]);
    };

    // 854 obf: g.emt._rxq
    var3.method_6657 = (arg0: Float32Array, arg1: number): void => {
        method_8215(var17, new Float32Array(arg0), arg1);
    };

    // 854 obf: g.emt._dvo
    var3.method_6432 = () => {
        return var17.field_8796;
    };

    // 854 obf: g.emt._rxs
    var3.method_6658 = (arg0: Float32Array, arg1: number): void => {
        method_8215(var18, new Float32Array(arg0), arg1);
    };

    // 854 obf: g.emt._dvl
    var3.method_6430 = () => {
        return var18.field_8796;
    };

    // 854 obf: g.emt._rxt
    var3.method_6659 = (arg0: Float32Array, arg1: number): void => {
        method_8215(var19, new Float32Array(arg0), arg1);
    };

    // 854 obf: g.emt._dvm
    var3.method_6431 = () => {
        return var19.field_8796;
    };

    // 854 obf: g.emt._rxu
    var3.method_6660 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_8215(var20, new Float32Array(arg0), arg1);
    };

    // 854 obf: g.emt._rxw
    var3.method_6661 = () => {
        return var20.field_8796;
    };
    method_8215 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_8796 = arg1;
            var7 = false;
            arg0.field_8860 = 0;
        } else {
            arg0.field_8857 = new Float32Array(arg0.field_8796);
            arg0.field_8858 = var8;
            arg0.field_8859 = arg1;
            arg0.field_8860 = var8 + arg2;
        }
    };

    // 854 obf: g.emt._rxy
    Object.defineProperty(var3, 'method_6595', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_6507(ShaderElement.field_8551.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8551, var17.field_8796);
            }
            if (arg0.method_6507(ShaderElement.field_8553.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8553, var18.field_8796);
            }
            if (arg0.method_6507(ShaderElement.field_8554.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_8554, var19.field_8796);
            }
            arg0.setUniform(ShaderElement.field_8552, var20.field_8796);
        }
    });

    // 854 obf: g.emt._rxz
    var3.method_6662 = (): boolean => {
        return var9;
    };

    // 854 obf: g.emt._ryb
    var3.method_6663 = (): void => {
        var9 = true;
    };

    // 854 obf: g.emt._ryc
    var3.method_6664 = (): void => {
        var9 = false;
    };

    // 854 obf: g.emt._nig
    var3.method_6665 = (): boolean => {
        return var10;
    };

    // 854 obf: g.emt._nie
    var3.method_6666 = (): void => {
        var10 = true;
    };

    // 854 obf: g.emt._nic
    var3.method_6667 = (): void => {
        var10 = false;
    };

    // 854 obf: g.emt._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 854 obf: g.emt._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 854 obf: g.emt._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 854 obf: g.emt._yd
    var3.method_6547 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6547(arg1);
    };

    // 854 obf: g.emt._ye
    var3.method_6549 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_6549(arg1);
    };

    // 854 obf: g.emt._yg
    var3.method_6551 = (arg0: number) => {
        return var21[arg0].method_6551();
    };

    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8655): SSAOEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8721): FogEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8699): GlobalEnvironmentMapping;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8722): BloomEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8723): ColourCorrectionEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8724): WaterExtinctionEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8725): PickingEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8657): CutoutEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8726): TemporalAntialiasingEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8727): DepthOfFieldEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.field_8669): WobbleEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: number): Effect;
    // 854 obf: g.emt._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 854 obf: g.emt._ryi
    Object.defineProperty(var3, 'method_6668', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_8699
                | typeof EffectId.field_8721
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_8724
                | typeof EffectId.field_8657
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 854 obf: g._nke
                method_6507: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 854 obf: g.emt._ryk
    var3.method_6669 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_8726].isEnabled() && !var21[EffectId.field_8726].method_6545()) {
            var1.push(var21[EffectId.field_8726]);
        }
        if (var21[EffectId.field_8657].isEnabled() && !var21[EffectId.field_8657].method_6545()) {
            var1.push(var21[EffectId.field_8657]);
        }
        if (var21[EffectId.field_8655].isEnabled() && !var21[EffectId.field_8655].method_6545()) {
            var1.push(var21[EffectId.field_8655]);
        }
        if (var21[EffectId.field_8722].isEnabled() && !var21[EffectId.field_8722].method_6545()) {
            var1.push(var21[EffectId.field_8722]);
        }
        if (var21[EffectId.field_8727].isEnabled() && !var21[EffectId.field_8727].method_6545()) {
            var1.push(var21[EffectId.field_8727]);
        }
        if (var21[EffectId.field_8669].isEnabled() && !var21[EffectId.field_8669].method_6545()) {
            var1.push(var21[EffectId.field_8669]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_6545()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_8723].isEnabled() && !var21[EffectId.field_8723].method_6545()) {
            var1.push(var21[EffectId.field_8723]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_6545()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 854 obf: g.emt._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_8216(var16);
        if (method_8216(var17)) {
            var7 = false;
        }
        if (method_8216(var18)) {
            var7 = false;
        }
        if (method_8216(var19)) {
            var7 = false;
        }
        if (method_8216(var20)) {
            var7 = false;
        }
        var21[EffectId.field_8721].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_8723].mainLogic!(var8);
        var21[EffectId.field_8655].mainLogic!(var8);
        var21[EffectId.field_8722].mainLogic!(var8);
        var21[EffectId.field_8727].mainLogic!(var8);
        var21[EffectId.field_8669].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_8216 = (arg0) => {
        if (arg0.field_8860 >= var8) {
            const var1 = (var8 - arg0.field_8858) / (arg0.field_8860 - arg0.field_8858);
            for (let var2 = 0; var2 < arg0.field_8857.length; var2++) {
                arg0.field_8796[var2] = arg0.field_8857[var2] + var1 * (arg0.field_8859[var2] - arg0.field_8857[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
