import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 783 obf: e.ehj.a
// 783 obf: e.ehj
export class SSAOCompositeFS {
    private constructor() {}

    // 783 obf: e.ehj._oi
    static method_5234(): string {
        return '';
    }

    // 783 obf: e.ehj._om
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform sampler2D _cy;\nvoid main(void) {\n	vec4 _ta=texture2D(_cw,_jc);\n	vec4 _tb=texture2D(_cy,_jc);\n';
        if (arg0.isEnabled(EffectType.SSAO)) {
            var1 += '	gl_FragColor=vec4(_tb.rgb, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_ta.rgb*_tb.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 783 obf: e.ehj._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        return var1;
    }
}
