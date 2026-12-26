import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.ge.a
// 789 obf: bootstrap.ge
export class class_134 {
    private constructor() {}

    // 789 obf: bootstrap.ge._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.ge._nf
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec2 _hb;\n';
        var1 += 'attribute vec4 _he;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'varying vec4 _ks;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_hb,-1.0,1.0);\n';
        var1 += '_ks=_he/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.ge._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_459);
        var1.push(ShaderElement.field_461);
        var1.push(ShaderElement.field_340);
        return var1;
    }
}
