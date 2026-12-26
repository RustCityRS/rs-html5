import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bev.a
// 780 obf: bootstrap.bev
export class class_20 {
    private constructor() {}

    // 780 obf: bootstrap.bev._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bev._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nattribute vec2 _gu;\nattribute vec3 _gv;\nattribute vec3 _gw;\n\nuniform mat4 _b;\n\nvarying vec3 _hv;\nvarying vec3 _hx;\n\nvoid main(void) {\n	gl_Position=_b*vec4(_gu,-9999.99,1.0);\n	_hv=_gv;\n	//World _oq is actually stored in vertex _lr attribute\n	_hx=_gw.xyz;\n}';
    }

    // 780 obf: bootstrap.bev._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_182);
        var1.push(ShaderElement.field_183);
        var1.push(ShaderElement.field_184);
        var1.push(ShaderElement.field_63);
        return var1;
    }
}
