import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 855 obf: bootstrap.bfo.a
// 855 obf: bootstrap.bfo
export class SkyBoxVS {
    private constructor() {}

    // 855 obf: bootstrap.bfo._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.bfo._nk
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nattribute vec2 _hg;\nattribute vec3 _hh;\n';
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += 'attribute vec3 _hi;\n';
        }
        var1 += '\nuniform mat4 _c;\n\nvarying vec3 _ih;\n';
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += 'varying vec3 _ij;\n';
        }
        var1 +=
            '\nvoid main(void) {\n	gl_Position=_c*vec4(_hg,-9999.99,1.0);\n	_ih=_hh;\n	//World _oy is actually stored in vertex _ma attribute\n';
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += '_ij=_hi.xyz;\n';
        }
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.bfo._nq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_291);
        if (arg0.isEnabled(EffectType.field_650)) {
            var1.push(ShaderElement.field_292);
        }
        var1.push(ShaderElement.field_171);
        return var1;
    }
}
