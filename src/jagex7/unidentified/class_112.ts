import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.km.a
// 822 obf: bootstrap.km
export class class_112 {
    private constructor() {}

    // 822 obf: bootstrap.km._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.km._ng
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec2 _gs;\n';
        var1 += 'attribute vec4 _gu;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'varying vec4 _kk;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_gs,-1.0,1.0);\n';
        var1 += '_kk=_gu/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.km._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_362);
        var1.push(ShaderElement.field_364);
        var1.push(ShaderElement.field_243);
        return var1;
    }
}
