// 858 f.dhq, g.ewn, bootstrap.bvk (module 47)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

export class SkyBoxVS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = `precision mediump float;

attribute vec2 aVertexPosition;
attribute vec3 _hn;
`;
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += 'attribute vec3 _ho;\n';
        }
        c += `
uniform mat4 uProjectionMatrix;

varying vec3 _iq;
`;
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += 'varying vec3 vWorldPosition;\n';
        }
        c += `
void main(void) {
	gl_Position=uProjectionMatrix*vec4(aVertexPosition,-9999.99,1.0);
	_iq=_hn;
	//World _pd is actually stored in vertex colour attribute
`;
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += 'vWorldPosition=_ho.xyz;\n';
        }
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.aVertexPosition);
        c.push(ShaderElement.member264);
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c.push(ShaderElement.member265);
        }
        c.push(ShaderElement.uProjectionMatrix);
        return c;
    }
}
