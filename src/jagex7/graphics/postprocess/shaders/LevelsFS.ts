// 858 f.eej, g.eph, bootstrap.bei (module 48)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class LevelsFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform float _dm;
uniform vec4 _dn;

vec3 _me(vec3 colour, float _mc, float _md) {
	return clamp((colour - _mc) / (_md - _mc),0.0,1.0);
}
vec3 _ml(vec3 colour, float _mi, float _mj) {
	return mix(vec3(_mi,_mi,_mi), vec3(_mj,_mj,_mj), colour);
}
vec3 _mn(vec3 colour, float _mm, float _mc, float _md, float _mi, float _mj) {
	vec3 _mo = _me(colour, _mc, _md);
	vec3 _mp = clamp(pow(_mo, vec3(_mm,_mm,_mm)),0.0,1.0);
	return _ml(_mp, _mi, _mj);
}

void main(void) {
	vec3 colour=clamp(texture2D(uColorTexture,uTextureUv).rgb,0.0,1.0);
	colour=_mn(colour,_dm,_dn.x,_dn.y,_dn.z,_dn.w);
	gl_FragColor=vec4(colour,1.0);
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.member195);
        c.push(ShaderElement.member196);
        return c;
    }
}
