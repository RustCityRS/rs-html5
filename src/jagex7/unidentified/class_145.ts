import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.ph.a
// 780 obf: bootstrap.ph
export class class_145 {
    private constructor() {}

    // 780 obf: bootstrap.ph._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.ph._mq
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform sampler2D _cu;\nvoid main(void) {\n	vec4 _mz=texture2D(_ct,_im);\n	vec4 _nb=texture2D(_cu,_im);\n';
        if (arg0.isEnabled(EffectType.field_292)) {
            var1 += '	gl_FragColor=vec4(_nb.rgb, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_mz.rgb*_nb.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.ph._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_111);
        return var1;
    }
}
