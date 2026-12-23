// 858 f.eds, g.elu, bootstrap.zb (module 8)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';

export class MapColourFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'precision mediump float;\n';
        c += 'varying vec4 vVertexAlbedo;\n';
        c += 'void main(void) {\n';
        c += 'gl_FragColor=vVertexAlbedo;\n';
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        return c;
    }
}
