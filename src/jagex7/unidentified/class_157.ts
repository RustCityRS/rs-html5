import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.qo.a
// 789 obf: bootstrap.qo
export class class_157 {
    private constructor() {}

    // 789 obf: bootstrap.qo._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.qo._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += 'const vec4 _wx=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'varying vec4 _ks;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'varying vec2 _ku;\n';
            var1 += 'uniform sampler2D _bb;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_597)) {
            if (arg0.isEnabled(EffectType.field_610)) {
                var1 += 'vec4 _xc=texture2D(_bb,vec2(_ku.s,_ku.t))*_ks;\n';
            } else {
                var1 += 'vec4 _xc=texture2D(_bb,vec2(_ku.s,_ku.t));\n';
            }
            if (arg0.isEnabled(EffectType.field_251)) {
                var1 += 'float _oj=dot(_xc,_wx);\n';
                var1 += '_xc=vec4(_oj,_oj,_oj,1);\n;';
            }
            var1 += 'gl_FragColor=_xc;';
        } else if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'gl_FragColor=_ks;\n';
        }

        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.qo._ng
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_357);
        }
        return var1;
    }
}
