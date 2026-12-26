import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.bty.a
// 855 obf: bootstrap.bty
export class class_46 {
    private constructor() {}

    // 855 obf: bootstrap.bty._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.bty._nk
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec2 _hg;\n';
        var1 += 'attribute vec4 _hi;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'varying vec4 _kz;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_hg,-1.0,1.0);\n';
        var1 += '_kz=_hi/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.bty._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_292);
        var1.push(ShaderElement.field_171);
        return var1;
    }
}
