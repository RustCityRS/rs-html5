import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bkf.a
// 789 obf: bootstrap.bkf
export class class_48 {
    private constructor() {}

    // 789 obf: bootstrap.bkf._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bkf._nf
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _is;\n\nuniform float _fc;\nuniform sampler2D _cx;\nuniform sampler2D _cy;\nconst float _sx=0.003;\nconst float _sz=100.0;\nconst float _ta=0.2;\nconst float _tb=0.003;\nconst float _tc=13.0;\nconst float _td=0.4;\nvoid main(void) {\n	vec4 _tf=texture2D(_cy,_is);\n	vec2 _ra=_is;\n	float _tg =  _sx * sin(_sz * _ra.x) * sin(_ta * _fc);\n	float _ti =  _tb * sin(_tc * _ra.y) * sin(_td * _fc);\n	vec2 _tk = _ra + vec2(_tg, _ti)*_tf.r*_tf.a;\n	vec4 _og=texture2D(_cx,_tk);\n';
        if (arg0.isEnabled(EffectType.field_601)) {
            var1 += '	gl_FragColor=vec4(_tf.rrr*_tf.a, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_og.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.bkf._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_423);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_388);
        return var1;
    }
}
