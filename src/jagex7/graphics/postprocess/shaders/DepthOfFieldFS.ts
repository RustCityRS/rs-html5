// 858 f.dos, g.fhq, bootstrap.bfe (module 44)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { UnpackUtils } from '../../shaderlib/utils/UnpackUtils';
import { ShadowMapFiltering } from '../../runetek7/materials/shaders/shared/ShadowMapFiltering';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class DepthOfFieldFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = `precision mediump float;

uniform mat4 _g;
uniform float _hi;
uniform vec4 _hj;//near start,near start _rt, far start, far start distance
varying vec2 uTextureUv;

`;
        c += UnpackUtils.getSource(b);
        c += ShadowMapFiltering.member309(b);
        c += `uniform sampler2D uColorTexture;
uniform sampler2D uWobbleTexture;
uniform sampler2D sColourRemapTex1;
void main(void) {
	vec4 diffuseColour=texture2D(uColorTexture,uTextureUv);
	vec4 _oj=texture2D(uWobbleTexture,uTextureUv);
	vec4 _ol=vec4(uTextureUv.x*2.0-1.0,uTextureUv.y*2.0-1.0,ShadowMapTap(sColourRemapTex1,uTextureUv)*2.0-1.0,1.0);
	_ol=_g*_ol;
	_ol.z=-_ol.z/_ol.w;
   float _om = _ol.z-_hi;
   float _oo = (_om-_hj.z)/_hj.w;
   float _oq = (-_om-_hj.x)/_hj.y;
   float _os = ( _om > 0.0) ? _oo : _oq;
`;
        if (b.isEnabled(EffectType.DEPTH_OF_FIELD)) {
            c += '\tgl_FragColor=vec4(diffuseColour.rgb*(1.0-min(_os, 1.0)), 1.0);\n';
        } else {
            c += '\tgl_FragColor=vec4(mix(diffuseColour.rgb, _oj.rgb, min(_os, 1.0)), 1.0);\n';
        }
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.uWobbleTexture);
        c.push(ShaderElement.sColourRemapTex1);
        c.push(ShaderElement.member146);
        c.push(ShaderElement.member260);
        c.push(ShaderElement.member261);
        return c;
    }
}
