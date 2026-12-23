// 858 f.ddw, g.fhz, bootstrap.yb (module 60)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class GaussianBlurFS {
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
   _ou+=texture2D(uColorTexture,uTextureUv)*0.091396265;
   _ou+=texture2D(uColorTexture,uTextureUv+(-1.0*uTextureStep))*0.088584304;
   _ou+=texture2D(uColorTexture,uTextureUv+( 1.0*uTextureStep))*0.088584304;
   _ou+=texture2D(uColorTexture,uTextureUv+(-2.0*uTextureStep))*0.08065692;
   _ou+=texture2D(uColorTexture,uTextureUv+( 2.0*uTextureStep))*0.08065692;
   _ou+=texture2D(uColorTexture,uTextureUv+(-3.0*uTextureStep))*0.068989515;
   _ou+=texture2D(uColorTexture,uTextureUv+( 3.0*uTextureStep))*0.068989515;
   _ou+=texture2D(uColorTexture,uTextureUv+(-4.0*uTextureStep))*0.055434637;
   _ou+=texture2D(uColorTexture,uTextureUv+( 4.0*uTextureStep))*0.055434637;
   _ou+=texture2D(uColorTexture,uTextureUv+(-5.0*uTextureStep))*0.04184426;
   _ou+=texture2D(uColorTexture,uTextureUv+( 5.0*uTextureStep))*0.04184426;
   _ou+=texture2D(uColorTexture,uTextureUv+(-6.0*uTextureStep))*0.029672023;
   _ou+=texture2D(uColorTexture,uTextureUv+( 6.0*uTextureStep))*0.029672023;
   _ou+=texture2D(uColorTexture,uTextureUv+(-7.0*uTextureStep))*0.019765828;
   _ou+=texture2D(uColorTexture,uTextureUv+( 7.0*uTextureStep))*0.019765828;
   _ou+=texture2D(uColorTexture,uTextureUv+(-8.0*uTextureStep))*0.012369139;
   _ou+=texture2D(uColorTexture,uTextureUv+( 8.0*uTextureStep))*0.012369139;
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
