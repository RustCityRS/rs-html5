import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.bhx.a
// 831 obf: bootstrap.bhx
export class class_22 {
    private constructor() {}

    // 831 obf: bootstrap.bhx._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.bhx._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += 'const vec4 _wz=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'varying vec4 _le;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'varying vec2 _lf;\n';
            var1 += 'uniform sampler2D _bc;\n';
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_666)) {
            if (arg0.isEnabled(EffectType.field_680)) {
                var1 += 'vec4 _xf=texture2D(_bc,vec2(_lf.s,_lf.t))*_le;\n';
            } else {
                var1 += 'vec4 _xf=texture2D(_bc,vec2(_lf.s,_lf.t));\n';
            }
            if (arg0.isEnabled(EffectType.field_668)) {
                var1 += 'float _oq=dot(_xf,_wz);\n';
                var1 += '_xf=vec4(_oq,_oq,_oq,1);\n;';
            }
            var1 += 'gl_FragColor=_xf;';
        } else if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'gl_FragColor=_le;\n';
        }

        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.bhx._oa
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        if (arg0.isEnabled(EffectType.field_666)) {
            var1.push(ShaderElement.field_725);
        }
        return var1;
    }
}
