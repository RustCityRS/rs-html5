// 858 f.ela, g.fey, bootstrap.bpq (module 56)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { ShaderElement } from '../../ShaderElement';

export class LineVS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'attribute vec2 aVertexPosition;\n';
        c += 'attribute vec4 _ho;\n';
        c += 'uniform mat4 uProjectionMatrix;\n';
        c += 'varying vec4 vVertexAlbedo;\n';
        c += 'void main(void) {\n';
        c += 'gl_Position=uProjectionMatrix*vec4(aVertexPosition,-1.0,1.0);\n';
        c += 'vVertexAlbedo=_ho/255.0;\n';
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.aVertexPosition);
        c.push(ShaderElement.member265);
        c.push(ShaderElement.uProjectionMatrix);
        return c;
    }
}
