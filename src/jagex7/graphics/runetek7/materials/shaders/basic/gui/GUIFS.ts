import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: bootstrap.bdh.a
// 858 obf: bootstrap.bdh
export class GUIFS {
    private constructor() {}

    // 858 obf: bootstrap.bdh._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bdh._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'const vec4 _wp=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'varying vec4 _la;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec2 _lb;\n';
            var1 += 'uniform sampler2D _bc;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.field_217)) {
                var1 += 'vec4 _wt=texture2D(_bc,vec2(_lb.s,_lb.t))*_la;\n';
            } else {
                var1 += 'vec4 _wt=texture2D(_bc,vec2(_lb.s,_lb.t));\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _ol=dot(_wt,_wp);\n';
                var1 += '_wt=vec4(_ol,_ol,_ol,1);\n;';
            }
            var1 += 'gl_FragColor=_wt;';
        } else if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'gl_FragColor=_la;\n';
        }

        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.bdh._ng
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_109);
        }
        return var1;
    }
}
