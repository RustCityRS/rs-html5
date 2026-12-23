// 858 f.dct, g.eth, bootstrap.brk (module 12)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class DownsampleFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform vec2 uTextureStep;

void main(void) {
	vec4 _ou=vec4(0.0,0.0,0.0,0.0);
	_ou+=texture2D(uColorTexture,uTextureUv+uTextureStep*0.5);
	gl_FragColor=vec4(_ou.rgb,1.0);
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.uTextureStep);
        return c;
    }
}
