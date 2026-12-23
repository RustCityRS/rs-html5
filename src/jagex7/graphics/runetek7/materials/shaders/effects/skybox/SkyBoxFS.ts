// 858 f.ejd, g.fbs, bootstrap.ql (module 22)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { LightScatteringEffectShader } from '../lightscattering/LightScatteringEffectShader';
import { ShaderElement } from '../../ShaderElement';

export class SkyBoxFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = `precision mediump float;

varying vec3 _iq;

`;
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += `varying vec3 vWorldPosition;
uniform vec3 uCameraPosition;
uniform vec3 _o;
`;
        }
        c += `uniform samplerCube _dt;
uniform samplerCube _du;
uniform bool _dx;
uniform bool _dz;
uniform float _dw;
`;
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += LightScatteringEffectShader.buildVSUniforms(b);
        }
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += LightScatteringEffectShader.buildVSFunctions(b);
            c += LightScatteringEffectShader.buildFSFunctions(b);
        }
        c += `
void main(void) {
	vec3 _it=normalize(_iq);
	vec4 _iu=textureCube(_dt,_it,0.0);
	vec4 _iw=textureCube(_du,_it,0.0);
	if (!_dx) {
		_iu=vec4(_iw.xyz,0.0);
	}
	if (!_dz) {
		_iw=vec4(_iu.xyz,0.0);
	}
	vec4 result=mix(_iu,_iw,_dw);
`;
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += `	const vec3 worldUp=vec3(0.0, 1.0, 0.0);
	vec3 fragDirection=vWorldPosition-uCameraPosition;
	vec3 _ja, _sm;
	//Compute cosine between world up and world pos view vector.
	//Subtracting 1.0 from the cosine gives us the sine (i.e. height).
	float _jc=1.0-max(0.0, dot(worldUp, normalize(fragDirection)));
	_jc=max(0.0, pow(_jc, _cp.w));
	ComputeInOutScattering(fragDirection, length(fragDirection), _o, _ja, _sm);
	vec3 _je=ApplyInOutScattering(result.xyz, _ja, _sm)*_jc;
	result.xyz=mix(result.xyz, _je, _jc);
`;
        }
        c += '\tgl_FragColor=result;\n';
        c += '}\n';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c.push(ShaderElement.uCameraPosition);
            c.push(ShaderElement.member150);
        }
        c.push(ShaderElement.member201);
        c.push(ShaderElement.member202);
        c.push(ShaderElement.member204);
        c.push(ShaderElement.member205);
        c.push(ShaderElement.member203);
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c.push(ShaderElement.member182);
            c.push(ShaderElement.member183);
            c.push(ShaderElement.member184);
            c.push(ShaderElement.member185);
            c.push(ShaderElement.member186);
        }
        return c;
    }
}
