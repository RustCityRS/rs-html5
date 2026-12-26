import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 789 obf: f.fnd.a
// 789 obf: f.fnd
export class MapColourVS {
    private constructor() {}

    // 789 obf: f.fnd._oi
    static method_6309(): string {
        return '';
    }

    // 789 obf: f.fnd._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec3 _gx;\n';
        var1 += 'attribute vec4 _ha;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'varying vec4 _jg;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_b*vec4(_gx,1);\n';
        var1 += '_jg=_ha/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: f.fnd._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_8428);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
