import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 789 obf: f.eoj.a
// 789 obf: f.eoj
export class MapTextureVS {
    private constructor() {}

    // 789 obf: f.eoj._oi
    static method_6309(): string {
        return '';
    }

    // 789 obf: f.eoj._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _gx;\n';
        if (arg0.isEnabled(EffectType.field_8456)) {
            var1 += 'attribute vec4 _ha;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'attribute vec2 _hi;\n';
        }
        var1 += 'uniform mat4 _b;\n';
        if (arg0.isEnabled(EffectType.field_8456)) {
            var1 += 'varying vec4 _jg;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec2 _le;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_b*vec4(_gx,1.0);\n';
        if (arg0.isEnabled(EffectType.field_8456)) {
            var1 += '_jg=_ha/255.0;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += '_le=_hi/32767.0;\n';
        }
        var1 += '}';
        return var1;
    }

    // 789 obf: f.eoj._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (arg0.isEnabled(EffectType.field_8456)) {
            var1.push(ShaderElement.field_8428);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlas);
        }
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
