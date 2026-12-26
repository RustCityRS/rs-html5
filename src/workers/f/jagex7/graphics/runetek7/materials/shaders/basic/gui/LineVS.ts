import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: f.ela.a
// 858 obf: f.ela
export class LineVS {
    private constructor() {}

    // 858 obf: f.ela._oi
    static method_4264(): string {
        return '';
    }

    // 858 obf: f.ela._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec2 _he;\n';
        var1 += 'attribute vec4 _hg;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'varying vec4 _jn;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_b*vec4(_he,-1.0,1.0);\n';
        var1 += '_jn=_hg/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 858 obf: f.ela._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_5575);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
