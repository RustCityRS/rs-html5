import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 854 obf: bootstrap.iu.a
// 854 obf: bootstrap.iu
export class ModelBillboardVS {
    private constructor() {}

    // 854 obf: bootstrap.iu._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.iu._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec4 _ha;\n';
        var1 += 'attribute vec4 _he;\n';
        var1 += 'attribute vec4 _hl;\n';
        var1 += 'attribute vec4 _hx;\n';
        if (arg0.isEnabled(EffectType.field_318) || arg0.isEnabled(EffectType.field_310)) {
            var1 += 'attribute vec4 _hh;\n';
        }
        var1 += 'attribute vec4 _ia;\n';
        var1 += 'const float _pi=3.14159265358979323846264;\n';
        var1 += 'uniform mat4 _g;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform vec4 _fc;\n';
        if (arg0.isEnabled(EffectType.field_318)) {
            var1 += 'uniform vec4 _bc[' + 3 * AnimationConstants.field_346 + '];\n';
            var1 += 'uniform vec4 _bd[' + AnimationConstants.field_347 + '];\n';
            var1 += 'uniform vec4 _be[' + AnimationConstants.field_348 * 2 + '];\n';
        }
        var1 += 'varying vec4 _kr;\n';
        var1 += 'varying vec4 _kt;\n';
        var1 += 'varying vec4 _oq;\n';
        if (arg0.isEnabled(EffectType.field_310)) {
            var1 += 'varying float _ln;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec2 _jo=_hl.xy;\n';
        var1 += 'float _pk=_ia.x;\n';
        if (arg0.isEnabled(EffectType.field_318)) {
            var1 += 'int _or=int(_hh.y*3.0);\n';
            var1 += 'mat4 _pm=mat4(';
            var1 += 'vec4(_bc[_or].xyz,0.0),';
            var1 += 'vec4(_bc[_or].w,_bc[_or+1].xy,0.0),';
            var1 += 'vec4(_bc[_or+1].zw,_bc[_or+2].x,0.0),';
            var1 += 'vec4(_bc[_or+2].yzw,1.0));\n';
            var1 += 'vec4 _po=_e*_g*_pm*vec4(_ha.xyz,1.0);\n';
            var1 += '_po.xy+=_be[int(_hh.w)].xy;\n';
            var1 += '_jo.xy*=_be[int(_hh.w)].zw;\n';
            var1 += '_pk+=_be[int(_hh.w)+1].x;\n';
        } else {
            var1 += 'vec4 _po=_e*_g*vec4(_ha.xyz,1.0);\n';
        }
        var1 += '_pk=(_pk*2.0*_pi)/256.0;\n';
        var1 += '_jo.x*=cos(_pk);\n';
        var1 += '_jo.y*=sin(_pk);\n';
        var1 += '_po.xy+=_jo.xy;\n';
        var1 += '_po.z+=_ha.w;\n';
        var1 += 'gl_Position=_c*_po;\n';
        var1 += '_kr=_he;\n';
        if (arg0.isEnabled(EffectType.field_318)) {
            var1 += '_kr.a+=_bd[int(_hh.z)].a;\n';
            var1 += '_kr.a=clamp(_kr.a,0.0,1.0);\n';
        }
        var1 += '_kr+=_fc;\n';
        var1 += '_kt=_hl;\n';
        var1 += '_kt.x=_ia.y;\n';
        var1 += '_kt.y=_ia.z;\n';
        var1 += '_oq=_hx;\n';
        if (arg0.isEnabled(EffectType.field_310)) {
            var1 += '_ln=_hh.x;\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 854 obf: bootstrap.iu._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_220);
        var1.push(ShaderElement.field_222);
        var1.push(ShaderElement.field_227);
        var1.push(ShaderElement.field_237);
        if (arg0.isEnabled(EffectType.field_318) || arg0.isEnabled(EffectType.field_310)) {
            var1.push(ShaderElement.field_224);
        }
        var1.push(ShaderElement.field_239);
        var1.push(ShaderElement.field_102);
        var1.push(ShaderElement.field_103);
        var1.push(ShaderElement.field_101);
        var1.push(ShaderElement.field_188);
        if (arg0.isEnabled(EffectType.field_318)) {
            var1.push(ShaderElement.field_120);
            var1.push(ShaderElement.field_121);
            var1.push(ShaderElement.field_122);
        }
        return var1;
    }
}
