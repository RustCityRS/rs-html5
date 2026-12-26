import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 854 obf: f.efg.a
// 854 obf: f.efg
export class GUIFS {
    private constructor() {}

    // 854 obf: f.efg._oi
    static method_5457(): string {
        return '';
    }

    // 854 obf: f.efg._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'const vec4 _ri=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_7198)) {
            var1 += 'varying vec4 _jn;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec2 _lo;\n';
            var1 += 'uniform sampler2D _bb;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.field_7198)) {
                var1 += 'vec4 _te=texture2D(_bb,vec2(_lo.s,_lo.t))*_jn;\n';
            } else {
                var1 += 'vec4 _te=texture2D(_bb,vec2(_lo.s,_lo.t));\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _tg=dot(_te,_ri);\n';
                var1 += '_te=vec4(_tg,_tg,_tg,1);\n;';
            }
            var1 += 'gl_FragColor=_te;';
        } else if (arg0.isEnabled(EffectType.field_7198)) {
            var1 += 'gl_FragColor=_jn;\n';
        }

        var1 += '}';
        return var1;
    }

    // 854 obf: f.efg._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement._internal_dyd);
        }
        return var1;
    }
}
