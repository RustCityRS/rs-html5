import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.blc.a
// 854 obf: bootstrap.blc
export class class_32 {
    private constructor() {}

    // 854 obf: bootstrap.blc._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.blc._no
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform sampler2D _cu;\nvoid main(void) {\n	vec4 _ng=texture2D(_cs,_iu);\n	vec4 _nh=texture2D(_cu,_iu);\n';
        if (arg0.isEnabled(EffectType.field_311)) {
            var1 += '	gl_FragColor=vec4(_nh.rgb, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_ng.rgb*_nh.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.blc._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_149);
        return var1;
    }
}
