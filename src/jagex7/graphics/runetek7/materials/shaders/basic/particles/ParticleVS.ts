// 858 f.dyq, g.fay, bootstrap.bun (module 34)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

export class ParticleVS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'attribute vec3 aVertexPosition;\n';
        c += 'attribute vec4 _ho;\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'attribute vec4 _hx;\n';
            c += 'attribute vec4 _il;\n';
        }
        c += 'uniform mat4 uViewMatrix;\n';
        c += 'uniform mat4 uProjectionMatrix;\n';
        c += 'const float PI=3.14159265358979323846264;\n';
        c += 'varying vec4 vVertexAlbedo;\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'varying vec4 vTextureMeta;\n';
            c += 'varying float vTextureAtlasType;\n';
        }
        c += 'void main(void) {\n';
        c += 'vec4 worldPosition=uViewMatrix*vec4(aVertexPosition.xyz,1.0);\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'float _rg=(_il.y*2.0*PI)/256.0;\n';
            c += 'float _ri=_hx.x*cos(_rg);\n';
            c += 'float _rj=_hx.y*sin(_rg);\n';
            c += 'worldPosition.x-=_ri;\n';
            c += 'worldPosition.y-=_rj;\n';
            c += 'vTextureMeta=_hx;\n';
            c += 'vTextureMeta.x=_il.z;\n';
            c += 'vTextureMeta.y=_il.w;\n';
            c += 'vTextureAtlasType=_il.x;\n';
        }
        c += 'gl_Position=uProjectionMatrix*worldPosition;\n';
        c += 'vVertexAlbedo=_ho;\n';
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.aVertexPosition);
        c.push(ShaderElement.member265);
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c.push(ShaderElement.uTextureAtlas);
            c.push(ShaderElement.member279);
        }
        c.push(ShaderElement.uViewMatrix);
        c.push(ShaderElement.uProjectionMatrix);
        return c;
    }
}
