// 858 f.dkr, g.euh, bootstrap.cbk (module 20)
import type { ShaderInput } from '../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';

export class WobbleFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = `precision mediump float;

varying vec2 uTextureUv;

uniform float uTime;
uniform sampler2D uColorTexture;
uniform sampler2D uWobbleTexture;
const float A=0.003;
const float B=100.0;
const float C=0.2;
const float D=0.003;
const float E=13.0;
const float F=0.4;
void main(void) {
	vec4 wobbleFactor=texture2D(uWobbleTexture,uTextureUv);
	vec2 uv=uTextureUv;
	float x =  A * sin(B * uv.x) * sin(C * uTime);
	float y =  D * sin(E * uv.y) * sin(F * uTime);
	vec2 wobblyUv = uv + vec2(x, y)*wobbleFactor.r*wobbleFactor.a;
	vec4 diffuseColour=texture2D(uColorTexture,wobblyUv);
`;
        if (b.isEnabled(EffectType.DEBUG_WOBBLE)) {
            c += '\tgl_FragColor=vec4(wobbleFactor.rrr*wobbleFactor.a, 1.0);\n';
        } else {
            c += '\tgl_FragColor=vec4(diffuseColour.rgb, 1.0);\n';
        }
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uTime);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.uWobbleTexture);
        return c;
    }
}
