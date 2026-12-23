// 858 f.efg, g.exz, bootstrap.bdh (module 38)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

export class GUIFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'precision mediump float;\n';
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c += 'const vec4 bitShifts=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        }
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
                c += 'vec4 _wt=texture2D(_bc,vec2(vTextureMeta.s,vTextureMeta.t))*vVertexAlbedo;\n';
            } else {
                c += 'vec4 _wt=texture2D(_bc,vec2(vTextureMeta.s,vTextureMeta.t));\n';
            }
            if (b.isEnabled(EffectType.SHADOW_MAP)) {
                c += 'float _ol=dot(_wt,bitShifts);\n';
                c += '_wt=vec4(_ol,_ol,_ol,1);\n;';
            }
            c += 'gl_FragColor=_wt;';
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
