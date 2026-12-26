import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bxy.a
// 780 obf: bootstrap.bxy
export class class_101 {
    private constructor() {}

    // 780 obf: bootstrap.bxy._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bxy._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'varying vec4 _kl;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'varying vec2 _kn;\n';
            var1 += 'uniform sampler2D _ba;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_288)) {
            if (arg0.isEnabled(EffectType.field_304)) {
                var1 += 'gl_FragColor=texture2D(_ba,vec2(_kn.s,_kn.t))*_kl;\n';
            } else {
                var1 += 'gl_FragColor=texture2D(_ba,vec2(_kn.s,_kn.t));\n';
            }
        } else if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'gl_FragColor=_kl;\n';
        }

        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.bxy._mu
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_80);
        }
        return var1;
    }
}
