import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 789 obf: f.ewn.a
// 789 obf: f.ewn
export class SkyBoxVS {
    private constructor() {}

    // 789 obf: f.ewn._oi
    static method_6309(): string {
        return '';
    }

    // 789 obf: f.ewn._om
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nattribute vec2 _gx;\nattribute vec3 _gz;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += 'attribute vec3 _ha;\n';
        }
        var1 += '\nuniform mat4 _b;\n\nvarying vec3 _id;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += 'varying vec3 _ie;\n';
        }
        var1 +=
            '\nvoid main(void) {\n	gl_Position=_b*vec4(_gx,-9999.99,1.0);\n	_id=_gz;\n	//World _vw is actually stored in vertex _px attribute\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += '_ie=_ha.xyz;\n';
        }
        var1 += '}';
        return var1;
    }

    // 789 obf: f.ewn._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_8427);
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_8428);
        }
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
