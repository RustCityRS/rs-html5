import type { EffectList } from '../../../../effects/EffectList';
import { class_2 } from '../../../../../../unidentified/class_2';
import { class_19 } from '../../../../../../unidentified/class_19';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 831 obf: bootstrap.by.a
// 831 obf: bootstrap.by
export class WaterVS {
    private constructor() {}

    // 831 obf: bootstrap.by._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.by._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec4 _hh;\n';
        var1 += 'attribute vec4 _ib;\n';
        var1 += 'attribute vec4 _ic;\n';
        var1 += 'attribute float _ie;\n';
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644)) {
            var1 += 'uniform vec3 _fg;\n';
        }
        var1 += 'uniform mat4 _f;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat3 _g;\n';
        var1 += 'uniform mat3 _j;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat3 _k;\n';
        var1 += 'uniform float _gw;\n';
        var1 += 'uniform float _fc;\n';
        var1 += 'uniform vec4 _fi;\n';
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += 'uniform mat4 _bk;\n';
            var1 += 'const mat4 _pa=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        var1 += 'uniform vec2 _fk;\n';
        var1 += 'uniform float _fm;\n';
        var1 += 'uniform float _gd;\n';
        var1 += 'uniform int _fo;\n';
        var1 += 'uniform float _fq;\n';
        var1 += 'uniform float _fx;\n';
        var1 += 'uniform float _fy;\n';
        var1 += 'uniform float _ge;\n';
        var1 += 'uniform float _gt;\n';
        var1 += 'uniform vec4 _fr;\n';
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644)) {
            if (arg0.isEnabled(EffectType.field_658)) {
                var1 += 'uniform vec3 _o;\n';
                var1 += class_2.method_341(arg0);
            }
        }
        var1 += 'varying vec4 _xh;\n';
        var1 += 'varying vec4 _le;\n';
        var1 += 'varying vec3 _xi;\n';
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += 'varying vec4 _li;\n';
        }
        var1 += 'varying vec4 _lc;\n';
        var1 += 'varying vec4 _xk;\n';
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += class_2.method_342(arg0);
        }
        var1 += 'vec3 _baq(vec4 _ph, float _bap) {\nif (_fm==0.0 || _bap==0.0 || _gd==0.0) return _ph.xyz;\n';
        var1 += 'float _bas=(_ph.x-_fk.x*_fc)*(_fk.x/_bap);\n';
        var1 += 'float _bau=(_ph.z-_fk.y*_fc)*(_fk.y/_bap);\n';
        var1 += 'float _bav=_fm*(_ge>0.0?min((_ph.w/_ge),1.0):step(0.0,_ph.w));\n';
        var1 += 'float _bax=_ph.y+sin((_bas+_bau)/_gd)*_bav;\n';
        var1 += 'return vec3(_ph.x,_bax,_ph.z);\n';
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += class_2.method_343(arg0);
        }
        var1 += class_19.getSource(arg0);
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _bay=_hh*vec4(_fq,1.0,_fq,1.0);\n';
        var1 += '_bay.xyz=_k*_bay.xyz+vec3(0.0,_gw,0.0);\n';
        var1 += 'float _bap=length(_fk);\n';
        var1 += 'vec3 _bba=_baq(_bay,_bap);\n';
        var1 += '_lc=_f*vec4(_bba,1.0);\n';
        var1 += 'gl_Position=_c*_e*_lc;\n';
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += '_li=_pa*_bk*_lc;\n';
        }
        var1 += 'vec3 _bbc=_baq(vec4(_bay.x-_fq,_ic.z,_bay.z,_ic.w-_gt),_bap);\n';
        var1 += 'vec3 _bbd=_baq(vec4(_bay.x+_fq,_ib.z,_bay.z,_ib.w-_gt),_bap);\n';
        var1 += 'vec3 _bbe=_baq(vec4(_bay.x,_ic.x,_bay.z-_fq,_ic.y-_gt),_bap);\n';
        var1 += 'vec3 _bbf=_baq(vec4(_bay.x,_ib.x,_bay.z+_fq,_ib.y-_gt),_bap);\n';
        var1 += 'float _bbg=_bbc.y-_bbd.y;\n';
        var1 += 'float _bbh=_bbe.y-_bbf.y;\n';
        var1 += 'vec3 _pp=normalize(vec3(_bbg,_fq*2.0,_bbh));\n';
        var1 += '_xi=_pp;\n';
        var1 += '_le=vec4(_bbp(float(_fo)),1.0);\n';
        var1 += 'float _bbi=_bay.w+(_bba.y-_bay.y)-_gt;\n';
        var1 += '_le.a-=(1.0-min(_bbi/_fy,1.0));\n';
        var1 += 'float _bbj=smoothstep(0.0,_fx,_ie);\n';
        var1 += '_le.a*=_bbj;\n';
        var1 += '_le+=_fi;\n';
        var1 += 'vec2 _re=vec2(_bay.x/(_fr.x*_fr.w),_bay.z/(_fr.x*_fr.w));\n';
        var1 += 'vec3 _bbl=_j*vec3(_re.x+(_fc/_fr.x)*-_fk.x,0.0,_re.y+(_fc/_fr.x)*-_fk.y);\n';
        var1 += '_xk=vec4(_re.s,_re.t,_bbl.x,_bbl.z);\n';
        var1 += '_lc.w=_bbi;\n';
        var1 += '_xh.w=_fi.a+_bbj;\n';
        var1 += '_xh.xyz=-_e[3].xyz*mat3(_e);\n';
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644)) {
            if (arg0.isEnabled(EffectType.field_658)) {
                var1 += 'vec3 _iy=_lc.xyz-_xh.xyz;\n';
                var1 += 'ComputeInOutScattering(_iy, length(_iy), _o, _rp, _rr);\n';
            }
        }
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.by._oa
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_827);
        var1.push(ShaderElement.field_839);
        var1.push(ShaderElement.field_840);
        var1.push(ShaderElement.field_841);
        var1.push(ShaderElement.field_794);
        var1.push(ShaderElement.field_709);
        var1.push(ShaderElement.field_710);
        var1.push(ShaderElement.field_708);
        var1.push(ShaderElement.field_711);
        var1.push(ShaderElement.field_713);
        var1.push(ShaderElement.field_714);
        var1.push(ShaderElement.field_820);
        var1.push(ShaderElement.field_796);
        var1.push(ShaderElement.field_797);
        var1.push(ShaderElement.field_808);
        var1.push(ShaderElement.field_798);
        var1.push(ShaderElement.field_799);
        var1.push(ShaderElement.field_800);
        var1.push(ShaderElement.field_803);
        var1.push(ShaderElement.field_804);
        var1.push(ShaderElement.field_809);
        var1.push(ShaderElement.field_818);
        var1.push(ShaderElement.field_795);
        if (arg0.isEnabled(EffectType.field_668)) {
            var1.push(ShaderElement.field_731);
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644)) {
            if (arg0.isEnabled(EffectType.field_658)) {
                var1.push(ShaderElement.field_716);
                var1.push(ShaderElement.field_748);
                var1.push(ShaderElement.field_749);
                var1.push(ShaderElement.field_750);
                var1.push(ShaderElement.field_751);
                var1.push(ShaderElement.field_752);
            }
        }
        var1.push(ShaderElement.field_791);
        return var1;
    }
}
