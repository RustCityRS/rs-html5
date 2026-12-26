import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 780 obf: bootstrap.bkf.a
// 780 obf: bootstrap.bkf
export class ModelBillboardVS {
    private constructor() {}

    // 780 obf: bootstrap.bkf._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.bkf._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec4 _gu;\n';
        var1 += 'attribute vec4 _gw;\n';
        var1 += 'attribute vec4 _hd;\n';
        var1 += 'attribute vec4 _hr;\n';
        if (arg0.isEnabled(EffectType.field_300) || arg0.isEnabled(EffectType.field_289)) {
            var1 += 'attribute vec4 _gz;\n';
        }
        var1 += 'attribute vec4 _hu;\n';
        var1 += 'const float _pb=3.14159265358979323846264;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'uniform vec4 _fb;\n';
        if (arg0.isEnabled(EffectType.field_300)) {
            var1 += 'uniform vec4 _bc[' + 3 * AnimationConstants.field_478 + '];\n';
            var1 += 'uniform vec4 _bd[' + AnimationConstants.field_479 + '];\n';
            var1 += 'uniform vec4 _bf[' + AnimationConstants.field_480 * 2 + '];\n';
        }
        var1 += 'varying vec4 _kl;\n';
        var1 += 'varying vec4 _kn;\n';
        var1 += 'varying vec4 _ol;\n';
        if (arg0.isEnabled(EffectType.field_289)) {
            var1 += 'varying float _lk;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec2 _jf=_hd.xy;\n';
        var1 += 'float _pd=_hu.x;\n';
        if (arg0.isEnabled(EffectType.field_300)) {
            var1 += 'int _om=int(_gz.y*3.0);\n';
            var1 += 'mat4 _pf=mat4(';
            var1 += 'vec4(_bc[_om].xyz,0.0),';
            var1 += 'vec4(_bc[_om].w,_bc[_om+1].xy,0.0),';
            var1 += 'vec4(_bc[_om+1].zw,_bc[_om+2].x,0.0),';
            var1 += 'vec4(_bc[_om+2].yzw,1.0));\n';
            var1 += 'vec4 _ph=_d*_e*_pf*vec4(_gu.xyz,1.0);\n';
            var1 += '_ph.xy+=_bf[int(_gz.w)].xy;\n';
            var1 += '_jf.xy*=_bf[int(_gz.w)].zw;\n';
            var1 += '_pd+=_bf[int(_gz.w)+1].x;\n';
        } else {
            var1 += 'vec4 _ph=_d*_e*vec4(_gu.xyz,1.0);\n';
        }
        var1 += '_pd=(_pd*2.0*_pb)/256.0;\n';
        var1 += '_jf.x*=cos(_pd);\n';
        var1 += '_jf.y*=sin(_pd);\n';
        var1 += '_ph.xy+=_jf.xy;\n';
        var1 += '_ph.z+=_gu.w;\n';
        var1 += 'gl_Position=_b*_ph;\n';
        var1 += '_kl=_gw;\n';
        if (arg0.isEnabled(EffectType.field_300)) {
            var1 += '_kl.a+=_bd[int(_gz.z)].a;\n';
            var1 += '_kl.a=clamp(_kl.a,0.0,1.0);\n';
        }
        var1 += '_kl+=_fb;\n';
        var1 += '_kn=_hd;\n';
        var1 += '_kn.x=_hu.y;\n';
        var1 += '_kn.y=_hu.z;\n';
        var1 += '_ol=_hr;\n';
        if (arg0.isEnabled(EffectType.field_289)) {
            var1 += '_lk=_gz.x;\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 780 obf: bootstrap.bkf._mu
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_182);
        var1.push(ShaderElement.field_184);
        var1.push(ShaderElement.field_189);
        var1.push(ShaderElement.field_199);
        if (arg0.isEnabled(EffectType.field_300) || arg0.isEnabled(EffectType.field_289)) {
            var1.push(ShaderElement.field_186);
        }
        var1.push(ShaderElement.field_201);
        var1.push(ShaderElement.field_64);
        var1.push(ShaderElement.field_65);
        var1.push(ShaderElement.field_63);
        var1.push(ShaderElement.field_150);
        if (arg0.isEnabled(EffectType.field_300)) {
            var1.push(ShaderElement.field_82);
            var1.push(ShaderElement.field_83);
            var1.push(ShaderElement.field_84);
        }
        return var1;
    }
}
