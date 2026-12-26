import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 831 obf: d.dzy.a
// 831 obf: d.dzy
export class MapTextureFS {
    private constructor() {}

    // 831 obf: d.dzy._oi
    static method_5448(): string {
        return '';
    }

    // 831 obf: d.dzy._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_7264)) {
            var1 += 'varying vec4 _jn;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec2 _lo;\n';
            var1 += 'uniform sampler2D _bb;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.field_7264)) {
                var1 += 'gl_FragColor=texture2D(_bb,vec2(_lo.s,_lo.t))*_jn;\n';
            } else {
                var1 += 'gl_FragColor=texture2D(_bb,vec2(_lo.s,_lo.t));\n';
            }
        } else if (arg0.isEnabled(EffectType.field_7264)) {
            var1 += 'gl_FragColor=_jn;\n';
        }

        var1 += '}';
        return var1;
    }

    // 831 obf: d.dzy._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_7291);
        }
        return var1;
    }
}
