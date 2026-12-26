import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: bootstrap.bvk.a
// 858 obf: bootstrap.bvk
export class SkyBoxVS {
    private constructor() {}

    // 858 obf: bootstrap.bvk._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bvk._nc
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nattribute vec2 _hl;\nattribute vec3 _hn;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += 'attribute vec3 _ho;\n';
        }
        var1 += '\nuniform mat4 _c;\n\nvarying vec3 _iq;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += 'varying vec3 _ir;\n';
        }
        var1 +=
            '\nvoid main(void) {\n	gl_Position=_c*vec4(_hl,-9999.99,1.0);\n	_iq=_hn;\n	//World _pd is actually stored in vertex _mg attribute\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += '_ir=_ho.xyz;\n';
        }
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.bvk._ng
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_188);
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_189);
        }
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
