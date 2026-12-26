import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: bootstrap.so.a
// 858 obf: bootstrap.so
export class MapTextureVS {
    private constructor() {}

    // 858 obf: bootstrap.so._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.so._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _hl;\n';
        if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'attribute vec4 _ho;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'attribute vec2 _hx;\n';
        }
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'varying vec4 _la;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec2 _lb;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_hl,1.0);\n';
        if (arg0.isEnabled(EffectType.field_217)) {
            var1 += '_la=_ho/255.0;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += '_lb=_hx/32767.0;\n';
        }
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.so._ng
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (arg0.isEnabled(EffectType.field_217)) {
            var1.push(ShaderElement.field_189);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlas);
        }
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
