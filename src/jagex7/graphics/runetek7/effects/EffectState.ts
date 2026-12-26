import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../RT7Core';
import type { Effect } from './Effect';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { vec3 } from '../../../glMatrix/vec3';
import { class_40 } from '../../../unidentified/class_40';
import { BloomEffect } from '../../postprocess/effects/BloomEffect';
import { ColourCorrectionEffect } from '../../postprocess/effects/ColourCorrectionEffect';
import { DepthOfFieldEffect } from '../../postprocess/effects/DepthOfFieldEffect';
import { FXAAEffect } from '../../postprocess/effects/FXAAEffect';
import { LevelsEffect } from '../../postprocess/effects/LevelsEffect';
import { TemporalAntialiasingEffect } from '../../postprocess/effects/TemporalAntialiasingEffect';
import { WobbleEffect } from '../../postprocess/effects/WobbleEffect';
import { ShaderElement } from '../materials/shaders/ShaderElement';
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

// 831 obf: bootstrap.yt
export interface EffectState {
    // 831 obf: bootstrap.yt._xfz
    method_583: () => void;

    // 831 obf: bootstrap.yt._xga
    method_584: () => void;

    // 831 obf: bootstrap.yt._bfn
    method_154: () => void;

    // 831 obf: bootstrap.yt._xgc
    method_585: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: bootstrap.yt._xgf
    method_586: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: bootstrap.yt._xgg
    method_587: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: bootstrap.yt._xgh
    method_588: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: bootstrap.yt._xgj
    method_589: (arg0: Float32Array, arg1: number) => void;

    // 831 obf: bootstrap.yt._xgd
    method_545: () => void;

    // 831 obf: bootstrap.yt._dft
    method_590: () => Float32Array;

    // 831 obf: bootstrap.yt._dfq
    method_591: () => Float32Array;

    // 831 obf: bootstrap.yt._dfr
    method_592: () => Float32Array;

    // 831 obf: bootstrap.yt._xgl
    method_593: () => Float32Array;

    // 831 obf: bootstrap.yt._xgm
    method_566: (arg0: GLProgram) => void;

    // 831 obf: bootstrap.yt._xgn
    method_594: () => boolean;

    // 831 obf: bootstrap.yt._xgp
    method_595: () => void;

    // 831 obf: bootstrap.yt._xgq
    method_596: () => void;

    // 831 obf: bootstrap.yt._iat
    method_597: () => boolean;

    // 831 obf: bootstrap.yt._iar
    method_598: () => void;

    // 831 obf: bootstrap.yt._iaq
    method_599: () => void;

    // 831 obf: bootstrap.yt._xgs
    method_600: (arg0: number) => void;

    // 831 obf: bootstrap.yt._xgu
    method_601: (arg0: number) => void;

    // 831 obf: bootstrap.yt._xgv
    method_602: (arg0: number) => boolean;

    // 831 obf: bootstrap.yt._msn
    method_352: (arg0: number, arg1: unknown) => void;

    // 831 obf: bootstrap.yt._msp
    method_354: (arg0: number, arg1: unknown) => void;

    // 831 obf: bootstrap.yt._msq
    method_356: (arg0: number) => boolean;

    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_643): PointLightEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_644): SSAOEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_645): SunLightShadows;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_646): FogEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_647): GlobalEnvironmentMapping;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_648): BloomEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_649): LevelsEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_650): ColourCorrectionEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_651): SkyboxEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_652): WaterExtinctionEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_653): class_40;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_654): CutoutEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_655): TemporalAntialiasingEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_656): DepthOfFieldEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_657): WobbleEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: typeof EffectId.field_658): LightScatteringEffect;
    // 831 obf: bootstrap.yt._kte
    method_144(arg0: number): Effect;

    // 831 obf: bootstrap.yt._xgw
    method_603: (
        arg0:
            | typeof EffectId.field_647
            | typeof EffectId.field_646
            | typeof EffectId.field_643
            | typeof EffectId.field_652
            | typeof EffectId.field_654
            | typeof EffectId.field_658,
        arg1: unknown
    ) => void;

    // 831 obf: bootstrap.yt._xgy
    method_604: () => unknown[];

    // 831 obf: bootstrap.yt._sg
    method_434: () => void;
}

// 831 obf: bootstrap.yt.a
// 831 obf: bootstrap.yt
export const EffectState = (arg0: {
    // 831 obf: bootstrap._bh
    field_936: typeof RT7Core & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
        gl: WebGLRenderingContext;
    } & {
        method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        gl: {
            field_930: unknown;
            clearColor: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            clear: (arg0: unknown) => void;
            COLOR_BUFFER_BIT: unknown;
            depthFunc: (arg0: unknown) => void;
            LEQUAL: unknown;
            LESS: unknown;
            TEXTURE_2D: unknown;
            uniform1i: (arg0: unknown, arg1: unknown) => void;
            uniform1f: (arg0: unknown, arg1: number) => void;
            uniform2f: (arg0: unknown, arg1: number, arg2: number) => void;
            uniformMatrix4fv: (arg0: unknown, arg1: boolean, arg2: null) => void;
            vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
            FLOAT: unknown;
            drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
            TRIANGLES: unknown;
            UNSIGNED_SHORT: unknown;
        };
        viewportWidth: number;
        viewportHeight: number;
        bindOnscreenFramebuffer: (arg0: { method_451: () => unknown; method_417: () => void; method_418: () => void } | null) => void;
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_478: () => void;
        method_479: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_484: () => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setBlendState: (arg0: boolean) => void;
    } & {
        method_519: () => void;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_521: () => unknown;
        bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
    } & {
        method_564: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        method_565: () => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                method_418: () => void;
                getWidth: () => unknown;
                getHeight: () => unknown;
                method_417: () => void;
                method_451: () => unknown;
            } | null
        ) => void;
        method_452: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
    } & {
        method_450: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 831 obf: bootstrap._bi
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7595: (
        arg0: {
            // 831 obf: bootstrap._epk
            field_1014: Float32Array;
            // 831 obf: bootstrap._epp
            field_1101: number;
            // 831 obf: bootstrap._epo
            field_1098: Float32Array;
            // 831 obf: bootstrap._epm
            field_1099: number;
            // 831 obf: bootstrap._epq
            field_1100: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7596: (arg0: {
        // 831 obf: bootstrap._epk
        field_1014: Float32Array;
        // 831 obf: bootstrap._epp
        field_1101: number;
        // 831 obf: bootstrap._epo
        field_1098: Float32Array;
        // 831 obf: bootstrap._epm
        field_1099: number;
        // 831 obf: bootstrap._epq
        field_1100: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_936;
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
        field_1014: var11,
        field_1099: -1,
        field_1098: var11,
        field_1101: -1,
        field_1100: var11
    };
    const var17 = {
        field_1014: var12,
        field_1099: -1,
        field_1098: var12,
        field_1101: -1,
        field_1100: var12
    };
    const var18 = {
        field_1014: var13,
        field_1099: -1,
        field_1098: var13,
        field_1101: -1,
        field_1100: var13
    };
    const var19 = {
        field_1014: var14,
        field_1099: -1,
        field_1098: var14,
        field_1101: -1,
        field_1100: var14
    };
    const var20 = {
        field_1014: var15,
        field_1099: -1,
        field_1098: var15,
        field_1101: -1,
        field_1100: var15
    };
    const var21 = new Array<
        Effect & {
            // 831 obf: bootstrap._cze
            method_363: () => void;

            // 831 obf: bootstrap.bind
            bind?: (
                arg0: GLProgram & {
                    // 831 obf: bootstrap._uqh
                    method_364: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
                } & {
                    // 831 obf: bootstrap._upo
                    method_410: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 831 obf: bootstrap._sg
            method_434?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_936 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_936;
        var21[EffectId.field_655] = new TemporalAntialiasingEffect({ field_936: var4 });
        var21[EffectId.field_647] = new GlobalEnvironmentMapping({ field_936: var4 });
        var21[EffectId.field_646] = new FogEffect({ field_936: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_936: var4
        });
        var21[EffectId.field_643] = new PointLightEffect({
            field_936: var4
        });
        var21[EffectId.field_644] = new SSAOEffect({
            field_936: var4
        });
        var21[EffectId.field_645] = new SunLightShadows({
            field_936: var4,
            field_1108: var3
        });
        var21[EffectId.field_648] = new BloomEffect({
            field_936: var4
        });
        var21[EffectId.field_656] = new DepthOfFieldEffect({ field_936: var4 });
        var21[EffectId.field_657] = new WobbleEffect({
            field_936: var4
        });
        var21[EffectId.field_649] = new LevelsEffect({
            field_936: var4
        });
        var21[EffectId.field_650] = new ColourCorrectionEffect({
            field_936: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.field_651] = new SkyboxEffect({
            field_936: var4
        });
        var21[EffectId.field_652] = new WaterExtinctionEffect({ field_936: var4 });
        var21[EffectId.field_653] = new class_40({
            field_936: var4
        });
        var21[EffectId.field_654] = new CutoutEffect({
            field_936: var4
        });
        var21[EffectId.field_658] = new LightScatteringEffect({
            field_936: var4
        });
    } else {
        throw new Error('911 ');
    }

    // 831 obf: bootstrap.yt._xfz
    var3.method_583 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_1014[0], var16.field_1014[1], var16.field_1014[2], var16.field_1014[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_363();
        }
    };

    // 831 obf: bootstrap.yt._xga
    var3.method_584 = (): void => {
        var5 = false;
    };

    // 831 obf: bootstrap.yt._bfn
    var3.method_154 = (): void => {
        var3.method_585(var11, 0);
        var3.method_586(var12, 0);
        var3.method_587(var13, 0);
        var3.method_588(var14, 0);
        var3.method_589(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_154();
        }
    };

    // 831 obf: bootstrap.yt._xgc
    var3.method_585 = (arg0: Float32Array, arg1: number): void => {
        method_7595(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_1014[0], var16.field_1014[1], var16.field_1014[2], var16.field_1014[3]);
        }
    };

    // 831 obf: bootstrap.yt._xgd
    var3.method_545 = (): void => {
        var4.gl.clearColor(var16.field_1014[0], var16.field_1014[1], var16.field_1014[2], var16.field_1014[3]);
    };

    // 831 obf: bootstrap.yt._xgf
    var3.method_586 = (arg0: Float32Array, arg1: number): void => {
        method_7595(var17, new Float32Array(arg0), arg1);
    };

    // 831 obf: bootstrap.yt._dft
    var3.method_590 = () => {
        return var17.field_1014;
    };

    // 831 obf: bootstrap.yt._xgg
    var3.method_587 = (arg0: Float32Array, arg1: number): void => {
        method_7595(var18, new Float32Array(arg0), arg1);
    };

    // 831 obf: bootstrap.yt._dfq
    var3.method_591 = () => {
        return var18.field_1014;
    };

    // 831 obf: bootstrap.yt._xgh
    var3.method_588 = (arg0: Float32Array, arg1: number): void => {
        method_7595(var19, new Float32Array(arg0), arg1);
    };

    // 831 obf: bootstrap.yt._dfr
    var3.method_592 = () => {
        return var19.field_1014;
    };

    // 831 obf: bootstrap.yt._xgj
    var3.method_589 = (arg0: Float32Array, arg1: number): void => {
        (vec3.normalize as ((arg0_2: typeof arg0) => number[]) & typeof vec3.normalize)(arg0);
        method_7595(var20, new Float32Array(arg0), arg1);
    };

    // 831 obf: bootstrap.yt._xgl
    var3.method_593 = () => {
        return var20.field_1014;
    };
    method_7595 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_1014 = arg1;
            var7 = false;
            arg0.field_1101 = 0;
        } else {
            arg0.field_1098 = new Float32Array(arg0.field_1014);
            arg0.field_1099 = var8;
            arg0.field_1100 = arg1;
            arg0.field_1101 = var8 + arg2;
        }
    };

    // 831 obf: bootstrap.yt._xgm
    Object.defineProperty(var3, 'method_566', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_410(ShaderElement.field_715.id) !== undefined) {
                arg0.method_364(ShaderElement.field_715, var17.field_1014);
            }
            if (arg0.method_410(ShaderElement.field_717.id) !== undefined) {
                arg0.method_364(ShaderElement.field_717, var18.field_1014);
            }
            if (arg0.method_410(ShaderElement.field_718.id) !== undefined) {
                arg0.method_364(ShaderElement.field_718, var19.field_1014);
            }
            arg0.method_364(ShaderElement.field_716, var20.field_1014);
        }
    });

    // 831 obf: bootstrap.yt._xgn
    var3.method_594 = (): boolean => {
        return var9;
    };

    // 831 obf: bootstrap.yt._xgp
    var3.method_595 = (): void => {
        var9 = true;
    };

    // 831 obf: bootstrap.yt._xgq
    var3.method_596 = (): void => {
        var9 = false;
    };

    // 831 obf: bootstrap.yt._iat
    var3.method_597 = (): boolean => {
        return var10;
    };

    // 831 obf: bootstrap.yt._iar
    var3.method_598 = (): void => {
        var10 = true;
    };

    // 831 obf: bootstrap.yt._iaq
    var3.method_599 = (): void => {
        var10 = false;
    };

    // 831 obf: bootstrap.yt._xgs
    var3.method_600 = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 831 obf: bootstrap.yt._xgu
    var3.method_601 = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 831 obf: bootstrap.yt._xgv
    var3.method_602 = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 831 obf: bootstrap.yt._msn
    var3.method_352 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_352(arg1);
    };

    // 831 obf: bootstrap.yt._msp
    var3.method_354 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_354(arg1);
    };

    // 831 obf: bootstrap.yt._msq
    var3.method_356 = (arg0: number) => {
        return var21[arg0].method_356();
    };

    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_643): PointLightEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_644): SSAOEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_645): SunLightShadows;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_646): FogEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_647): GlobalEnvironmentMapping;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_648): BloomEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_649): LevelsEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_650): ColourCorrectionEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_651): SkyboxEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_652): WaterExtinctionEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_653): class_40;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_654): CutoutEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_655): TemporalAntialiasingEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_656): DepthOfFieldEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_657): WobbleEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: typeof EffectId.field_658): LightScatteringEffect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: number): Effect;
    // 831 obf: bootstrap.yt._kte
    function method_144(arg0: number) {
        return var21[arg0];
    }
    var3.method_144 = method_144;

    // 831 obf: bootstrap.yt._xgw
    Object.defineProperty(var3, 'method_603', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_647
                | typeof EffectId.field_646
                | typeof EffectId.field_643
                | typeof EffectId.field_652
                | typeof EffectId.field_654
                | typeof EffectId.field_658,
            arg1: GLProgram & {
                // 831 obf: bootstrap._uqh
                method_364: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
            } & {
                // 831 obf: bootstrap._upo
                method_410: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 831 obf: bootstrap.yt._xgy
    var3.method_604 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_655].isEnabled() && !var21[EffectId.field_655].method_350()) {
            var1.push(var21[EffectId.field_655]);
        }
        if (var21[EffectId.field_654].isEnabled() && !var21[EffectId.field_654].method_350()) {
            var1.push(var21[EffectId.field_654]);
        }
        if (var21[EffectId.field_644].isEnabled() && !var21[EffectId.field_644].method_350()) {
            var1.push(var21[EffectId.field_644]);
        }
        if (var21[EffectId.field_648].isEnabled() && !var21[EffectId.field_648].method_350()) {
            var1.push(var21[EffectId.field_648]);
        }
        if (var21[EffectId.field_656].isEnabled() && !var21[EffectId.field_656].method_350()) {
            var1.push(var21[EffectId.field_656]);
        }
        if (var21[EffectId.field_657].isEnabled() && !var21[EffectId.field_657].method_350()) {
            var1.push(var21[EffectId.field_657]);
        }
        if (var21[EffectId.field_649].isEnabled() && !var21[EffectId.field_649].method_350()) {
            var1.push(var21[EffectId.field_649]);
        }
        if (var21[EffectId.field_650].isEnabled() && !var21[EffectId.field_650].method_350()) {
            var1.push(var21[EffectId.field_650]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_350()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 831 obf: bootstrap.yt._sg
    var3.method_434 = (): void => {
        var8++;
        method_7596(var16);
        if (method_7596(var17)) {
            var7 = false;
        }
        if (method_7596(var18)) {
            var7 = false;
        }
        if (method_7596(var19)) {
            var7 = false;
        }
        if (method_7596(var20)) {
            var7 = false;
        }
        var21[EffectId.field_646].method_434!(var8);
        var21[EffectId.field_649].method_434!(var8);
        var21[EffectId.field_650].method_434!(var8);
        var21[EffectId.field_644].method_434!(var8);
        var21[EffectId.field_648].method_434!(var8);
        var21[EffectId.field_656].method_434!(var8);
        var21[EffectId.field_657].method_434!(var8);
        var21[EffectId.field_651].method_434!(var8);
    };
    method_7596 = (arg0) => {
        if (arg0.field_1101 >= var8) {
            const var1 = (var8 - arg0.field_1099) / (arg0.field_1101 - arg0.field_1099);
            for (let var2 = 0; var2 < arg0.field_1098.length; var2++) {
                arg0.field_1014[var2] = arg0.field_1098[var2] + var1 * (arg0.field_1100[var2] - arg0.field_1098[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
