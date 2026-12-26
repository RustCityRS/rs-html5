import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.ha.a
// 783 obf: bootstrap.ha
export class class_113 {
    private constructor() {}

    // 783 obf: bootstrap.ha._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.ha._mz
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform sampler2D _cy;\nvoid main(void) {\n	vec4 _nk=texture2D(_cw,_iv);\n	vec4 _nm=texture2D(_cy,_iv);\n';
        if (arg0.isEnabled(EffectType.field_402)) {
            var1 += '	gl_FragColor=vec4(_nm.rgb, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_nk.rgb*_nm.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 783 obf: bootstrap.ha._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_277);
        return var1;
    }
}
