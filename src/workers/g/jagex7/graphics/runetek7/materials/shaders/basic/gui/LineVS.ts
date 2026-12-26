import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 822 obf: g.fey.a
// 822 obf: g.fey
export class LineVS {
    private constructor() {}

    // 822 obf: g.fey._oi
    static method_6464(): string {
        return '';
    }

    // 822 obf: g.fey._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec2 _gx;\n';
        var1 += 'attribute vec4 _ha;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'varying vec4 _jg;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_b*vec4(_gx,-1.0,1.0);\n';
        var1 += '_jg=_ha/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 822 obf: g.fey._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_8655);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
