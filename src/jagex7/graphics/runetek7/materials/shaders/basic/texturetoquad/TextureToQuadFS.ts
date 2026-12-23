// 858 f.egq, g.frx, bootstrap.iq (module 10)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { ShaderElement } from '../../ShaderElement';

export class TextureToQuadFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;

void main(void) {
	gl_FragColor=texture2D(uColorTexture,uTextureUv);
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        return c;
    }
}
