import type { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 831 obf: d.dkr.a
// 831 obf: d.dkr
export class WobbleFS {
    private constructor() {}

    // 831 obf: d.dkr._oi
    static method_5448(): string {
        return '';
    }

    // 831 obf: d.dkr._om
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform float _fc;\nuniform sampler2D _cw;\nuniform sampler2D _cy;\nconst float _bbv=0.003;\nconst float _bbx=100.0;\nconst float _bby=0.2;\nconst float _bca=0.003;\nconst float _bcc=13.0;\nconst float _bcd=0.4;\nvoid main(void) {\n	vec4 _bce=texture2D(_cy,_jc);\n	vec2 _nk=_jc;\n	float _bcf =  _bbv * sin(_bbx * _nk.x) * sin(_bby * _fc);\n	float _bch =  _bca * sin(_bcc * _nk.y) * sin(_bcd * _fc);\n	vec2 _bcj = _nk + vec2(_bcf, _bch)*_bce.r*_bce.a;\n	vec4 _th=texture2D(_cw,_bcj);\n';
        if (arg0.isEnabled(EffectType.DEBUG_WOBBLE)) {
            var1 += '	gl_FragColor=vec4(_bce.rrr*_bce.a, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_th.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 831 obf: d.dkr._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uTime);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        return var1;
    }
}
