import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../RT7Core';
import type { Effect } from './Effect';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { vec3 } from '../../../glMatrix/vec3';
import { class_75 } from '../../../unidentified/class_75';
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

// 855 obf: bootstrap.bxw
export interface EffectState {
    // 855 obf: bootstrap.bxw._xkd
    method_602: () => void;

    // 855 obf: bootstrap.bxw._xkf
    method_603: () => void;

    // 855 obf: bootstrap.bxw._bel
    method_380: () => void;

    // 855 obf: bootstrap.bxw._xkh
    method_604: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: bootstrap.bxw._xkj
    method_605: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: bootstrap.bxw._xkl
    method_606: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: bootstrap.bxw._xkn
    method_607: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: bootstrap.bxw._xkp
    method_608: (arg0: Float32Array, arg1: number) => void;

    // 855 obf: bootstrap.bxw._xki
    method_537: () => void;

    // 855 obf: bootstrap.bxw._ddc
    method_48: () => Float32Array;

    // 855 obf: bootstrap.bxw._dcz
    method_46: () => Float32Array;

    // 855 obf: bootstrap.bxw._dda
    method_47: () => Float32Array;

    // 855 obf: bootstrap.bxw._xkr
    method_609: () => Float32Array;

    // 855 obf: bootstrap.bxw._xkt
    method_558: (arg0: GLProgram) => void;

    // 855 obf: bootstrap.bxw._xkv
    method_610: () => boolean;

    // 855 obf: bootstrap.bxw._xkw
    method_611: () => void;

    // 855 obf: bootstrap.bxw._xky
    method_612: () => void;

    // 855 obf: bootstrap.bxw._hze
    method_613: () => boolean;

    // 855 obf: bootstrap.bxw._hzc
    method_614: () => void;

    // 855 obf: bootstrap.bxw._hzb
    method_615: () => void;

    // 855 obf: bootstrap.bxw._xkz
    method_616: (arg0: number) => void;

    // 855 obf: bootstrap.bxw._xla
    method_617: (arg0: number) => void;

    // 855 obf: bootstrap.bxw._xlb
    method_618: (arg0: number) => boolean;

    // 855 obf: bootstrap.bxw._mqu
    method_375: (arg0: number, arg1: unknown) => void;

    // 855 obf: bootstrap.bxw._mqw
    method_377: (arg0: number, arg1: unknown) => void;

    // 855 obf: bootstrap.bxw._mqx
    method_379: (arg0: number) => boolean;

    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_741): PointLightEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_628): SSAOEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_742): SunLightShadows;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_743): FogEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_102): GlobalEnvironmentMapping;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_744): BloomEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_722): LevelsEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_745): ColourCorrectionEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_710): SkyboxEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_746): WaterExtinctionEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_747): class_75;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_634): CutoutEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_715): TemporalAntialiasingEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_724): DepthOfFieldEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_649): WobbleEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: typeof EffectId.field_650): LightScatteringEffect;
    // 855 obf: bootstrap.bxw._krv
    method_557(arg0: number): Effect;

    // 855 obf: bootstrap.bxw._xlc
    method_619: (
        arg0:
            | typeof EffectId.field_102
            | typeof EffectId.field_743
            | typeof EffectId.field_741
            | typeof EffectId.field_746
            | typeof EffectId.field_634
            | typeof EffectId.field_650,
        arg1: unknown
    ) => void;

    // 855 obf: bootstrap.bxw._xld
    method_620: () => unknown[];

    // 855 obf: bootstrap.bxw._rw
    method_124: () => void;
}

// 855 obf: bootstrap.bxw.a
// 855 obf: bootstrap.bxw
export const EffectState = (arg0: {
    // 855 obf: bootstrap._bi
    field_129: typeof RT7Core & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
        gl: WebGLRenderingContext;
    } & {
        method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        gl: {
            field_42: unknown;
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
        bindOnscreenFramebuffer: (arg0: { method_428: () => unknown; method_90: () => void; method_91: () => void } | null) => void;
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_429: () => void;
        method_430: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_431: () => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setBlendState: (arg0: boolean) => void;
    } & {
        method_186: () => void;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_513: () => unknown;
        bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
    } & {
        method_555: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        method_556: () => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                method_91: () => void;
                getWidth: () => unknown;
                getHeight: () => unknown;
                method_90: () => void;
                method_428: () => unknown;
            } | null
        ) => void;
        method_203: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
    } & {
        method_180: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 855 obf: bootstrap._bj
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7634: (
        arg0: {
            // 855 obf: bootstrap._els
            field_737: Float32Array;
            // 855 obf: bootstrap._elx
            field_809: number;
            // 855 obf: bootstrap._elv
            field_806: Float32Array;
            // 855 obf: bootstrap._elu
            field_807: number;
            // 855 obf: bootstrap._elz
            field_808: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7635: (arg0: {
        // 855 obf: bootstrap._els
        field_737: Float32Array;
        // 855 obf: bootstrap._elx
        field_809: number;
        // 855 obf: bootstrap._elv
        field_806: Float32Array;
        // 855 obf: bootstrap._elu
        field_807: number;
        // 855 obf: bootstrap._elz
        field_808: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_129;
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
        field_737: var11,
        field_807: -1,
        field_806: var11,
        field_809: -1,
        field_808: var11
    };
    const var17 = {
        field_737: var12,
        field_807: -1,
        field_806: var12,
        field_809: -1,
        field_808: var12
    };
    const var18 = {
        field_737: var13,
        field_807: -1,
        field_806: var13,
        field_809: -1,
        field_808: var13
    };
    const var19 = {
        field_737: var14,
        field_807: -1,
        field_806: var14,
        field_809: -1,
        field_808: var14
    };
    const var20 = {
        field_737: var15,
        field_807: -1,
        field_806: var15,
        field_809: -1,
        field_808: var15
    };
    const var21 = new Array<
        Effect & {
            // 855 obf: bootstrap._czc
            method_441: () => void;

            // 855 obf: bootstrap.bind
            bind?: (
                arg0: GLProgram & {
                    // 855 obf: bootstrap._usz
                    method_413: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
                } & {
                    // 855 obf: bootstrap._usk
                    method_407: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 855 obf: bootstrap._rw
            method_124?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_129 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_129;
        var21[EffectId.field_715] = new TemporalAntialiasingEffect({ field_129: var4 });
        var21[EffectId.field_102] = new GlobalEnvironmentMapping({ field_129: var4 });
        var21[EffectId.field_743] = new FogEffect({ field_129: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_129: var4
        });
        var21[EffectId.field_741] = new PointLightEffect({
            field_129: var4
        });
        var21[EffectId.field_628] = new SSAOEffect({
            field_129: var4
        });
        var21[EffectId.field_742] = new SunLightShadows({
            field_129: var4,
            field_822: var3
        });
        var21[EffectId.field_744] = new BloomEffect({
            field_129: var4
        });
        var21[EffectId.field_724] = new DepthOfFieldEffect({ field_129: var4 });
        var21[EffectId.field_649] = new WobbleEffect({
            field_129: var4
        });
        var21[EffectId.field_722] = new LevelsEffect({
            field_129: var4
        });
        var21[EffectId.field_745] = new ColourCorrectionEffect({
            field_129: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.field_710] = new SkyboxEffect({
            field_129: var4
        });
        var21[EffectId.field_746] = new WaterExtinctionEffect({ field_129: var4 });
        var21[EffectId.field_747] = new class_75({
            field_129: var4
        });
        var21[EffectId.field_634] = new CutoutEffect({
            field_129: var4
        });
        var21[EffectId.field_650] = new LightScatteringEffect({
            field_129: var4
        });
    } else {
        throw new Error('1719 ');
    }

    // 855 obf: bootstrap.bxw._xkd
    var3.method_602 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_737[0], var16.field_737[1], var16.field_737[2], var16.field_737[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_441();
        }
    };

    // 855 obf: bootstrap.bxw._xkf
    var3.method_603 = (): void => {
        var5 = false;
    };

    // 855 obf: bootstrap.bxw._bel
    var3.method_380 = (): void => {
        var3.method_604(var11, 0);
        var3.method_605(var12, 0);
        var3.method_606(var13, 0);
        var3.method_607(var14, 0);
        var3.method_608(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_380();
        }
    };

    // 855 obf: bootstrap.bxw._xkh
    var3.method_604 = (arg0: Float32Array, arg1: number): void => {
        method_7634(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_737[0], var16.field_737[1], var16.field_737[2], var16.field_737[3]);
        }
    };

    // 855 obf: bootstrap.bxw._xki
    var3.method_537 = (): void => {
        var4.gl.clearColor(var16.field_737[0], var16.field_737[1], var16.field_737[2], var16.field_737[3]);
    };

    // 855 obf: bootstrap.bxw._xkj
    var3.method_605 = (arg0: Float32Array, arg1: number): void => {
        method_7634(var17, new Float32Array(arg0), arg1);
    };

    // 855 obf: bootstrap.bxw._ddc
    var3.method_48 = () => {
        return var17.field_737;
    };

    // 855 obf: bootstrap.bxw._xkl
    var3.method_606 = (arg0: Float32Array, arg1: number): void => {
        method_7634(var18, new Float32Array(arg0), arg1);
    };

    // 855 obf: bootstrap.bxw._dcz
    var3.method_46 = () => {
        return var18.field_737;
    };

    // 855 obf: bootstrap.bxw._xkn
    var3.method_607 = (arg0: Float32Array, arg1: number): void => {
        method_7634(var19, new Float32Array(arg0), arg1);
    };

    // 855 obf: bootstrap.bxw._dda
    var3.method_47 = () => {
        return var19.field_737;
    };

    // 855 obf: bootstrap.bxw._xkp
    var3.method_608 = (arg0: Float32Array, arg1: number): void => {
        (vec3.normalize as ((arg0_2: typeof arg0) => number[]) & typeof vec3.normalize)(arg0);
        method_7634(var20, new Float32Array(arg0), arg1);
    };

    // 855 obf: bootstrap.bxw._xkr
    var3.method_609 = () => {
        return var20.field_737;
    };
    method_7634 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_737 = arg1;
            var7 = false;
            arg0.field_809 = 0;
        } else {
            arg0.field_806 = new Float32Array(arg0.field_737);
            arg0.field_807 = var8;
            arg0.field_808 = arg1;
            arg0.field_809 = var8 + arg2;
        }
    };

    // 855 obf: bootstrap.bxw._xkt
    Object.defineProperty(var3, 'method_558', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_407(ShaderElement.field_178.id) !== undefined) {
                arg0.method_413(ShaderElement.field_178, var17.field_737);
            }
            if (arg0.method_407(ShaderElement.field_180.id) !== undefined) {
                arg0.method_413(ShaderElement.field_180, var18.field_737);
            }
            if (arg0.method_407(ShaderElement.field_181.id) !== undefined) {
                arg0.method_413(ShaderElement.field_181, var19.field_737);
            }
            arg0.method_413(ShaderElement.field_179, var20.field_737);
        }
    });

    // 855 obf: bootstrap.bxw._xkv
    var3.method_610 = (): boolean => {
        return var9;
    };

    // 855 obf: bootstrap.bxw._xkw
    var3.method_611 = (): void => {
        var9 = true;
    };

    // 855 obf: bootstrap.bxw._xky
    var3.method_612 = (): void => {
        var9 = false;
    };

    // 855 obf: bootstrap.bxw._hze
    var3.method_613 = (): boolean => {
        return var10;
    };

    // 855 obf: bootstrap.bxw._hzc
    var3.method_614 = (): void => {
        var10 = true;
    };

    // 855 obf: bootstrap.bxw._hzb
    var3.method_615 = (): void => {
        var10 = false;
    };

    // 855 obf: bootstrap.bxw._xkz
    var3.method_616 = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 855 obf: bootstrap.bxw._xla
    var3.method_617 = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 855 obf: bootstrap.bxw._xlb
    var3.method_618 = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 855 obf: bootstrap.bxw._mqu
    var3.method_375 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_375(arg1);
    };

    // 855 obf: bootstrap.bxw._mqw
    var3.method_377 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_377(arg1);
    };

    // 855 obf: bootstrap.bxw._mqx
    var3.method_379 = (arg0: number) => {
        return var21[arg0].method_379();
    };

    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_741): PointLightEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_628): SSAOEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_742): SunLightShadows;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_743): FogEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_102): GlobalEnvironmentMapping;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_744): BloomEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_722): LevelsEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_745): ColourCorrectionEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_710): SkyboxEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_746): WaterExtinctionEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_747): class_75;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_634): CutoutEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_715): TemporalAntialiasingEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_724): DepthOfFieldEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_649): WobbleEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: typeof EffectId.field_650): LightScatteringEffect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: number): Effect;
    // 855 obf: bootstrap.bxw._krv
    function method_557(arg0: number) {
        return var21[arg0];
    }
    var3.method_557 = method_557;

    // 855 obf: bootstrap.bxw._xlc
    Object.defineProperty(var3, 'method_619', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_102
                | typeof EffectId.field_743
                | typeof EffectId.field_741
                | typeof EffectId.field_746
                | typeof EffectId.field_634
                | typeof EffectId.field_650,
            arg1: GLProgram & {
                // 855 obf: bootstrap._usz
                method_413: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
            } & {
                // 855 obf: bootstrap._usk
                method_407: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 855 obf: bootstrap.bxw._xld
    var3.method_620 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_715].isEnabled() && !var21[EffectId.field_715].method_373()) {
            var1.push(var21[EffectId.field_715]);
        }
        if (var21[EffectId.field_634].isEnabled() && !var21[EffectId.field_634].method_373()) {
            var1.push(var21[EffectId.field_634]);
        }
        if (var21[EffectId.field_628].isEnabled() && !var21[EffectId.field_628].method_373()) {
            var1.push(var21[EffectId.field_628]);
        }
        if (var21[EffectId.field_744].isEnabled() && !var21[EffectId.field_744].method_373()) {
            var1.push(var21[EffectId.field_744]);
        }
        if (var21[EffectId.field_724].isEnabled() && !var21[EffectId.field_724].method_373()) {
            var1.push(var21[EffectId.field_724]);
        }
        if (var21[EffectId.field_649].isEnabled() && !var21[EffectId.field_649].method_373()) {
            var1.push(var21[EffectId.field_649]);
        }
        if (var21[EffectId.field_722].isEnabled() && !var21[EffectId.field_722].method_373()) {
            var1.push(var21[EffectId.field_722]);
        }
        if (var21[EffectId.field_745].isEnabled() && !var21[EffectId.field_745].method_373()) {
            var1.push(var21[EffectId.field_745]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_373()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 855 obf: bootstrap.bxw._rw
    var3.method_124 = (): void => {
        var8++;
        method_7635(var16);
        if (method_7635(var17)) {
            var7 = false;
        }
        if (method_7635(var18)) {
            var7 = false;
        }
        if (method_7635(var19)) {
            var7 = false;
        }
        if (method_7635(var20)) {
            var7 = false;
        }
        var21[EffectId.field_743].method_124!(var8);
        var21[EffectId.field_722].method_124!(var8);
        var21[EffectId.field_745].method_124!(var8);
        var21[EffectId.field_628].method_124!(var8);
        var21[EffectId.field_744].method_124!(var8);
        var21[EffectId.field_724].method_124!(var8);
        var21[EffectId.field_649].method_124!(var8);
        var21[EffectId.field_710].method_124!(var8);
    };
    method_7635 = (arg0) => {
        if (arg0.field_809 >= var8) {
            const var1 = (var8 - arg0.field_807) / (arg0.field_809 - arg0.field_807);
            for (let var2 = 0; var2 < arg0.field_806.length; var2++) {
                arg0.field_737[var2] = arg0.field_806[var2] + var1 * (arg0.field_808[var2] - arg0.field_806[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
