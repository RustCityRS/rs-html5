import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.oz.a
// 855 obf: bootstrap.oz
export class class_99 {
    private constructor() {}

    // 855 obf: bootstrap.oz._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.oz._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += 'const vec4 _ww=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'varying vec4 _kz;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'varying vec2 _la;\n';
            var1 += 'uniform sampler2D _z;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_626)) {
            if (arg0.isEnabled(EffectType.field_641)) {
                var1 += 'vec4 _xb=texture2D(_z,vec2(_la.s,_la.t))*_kz;\n';
            } else {
                var1 += 'vec4 _xb=texture2D(_z,vec2(_la.s,_la.t));\n';
            }
            if (arg0.isEnabled(EffectType.field_103)) {
                var1 += 'float _og=dot(_xb,_ww);\n';
                var1 += '_xb=vec4(_og,_og,_og,1);\n;';
            }
            var1 += 'gl_FragColor=_xb;';
        } else if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'gl_FragColor=_kz;\n';
        }

        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.oz._nq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.field_626)) {
            var1.push(ShaderElement.field_188);
        }
        return var1;
    }
}
