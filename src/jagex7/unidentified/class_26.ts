import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.bie.a
// 831 obf: bootstrap.bie
export class class_26 {
    private constructor() {}

    // 831 obf: bootstrap.bie._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.bie._nv
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform sampler2D _cw;\nvoid main(void) {\n	vec4 _nr=texture2D(_cv,_jd);\n	vec4 _nt=texture2D(_cw,_jd);\n';
        if (arg0.isEnabled(EffectType.field_669)) {
            var1 += '	gl_FragColor=vec4(_nt.rgb, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_nr.rgb*_nt.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.bie._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_756);
        return var1;
    }
}
