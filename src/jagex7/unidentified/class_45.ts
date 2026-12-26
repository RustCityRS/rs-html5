import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.bth.a
// 855 obf: bootstrap.bth
export class class_45 {
    private constructor() {}

    // 855 obf: bootstrap.bth._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.bth._nk
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform sampler2D _cy;\nvoid main(void) {\n	vec4 _nk=texture2D(_cx,_ix);\n	vec4 _nl=texture2D(_cy,_ix);\n';
        if (arg0.isEnabled(EffectType.field_629)) {
            var1 += '	gl_FragColor=vec4(_nl.rgb, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_nk.rgb*_nl.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.bth._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_219);
        return var1;
    }
}
