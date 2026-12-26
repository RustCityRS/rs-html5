import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.qg.a
// 855 obf: bootstrap.qg
export class class_102 {
    private constructor() {}

    // 855 obf: bootstrap.qg._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.qg._nk
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform float _fe;\nuniform sampler2D _cx;\nuniform sampler2D _cy;\nconst float _sv=0.003;\nconst float _sx=100.0;\nconst float _sz=0.2;\nconst float _tb=0.003;\nconst float _td=13.0;\nconst float _tf=0.4;\nvoid main(void) {\n	vec4 _tg=texture2D(_cy,_ix);\n	vec2 _qu=_ix;\n	float _th =  _sv * sin(_sx * _qu.x) * sin(_sz * _fe);\n	float _ti =  _tb * sin(_td * _qu.y) * sin(_tf * _fe);\n	vec2 _tj = _qu + vec2(_th, _ti)*_tg.r*_tg.a;\n	vec4 _oc=texture2D(_cx,_tj);\n';
        if (arg0.isEnabled(EffectType.field_631)) {
            var1 += '	gl_FragColor=vec4(_tg.rrr*_tg.a, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_oc.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.qg._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_254);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_219);
        return var1;
    }
}
