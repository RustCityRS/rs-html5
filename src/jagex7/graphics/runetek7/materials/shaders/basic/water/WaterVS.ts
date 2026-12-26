import type { EffectList } from '../../../../effects/EffectList';
import { class_148 } from '../../../../../../unidentified/class_148';
import { class_94 } from '../../../../../../unidentified/class_94';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 780 obf: bootstrap.rm.a
// 780 obf: bootstrap.rm
export class WaterVS {
    private constructor() {}

    // 780 obf: bootstrap.rm._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.rm._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec4 _gu;\n';
        var1 += 'attribute vec4 _hj;\n';
        var1 += 'attribute vec4 _hl;\n';
        var1 += 'attribute float _hm;\n';
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291)) {
            var1 += 'uniform vec3 _ez;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat3 _g;\n';
        var1 += 'uniform mat3 _k;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'uniform mat3 _m;\n';
        var1 += 'uniform float _gj;\n';
        var1 += 'uniform float _et;\n';
        var1 += 'uniform vec4 _fb;\n';
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += 'uniform mat4 _bj;\n';
            var1 += 'const mat4 _ok=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        var1 += 'uniform vec2 _fc;\n';
        var1 += 'uniform float _fe;\n';
        var1 += 'uniform float _ft;\n';
        var1 += 'uniform int _ff;\n';
        var1 += 'uniform float _fh;\n';
        var1 += 'uniform float _fm;\n';
        var1 += 'uniform float _fn;\n';
        var1 += 'uniform float _fu;\n';
        var1 += 'uniform float _gg;\n';
        var1 += 'uniform vec4 _fi;\n';
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291)) {
            if (arg0.isEnabled(EffectType.field_313)) {
                var1 += 'uniform vec3 _p;\n';
                var1 += class_148.method_160(arg0);
            }
        }
        var1 += 'varying vec4 _wm;\n';
        var1 += 'varying vec4 _kl;\n';
        var1 += 'varying vec3 _wo;\n';
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += 'varying vec4 _kq;\n';
        }
        var1 += 'varying vec4 _kj;\n';
        var1 += 'varying vec4 _wq;\n';
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_161(arg0);
        }
        var1 += 'vec3 _zs(vec4 _oq, float _zq) {\nif (_fe==0.0 || _zq==0.0 || _ft==0.0) return _oq.xyz;\n';
        var1 += 'float _zt=(_oq.x-_fc.x*_et)*(_fc.x/_zq);\n';
        var1 += 'float _zu=(_oq.z-_fc.y*_et)*(_fc.y/_zq);\n';
        var1 += 'float _zv=_fe*(_fu>0.0?min((_oq.w/_fu),1.0):step(0.0,_oq.w));\n';
        var1 += 'float _zw=_oq.y+sin((_zt+_zu)/_ft)*_zv;\n';
        var1 += 'return vec3(_oq.x,_zw,_oq.z);\n';
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_162(arg0);
        }
        var1 += class_94.getSource(arg0);
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _zy=_gu*vec4(_fh,1.0,_fh,1.0);\n';
        var1 += '_zy.xyz=_m*_zy.xyz+vec3(0.0,_gj,0.0);\n';
        var1 += 'float _zq=length(_fc);\n';
        var1 += 'vec3 _baa=_zs(_zy,_zq);\n';
        var1 += '_kj=_e*vec4(_baa,1.0);\n';
        var1 += 'gl_Position=_b*_d*_kj;\n';
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += '_kq=_ok*_bj*_kj;\n';
        }
        var1 += 'vec3 _bab=_zs(vec4(_zy.x-_fh,_hl.z,_zy.z,_hl.w-_gg),_zq);\n';
        var1 += 'vec3 _bac=_zs(vec4(_zy.x+_fh,_hj.z,_zy.z,_hj.w-_gg),_zq);\n';
        var1 += 'vec3 _bad=_zs(vec4(_zy.x,_hl.x,_zy.z-_fh,_hl.y-_gg),_zq);\n';
        var1 += 'vec3 _baf=_zs(vec4(_zy.x,_hj.x,_zy.z+_fh,_hj.y-_gg),_zq);\n';
        var1 += 'float _bag=_bab.y-_bac.y;\n';
        var1 += 'float _bai=_bad.y-_baf.y;\n';
        var1 += 'vec3 _ox=normalize(vec3(_bag,_fh*2.0,_bai));\n';
        var1 += '_wo=_ox;\n';
        var1 += '_kl=vec4(_bap(float(_ff)),1.0);\n';
        var1 += 'float _baj=_zy.w+(_baa.y-_zy.y)-_gg;\n';
        var1 += '_kl.a-=(1.0-min(_baj/_fn,1.0));\n';
        var1 += 'float _bak=smoothstep(0.0,_fm,_hm);\n';
        var1 += '_kl.a*=_bak;\n';
        var1 += '_kl+=_fb;\n';
        var1 += 'vec2 _qn=vec2(_zy.x/(_fi.x*_fi.w),_zy.z/(_fi.x*_fi.w));\n';
        var1 += 'vec3 _bal=_k*vec3(_qn.x+(_et/_fi.x)*-_fc.x,0.0,_qn.y+(_et/_fi.x)*-_fc.y);\n';
        var1 += '_wq=vec4(_qn.s,_qn.t,_bal.x,_bal.z);\n';
        var1 += '_kj.w=_baj;\n';
        var1 += '_wm.w=_fb.a+_bak;\n';
        var1 += '_wm.xyz=-_d[3].xyz*mat3(_d);\n';
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291)) {
            if (arg0.isEnabled(EffectType.field_313)) {
                var1 += 'vec3 _ig=_kj.xyz-_wm.xyz;\n';
                var1 += 'ComputeInOutScattering(_ig, length(_ig), _p, _qx, _qy);\n';
            }
        }
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.rm._mu
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_182);
        var1.push(ShaderElement.field_194);
        var1.push(ShaderElement.field_195);
        var1.push(ShaderElement.field_196);
        var1.push(ShaderElement.field_149);
        var1.push(ShaderElement.field_64);
        var1.push(ShaderElement.field_65);
        var1.push(ShaderElement.field_63);
        var1.push(ShaderElement.field_66);
        var1.push(ShaderElement.field_68);
        var1.push(ShaderElement.field_69);
        var1.push(ShaderElement.field_175);
        var1.push(ShaderElement.field_151);
        var1.push(ShaderElement.field_152);
        var1.push(ShaderElement.field_163);
        var1.push(ShaderElement.field_153);
        var1.push(ShaderElement.field_154);
        var1.push(ShaderElement.field_155);
        var1.push(ShaderElement.field_158);
        var1.push(ShaderElement.field_159);
        var1.push(ShaderElement.field_164);
        var1.push(ShaderElement.field_173);
        var1.push(ShaderElement.field_150);
        if (arg0.isEnabled(EffectType.field_290)) {
            var1.push(ShaderElement.field_86);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291)) {
            if (arg0.isEnabled(EffectType.field_313)) {
                var1.push(ShaderElement.field_71);
                var1.push(ShaderElement.field_103);
                var1.push(ShaderElement.field_104);
                var1.push(ShaderElement.field_105);
                var1.push(ShaderElement.field_106);
                var1.push(ShaderElement.field_107);
            }
        }
        var1.push(ShaderElement.field_146);
        return var1;
    }
}
