// 858 f.ebh, g.ewg, bootstrap.bap (module 23)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class BrightPassFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform float _dg;

const vec3 _jh=vec3(0.2126,0.7152,0.0722);

void main(void) {
	vec4 _of=texture2D(uColorTexture,uTextureUv);
	gl_FragColor=_of*step(_dg,dot(_jh,_of.rgb));
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.member191);
        return c;
    }
}
