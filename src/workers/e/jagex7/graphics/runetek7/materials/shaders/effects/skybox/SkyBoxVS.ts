import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 822 obf: e.dhq.a
// 822 obf: e.dhq
export class SkyBoxVS {
    private constructor() {}

    // 822 obf: e.dhq._oi
    static method_5469(): string {
        return '';
    }

    // 822 obf: e.dhq._om
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nattribute vec2 _he;\nattribute vec3 _hf;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += 'attribute vec3 _hg;\n';
        }
        var1 += '\nuniform mat4 _b;\n\nvarying vec3 _ii;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += 'varying vec3 _ik;\n';
        }
        var1 +=
            '\nvoid main(void) {\n	gl_Position=_b*vec4(_he,-9999.99,1.0);\n	_ii=_hf;\n	//World _ws is actually stored in vertex _qj attribute\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += '_ik=_hg.xyz;\n';
        }
        var1 += '}';
        return var1;
    }

    // 822 obf: e.dhq._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_7325);
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_7326);
        }
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
