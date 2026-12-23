// 858 f.drb, g.fba, bootstrap.bus (module 9)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { ShaderElement } from '../../ShaderElement';

export class SSAOFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform sampler2D uWobbleTexture;
uniform float _cc;

#define SAMPLES 16
const float _mq = 1.38;
const float _mr = -_mq/16.0;
const float _jx = 18.0;
const float _mt = 0.007;
const float _mv = 0.0000002;
const float _mw = 40.;
void main(void) {
	vec3 _my[16];
		_my[0]=vec3(0.53812504, 0.18565957, -0.43192);
		_my[1]=vec3(0.13790712, 0.24864247, 0.44301823);
		_my[2]=vec3(0.33715037, 0.56794053, -0.005789503);
		_my[3]=vec3(-0.6999805, -0.04511441, -0.0019965635);
		_my[4]=vec3(0.06896307, -0.15983082, -0.85477847);
		_my[5]=vec3(0.056099437, 0.006954967, -0.1843352);
		_my[6]=vec3(-0.014653638, 0.14027752, 0.0762037);
		_my[7]=vec3(0.010019933, -0.1924225, -0.034443386);
		_my[8]=vec3(-0.35775623, -0.5301969, -0.43581226);
		_my[9]=vec3(-0.3169221, 0.106360726, 0.015860917);
		_my[10]=vec3(0.010350345, -0.58698344, 0.0046293875);
		_my[11]=vec3(-0.08972908, -0.49408212, 0.3287904);
		_my[12]=vec3(0.7119986, -0.0154690035, -0.09183723);
		_my[13]=vec3(-0.053382345, 0.059675813, -0.5411899);
		_my[14]=vec3(0.035267662, -0.063188605, 0.54602677);
		_my[15]=vec3(-0.47761092, 0.2847911, -0.0271716);
	vec3 _mz = normalize((texture2D(uWobbleTexture,uTextureUv*_jx).xyz*2.0) - vec3(1.0, 1.0, 1.0));
	vec4 _na=texture2D(uColorTexture,uTextureUv);
	_na.xyz=_na.xyz*2.0 - vec3(1.0, 1.0, 1.0);
	vec3 _nc=vec3(uTextureUv.xy, _na.a);
	float _ne=_cc*_mw/_na.a;
	float _ng=0.0;
	for(int i = 0; i < SAMPLES; ++i) {
		vec3 _nj=_ne*reflect(_my[i], _mz);
		vec4 _nl=texture2D(uColorTexture, _nc.xy + sign(dot(_nj,_na.xyz) )*_nj.xy);
		_nl.xyz=_nl.xyz*2.0 - vec3(1.0, 1.0, 1.0);
		float _nn = _na.a-_nl.a;
		_ng+=step(_mv,_nn)*(1.0-dot(_nl.xyz,_na.xyz))*(1.0-smoothstep(_mv,_mt,_nn));
	}
	_ng=max(0.3, 1.0+_ng*_mr);
	gl_FragColor=vec4(_ng, _ng, _ng, 1.0);
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.uWobbleTexture);
        c.push(ShaderElement.member175);
        return c;
    }
}
