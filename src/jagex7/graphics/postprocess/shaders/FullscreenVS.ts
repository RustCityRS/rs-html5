import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.qq.a
// 831 obf: bootstrap.qq
export class FullscreenVS {
    private constructor() {}

    // 831 obf: bootstrap.qq._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.qq._nv
    static getSource<T>(arg0: T): string {
        return 'attribute vec2 _hh;\nattribute vec2 _ht;\n\nuniform mat4 _c;\n\nvarying vec2 _jd;\n\nvoid main(void) {\n	gl_Position=_c*vec4(_hh,-1.0,1.0);\n	_jd=_ht;\n}';
    }

    // 831 obf: bootstrap.qq._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_827);
        var1.push(ShaderElement.field_834);
        var1.push(ShaderElement.field_708);
        return var1;
    }
}
