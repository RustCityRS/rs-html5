// 858 f.dwd, g.ezn, bootstrap.ccj (module 11)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class TemporalAntialiasingFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform sampler2D uWobbleTexture;
uniform vec2 _hc;
uniform vec2 _hd;
uniform float _hf;
uniform float _hg;

void main(void) {
	vec2 uv=_hc/_hd;
	uv=vec2(uTextureUv.x*uv.x, uTextureUv.y*uv.y+1.0-uv.y);
	vec2 _qz=vec2(1.0,1.0)/_hd;
	vec2 _rb=_qz*0.5;
	vec4 _rd=vec4(0,0,0,0);
	_rd+=texture2D(uColorTexture,uv-_rb*_hf)*8.0;
	_rd+=texture2D(uColorTexture,uv-_rb*_hf+_qz*vec2(-1.0,0.0))*(-1.0);
	_rd+=texture2D(uColorTexture,uv-_rb*_hf+_qz*vec2(1.0,0.0))*(-1.0);
	_rd+=texture2D(uColorTexture,uv-_rb*_hf+_qz*vec2(0.0,-1.0))*(-1.0);
	_rd+=texture2D(uColorTexture,uv-_rb*_hf+_qz*vec2(0.0,1.0))*(-1.0);
	_rd/=4.0;
	vec4 _rf=vec4(0,0,0,0);
	_rf+=texture2D(uWobbleTexture,uv+_rb*_hf)*8.0;
	_rf+=texture2D(uWobbleTexture,uv+_rb*_hf+_qz*vec2(-1.0,0.0))*(-1.0);
	_rf+=texture2D(uWobbleTexture,uv+_rb*_hf+_qz*vec2(1.0,0.0))*(-1.0);
	_rf+=texture2D(uWobbleTexture,uv+_rb*_hf+_qz*vec2(0.0,-1.0))*(-1.0);
	_rf+=texture2D(uWobbleTexture,uv+_rb*_hf+_qz*vec2(0.0,1.0))*(-1.0);
	_rf/=4.0;
	gl_FragColor=vec4(mix(_rd.rgb, _rf.rgb, _hg),1.0);
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.uWobbleTexture);
        c.push(ShaderElement.member256);
        c.push(ShaderElement.member257);
        c.push(ShaderElement.member258);
        c.push(ShaderElement.member259);
        return c;
    }
}
