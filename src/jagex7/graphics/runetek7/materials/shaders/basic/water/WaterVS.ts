import type { EffectList } from '../../../../effects/EffectList';
import { UnpackUtils } from '../../../../../shaderlib/utils/UnpackUtils';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';

// 858 obf: bootstrap.ww.a
// 858 obf: bootstrap.ww
export class WaterVS {
    private constructor() {}

    // 858 obf: bootstrap.ww._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.ww._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec4 _hl;\n';
        var1 += 'attribute vec4 _if;\n';
        var1 += 'attribute vec4 _ih;\n';
        var1 += 'attribute float _ij;\n';
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209)) {
            var1 += 'uniform vec3 _fm;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat3 _f;\n';
        var1 += 'uniform mat3 _i;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat3 _k;\n';
        var1 += 'uniform float _hb;\n';
        var1 += 'uniform float _fh;\n';
        var1 += 'uniform vec4 _fo;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform mat4 _bo;\n';
            var1 += 'const mat4 _ow=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        var1 += 'uniform vec2 _fp;\n';
        var1 += 'uniform float _fq;\n';
        var1 += 'uniform float _gh;\n';
        var1 += 'uniform int _fr;\n';
        var1 += 'uniform float _ft;\n';
        var1 += 'uniform float _fy;\n';
        var1 += 'uniform float _ga;\n';
        var1 += 'uniform float _gj;\n';
        var1 += 'uniform float _gy;\n';
        var1 += 'uniform vec4 _fv;\n';
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'uniform vec3 _o;\n';
                var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
            }
        }
        var1 += 'varying vec4 _wv;\n';
        var1 += 'varying vec4 _la;\n';
        var1 += 'varying vec3 _wx;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _le;\n';
        }
        var1 += 'varying vec4 _kz;\n';
        var1 += 'varying vec4 _wz;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        var1 += 'vec3 _bac(vec4 _pd, float _baa) {\nif (_fq==0.0 || _baa==0.0 || _gh==0.0) return _pd.xyz;\n';
        var1 += 'float _bad=(_pd.x-_fp.x*_fh)*(_fp.x/_baa);\n';
        var1 += 'float _baf=(_pd.z-_fp.y*_fh)*(_fp.y/_baa);\n';
        var1 += 'float _bag=_fq*(_gj>0.0?min((_pd.w/_gj),1.0):step(0.0,_pd.w));\n';
        var1 += 'float _bah=_pd.y+sin((_bad+_baf)/_gh)*_bag;\n';
        var1 += 'return vec3(_pd.x,_bah,_pd.z);\n';
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
        }
        var1 += UnpackUtils.getSource(arg0);
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _baj=_hl*vec4(_ft,1.0,_ft,1.0);\n';
        var1 += '_baj.xyz=_k*_baj.xyz+vec3(0.0,_hb,0.0);\n';
        var1 += 'float _baa=length(_fp);\n';
        var1 += 'vec3 _bak=_bac(_baj,_baa);\n';
        var1 += '_kz=_e*vec4(_bak,1.0);\n';
        var1 += 'gl_Position=_c*_d*_kz;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += '_le=_ow*_bo*_kz;\n';
        }
        var1 += 'vec3 _bal=_bac(vec4(_baj.x-_ft,_ih.z,_baj.z,_ih.w-_gy),_baa);\n';
        var1 += 'vec3 _ban=_bac(vec4(_baj.x+_ft,_if.z,_baj.z,_if.w-_gy),_baa);\n';
        var1 += 'vec3 _bap=_bac(vec4(_baj.x,_ih.x,_baj.z-_ft,_ih.y-_gy),_baa);\n';
        var1 += 'vec3 _baq=_bac(vec4(_baj.x,_if.x,_baj.z+_ft,_if.y-_gy),_baa);\n';
        var1 += 'float _bas=_bal.y-_ban.y;\n';
        var1 += 'float _bau=_bap.y-_baq.y;\n';
        var1 += 'vec3 _pl=normalize(vec3(_bas,_ft*2.0,_bau));\n';
        var1 += '_wx=_pl;\n';
        var1 += '_la=vec4(_bbd(float(_fr)),1.0);\n';
        var1 += 'float _baw=_baj.w+(_bak.y-_baj.y)-_gy;\n';
        var1 += '_la.a-=(1.0-min(_baw/_ga,1.0));\n';
        var1 += 'float _bay=smoothstep(0.0,_fy,_ij);\n';
        var1 += '_la.a*=_bay;\n';
        var1 += '_la+=_fo;\n';
        var1 += 'vec2 _qy=vec2(_baj.x/(_fv.x*_fv.w),_baj.z/(_fv.x*_fv.w));\n';
        var1 += 'vec3 _bba=_i*vec3(_qy.x+(_fh/_fv.x)*-_fp.x,0.0,_qy.y+(_fh/_fv.x)*-_fp.y);\n';
        var1 += '_wz=vec4(_qy.s,_qy.t,_bba.x,_bba.z);\n';
        var1 += '_kz.w=_baw;\n';
        var1 += '_wv.w=_fo.a+_bay;\n';
        var1 += '_wv.xyz=-_d[3].xyz*mat3(_d);\n';
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'vec3 _iz=_kz.xyz-_wv.xyz;\n';
                var1 += 'ComputeInOutScattering(_iz, length(_iz), _o, _rk, _rl);\n';
            }
        }
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.ww._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_198);
        var1.push(ShaderElement.field_199);
        var1.push(ShaderElement.field_200);
        var1.push(ShaderElement.uCameraPosition);
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        var1.push(ShaderElement.field_100);
        var1.push(ShaderElement.field_102);
        var1.push(ShaderElement.field_103);
        var1.push(ShaderElement.field_181);
        var1.push(ShaderElement.field_159);
        var1.push(ShaderElement.field_160);
        var1.push(ShaderElement.field_171);
        var1.push(ShaderElement.field_161);
        var1.push(ShaderElement.field_162);
        var1.push(ShaderElement.field_163);
        var1.push(ShaderElement.field_166);
        var1.push(ShaderElement.field_167);
        var1.push(ShaderElement.field_172);
        var1.push(ShaderElement.field_179);
        var1.push(ShaderElement.field_158);
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement.uSunlightViewMatrix);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1.push(ShaderElement.field_105);
                var1.push(ShaderElement.field_122);
                var1.push(ShaderElement.field_123);
                var1.push(ShaderElement.field_124);
                var1.push(ShaderElement.field_125);
                var1.push(ShaderElement.field_126);
            }
        }
        var1.push(ShaderElement.uTime);
        return var1;
    }
}
