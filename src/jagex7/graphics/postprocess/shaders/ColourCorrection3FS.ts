// 858 f.ecp, g.fkh, bootstrap.btd (module 24)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class ColourCorrection3FS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform sampler2D sColourRemapTex1;
uniform sampler2D sColourRemapTex2;
uniform sampler2D sColourRemapTex3;
uniform vec4 uColourRemapWeightings;

vec3 _nt(sampler2D _nv, vec3 _nu) {
	vec2 _jx=vec2(0.5/256.0, 0.5/16.0);
	float _nx=15.0/16.0;
	float _ny=floor(_nu.b*14.9999)/16.0;
	float _nz=(_nu.b*15.0)-(_ny*16.0);
	float _oa=_ny+(_nu.r*_nx/16.0);
	float _ob=_nu.g*_nx;
	vec3 _oc=texture2D(_nv,_jx+vec2(_oa,_ob) ).rgb;
	vec3 _od=texture2D(_nv,_jx+vec2(_oa+(1.0/16.0),_ob) ).rgb;
	return mix(_oc,_od,_nz);
}

void main(void) {
	vec3 _of=clamp(texture2D(uColorTexture,uTextureUv).rgb,0.0,1.0);
	vec3 _og=_of*uColourRemapWeightings.x;
	_og+=_nt(sColourRemapTex1,_of)*uColourRemapWeightings.y;
	_og+=_nt(sColourRemapTex2,_of)*uColourRemapWeightings.z;
	_og+=_nt(sColourRemapTex3,_of)*uColourRemapWeightings.w;
	gl_FragColor=vec4(_og,1.0);
}`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.sColourRemapTex1);
        c.push(ShaderElement.sColourRemapTex2);
        c.push(ShaderElement.sColourRemapTex3);
        c.push(ShaderElement.uColourRemapWeightings);
        return c;
    }
}
