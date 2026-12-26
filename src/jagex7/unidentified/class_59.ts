import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bmh.a
// 789 obf: bootstrap.bmh
export class class_59 {
    private constructor() {}

    // 789 obf: bootstrap.bmh._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bmh._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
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
                var1 += 'gl_FragColor=texture2D(_bb,vec2(_ku.s,_ku.t))*_ks;\n';
            } else {
                var1 += 'gl_FragColor=texture2D(_bb,vec2(_ku.s,_ku.t));\n';
            }
        } else if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'gl_FragColor=_ks;\n';
        }

        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.bmh._ng
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_357);
        }
        return var1;
    }
}
