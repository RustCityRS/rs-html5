import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.blw.a
// 822 obf: bootstrap.blw
export class class_35 {
    private constructor() {}

    // 822 obf: bootstrap.blw._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.blw._ng
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform sampler2D _ct;\nvoid main(void) {\n	vec4 _na=texture2D(_cr,_il);\n	vec4 _nb=texture2D(_ct,_il);\n';
        if (arg0.isEnabled(EffectType.field_128)) {
            var1 += '	gl_FragColor=vec4(_nb.rgb, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_na.rgb*_nb.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.blw._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_291);
        return var1;
    }
}
