// 858 f.djs, g.esa, bootstrap.bkd (module 40)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class SpriteOutlineFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform vec2 _fc;
uniform vec2 _fe;
uniform vec4 _fg;

void main(void) {
   vec4 _ot=texture2D(uColorTexture,uTextureUv);
   float _su=_ot.a;
   if (_su==0.0) {
       _su+=texture2D(uColorTexture,uTextureUv+(1.0*_fc)).a;
       _su+=texture2D(uColorTexture,uTextureUv+(-1.0*_fc)).a;
       _su+=texture2D(uColorTexture,uTextureUv+(1.0*_fe)).a;
       _su+=texture2D(uColorTexture,uTextureUv+(-1.0*_fe)).a;
       if (_su!=0.0) {
           _ot=_fg;
       }
   }
   gl_FragColor=_ot;
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.member223);
        c.push(ShaderElement.member224);
        c.push(ShaderElement.member225);
        return c;
    }
}
