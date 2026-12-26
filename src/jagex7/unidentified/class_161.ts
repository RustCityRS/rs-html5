import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.rk.a
// 789 obf: bootstrap.rk
export class class_161 {
    private constructor() {}

    // 789 obf: bootstrap.rk._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.rk._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nattribute vec2 _hb;\nattribute vec3 _hd;\nattribute vec3 _he;\n\nuniform mat4 _c;\n\nvarying vec3 _ic;\nvarying vec3 _id;\n\nvoid main(void) {\n	gl_Position=_c*vec4(_hb,-9999.99,1.0);\n	_ic=_hd;\n	//World _oz is actually stored in vertex _lx attribute\n	_id=_he.xyz;\n}';
    }

    // 789 obf: bootstrap.rk._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_459);
        var1.push(ShaderElement.field_460);
        var1.push(ShaderElement.field_461);
        var1.push(ShaderElement.field_340);
        return var1;
    }
}
