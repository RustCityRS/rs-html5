import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.ym.a
// 854 obf: bootstrap.ym
export class class_121 {
    private constructor() {}

    // 854 obf: bootstrap.ym._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.ym._no
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform float _ex;\nuniform sampler2D _cs;\nuniform sampler2D _cu;\nconst float _sy=0.003;\nconst float _ta=100.0;\nconst float _tc=0.2;\nconst float _te=0.003;\nconst float _tg=13.0;\nconst float _ti=0.4;\nvoid main(void) {\n	vec4 _tk=texture2D(_cu,_iu);\n	vec2 _qx=_iu;\n	float _tm =  _sy * sin(_ta * _qx.x) * sin(_tc * _ex);\n	float _to =  _te * sin(_tg * _qx.y) * sin(_ti * _ex);\n	vec2 _tq = _qx + vec2(_tm, _to)*_tk.r*_tk.a;\n	vec4 _oe=texture2D(_cs,_tq);\n';
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += '	gl_FragColor=vec4(_tk.rrr*_tk.a, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_oe.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.ym._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_184);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_149);
        return var1;
    }
}
