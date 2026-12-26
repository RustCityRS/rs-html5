import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.mq.a
// 854 obf: bootstrap.mq
export class class_98 {
    private constructor() {}

    // 854 obf: bootstrap.mq._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.mq._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += 'const vec4 _wz=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'varying vec4 _kr;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'varying vec2 _kt;\n';
            var1 += 'uniform sampler2D _z;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_309)) {
            if (arg0.isEnabled(EffectType.field_322)) {
                var1 += 'vec4 _xf=texture2D(_z,vec2(_kt.s,_kt.t))*_kr;\n';
            } else {
                var1 += 'vec4 _xf=texture2D(_z,vec2(_kt.s,_kt.t));\n';
            }
            if (arg0.isEnabled(EffectType.field_253)) {
                var1 += 'float _og=dot(_xf,_wz);\n';
                var1 += '_xf=vec4(_og,_og,_og,1);\n;';
            }
            var1 += 'gl_FragColor=_xf;';
        } else if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'gl_FragColor=_kr;\n';
        }

        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.mq._nq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.field_309)) {
            var1.push(ShaderElement.field_118);
        }
        return var1;
    }
}
