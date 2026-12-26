import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 854 obf: g.exz.a
// 854 obf: g.exz
export class GUIFS {
    private constructor() {}

    // 854 obf: g.exz._oi
    static method_6448(): string {
        return '';
    }

    // 854 obf: g.exz._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'const vec4 _qv=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        }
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
                var1 += 'vec4 _sn=texture2D(_y,vec2(_le.s,_le.t))*_jg;\n';
            } else {
                var1 += 'vec4 _sn=texture2D(_y,vec2(_le.s,_le.t));\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _so=dot(_sn,_qv);\n';
                var1 += '_sn=vec4(_so,_so,_so,1);\n;';
            }
            var1 += 'gl_FragColor=_sn;';
        } else if (arg0.isEnabled(EffectType.field_8663)) {
            var1 += 'gl_FragColor=_jg;\n';
        }

        var1 += '}';
        return var1;
    }

    // 854 obf: g.exz._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement._internal_dyd);
        }
        return var1;
    }
}
