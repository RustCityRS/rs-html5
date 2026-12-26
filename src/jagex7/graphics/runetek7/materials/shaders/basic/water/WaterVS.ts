import type { EffectList } from '../../../../effects/EffectList';
import { class_41 } from '../../../../../../unidentified/class_41';
import { class_7 } from '../../../../../../unidentified/class_7';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 855 obf: bootstrap.blf.a
// 855 obf: bootstrap.blf
export class WaterVS {
    private constructor() {}

    // 855 obf: bootstrap.blf._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.blf._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec4 _hg;\n';
        var1 += 'attribute vec4 _hx;\n';
        var1 += 'attribute vec4 _hy;\n';
        var1 += 'attribute float _hz;\n';
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628)) {
            var1 += 'uniform vec3 _fh;\n';
        }
        var1 += 'uniform mat4 _f;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat3 _g;\n';
        var1 += 'uniform mat3 _j;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat3 _l;\n';
        var1 += 'uniform float _gw;\n';
        var1 += 'uniform float _fe;\n';
        var1 += 'uniform vec4 _fj;\n';
        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += 'uniform mat4 _bj;\n';
            var1 += 'const mat4 _os=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        var1 += 'uniform vec2 _fk;\n';
        var1 += 'uniform float _fm;\n';
        var1 += 'uniform float _gc;\n';
        var1 += 'uniform int _fo;\n';
        var1 += 'uniform float _fp;\n';
        var1 += 'uniform float _fv;\n';
        var1 += 'uniform float _fw;\n';
        var1 += 'uniform float _ge;\n';
        var1 += 'uniform float _gs;\n';
        var1 += 'uniform vec4 _fr;\n';
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628)) {
            if (arg0.isEnabled(EffectType.field_650)) {
                var1 += 'uniform vec3 _n;\n';
                var1 += class_7.method_364(arg0);
            }
        }
        var1 += 'varying vec4 _xc;\n';
        var1 += 'varying vec4 _kz;\n';
        var1 += 'varying vec3 _xe;\n';
        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += 'varying vec4 _ld;\n';
        }
        var1 += 'varying vec4 _ky;\n';
        var1 += 'varying vec4 _xg;\n';
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_365(arg0);
        }
        var1 += 'vec3 _bae(vec4 _oy, float _bad) {\nif (_fm==0.0 || _bad==0.0 || _gc==0.0) return _oy.xyz;\n';
        var1 += 'float _bag=(_oy.x-_fk.x*_fe)*(_fk.x/_bad);\n';
        var1 += 'float _bah=(_oy.z-_fk.y*_fe)*(_fk.y/_bad);\n';
        var1 += 'float _bai=_fm*(_ge>0.0?min((_oy.w/_ge),1.0):step(0.0,_oy.w));\n';
        var1 += 'float _bak=_oy.y+sin((_bag+_bah)/_gc)*_bai;\n';
        var1 += 'return vec3(_oy.x,_bak,_oy.z);\n';
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_366(arg0);
        }
        var1 += class_41.getSource(arg0);
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _bam=_hg*vec4(_fp,1.0,_fp,1.0);\n';
        var1 += '_bam.xyz=_l*_bam.xyz+vec3(0.0,_gw,0.0);\n';
        var1 += 'float _bad=length(_fk);\n';
        var1 += 'vec3 _ban=_bae(_bam,_bad);\n';
        var1 += '_ky=_f*vec4(_ban,1.0);\n';
        var1 += 'gl_Position=_c*_e*_ky;\n';
        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += '_ld=_os*_bj*_ky;\n';
        }
        var1 += 'vec3 _bao=_bae(vec4(_bam.x-_fp,_hy.z,_bam.z,_hy.w-_gs),_bad);\n';
        var1 += 'vec3 _bap=_bae(vec4(_bam.x+_fp,_hx.z,_bam.z,_hx.w-_gs),_bad);\n';
        var1 += 'vec3 _baq=_bae(vec4(_bam.x,_hy.x,_bam.z-_fp,_hy.y-_gs),_bad);\n';
        var1 += 'vec3 _bar=_bae(vec4(_bam.x,_hx.x,_bam.z+_fp,_hx.y-_gs),_bad);\n';
        var1 += 'float _bas=_bao.y-_bap.y;\n';
        var1 += 'float _bat=_baq.y-_bar.y;\n';
        var1 += 'vec3 _pf=normalize(vec3(_bas,_fp*2.0,_bat));\n';
        var1 += '_xe=_pf;\n';
        var1 += '_kz=vec4(_bbd(float(_fo)),1.0);\n';
        var1 += 'float _bav=_bam.w+(_ban.y-_bam.y)-_gs;\n';
        var1 += '_kz.a-=(1.0-min(_bav/_fw,1.0));\n';
        var1 += 'float _bax=smoothstep(0.0,_fv,_hz);\n';
        var1 += '_kz.a*=_bax;\n';
        var1 += '_kz+=_fj;\n';
        var1 += 'vec2 _qu=vec2(_bam.x/(_fr.x*_fr.w),_bam.z/(_fr.x*_fr.w));\n';
        var1 += 'vec3 _baz=_j*vec3(_qu.x+(_fe/_fr.x)*-_fk.x,0.0,_qu.y+(_fe/_fr.x)*-_fk.y);\n';
        var1 += '_xg=vec4(_qu.s,_qu.t,_baz.x,_baz.z);\n';
        var1 += '_ky.w=_bav;\n';
        var1 += '_xc.w=_fj.a+_bax;\n';
        var1 += '_xc.xyz=-_e[3].xyz*mat3(_e);\n';
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628)) {
            if (arg0.isEnabled(EffectType.field_650)) {
                var1 += 'vec3 _is=_ky.xyz-_xc.xyz;\n';
                var1 += 'ComputeInOutScattering(_is, length(_is), _n, _re, _rf);\n';
            }
        }
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.blf._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_302);
        var1.push(ShaderElement.field_303);
        var1.push(ShaderElement.field_304);
        var1.push(ShaderElement.field_257);
        var1.push(ShaderElement.field_172);
        var1.push(ShaderElement.field_173);
        var1.push(ShaderElement.field_171);
        var1.push(ShaderElement.field_174);
        var1.push(ShaderElement.field_176);
        var1.push(ShaderElement.field_177);
        var1.push(ShaderElement.field_283);
        var1.push(ShaderElement.field_259);
        var1.push(ShaderElement.field_260);
        var1.push(ShaderElement.field_271);
        var1.push(ShaderElement.field_261);
        var1.push(ShaderElement.field_262);
        var1.push(ShaderElement.field_263);
        var1.push(ShaderElement.field_266);
        var1.push(ShaderElement.field_267);
        var1.push(ShaderElement.field_272);
        var1.push(ShaderElement.field_281);
        var1.push(ShaderElement.field_258);
        if (arg0.isEnabled(EffectType.field_103)) {
            var1.push(ShaderElement.field_194);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628)) {
            if (arg0.isEnabled(EffectType.field_650)) {
                var1.push(ShaderElement.field_179);
                var1.push(ShaderElement.field_211);
                var1.push(ShaderElement.field_212);
                var1.push(ShaderElement.field_213);
                var1.push(ShaderElement.field_214);
                var1.push(ShaderElement.field_215);
            }
        }
        var1.push(ShaderElement.field_254);
        return var1;
    }
}
