import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.gi.a
// 831 obf: bootstrap.gi
export class class_86 {
    private constructor() {}

    // 831 obf: bootstrap.gi._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.gi._nv
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec2 _hh;\n';
        var1 += 'attribute vec4 _hl;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'varying vec4 _le;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_hh,-1.0,1.0);\n';
        var1 += '_le=_hl/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.gi._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_827);
        var1.push(ShaderElement.field_829);
        var1.push(ShaderElement.field_708);
        return var1;
    }
}
