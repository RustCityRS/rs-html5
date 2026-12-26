import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 783 obf: e.edu.a
// 783 obf: e.edu
export class MapTextureVS {
    private constructor() {}

    // 783 obf: e.edu._oi
    static method_5234(): string {
        return '';
    }

    // 783 obf: e.edu._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _he;\n';
        if (arg0.isEnabled(EffectType.field_6882)) {
            var1 += 'attribute vec4 _hg;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'attribute vec2 _hp;\n';
        }
        var1 += 'uniform mat4 _b;\n';
        if (arg0.isEnabled(EffectType.field_6882)) {
            var1 += 'varying vec4 _jn;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec2 _lo;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_b*vec4(_he,1.0);\n';
        if (arg0.isEnabled(EffectType.field_6882)) {
            var1 += '_jn=_hg/255.0;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += '_lo=_hp/32767.0;\n';
        }
        var1 += '}';
        return var1;
    }

    // 783 obf: e.edu._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (arg0.isEnabled(EffectType.field_6882)) {
            var1.push(ShaderElement.field_6989);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlas);
        }
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
