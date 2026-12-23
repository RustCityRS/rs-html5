// 858 f.dzy, g.emw, bootstrap.ju (module 54)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

export class MapTextureFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'precision mediump float;\n';
        if (b.isEnabled(EffectType.member109)) {
            c += 'varying vec4 vVertexAlbedo;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'varying vec2 vTextureMeta;\n';
            c += 'uniform sampler2D _bc;\n';
        }
        c += 'void main(void) {\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (b.isEnabled(EffectType.member109)) {
                c += 'gl_FragColor=texture2D(_bc,vec2(vTextureMeta.s,vTextureMeta.t))*vVertexAlbedo;\n';
            } else {
                c += 'gl_FragColor=texture2D(_bc,vec2(vTextureMeta.s,vTextureMeta.t));\n';
            }
        } else if (b.isEnabled(EffectType.member109)) {
            c += 'gl_FragColor=vVertexAlbedo;\n';
        }
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c.push(ShaderElement.member159);
        }
        return c;
    }
}
