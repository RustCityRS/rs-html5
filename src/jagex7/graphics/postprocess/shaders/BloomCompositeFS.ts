// 858 f.dlh, g.fob, bootstrap.buz (module 25)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class BloomCompositeFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform sampler2D uWobbleTexture;
uniform float _dj;
uniform float _dk;

const vec3 _jh=vec3(0.2126,0.7152,0.0722);

void main(void) {
	vec4 _jj=texture2D(uColorTexture,uTextureUv);
	vec4 _jk=texture2D(uWobbleTexture,uTextureUv);
	float _jm=0.99*dot(_jh,_jk.rgb)+0.01;
	float _jn=_jm*(1.0+(_jm/_dk))/(_jm+1.0);
	gl_FragColor=_jk*(_jn/_jm)+_jj*_dj;
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.uWobbleTexture);
        c.push(ShaderElement.member193);
        c.push(ShaderElement.member194);
        return c;
    }
}
