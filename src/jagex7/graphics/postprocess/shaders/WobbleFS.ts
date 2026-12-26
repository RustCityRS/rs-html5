import type { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.cbk.a
// 858 obf: bootstrap.cbk
export class WobbleFS {
    private constructor() {}

    // 858 obf: bootstrap.cbk._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.cbk._nc
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform float _fh;\nuniform sampler2D _dc;\nuniform sampler2D _de;\nconst float _sv=0.003;\nconst float _sx=100.0;\nconst float _sz=0.2;\nconst float _tb=0.003;\nconst float _td=13.0;\nconst float _tf=0.4;\nvoid main(void) {\n	vec4 _tg=texture2D(_de,_jf);\n	vec2 _qy=_jf;\n	float _ti =  _sv * sin(_sx * _qy.x) * sin(_sz * _fh);\n	float _tj =  _tb * sin(_td * _qy.y) * sin(_tf * _fh);\n	vec2 _tl = _qy + vec2(_ti, _tj)*_tg.r*_tg.a;\n	vec4 _oh=texture2D(_dc,_tl);\n';
        if (arg0.isEnabled(EffectType.DEBUG_WOBBLE)) {
            var1 += '	gl_FragColor=vec4(_tg.rrr*_tg.a, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_oh.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.cbk._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uTime);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        return var1;
    }
}
