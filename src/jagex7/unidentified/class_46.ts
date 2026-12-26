import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.bpa.a
// 822 obf: bootstrap.bpa
export class class_46 {
    private constructor() {}

    // 822 obf: bootstrap.bpa._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.bpa._ng
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _il;\n\nuniform float _et;\nuniform sampler2D _cr;\nuniform sampler2D _ct;\nconst float _sl=0.003;\nconst float _sn=100.0;\nconst float _so=0.2;\nconst float _sq=0.003;\nconst float _sr=13.0;\nconst float _ss=0.4;\nvoid main(void) {\n	vec4 _su=texture2D(_ct,_il);\n	vec2 _qo=_il;\n	float _sv =  _sl * sin(_sn * _qo.x) * sin(_so * _et);\n	float _sw =  _sq * sin(_sr * _qo.y) * sin(_ss * _et);\n	vec2 _sx = _qo + vec2(_sv, _sw)*_su.r*_su.a;\n	vec4 _nx=texture2D(_cr,_sx);\n';
        if (arg0.isEnabled(EffectType.field_130)) {
            var1 += '	gl_FragColor=vec4(_su.rrr*_su.a, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_nx.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.bpa._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_326);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_291);
        return var1;
    }
}
