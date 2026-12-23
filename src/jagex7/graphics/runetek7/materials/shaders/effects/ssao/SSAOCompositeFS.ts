// 858 f.ehj, g.euj, bootstrap.cq (module 42)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

export class SSAOCompositeFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;
uniform sampler2D uWobbleTexture;
void main(void) {
	vec4 _no=texture2D(uColorTexture,uTextureUv);
	vec4 _nq=texture2D(uWobbleTexture,uTextureUv);
`;
        if (b.isEnabled(EffectType.member97)) {
            c += '\tgl_FragColor=vec4(_nq.rgb, 1.0);\n';
        } else {
            c += '\tgl_FragColor=vec4(_no.rgb*_nq.rgb, 1.0);\n';
        }
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.uWobbleTexture);
        return c;
    }
}
