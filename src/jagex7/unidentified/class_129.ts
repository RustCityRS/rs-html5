import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.kj.a
// 783 obf: bootstrap.kj
export class class_129 {
    private constructor() {}

    // 783 obf: bootstrap.kj._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.kj._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += 'const vec4 _wr=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'varying vec4 _ku;\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'varying vec2 _kv;\n';
            var1 += 'uniform sampler2D _be;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_400)) {
            if (arg0.isEnabled(EffectType.field_413)) {
                var1 += 'vec4 _wx=texture2D(_be,vec2(_kv.s,_kv.t))*_ku;\n';
            } else {
                var1 += 'vec4 _wx=texture2D(_be,vec2(_kv.s,_kv.t));\n';
            }
            if (arg0.isEnabled(EffectType.field_151)) {
                var1 += 'float _oi=dot(_wx,_wr);\n';
                var1 += '_wx=vec4(_oi,_oi,_oi,1);\n;';
            }
            var1 += 'gl_FragColor=_wx;';
        } else if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'gl_FragColor=_ku;\n';
        }

        var1 += '}';
        return var1;
    }

    // 783 obf: bootstrap.kj._nf
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.field_400)) {
            var1.push(ShaderElement.field_246);
        }
        return var1;
    }
}
