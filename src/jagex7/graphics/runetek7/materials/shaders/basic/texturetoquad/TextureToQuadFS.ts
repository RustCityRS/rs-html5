// 858 f.egq, g.frx, bootstrap.iq (module 10)
import { ShaderElement } from '../../ShaderElement';
export class TextureToQuadFS {
    static member283() {
        return '';
    }
    static getSource(b) {
        const c = `precision mediump float;

varying vec2 uTextureUv;

uniform sampler2D uColorTexture;

void main(void) {
	gl_FragColor=texture2D(uColorTexture,uTextureUv);
}`;
        return c;
    }
    static getShaderConstants(b) {
        const c = new Array(0);
        c.push(ShaderElement.uColorTexture);
        return c;
    }
}
