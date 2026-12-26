import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.bbi.a
// 831 obf: bootstrap.bbi
export class class_6 {
    private constructor() {}

    // 831 obf: bootstrap.bbi._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.bbi._nv
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform float _fc;\nuniform sampler2D _cv;\nuniform sampler2D _cw;\nconst float _te=0.003;\nconst float _tf=100.0;\nconst float _th=0.2;\nconst float _ti=0.003;\nconst float _tj=13.0;\nconst float _tl=0.4;\nvoid main(void) {\n	vec4 _tn=texture2D(_cw,_jd);\n	vec2 _re=_jd;\n	float _to =  _te * sin(_tf * _re.x) * sin(_th * _fc);\n	float _tq =  _ti * sin(_tj * _re.y) * sin(_tl * _fc);\n	vec2 _ts = _re + vec2(_to, _tq)*_tn.r*_tn.a;\n	vec4 _on=texture2D(_cv,_ts);\n';
        if (arg0.isEnabled(EffectType.field_671)) {
            var1 += '	gl_FragColor=vec4(_tn.rrr*_tn.a, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_on.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.bbi._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_791);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_756);
        return var1;
    }
}
