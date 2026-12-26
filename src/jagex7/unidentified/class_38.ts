import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.bmx.a
// 822 obf: bootstrap.bmx
export class class_38 {
    private constructor() {}

    // 822 obf: bootstrap.bmx._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.bmx._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'varying vec4 _kk;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'varying vec2 _kl;\n';
            var1 += 'uniform sampler2D _ba;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_124)) {
            if (arg0.isEnabled(EffectType.field_140)) {
                var1 += 'gl_FragColor=texture2D(_ba,vec2(_kl.s,_kl.t))*_kk;\n';
            } else {
                var1 += 'gl_FragColor=texture2D(_ba,vec2(_kl.s,_kl.t));\n';
            }
        } else if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'gl_FragColor=_kk;\n';
        }

        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.bmx._ni
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.field_124)) {
            var1.push(ShaderElement.field_260);
        }
        return var1;
    }
}
