// 858 f.dkj, g.emt, bootstrap.bjo (module 120)
import type { EffectContext, EffectInstance } from './Effect';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { RT7Core } from '../RT7Core';
import { EffectId } from './EffectId';
import { TemporalAntialiasingEffect } from '../../postprocess/effects/TemporalAntialiasingEffect';
import { GlobalEnvironmentMapping } from './globalenvironmentmapping/GlobalEnvironmentMapping';
import { FogEffect } from './fog/FogEffect';
import { FXAAEffect } from '../../postprocess/effects/FXAAEffect';
import { PointLightEffect } from './lighting/PointLightEffect';
import { SSAOEffect } from './lighting/SSAOEffect';
import { SunLightShadows } from './shadows/SunLightShadows';
import { BloomEffect } from '../../postprocess/effects/BloomEffect';
import { DepthOfFieldEffect } from '../../postprocess/effects/DepthOfFieldEffect';
import { WobbleEffect } from '../../postprocess/effects/WobbleEffect';
import { LevelsEffect } from '../../postprocess/effects/LevelsEffect';
import { ColourCorrectionEffect } from '../../postprocess/effects/ColourCorrectionEffect';
import { SkyboxEffect } from './skybox/SkyboxEffect';
import { WaterExtinctionEffect } from './water/WaterExtinctionEffect';
import { PickingEffect } from '../picking/PickingEffect';
import { CutoutEffect } from './stippletransparency/CutoutEffect';
import { LightScatteringEffect } from './lightscattering/LightScatteringEffect';
import { vec3 } from '../../../glMatrix/vec3';
import { ShaderElement } from '../materials/shaders/ShaderElement';

export type PostProcessPass =
    | TemporalAntialiasingEffect
    | CutoutEffect
    | SSAOEffect
    | BloomEffect
    | DepthOfFieldEffect
    | WobbleEffect
    | LevelsEffect
    | ColourCorrectionEffect
    | FXAAEffect;

interface EffectTable extends Array<EffectInstance> {
    [EffectId.member407]?: TemporalAntialiasingEffect;
    [EffectId.member501]?: GlobalEnvironmentMapping;
    [EffectId.member500]?: FogEffect;
    [EffectId.FXAA]?: FXAAEffect;
    [EffectId.POINTLIGHT]?: PointLightEffect;
    [EffectId.member96]?: SSAOEffect;
    [EffectId.SUNLIGHT_SHADOWS]?: SunLightShadows;
    [EffectId.member502]?: BloomEffect;
    [EffectId.member416]?: DepthOfFieldEffect;
    [EffectId.member117]?: WobbleEffect;
    [EffectId.LEVELS]?: LevelsEffect;
    [EffectId.member503]?: ColourCorrectionEffect;
    [EffectId.SKYBOX]?: SkyboxEffect;
    [EffectId.member504]?: WaterExtinctionEffect;
    [EffectId.member505]?: PickingEffect;
    [EffectId.member102]?: CutoutEffect;
    [EffectId.LIGHT_SCATTERING]?: LightScatteringEffect;
}

export class EffectState {
    private readonly rt7Core: typeof RT7Core;

    private j = false;
    private A = false;
    private q = 0;
    private c = true;
    private y = true;

    private readonly d = new Float32Array([0, 0, 0, 1]);
    private readonly b = new Float32Array([0.7, 0.7, 0.7]);
    private readonly t = new Float32Array([0.9, 0.9, 0.9]);
    private readonly i = new Float32Array([0, 0, 0]);
    private readonly k = new Float32Array([0.3, 1, 0.3]);
    private readonly z = {
        member466: this.d,
        member873: -1,
        member874: this.d,
        member875: -1,
        member876: this.d
    };
    private readonly m = {
        member466: this.b,
        member873: -1,
        member874: this.b,
        member875: -1,
        member876: this.b
    };
    private readonly r = {
        member466: this.t,
        member873: -1,
        member874: this.t,
        member875: -1,
        member876: this.t
    };
    private readonly n = {
        member466: this.i,
        member873: -1,
        member874: this.i,
        member875: -1,
        member876: this.i
    };
    private readonly o = {
        member466: this.k,
        member873: -1,
        member874: this.k,
        member875: -1,
        member876: this.k
    };
    private readonly effects: EffectTable = [];

    constructor(client: { rt7Core: typeof RT7Core; js5ResourceProvider: typeof Js5ResourceProvider }) {
        this.rt7Core = client.rt7Core;
        this.effects[EffectId.member407] = new TemporalAntialiasingEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.member501] = new GlobalEnvironmentMapping({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.member500] = new FogEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.FXAA] = new FXAAEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.POINTLIGHT] = new PointLightEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.member96] = new SSAOEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            rt7Core: this.rt7Core,
            member953: this
        });
        this.effects[EffectId.member502] = new BloomEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.member416] = new DepthOfFieldEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.member117] = new WobbleEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.LEVELS] = new LevelsEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.member503] = new ColourCorrectionEffect({
            rt7Core: this.rt7Core,
            js5ResourceProvider: client.js5ResourceProvider
        });
        this.effects[EffectId.SKYBOX] = new SkyboxEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.member504] = new WaterExtinctionEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.member505] = new PickingEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.member102] = new CutoutEffect({
            rt7Core: this.rt7Core
        });
        this.effects[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({
            rt7Core: this.rt7Core
        });
    }

    member1006() {
        this.j = true;
        this.rt7Core.gl.clearColor(this.z.member466[0], this.z.member466[1], this.z.member466[2], this.z.member466[3]);
        this.A = false;
        for (let B = 0; B < this.effects.length; B++) {
            this.effects[B].member583();
        }
    }

    member1007() {
        this.j = false;
    }

    reset() {
        this.member1008(this.d, 0);
        this.member1009(this.b, 0);
        this.member1010(this.t, 0);
        this.member1011(this.i, 0);
        this.member1012(this.k, 0);
        this.c = true;
        for (let B = 0; B < this.effects.length; B++) {
            this.effects[B].reset();
        }
    }

    member1008(C: ArrayLike<number>, B: number) {
        this.x(this.z, new Float32Array(C), B);
        if (B === 0) {
            this.rt7Core.gl.clearColor(this.z.member466[0], this.z.member466[1], this.z.member466[2], this.z.member466[3]);
        }
    }

    member979() {
        this.rt7Core.gl.clearColor(this.z.member466[0], this.z.member466[1], this.z.member466[2], this.z.member466[3]);
    }

    member1009(C: ArrayLike<number>, B: number) {
        this.x(this.m, new Float32Array(C), B);
    }

    member1013() {
        return this.m.member466;
    }

    member1010(C: ArrayLike<number>, B: number) {
        this.x(this.r, new Float32Array(C), B);
    }

    member1014() {
        return this.r.member466;
    }

    member1011(C: ArrayLike<number>, B: number) {
        this.x(this.n, new Float32Array(C), B);
    }

    member1015() {
        return this.n.member466;
    }

    member1012(sunDir: NumericArray, C: number) {
        vec3.normalize(sunDir);
        this.x(this.o, new Float32Array(sunDir), C);
    }

    member1016() {
        return this.o.member466;
    }

    member943(program: GLProgram) {
        if (program.getUniformLocation(ShaderElement.member149.id) !== undefined) {
            program.setUniform(ShaderElement.member149, this.m.member466);
        }
        if (program.getUniformLocation(ShaderElement.member151.id) !== undefined) {
            program.setUniform(ShaderElement.member151, this.r.member466);
        }
        if (program.getUniformLocation(ShaderElement.member152.id) !== undefined) {
            program.setUniform(ShaderElement.member152, this.n.member466);
        }
        program.setUniform(ShaderElement.member150, this.o.member466);
    }

    member1017() {
        return this.c;
    }

    member1018() {
        this.c = true;
    }

    member1019() {
        this.c = false;
    }

    member1020() {
        return this.y;
    }

    member1021() {
        this.y = true;
    }

    member1022() {
        this.y = false;
    }

    enableEffect(type: EffectId) {
        this.effects[type].enable();
    }

    disableEffect(type: EffectId) {
        this.effects[type].disable();
    }

    isEffectEnabled(type: EffectId) {
        return this.effects[type].isEnabled();
    }

    beginEffect(C: EffectId, B?: EffectContext) {
        this.effects[C].beginEffect(B);
    }

    endEffect(C: EffectId, B?: EffectContext) {
        this.effects[C].endEffect(B);
    }

    member522(B: EffectId) {
        return this.effects[B].member522();
    }

    getEffect<T extends EffectId>(B: T) {
        return this.effects[B];
    }

    member1026(C: EffectId, B: GLProgram) {
        const effect: EffectInstance = this.effects[C];
        effect.bind(B);
    }

    member1027() {
        const B: PostProcessPass[] = [];
        if (this.effects[EffectId.member407].isEnabled() && !this.effects[EffectId.member407].isNeutral()) {
            B.push(this.effects[EffectId.member407]);
        }
        if (this.effects[EffectId.member102].isEnabled() && !this.effects[EffectId.member102].isNeutral()) {
            B.push(this.effects[EffectId.member102]);
        }
        if (this.effects[EffectId.member96].isEnabled() && !this.effects[EffectId.member96].isNeutral()) {
            B.push(this.effects[EffectId.member96]);
        }
        if (this.effects[EffectId.member502].isEnabled() && !this.effects[EffectId.member502].isNeutral()) {
            B.push(this.effects[EffectId.member502]);
        }
        if (this.effects[EffectId.member416].isEnabled() && !this.effects[EffectId.member416].isNeutral()) {
            B.push(this.effects[EffectId.member416]);
        }
        if (this.effects[EffectId.member117].isEnabled() && !this.effects[EffectId.member117].isNeutral()) {
            B.push(this.effects[EffectId.member117]);
        }
        if (this.effects[EffectId.LEVELS].isEnabled() && !this.effects[EffectId.LEVELS].isNeutral()) {
            B.push(this.effects[EffectId.LEVELS]);
        }
        if (this.effects[EffectId.member503].isEnabled() && !this.effects[EffectId.member503].isNeutral()) {
            B.push(this.effects[EffectId.member503]);
        }
        if (this.effects[EffectId.FXAA].isEnabled() && !this.effects[EffectId.FXAA].isNeutral()) {
            B.push(this.effects[EffectId.FXAA]);
        }
        return B;
    }

    mainLogic() {
        this.q++;
        this.e(this.z);
        if (this.e(this.m)) {
            this.A = false;
        }
        if (this.e(this.r)) {
            this.A = false;
        }
        if (this.e(this.n)) {
            this.A = false;
        }
        if (this.e(this.o)) {
            this.A = false;
        }
        this.effects[EffectId.member500].mainLogic(this.q);
        this.effects[EffectId.LEVELS].mainLogic(this.q);
        this.effects[EffectId.member503].mainLogic(this.q);
        this.effects[EffectId.member96].mainLogic(this.q);
        this.effects[EffectId.member502].mainLogic(this.q);
        this.effects[EffectId.member416].mainLogic(this.q);
        this.effects[EffectId.member117].mainLogic(this.q);
        this.effects[EffectId.SKYBOX].mainLogic(this.q);
    }

    private x(C: typeof this.z, sunDir: Float32Array<ArrayBuffer>, B: number) {
        if (B < 1) {
            C.member466 = sunDir;
            this.A = false;
            C.member875 = 0;
        } else {
            C.member874 = new Float32Array(C.member466);
            C.member873 = this.q;
            C.member876 = sunDir;
            C.member875 = this.q + B;
        }
    }

    private e(D: typeof this.z) {
        if (D.member875 >= this.q) {
            const C = (this.q - D.member873) / (D.member875 - D.member873);
            for (let B = 0; B < D.member874.length; B++) {
                D.member466[B] = D.member874[B] + C * (D.member876[B] - D.member874[B]);
            }
            return true;
        } else {
            return false;
        }
    }
}
