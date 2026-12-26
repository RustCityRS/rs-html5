import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.rr.a
// 780 obf: bootstrap.rr
export class class_152 {
    private constructor() {}

    // 780 obf: bootstrap.rr._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.rr._mq
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _im;\n\nuniform float _et;\nuniform sampler2D _ct;\nuniform sampler2D _cu;\nconst float _si=0.003;\nconst float _sj=100.0;\nconst float _sl=0.2;\nconst float _sm=0.003;\nconst float _sn=13.0;\nconst float _sp=0.4;\nvoid main(void) {\n	vec4 _sq=texture2D(_cu,_im);\n	vec2 _qn=_im;\n	float _sr =  _si * sin(_sj * _qn.x) * sin(_sl * _et);\n	float _ss =  _sm * sin(_sn * _qn.y) * sin(_sp * _et);\n	vec2 _st = _qn + vec2(_sr, _ss)*_sq.r*_sq.a;\n	vec4 _nw=texture2D(_ct,_st);\n';
        if (arg0.isEnabled(EffectType.field_294)) {
            var1 += '	gl_FragColor=vec4(_sq.rrr*_sq.a, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_nw.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.rr._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_146);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_111);
        return var1;
    }
}
