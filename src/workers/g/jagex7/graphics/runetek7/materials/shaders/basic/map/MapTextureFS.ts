import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 854 obf: g.emw.a
// 854 obf: g.emw
export class MapTextureFS {
    private constructor() {}

    // 854 obf: g.emw._oi
    static method_6448(): string {
        return '';
    }

    // 854 obf: g.emw._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_8663)) {
            var1 += 'varying vec4 _jg;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec2 _le;\n';
            var1 += 'uniform sampler2D _y;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.field_8663)) {
                var1 += 'gl_FragColor=texture2D(_y,vec2(_le.s,_le.t))*_jg;\n';
            } else {
                var1 += 'gl_FragColor=texture2D(_y,vec2(_le.s,_le.t));\n';
            }
        } else if (arg0.isEnabled(EffectType.field_8663)) {
            var1 += 'gl_FragColor=_jg;\n';
        }

        var1 += '}';
        return var1;
    }

    // 854 obf: g.emw._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement._internal_dyd);
        }
        return var1;
    }
}
