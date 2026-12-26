import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.bmq.a
// 783 obf: bootstrap.bmq
export class class_47 {
    private constructor() {}

    // 783 obf: bootstrap.bmq._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.bmq._mz
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform float _ez;\nuniform sampler2D _cw;\nuniform sampler2D _cy;\nconst float _su=0.003;\nconst float _sv=100.0;\nconst float _sw=0.2;\nconst float _sx=0.003;\nconst float _sy=13.0;\nconst float _ta=0.4;\nvoid main(void) {\n	vec4 _tc=texture2D(_cy,_iv);\n	vec2 _qu=_iv;\n	float _td =  _su * sin(_sv * _qu.x) * sin(_sw * _ez);\n	float _te =  _sx * sin(_sy * _qu.y) * sin(_ta * _ez);\n	vec2 _tg = _qu + vec2(_td, _te)*_tc.r*_tc.a;\n	vec4 _of=texture2D(_cw,_tg);\n';
        if (arg0.isEnabled(EffectType.field_404)) {
            var1 += '	gl_FragColor=vec4(_tc.rrr*_tc.a, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_of.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 783 obf: bootstrap.bmq._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_312);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_277);
        return var1;
    }
}
