import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.buk.a
// 854 obf: bootstrap.buk
export class class_59 {
    private constructor() {}

    // 854 obf: bootstrap.buk._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.buk._no
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec3 _ha;\n';
        var1 += 'attribute vec4 _he;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'varying vec4 _kr;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_ha,1);\n';
        var1 += '_kr=_he/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.buk._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_220);
        var1.push(ShaderElement.field_222);
        var1.push(ShaderElement.field_101);
        return var1;
    }
}
