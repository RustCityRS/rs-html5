import type { EffectList } from '../../../../effects/EffectList';
import { class_89 } from '../../../../../../unidentified/class_89';
import { class_57 } from '../../../../../../unidentified/class_57';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 854 obf: bootstrap.qc.a
// 854 obf: bootstrap.qc
export class WaterVS {
    private constructor() {}

    // 854 obf: bootstrap.qc._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.qc._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec4 _ha;\n';
        var1 += 'attribute vec4 _hr;\n';
        var1 += 'attribute vec4 _hs;\n';
        var1 += 'attribute float _ht;\n';
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86)) {
            var1 += 'uniform vec3 _fb;\n';
        }
        var1 += 'uniform mat4 _g;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat3 _h;\n';
        var1 += 'uniform mat3 _j;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat3 _k;\n';
        var1 += 'uniform float _gr;\n';
        var1 += 'uniform float _ex;\n';
        var1 += 'uniform vec4 _fc;\n';
        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += 'uniform mat4 _bi;\n';
            var1 += 'const mat4 _op=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        var1 += 'uniform vec2 _fd;\n';
        var1 += 'uniform float _fe;\n';
        var1 += 'uniform float _ga;\n';
        var1 += 'uniform int _fg;\n';
        var1 += 'uniform float _fi;\n';
        var1 += 'uniform float _fq;\n';
        var1 += 'uniform float _fs;\n';
        var1 += 'uniform float _gc;\n';
        var1 += 'uniform float _gp;\n';
        var1 += 'uniform vec4 _fk;\n';
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86)) {
            if (arg0.isEnabled(EffectType.field_100)) {
                var1 += 'uniform vec3 _n;\n';
                var1 += class_89.method_237(arg0);
            }
        }
        var1 += 'varying vec4 _xh;\n';
        var1 += 'varying vec4 _kr;\n';
        var1 += 'varying vec3 _xi;\n';
        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += 'varying vec4 _kw;\n';
        }
        var1 += 'varying vec4 _kq;\n';
        var1 += 'varying vec4 _xj;\n';
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += class_89.method_238(arg0);
        }
        var1 += 'vec3 _bao(vec4 _ov, float _ban) {\nif (_fe==0.0 || _ban==0.0 || _ga==0.0) return _ov.xyz;\n';
        var1 += 'float _bap=(_ov.x-_fd.x*_ex)*(_fd.x/_ban);\n';
        var1 += 'float _bar=(_ov.z-_fd.y*_ex)*(_fd.y/_ban);\n';
        var1 += 'float _bas=_fe*(_gc>0.0?min((_ov.w/_gc),1.0):step(0.0,_ov.w));\n';
        var1 += 'float _bat=_ov.y+sin((_bap+_bar)/_ga)*_bas;\n';
        var1 += 'return vec3(_ov.x,_bat,_ov.z);\n';
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += class_89.method_239(arg0);
        }
        var1 += class_57.getSource(arg0);
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _bau=_ha*vec4(_fi,1.0,_fi,1.0);\n';
        var1 += '_bau.xyz=_k*_bau.xyz+vec3(0.0,_gr,0.0);\n';
        var1 += 'float _ban=length(_fd);\n';
        var1 += 'vec3 _baw=_bao(_bau,_ban);\n';
        var1 += '_kq=_g*vec4(_baw,1.0);\n';
        var1 += 'gl_Position=_c*_e*_kq;\n';
        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += '_kw=_op*_bi*_kq;\n';
        }
        var1 += 'vec3 _bay=_bao(vec4(_bau.x-_fi,_hs.z,_bau.z,_hs.w-_gp),_ban);\n';
        var1 += 'vec3 _baz=_bao(vec4(_bau.x+_fi,_hr.z,_bau.z,_hr.w-_gp),_ban);\n';
        var1 += 'vec3 _bbb=_bao(vec4(_bau.x,_hs.x,_bau.z-_fi,_hs.y-_gp),_ban);\n';
        var1 += 'vec3 _bbd=_bao(vec4(_bau.x,_hr.x,_bau.z+_fi,_hr.y-_gp),_ban);\n';
        var1 += 'float _bbe=_bay.y-_baz.y;\n';
        var1 += 'float _bbg=_bbb.y-_bbd.y;\n';
        var1 += 'vec3 _pe=normalize(vec3(_bbe,_fi*2.0,_bbg));\n';
        var1 += '_xi=_pe;\n';
        var1 += '_kr=vec4(_bbo(float(_fg)),1.0);\n';
        var1 += 'float _bbh=_bau.w+(_baw.y-_bau.y)-_gp;\n';
        var1 += '_kr.a-=(1.0-min(_bbh/_fs,1.0));\n';
        var1 += 'float _bbj=smoothstep(0.0,_fq,_ht);\n';
        var1 += '_kr.a*=_bbj;\n';
        var1 += '_kr+=_fc;\n';
        var1 += 'vec2 _qx=vec2(_bau.x/(_fk.x*_fk.w),_bau.z/(_fk.x*_fk.w));\n';
        var1 += 'vec3 _bbl=_j*vec3(_qx.x+(_ex/_fk.x)*-_fd.x,0.0,_qx.y+(_ex/_fk.x)*-_fd.y);\n';
        var1 += '_xj=vec4(_qx.s,_qx.t,_bbl.x,_bbl.z);\n';
        var1 += '_kq.w=_bbh;\n';
        var1 += '_xh.w=_fc.a+_bbj;\n';
        var1 += '_xh.xyz=-_e[3].xyz*mat3(_e);\n';
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86)) {
            if (arg0.isEnabled(EffectType.field_100)) {
                var1 += 'vec3 _io=_kq.xyz-_xh.xyz;\n';
                var1 += 'ComputeInOutScattering(_io, length(_io), _n, _rl, _rn);\n';
            }
        }
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.qc._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_220);
        var1.push(ShaderElement.field_232);
        var1.push(ShaderElement.field_233);
        var1.push(ShaderElement.field_234);
        var1.push(ShaderElement.field_187);
        var1.push(ShaderElement.field_102);
        var1.push(ShaderElement.field_103);
        var1.push(ShaderElement.field_101);
        var1.push(ShaderElement.field_104);
        var1.push(ShaderElement.field_106);
        var1.push(ShaderElement.field_107);
        var1.push(ShaderElement.field_213);
        var1.push(ShaderElement.field_189);
        var1.push(ShaderElement.field_190);
        var1.push(ShaderElement.field_201);
        var1.push(ShaderElement.field_191);
        var1.push(ShaderElement.field_192);
        var1.push(ShaderElement.field_193);
        var1.push(ShaderElement.field_196);
        var1.push(ShaderElement.field_197);
        var1.push(ShaderElement.field_202);
        var1.push(ShaderElement.field_211);
        var1.push(ShaderElement.field_188);
        if (arg0.isEnabled(EffectType.field_253)) {
            var1.push(ShaderElement.field_124);
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86)) {
            if (arg0.isEnabled(EffectType.field_100)) {
                var1.push(ShaderElement.field_109);
                var1.push(ShaderElement.field_141);
                var1.push(ShaderElement.field_142);
                var1.push(ShaderElement.field_143);
                var1.push(ShaderElement.field_144);
                var1.push(ShaderElement.field_145);
            }
        }
        var1.push(ShaderElement.field_184);
        return var1;
    }
}
