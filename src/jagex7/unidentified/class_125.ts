import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.jm.a
// 783 obf: bootstrap.jm
export class class_125 {
    private constructor() {}

    // 783 obf: bootstrap.jm._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.jm._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nattribute vec2 _gz;\nattribute vec3 _hb;\nattribute vec3 _hc;\n\nuniform mat4 _c;\n\nvarying vec3 _ig;\nvarying vec3 _ih;\n\nvoid main(void) {\n	gl_Position=_c*vec4(_gz,-9999.99,1.0);\n	_ig=_hb;\n	//World _oy is actually stored in vertex _me attribute\n	_ih=_hc.xyz;\n}';
    }

    // 783 obf: bootstrap.jm._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_348);
        var1.push(ShaderElement.field_349);
        var1.push(ShaderElement.field_350);
        var1.push(ShaderElement.field_229);
        return var1;
    }
}
