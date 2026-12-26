import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 789 obf: f.emw.a
// 789 obf: f.emw
export class MapTextureFS {
    private constructor() {}

    // 789 obf: f.emw._oi
    static method_6309(): string {
        return '';
    }

    // 789 obf: f.emw._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_8456)) {
            var1 += 'varying vec4 _jg;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec2 _le;\n';
            var1 += 'uniform sampler2D _y;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.field_8456)) {
                var1 += 'gl_FragColor=texture2D(_y,vec2(_le.s,_le.t))*_jg;\n';
            } else {
                var1 += 'gl_FragColor=texture2D(_y,vec2(_le.s,_le.t));\n';
            }
        } else if (arg0.isEnabled(EffectType.field_8456)) {
            var1 += 'gl_FragColor=_jg;\n';
        }

        var1 += '}';
        return var1;
    }

    // 789 obf: f.emw._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_8349);
        }
        return var1;
    }
}
