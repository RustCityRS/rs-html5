// 858 f.edu, g.eoj, bootstrap.so (module 19)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

export class MapTextureVS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'attribute vec3 aVertexPosition;\n';
        if (b.isEnabled(EffectType.member109)) {
            c += 'attribute vec4 _ho;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'attribute vec2 _hx;\n';
        }
        c += 'uniform mat4 uProjectionMatrix;\n';
        if (b.isEnabled(EffectType.member109)) {
            c += 'varying vec4 vVertexAlbedo;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'varying vec2 vTextureMeta;\n';
        }
        c += 'void main(void) {\n';
        c += 'gl_Position=uProjectionMatrix*vec4(aVertexPosition,1.0);\n';
        if (b.isEnabled(EffectType.member109)) {
            c += 'vVertexAlbedo=_ho/255.0;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'vTextureMeta=_hx/32767.0;\n';
        }
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.aVertexPosition);
        if (b.isEnabled(EffectType.member109)) {
            c.push(ShaderElement.member265);
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c.push(ShaderElement.uTextureAtlas);
        }
        c.push(ShaderElement.uProjectionMatrix);
        return c;
    }
}
