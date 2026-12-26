import type { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: g.euh.a
// 858 obf: g.euh
export class WobbleFS {
    private constructor() {}

    // 858 obf: g.euh._oi
    static method_5265(): string {
        return '';
    }

    // 858 obf: g.euh._om
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform float _ew;\nuniform sampler2D _cs;\nuniform sampler2D _cu;\nconst float _bbh=0.003;\nconst float _bbj=100.0;\nconst float _bbk=0.2;\nconst float _bbm=0.003;\nconst float _bbn=13.0;\nconst float _bbp=0.4;\nvoid main(void) {\n	vec4 _bbq=texture2D(_cu,_iw);\n	vec2 _mz=_iw;\n	float _bbr =  _bbh * sin(_bbj * _mz.x) * sin(_bbk * _ew);\n	float _bbs =  _bbm * sin(_bbn * _mz.y) * sin(_bbp * _ew);\n	vec2 _bbu = _mz + vec2(_bbr, _bbs)*_bbq.r*_bbq.a;\n	vec4 _sq=texture2D(_cs,_bbu);\n';
        if (arg0.isEnabled(EffectType.DEBUG_WOBBLE)) {
            var1 += '	gl_FragColor=vec4(_bbq.rrr*_bbq.a, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_sq.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 858 obf: g.euh._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uTime);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        return var1;
    }
}
