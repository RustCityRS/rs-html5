// 858 f.edn, g.eqz, bootstrap.vl (module 17)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class CutoutBlurFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform vec2 _ew;
uniform vec4 _eu;

void main(void) {
	float _tn=_rt(gl_FragCoord.xy,_eu.xy);
	float _to=_tn-_eu.z;
	float _tp=clamp(((_eu.w-abs(_to))/_eu.w),0.0,1.0);
	vec4 _ou=vec4(0.0,0.0,0.0,0.0);
	if (_to>-_eu.w && _to<_eu.w) {
		vec2 _tq=_tp*_ew;
    _ou+=texture2D(uColorTexture,uTextureUv)*0.091396265;
    _ou+=texture2D(uColorTexture,uTextureUv+(-1.0*_tq))*0.088584304;
    _ou+=texture2D(uColorTexture,uTextureUv+( 1.0*_tq))*0.088584304;
    _ou+=texture2D(uColorTexture,uTextureUv+(-2.0*_tq))*0.08065692;
    _ou+=texture2D(uColorTexture,uTextureUv+( 2.0*_tq))*0.08065692;
    _ou+=texture2D(uColorTexture,uTextureUv+(-3.0*_tq))*0.068989515;
    _ou+=texture2D(uColorTexture,uTextureUv+( 3.0*_tq))*0.068989515;
    _ou+=texture2D(uColorTexture,uTextureUv+(-4.0*_tq))*0.055434637;
    _ou+=texture2D(uColorTexture,uTextureUv+( 4.0*_tq))*0.055434637;
    _ou+=texture2D(uColorTexture,uTextureUv+(-5.0*_tq))*0.04184426;
    _ou+=texture2D(uColorTexture,uTextureUv+( 5.0*_tq))*0.04184426;
    _ou+=texture2D(uColorTexture,uTextureUv+(-6.0*_tq))*0.029672023;
    _ou+=texture2D(uColorTexture,uTextureUv+( 6.0*_tq))*0.029672023;
    _ou+=texture2D(uColorTexture,uTextureUv+(-7.0*_tq))*0.019765828;
    _ou+=texture2D(uColorTexture,uTextureUv+( 7.0*_tq))*0.019765828;
    _ou+=texture2D(uColorTexture,uTextureUv+(-8.0*_tq))*0.012369139;
    _ou+=texture2D(uColorTexture,uTextureUv+( 8.0*_tq))*0.012369139;
	}
	gl_FragColor=(1.0-_tp)*texture2D(uColorTexture,uTextureUv)+_tp*_ou;
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.member218);
        c.push(ShaderElement.member217);
        return c;
    }
}
