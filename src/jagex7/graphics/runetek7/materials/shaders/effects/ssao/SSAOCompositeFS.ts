import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: bootstrap.cq.a
// 858 obf: bootstrap.cq
export class SSAOCompositeFS {
    private constructor() {}

    // 858 obf: bootstrap.cq._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.cq._nc
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform sampler2D _de;\nvoid main(void) {\n	vec4 _no=texture2D(_dc,_jf);\n	vec4 _nq=texture2D(_de,_jf);\n';
        if (arg0.isEnabled(EffectType.SSAO)) {
            var1 += '	gl_FragColor=vec4(_nq.rgb, 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(_no.rgb*_nq.rgb, 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.cq._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        return var1;
    }
}
