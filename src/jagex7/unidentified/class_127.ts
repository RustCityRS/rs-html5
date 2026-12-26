import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.dz.a
// 789 obf: bootstrap.dz
export class class_127 {
    private constructor() {}

    // 789 obf: bootstrap.dz._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.dz._nf
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform sampler2D _cy;\nvoid main(void) {\n	vec4 _nh=texture2D(_cx,_is);\n	vec4 _nj=texture2D(_cy,_is);\n';
        if (arg0.isEnabled(EffectType.field_599)) {
            var1 += '	gl_FragColor=vec4(_nj.rgb, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_nh.rgb*_nj.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.dz._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_388);
        return var1;
    }
}
