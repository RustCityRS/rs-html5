import type { EffectList } from '../../../../effects/EffectList';
import { class_75 } from '../../../../../../unidentified/class_75';
import { class_13 } from '../../../../../../unidentified/class_13';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 822 obf: bootstrap.bmo.a
// 822 obf: bootstrap.bmo
export class WaterVS {
    private constructor() {}

    // 822 obf: bootstrap.bmo._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.bmo._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec4 _gs;\n';
        var1 += 'attribute vec4 _hi;\n';
        var1 += 'attribute vec4 _hj;\n';
        var1 += 'attribute float _hl;\n';
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127)) {
            var1 += 'uniform vec3 _ex;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat3 _g;\n';
        var1 += 'uniform mat3 _i;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat3 _j;\n';
        var1 += 'uniform float _gj;\n';
        var1 += 'uniform float _et;\n';
        var1 += 'uniform vec4 _ez;\n';
        if (arg0.isEnabled(EffectType.field_126)) {
            var1 += 'uniform mat4 _bi;\n';
            var1 += 'const mat4 _oj=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        var1 += 'uniform vec2 _fb;\n';
        var1 += 'uniform float _fd;\n';
        var1 += 'uniform float _fq;\n';
        var1 += 'uniform int _fe;\n';
        var1 += 'uniform float _ff;\n';
        var1 += 'uniform float _fl;\n';
        var1 += 'uniform float _fm;\n';
        var1 += 'uniform float _fr;\n';
        var1 += 'uniform float _gg;\n';
        var1 += 'uniform vec4 _fg;\n';
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127)) {
            if (arg0.isEnabled(EffectType.field_149)) {
                var1 += 'uniform vec3 _m;\n';
                var1 += class_75.method_220(arg0);
            }
        }
        var1 += 'varying vec4 _wl;\n';
        var1 += 'varying vec4 _kk;\n';
        var1 += 'varying vec3 _wn;\n';
        if (arg0.isEnabled(EffectType.field_126)) {
            var1 += 'varying vec4 _ko;\n';
        }
        var1 += 'varying vec4 _ki;\n';
        var1 += 'varying vec4 _wp;\n';
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_221(arg0);
        }
        var1 += 'vec3 _zt(vec4 _op, float _zr) {\nif (_fd==0.0 || _zr==0.0 || _fq==0.0) return _op.xyz;\n';
        var1 += 'float _zv=(_op.x-_fb.x*_et)*(_fb.x/_zr);\n';
        var1 += 'float _zw=(_op.z-_fb.y*_et)*(_fb.y/_zr);\n';
        var1 += 'float _zx=_fd*(_fr>0.0?min((_op.w/_fr),1.0):step(0.0,_op.w));\n';
        var1 += 'float _zy=_op.y+sin((_zv+_zw)/_fq)*_zx;\n';
        var1 += 'return vec3(_op.x,_zy,_op.z);\n';
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_222(arg0);
        }
        var1 += class_13.getSource(arg0);
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _zz=_gs*vec4(_ff,1.0,_ff,1.0);\n';
        var1 += '_zz.xyz=_j*_zz.xyz+vec3(0.0,_gj,0.0);\n';
        var1 += 'float _zr=length(_fb);\n';
        var1 += 'vec3 _bab=_zt(_zz,_zr);\n';
        var1 += '_ki=_e*vec4(_bab,1.0);\n';
        var1 += 'gl_Position=_c*_d*_ki;\n';
        if (arg0.isEnabled(EffectType.field_126)) {
            var1 += '_ko=_oj*_bi*_ki;\n';
        }
        var1 += 'vec3 _bac=_zt(vec4(_zz.x-_ff,_hj.z,_zz.z,_hj.w-_gg),_zr);\n';
        var1 += 'vec3 _bad=_zt(vec4(_zz.x+_ff,_hi.z,_zz.z,_hi.w-_gg),_zr);\n';
        var1 += 'vec3 _baf=_zt(vec4(_zz.x,_hj.x,_zz.z-_ff,_hj.y-_gg),_zr);\n';
        var1 += 'vec3 _bah=_zt(vec4(_zz.x,_hi.x,_zz.z+_ff,_hi.y-_gg),_zr);\n';
        var1 += 'float _baj=_bac.y-_bad.y;\n';
        var1 += 'float _bak=_baf.y-_bah.y;\n';
        var1 += 'vec3 _ox=normalize(vec3(_baj,_ff*2.0,_bak));\n';
        var1 += '_wn=_ox;\n';
        var1 += '_kk=vec4(_baq(float(_fe)),1.0);\n';
        var1 += 'float _bal=_zz.w+(_bab.y-_zz.y)-_gg;\n';
        var1 += '_kk.a-=(1.0-min(_bal/_fm,1.0));\n';
        var1 += 'float _bam=smoothstep(0.0,_fl,_hl);\n';
        var1 += '_kk.a*=_bam;\n';
        var1 += '_kk+=_ez;\n';
        var1 += 'vec2 _qo=vec2(_zz.x/(_fg.x*_fg.w),_zz.z/(_fg.x*_fg.w));\n';
        var1 += 'vec3 _ban=_i*vec3(_qo.x+(_et/_fg.x)*-_fb.x,0.0,_qo.y+(_et/_fg.x)*-_fb.y);\n';
        var1 += '_wp=vec4(_qo.s,_qo.t,_ban.x,_ban.z);\n';
        var1 += '_ki.w=_bal;\n';
        var1 += '_wl.w=_ez.a+_bam;\n';
        var1 += '_wl.xyz=-_d[3].xyz*mat3(_d);\n';
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127)) {
            if (arg0.isEnabled(EffectType.field_149)) {
                var1 += 'vec3 _ie=_ki.xyz-_wl.xyz;\n';
                var1 += 'ComputeInOutScattering(_ie, length(_ie), _m, _rb, _rc);\n';
            }
        }
        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.bmo._ni
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_362);
        var1.push(ShaderElement.field_374);
        var1.push(ShaderElement.field_375);
        var1.push(ShaderElement.field_376);
        var1.push(ShaderElement.field_329);
        var1.push(ShaderElement.field_244);
        var1.push(ShaderElement.field_245);
        var1.push(ShaderElement.field_243);
        var1.push(ShaderElement.field_246);
        var1.push(ShaderElement.field_248);
        var1.push(ShaderElement.field_249);
        var1.push(ShaderElement.field_355);
        var1.push(ShaderElement.field_331);
        var1.push(ShaderElement.field_332);
        var1.push(ShaderElement.field_343);
        var1.push(ShaderElement.field_333);
        var1.push(ShaderElement.field_334);
        var1.push(ShaderElement.field_335);
        var1.push(ShaderElement.field_338);
        var1.push(ShaderElement.field_339);
        var1.push(ShaderElement.field_344);
        var1.push(ShaderElement.field_353);
        var1.push(ShaderElement.field_330);
        if (arg0.isEnabled(EffectType.field_126)) {
            var1.push(ShaderElement.field_266);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127)) {
            if (arg0.isEnabled(EffectType.field_149)) {
                var1.push(ShaderElement.field_251);
                var1.push(ShaderElement.field_283);
                var1.push(ShaderElement.field_284);
                var1.push(ShaderElement.field_285);
                var1.push(ShaderElement.field_286);
                var1.push(ShaderElement.field_287);
            }
        }
        var1.push(ShaderElement.field_326);
        return var1;
    }
}
