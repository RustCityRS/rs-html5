import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.nc.a
// 831 obf: bootstrap.nc
export class class_103 {
    private constructor() {}

    // 831 obf: bootstrap.nc._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.nc._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec2 _hh;\n';
        if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'attribute vec4 _hl;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'attribute vec2 _ht;\n';
        }
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'varying vec4 _le;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'varying vec2 _lf;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_hh,-1.0,1.0);\n';
        if (arg0.isEnabled(EffectType.field_680)) {
            var1 += '_le=_hl/255.0;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += '_lf=_ht/32767.0;\n';
        }
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.nc._oa
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_827);
        if (arg0.isEnabled(EffectType.field_680)) {
            var1.push(ShaderElement.field_829);
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1.push(ShaderElement.field_834);
        }
        var1.push(ShaderElement.field_708);
        return var1;
    }
}
