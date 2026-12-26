import type { EffectList } from '../../../../effects/EffectList';
import { class_27 } from '../../../../../../unidentified/class_27';
import { class_151 } from '../../../../../../unidentified/class_151';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 783 obf: bootstrap.bgf.a
// 783 obf: bootstrap.bgf
export class WaterVS {
    private constructor() {}

    // 783 obf: bootstrap.bgf._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.bgf._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec4 _gz;\n';
        var1 += 'attribute vec4 _ht;\n';
        var1 += 'attribute vec4 _hu;\n';
        var1 += 'attribute float _hv;\n';
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369)) {
            var1 += 'uniform vec3 _fe;\n';
        }
        var1 += 'uniform mat4 _g;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat3 _h;\n';
        var1 += 'uniform mat3 _l;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat3 _n;\n';
        var1 += 'uniform float _go;\n';
        var1 += 'uniform float _ez;\n';
        var1 += 'uniform vec4 _fg;\n';
        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += 'uniform mat4 _bo;\n';
            var1 += 'const mat4 _ot=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        var1 += 'uniform vec2 _fh;\n';
        var1 += 'uniform float _fi;\n';
        var1 += 'uniform float _fw;\n';
        var1 += 'uniform int _fj;\n';
        var1 += 'uniform float _fl;\n';
        var1 += 'uniform float _fp;\n';
        var1 += 'uniform float _fq;\n';
        var1 += 'uniform float _fx;\n';
        var1 += 'uniform float _gl;\n';
        var1 += 'uniform vec4 _fm;\n';
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369)) {
            if (arg0.isEnabled(EffectType.field_382)) {
                var1 += 'uniform vec3 _q;\n';
                var1 += class_151.method_669(arg0);
            }
        }
        var1 += 'varying vec4 _wz;\n';
        var1 += 'varying vec4 _ku;\n';
        var1 += 'varying vec3 _xb;\n';
        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += 'varying vec4 _ky;\n';
        }
        var1 += 'varying vec4 _kt;\n';
        var1 += 'varying vec4 _xc;\n';
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_670(arg0);
        }
        var1 += 'vec3 _bah(vec4 _oy, float _baf) {\nif (_fi==0.0 || _baf==0.0 || _fw==0.0) return _oy.xyz;\n';
        var1 += 'float _bai=(_oy.x-_fh.x*_ez)*(_fh.x/_baf);\n';
        var1 += 'float _baj=(_oy.z-_fh.y*_ez)*(_fh.y/_baf);\n';
        var1 += 'float _bak=_fi*(_fx>0.0?min((_oy.w/_fx),1.0):step(0.0,_oy.w));\n';
        var1 += 'float _bam=_oy.y+sin((_bai+_baj)/_fw)*_bak;\n';
        var1 += 'return vec3(_oy.x,_bam,_oy.z);\n';
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_671(arg0);
        }
        var1 += class_27.getSource(arg0);
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _bao=_gz*vec4(_fl,1.0,_fl,1.0);\n';
        var1 += '_bao.xyz=_n*_bao.xyz+vec3(0.0,_go,0.0);\n';
        var1 += 'float _baf=length(_fh);\n';
        var1 += 'vec3 _bap=_bah(_bao,_baf);\n';
        var1 += '_kt=_g*vec4(_bap,1.0);\n';
        var1 += 'gl_Position=_c*_e*_kt;\n';
        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += '_ky=_ot*_bo*_kt;\n';
        }
        var1 += 'vec3 _baq=_bah(vec4(_bao.x-_fl,_hu.z,_bao.z,_hu.w-_gl),_baf);\n';
        var1 += 'vec3 _bar=_bah(vec4(_bao.x+_fl,_ht.z,_bao.z,_ht.w-_gl),_baf);\n';
        var1 += 'vec3 _bat=_bah(vec4(_bao.x,_hu.x,_bao.z-_fl,_hu.y-_gl),_baf);\n';
        var1 += 'vec3 _bau=_bah(vec4(_bao.x,_ht.x,_bao.z+_fl,_ht.y-_gl),_baf);\n';
        var1 += 'float _baw=_baq.y-_bar.y;\n';
        var1 += 'float _bax=_bat.y-_bau.y;\n';
        var1 += 'vec3 _pe=normalize(vec3(_baw,_fl*2.0,_bax));\n';
        var1 += '_xb=_pe;\n';
        var1 += '_ku=vec4(_bbi(float(_fj)),1.0);\n';
        var1 += 'float _baz=_bao.w+(_bap.y-_bao.y)-_gl;\n';
        var1 += '_ku.a-=(1.0-min(_baz/_fq,1.0));\n';
        var1 += 'float _bbb=smoothstep(0.0,_fp,_hv);\n';
        var1 += '_ku.a*=_bbb;\n';
        var1 += '_ku+=_fg;\n';
        var1 += 'vec2 _qu=vec2(_bao.x/(_fm.x*_fm.w),_bao.z/(_fm.x*_fm.w));\n';
        var1 += 'vec3 _bbc=_l*vec3(_qu.x+(_ez/_fm.x)*-_fh.x,0.0,_qu.y+(_ez/_fm.x)*-_fh.y);\n';
        var1 += '_xc=vec4(_qu.s,_qu.t,_bbc.x,_bbc.z);\n';
        var1 += '_kt.w=_baz;\n';
        var1 += '_wz.w=_fg.a+_bbb;\n';
        var1 += '_wz.xyz=-_e[3].xyz*mat3(_e);\n';
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369)) {
            if (arg0.isEnabled(EffectType.field_382)) {
                var1 += 'vec3 _ip=_kt.xyz-_wz.xyz;\n';
                var1 += 'ComputeInOutScattering(_ip, length(_ip), _q, _rh, _ri);\n';
            }
        }
        var1 += '}';
        return var1;
    }

    // 783 obf: bootstrap.bgf._nf
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_348);
        var1.push(ShaderElement.field_360);
        var1.push(ShaderElement.field_361);
        var1.push(ShaderElement.field_362);
        var1.push(ShaderElement.field_315);
        var1.push(ShaderElement.field_230);
        var1.push(ShaderElement.field_231);
        var1.push(ShaderElement.field_229);
        var1.push(ShaderElement.field_232);
        var1.push(ShaderElement.field_234);
        var1.push(ShaderElement.field_235);
        var1.push(ShaderElement.field_341);
        var1.push(ShaderElement.field_317);
        var1.push(ShaderElement.field_318);
        var1.push(ShaderElement.field_329);
        var1.push(ShaderElement.field_319);
        var1.push(ShaderElement.field_320);
        var1.push(ShaderElement.field_321);
        var1.push(ShaderElement.field_324);
        var1.push(ShaderElement.field_325);
        var1.push(ShaderElement.field_330);
        var1.push(ShaderElement.field_339);
        var1.push(ShaderElement.field_316);
        if (arg0.isEnabled(EffectType.field_151)) {
            var1.push(ShaderElement.field_252);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369)) {
            if (arg0.isEnabled(EffectType.field_382)) {
                var1.push(ShaderElement.field_237);
                var1.push(ShaderElement.field_269);
                var1.push(ShaderElement.field_270);
                var1.push(ShaderElement.field_271);
                var1.push(ShaderElement.field_272);
                var1.push(ShaderElement.field_273);
            }
        }
        var1.push(ShaderElement.field_312);
        return var1;
    }
}
