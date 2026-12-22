// 858 f.dkj, g.emt, bootstrap.bjo (module 120)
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
export function EffectState(client) {
    const s = {} as {
        member1006: () => void;
        member1007: () => void;
        reset: () => void;
        member1008: (C?: any, B?: any) => void;
        member979: () => void;
        member1009: (C?: any, B?: any) => void;
        member1013: () => any;
        member1010: (C?: any, B?: any) => void;
        member1014: () => any;
        member1011: (C?: any, B?: any) => void;
        member1015: () => any;
        member1012: (sunDir?: any, C?: any) => void;
        member1016: () => any;
        member943: (B?: any) => void;
        member1017: () => boolean;
        member1018: () => void;
        member1019: () => void;
        member1020: () => boolean;
        member1021: () => void;
        member1022: () => void;
        enableEffect: (type?: any) => void;
        disableEffect: (type?: any) => void;
        isEffectEnabled: (type?: any) => any;
        member518: (C?: any, B?: any) => void;
        member520: (C?: any, B?: any) => void;
        member522: (B?: any) => any;
        getEffect: (B?: any) => any;
        member1026: (C?: any, B?: any) => void;
        member1027: () => any[];
        mainLogic: () => void;
    };
    let rt7Core;
    let j = false;
    let h = null;
    let A = false;
    let q = 0;
    let c = true;
    let y = true;
    const d = new Float32Array([0, 0, 0, 1]);
    const b = new Float32Array([0.7, 0.7, 0.7]);
    const t = new Float32Array([0.9, 0.9, 0.9]);
    const i = new Float32Array([0, 0, 0]);
    const k = new Float32Array([0.3, 1, 0.3]);
    const z = {
        member466: d,
        member873: -1,
        member874: d,
        member875: -1,
        member876: d
    };
    const m = {
        member466: b,
        member873: -1,
        member874: b,
        member875: -1,
        member876: b
    };
    const r = {
        member466: t,
        member873: -1,
        member874: t,
        member875: -1,
        member876: t
    };
    const n = {
        member466: i,
        member873: -1,
        member874: i,
        member875: -1,
        member876: i
    };
    const o = {
        member466: k,
        member873: -1,
        member874: k,
        member875: -1,
        member876: k
    };
    const effects = new Array(0);
    if (client.rt7Core !== undefined && client.js5ResourceProvider !== undefined) {
        rt7Core = client.rt7Core;
        effects[EffectId.member407] = TemporalAntialiasingEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.member501] = GlobalEnvironmentMapping({
            rt7Core: rt7Core
        });
        effects[EffectId.member500] = FogEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.FXAA] = FXAAEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.POINTLIGHT] = PointLightEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.member96] = SSAOEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.SUNLIGHT_SHADOWS] = SunLightShadows({
            rt7Core: rt7Core,
            member953: s
        });
        effects[EffectId.member502] = BloomEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.member416] = DepthOfFieldEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.member117] = WobbleEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.LEVELS] = LevelsEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.member503] = ColourCorrectionEffect({
            rt7Core: rt7Core,
            js5ResourceProvider: client.js5ResourceProvider
        });
        effects[EffectId.SKYBOX] = SkyboxEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.member504] = WaterExtinctionEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.member505] = PickingEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.member102] = CutoutEffect({
            rt7Core: rt7Core
        });
        effects[EffectId.LIGHT_SCATTERING] = LightScatteringEffect({
            rt7Core: rt7Core
        });
    } else {
        throw new Error('1794 ');
    }
    s.member1006 = function () {
        j = true;
        rt7Core.gl.clearColor(z.member466[0], z.member466[1], z.member466[2], z.member466[3]);
        h = null;
        A = false;
        for (let B = 0; B < effects.length; B++) {
            effects[B].member583();
        }
    };
    s.member1007 = function () {
        j = false;
    };
    s.reset = function () {
        s.member1008(d, 0);
        s.member1009(b, 0);
        s.member1010(t, 0);
        s.member1011(i, 0);
        s.member1012(k, 0);
        c = true;
        for (let B = 0; B < effects.length; B++) {
            effects[B].reset();
        }
    };
    s.member1008 = function (C, B) {
        x(z, new Float32Array(C), B);
        if (B === 0) {
            rt7Core.gl.clearColor(z.member466[0], z.member466[1], z.member466[2], z.member466[3]);
        }
    };
    s.member979 = function () {
        rt7Core.gl.clearColor(z.member466[0], z.member466[1], z.member466[2], z.member466[3]);
    };
    s.member1009 = function (C, B) {
        x(m, new Float32Array(C), B);
    };
    s.member1013 = function () {
        return m.member466;
    };
    s.member1010 = function (C, B) {
        x(r, new Float32Array(C), B);
    };
    s.member1014 = function () {
        return r.member466;
    };
    s.member1011 = function (C, B) {
        x(n, new Float32Array(C), B);
    };
    s.member1015 = function () {
        return n.member466;
    };
    s.member1012 = function (sunDir, C) {
        vec3.normalize(sunDir);
        x(o, new Float32Array(sunDir), C);
    };
    s.member1016 = function () {
        return o.member466;
    };
    var x = function (C, sunDir, B) {
        if (B < 1) {
            C.member466 = sunDir;
            A = false;
            C.member875 = 0;
        } else {
            C.member874 = new Float32Array(C.member466);
            C.member873 = q;
            C.member876 = sunDir;
            C.member875 = q + B;
        }
    };
    s.member943 = function (program) {
        if (program.getUniformLocation(ShaderElement.member149.id) !== undefined) {
            program.setUniform(ShaderElement.member149, m.member466);
        }
        if (program.getUniformLocation(ShaderElement.member151.id) !== undefined) {
            program.setUniform(ShaderElement.member151, r.member466);
        }
        if (program.getUniformLocation(ShaderElement.member152.id) !== undefined) {
            program.setUniform(ShaderElement.member152, n.member466);
        }
        program.setUniform(ShaderElement.member150, o.member466);
    };
    s.member1017 = function () {
        return c;
    };
    s.member1018 = function () {
        c = true;
    };
    s.member1019 = function () {
        c = false;
    };
    s.member1020 = function () {
        return y;
    };
    s.member1021 = function () {
        y = true;
    };
    s.member1022 = function () {
        y = false;
    };
    s.enableEffect = function (type) {
        effects[type].enable();
    };
    s.disableEffect = function (type) {
        effects[type].disable();
    };
    s.isEffectEnabled = function (type) {
        return effects[type].isEnabled();
    };
    s.member518 = function (C, B) {
        effects[C].member518(B);
    };
    s.member520 = function (C, B) {
        effects[C].member520(B);
    };
    s.member522 = function (B) {
        return effects[B].member522();
    };
    s.getEffect = function (B) {
        return effects[B];
    };
    s.member1026 = function (C, B) {
        effects[C].bind(B);
    };
    s.member1027 = function () {
        const B = new Array(0);
        if (effects[EffectId.member407].isEnabled() && !effects[EffectId.member407].member516()) {
            B.push(effects[EffectId.member407]);
        }
        if (effects[EffectId.member102].isEnabled() && !effects[EffectId.member102].member516()) {
            B.push(effects[EffectId.member102]);
        }
        if (effects[EffectId.member96].isEnabled() && !effects[EffectId.member96].member516()) {
            B.push(effects[EffectId.member96]);
        }
        if (effects[EffectId.member502].isEnabled() && !effects[EffectId.member502].member516()) {
            B.push(effects[EffectId.member502]);
        }
        if (effects[EffectId.member416].isEnabled() && !effects[EffectId.member416].member516()) {
            B.push(effects[EffectId.member416]);
        }
        if (effects[EffectId.member117].isEnabled() && !effects[EffectId.member117].member516()) {
            B.push(effects[EffectId.member117]);
        }
        if (effects[EffectId.LEVELS].isEnabled() && !effects[EffectId.LEVELS].member516()) {
            B.push(effects[EffectId.LEVELS]);
        }
        if (effects[EffectId.member503].isEnabled() && !effects[EffectId.member503].member516()) {
            B.push(effects[EffectId.member503]);
        }
        if (effects[EffectId.FXAA].isEnabled() && !effects[EffectId.FXAA].member516()) {
            B.push(effects[EffectId.FXAA]);
        }
        return B;
    };
    s.mainLogic = function () {
        q++;
        e(z);
        if (e(m)) {
            A = false;
        }
        if (e(r)) {
            A = false;
        }
        if (e(n)) {
            A = false;
        }
        if (e(o)) {
            A = false;
        }
        effects[EffectId.member500].mainLogic(q);
        effects[EffectId.LEVELS].mainLogic(q);
        effects[EffectId.member503].mainLogic(q);
        effects[EffectId.member96].mainLogic(q);
        effects[EffectId.member502].mainLogic(q);
        effects[EffectId.member416].mainLogic(q);
        effects[EffectId.member117].mainLogic(q);
        effects[EffectId.SKYBOX].mainLogic(q);
    };
    var e = function (D) {
        if (D.member875 >= q) {
            const C = (q - D.member873) / (D.member875 - D.member873);
            for (let B = 0; B < D.member874.length; B++) {
                D.member466[B] = D.member874[B] + C * (D.member876[B] - D.member874[B]);
            }
            return true;
        } else {
            return false;
        }
    };
    client = undefined;
    return s;
}
