import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bu.a
// 780 obf: bootstrap.bu
export class class_82 {
    private constructor() {}

    // 780 obf: bootstrap.bu._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bu._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += 'const vec4 _wg=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'varying vec4 _kl;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'varying vec2 _kn;\n';
            var1 += 'uniform sampler2D _ba;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_288)) {
            if (arg0.isEnabled(EffectType.field_304)) {
                var1 += 'vec4 _wk=texture2D(_ba,vec2(_kn.s,_kn.t))*_kl;\n';
            } else {
                var1 += 'vec4 _wk=texture2D(_ba,vec2(_kn.s,_kn.t));\n';
            }
            if (arg0.isEnabled(EffectType.field_290)) {
                var1 += 'float _nz=dot(_wk,_wg);\n';
                var1 += '_wk=vec4(_nz,_nz,_nz,1);\n;';
            }
            var1 += 'gl_FragColor=_wk;';
        } else if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'gl_FragColor=_kl;\n';
        }

        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.bu._mu
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_80);
        }
        return var1;
    }
}
