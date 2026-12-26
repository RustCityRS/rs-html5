import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: bootstrap.bpq.a
// 858 obf: bootstrap.bpq
export class LineVS {
    private constructor() {}

    // 858 obf: bootstrap.bpq._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bpq._nc
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec2 _hl;\n';
        var1 += 'attribute vec4 _ho;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'varying vec4 _la;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_hl,-1.0,1.0);\n';
        var1 += '_la=_ho/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.bpq._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_189);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
