import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.ti.a
// 855 obf: bootstrap.ti
export class class_112 {
    private constructor() {}

    // 855 obf: bootstrap.ti._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.ti._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec2 _hg;\n';
        if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'attribute vec4 _hi;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'attribute vec2 _hq;\n';
        }
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'varying vec4 _kz;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'varying vec2 _la;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_hg,-1.0,1.0);\n';
        if (arg0.isEnabled(EffectType.field_641)) {
            var1 += '_kz=_hi/255.0;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += '_la=_hq/32767.0;\n';
        }
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.ti._nq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        if (arg0.isEnabled(EffectType.field_641)) {
            var1.push(ShaderElement.field_292);
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1.push(ShaderElement.field_297);
        }
        var1.push(ShaderElement.field_171);
        return var1;
    }
}
