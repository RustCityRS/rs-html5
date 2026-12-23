// 858 f.dpi, g.fej, bootstrap.ru (module 45)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class WeightedBlurFS {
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
	_ou+=texture2D(uColorTexture,uTextureUv-uTextureStep*4.0)*0.05;
	_ou+=texture2D(uColorTexture,uTextureUv-uTextureStep*3.0)*0.09;
	_ou+=texture2D(uColorTexture,uTextureUv-uTextureStep*2.0)*0.12;
	_ou+=texture2D(uColorTexture,uTextureUv-uTextureStep)*0.15;
	_ou+=texture2D(uColorTexture,uTextureUv)*0.16;
	_ou+=texture2D(uColorTexture,uTextureUv+uTextureStep*1.0)*0.15;
	_ou+=texture2D(uColorTexture,uTextureUv+uTextureStep*2.0)*0.12;
	_ou+=texture2D(uColorTexture,uTextureUv+uTextureStep*3.0)*0.09;
	_ou+=texture2D(uColorTexture,uTextureUv+uTextureStep*4.0)*0.05;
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
