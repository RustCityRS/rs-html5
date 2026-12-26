import type { EffectList } from '../../../../effects/EffectList';
import { class_183 } from '../../../../../../unidentified/class_183';
import { class_178 } from '../../../../../../unidentified/class_178';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 789 obf: bootstrap.nv.a
// 789 obf: bootstrap.nv
export class WaterVS {
    private constructor() {}

    // 789 obf: bootstrap.nv._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.nv._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec4 _hb;\n';
        var1 += 'attribute vec4 _hs;\n';
        var1 += 'attribute vec4 _ht;\n';
        var1 += 'attribute float _hu;\n';
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541)) {
            var1 += 'uniform vec3 _fi;\n';
        }
        var1 += 'uniform mat4 _g;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat3 _h;\n';
        var1 += 'uniform mat3 _k;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat3 _m;\n';
        var1 += 'uniform float _gp;\n';
        var1 += 'uniform float _fc;\n';
        var1 += 'uniform vec4 _fk;\n';
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += 'uniform mat4 _bm;\n';
            var1 += 'const mat4 _ot=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        var1 += 'uniform vec2 _fl;\n';
        var1 += 'uniform float _fm;\n';
        var1 += 'uniform float _gb;\n';
        var1 += 'uniform int _fo;\n';
        var1 += 'uniform float _fq;\n';
        var1 += 'uniform float _fv;\n';
        var1 += 'uniform float _fw;\n';
        var1 += 'uniform float _gc;\n';
        var1 += 'uniform float _gn;\n';
        var1 += 'uniform vec4 _fr;\n';
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541)) {
            if (arg0.isEnabled(EffectType.field_553)) {
                var1 += 'uniform vec3 _p;\n';
                var1 += class_183.method_462(arg0);
            }
        }
        var1 += 'varying vec4 _xe;\n';
        var1 += 'varying vec4 _ks;\n';
        var1 += 'varying vec3 _xg;\n';
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += 'varying vec4 _kx;\n';
        }
        var1 += 'varying vec4 _kr;\n';
        var1 += 'varying vec4 _xh;\n';
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_463(arg0);
        }
        var1 += 'vec3 _bae(vec4 _oz, float _bad) {\nif (_fm==0.0 || _bad==0.0 || _gb==0.0) return _oz.xyz;\n';
        var1 += 'float _bag=(_oz.x-_fl.x*_fc)*(_fl.x/_bad);\n';
        var1 += 'float _bai=(_oz.z-_fl.y*_fc)*(_fl.y/_bad);\n';
        var1 += 'float _baj=_fm*(_gc>0.0?min((_oz.w/_gc),1.0):step(0.0,_oz.w));\n';
        var1 += 'float _bak=_oz.y+sin((_bag+_bai)/_gb)*_baj;\n';
        var1 += 'return vec3(_oz.x,_bak,_oz.z);\n';
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_464(arg0);
        }
        var1 += class_178.getSource(arg0);
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _bam=_hb*vec4(_fq,1.0,_fq,1.0);\n';
        var1 += '_bam.xyz=_m*_bam.xyz+vec3(0.0,_gp,0.0);\n';
        var1 += 'float _bad=length(_fl);\n';
        var1 += 'vec3 _bao=_bae(_bam,_bad);\n';
        var1 += '_kr=_g*vec4(_bao,1.0);\n';
        var1 += 'gl_Position=_c*_e*_kr;\n';
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += '_kx=_ot*_bm*_kr;\n';
        }
        var1 += 'vec3 _bap=_bae(vec4(_bam.x-_fq,_ht.z,_bam.z,_ht.w-_gn),_bad);\n';
        var1 += 'vec3 _bar=_bae(vec4(_bam.x+_fq,_hs.z,_bam.z,_hs.w-_gn),_bad);\n';
        var1 += 'vec3 _bas=_bae(vec4(_bam.x,_ht.x,_bam.z-_fq,_ht.y-_gn),_bad);\n';
        var1 += 'vec3 _bau=_bae(vec4(_bam.x,_hs.x,_bam.z+_fq,_hs.y-_gn),_bad);\n';
        var1 += 'float _baw=_bap.y-_bar.y;\n';
        var1 += 'float _bay=_bas.y-_bau.y;\n';
        var1 += 'vec3 _ph=normalize(vec3(_baw,_fq*2.0,_bay));\n';
        var1 += '_xg=_ph;\n';
        var1 += '_ks=vec4(_bbh(float(_fo)),1.0);\n';
        var1 += 'float _baz=_bam.w+(_bao.y-_bam.y)-_gn;\n';
        var1 += '_ks.a-=(1.0-min(_baz/_fw,1.0));\n';
        var1 += 'float _bbb=smoothstep(0.0,_fv,_hu);\n';
        var1 += '_ks.a*=_bbb;\n';
        var1 += '_ks+=_fk;\n';
        var1 += 'vec2 _ra=vec2(_bam.x/(_fr.x*_fr.w),_bam.z/(_fr.x*_fr.w));\n';
        var1 += 'vec3 _bbd=_k*vec3(_ra.x+(_fc/_fr.x)*-_fl.x,0.0,_ra.y+(_fc/_fr.x)*-_fl.y);\n';
        var1 += '_xh=vec4(_ra.s,_ra.t,_bbd.x,_bbd.z);\n';
        var1 += '_kr.w=_baz;\n';
        var1 += '_xe.w=_fk.a+_bbb;\n';
        var1 += '_xe.xyz=-_e[3].xyz*mat3(_e);\n';
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541)) {
            if (arg0.isEnabled(EffectType.field_553)) {
                var1 += 'vec3 _im=_kr.xyz-_xe.xyz;\n';
                var1 += 'ComputeInOutScattering(_im, length(_im), _p, _rl, _rn);\n';
            }
        }
        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.nv._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_459);
        var1.push(ShaderElement.field_471);
        var1.push(ShaderElement.field_472);
        var1.push(ShaderElement.field_473);
        var1.push(ShaderElement.field_426);
        var1.push(ShaderElement.field_341);
        var1.push(ShaderElement.field_342);
        var1.push(ShaderElement.field_340);
        var1.push(ShaderElement.field_343);
        var1.push(ShaderElement.field_345);
        var1.push(ShaderElement.field_346);
        var1.push(ShaderElement.field_452);
        var1.push(ShaderElement.field_428);
        var1.push(ShaderElement.field_429);
        var1.push(ShaderElement.field_440);
        var1.push(ShaderElement.field_430);
        var1.push(ShaderElement.field_431);
        var1.push(ShaderElement.field_432);
        var1.push(ShaderElement.field_435);
        var1.push(ShaderElement.field_436);
        var1.push(ShaderElement.field_441);
        var1.push(ShaderElement.field_450);
        var1.push(ShaderElement.field_427);
        if (arg0.isEnabled(EffectType.field_251)) {
            var1.push(ShaderElement.field_363);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541)) {
            if (arg0.isEnabled(EffectType.field_553)) {
                var1.push(ShaderElement.field_348);
                var1.push(ShaderElement.field_380);
                var1.push(ShaderElement.field_381);
                var1.push(ShaderElement.field_382);
                var1.push(ShaderElement.field_383);
                var1.push(ShaderElement.field_384);
            }
        }
        var1.push(ShaderElement.field_423);
        return var1;
    }
}
