import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.ml.a
// 783 obf: bootstrap.ml
export class class_134 {
    private constructor() {}

    // 783 obf: bootstrap.ml._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.ml._mz
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec3 _gz;\n';
        var1 += 'attribute vec4 _hc;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'varying vec4 _ku;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_gz,1);\n';
        var1 += '_ku=_hc/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 783 obf: bootstrap.ml._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_348);
        var1.push(ShaderElement.field_350);
        var1.push(ShaderElement.field_229);
        return var1;
    }
}
