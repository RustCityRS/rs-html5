// 858 f.dyx, g.fro, bootstrap.bnu (module 46)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class FullscreenVS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `attribute vec2 aVertexPosition;
attribute vec2 _hx;

uniform mat4 uProjectionMatrix;

varying vec2 uTextureUv;

void main(void) {
	gl_Position=uProjectionMatrix*vec4(aVertexPosition,-1.0,1.0);
	uTextureUv=_hx;
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.aVertexPosition);
        c.push(ShaderElement.uTextureAtlas);
        c.push(ShaderElement.uProjectionMatrix);
        return c;
    }
}
