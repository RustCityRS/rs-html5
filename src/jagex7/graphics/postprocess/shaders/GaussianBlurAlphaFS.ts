// 858 f.dgh, g.fnk, bootstrap.bti (module 18)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class GaussianBlurAlphaFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform vec2 _ey;
uniform vec4 _fa;

void main(void) {
   vec4 _ot=texture2D(uColorTexture,uTextureUv);
   if (_ot.a<1.0) {
       vec4 _ou=vec4(0.0,0.0,0.0,0.0);
       _ou+=texture2D(uColorTexture,uTextureUv)*0.091396265;
       _ou+=texture2D(uColorTexture,uTextureUv+(-1.0*_ey))*0.088584304;
       _ou+=texture2D(uColorTexture,uTextureUv+( 1.0*_ey))*0.088584304;
       _ou+=texture2D(uColorTexture,uTextureUv+(-2.0*_ey))*0.08065692;
       _ou+=texture2D(uColorTexture,uTextureUv+( 2.0*_ey))*0.08065692;
       _ou+=texture2D(uColorTexture,uTextureUv+(-3.0*_ey))*0.068989515;
       _ou+=texture2D(uColorTexture,uTextureUv+( 3.0*_ey))*0.068989515;
       _ou+=texture2D(uColorTexture,uTextureUv+(-4.0*_ey))*0.055434637;
       _ou+=texture2D(uColorTexture,uTextureUv+( 4.0*_ey))*0.055434637;
       _ou+=texture2D(uColorTexture,uTextureUv+(-5.0*_ey))*0.04184426;
       _ou+=texture2D(uColorTexture,uTextureUv+( 5.0*_ey))*0.04184426;
       _ou+=texture2D(uColorTexture,uTextureUv+(-6.0*_ey))*0.029672023;
       _ou+=texture2D(uColorTexture,uTextureUv+( 6.0*_ey))*0.029672023;
       _ou+=texture2D(uColorTexture,uTextureUv+(-7.0*_ey))*0.019765828;
       _ou+=texture2D(uColorTexture,uTextureUv+( 7.0*_ey))*0.019765828;
       _ou+=texture2D(uColorTexture,uTextureUv+(-8.0*_ey))*0.012369139;
       _ou+=texture2D(uColorTexture,uTextureUv+( 8.0*_ey))*0.012369139;
       _ou*=2.0;
       gl_FragColor=_ou*_fa;
   }
   else {
       gl_FragColor=_ot;
   }
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.member220);
        c.push(ShaderElement.member221);
        return c;
    }
}
