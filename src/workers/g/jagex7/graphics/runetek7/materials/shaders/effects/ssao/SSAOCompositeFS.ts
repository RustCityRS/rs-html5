import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: g.euj.a
// 858 obf: g.euj
export class SSAOCompositeFS {
    private constructor() {}

    // 858 obf: g.euj._oi
    static method_5265(): string {
        return '';
    }

    // 858 obf: g.euj._om
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform sampler2D _cu;\nvoid main(void) {\n	vec4 _sj=texture2D(_cs,_iw);\n	vec4 _sl=texture2D(_cu,_iw);\n';
        if (arg0.isEnabled(EffectType.SSAO)) {
            var1 += '	gl_FragColor=vec4(_sl.rgb, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_sj.rgb*_sl.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 858 obf: g.euj._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        return var1;
    }
}
