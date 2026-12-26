import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bgc.a
// 780 obf: bootstrap.bgc
export class class_27 {
    private constructor() {}

    // 780 obf: bootstrap.bgc._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bgc._mq
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec3 _gu;\n';
        var1 += 'attribute vec4 _gw;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'varying vec4 _kl;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_b*vec4(_gu,1);\n';
        var1 += '_kl=_gw/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.bgc._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_182);
        var1.push(ShaderElement.field_184);
        var1.push(ShaderElement.field_63);
        return var1;
    }
}
