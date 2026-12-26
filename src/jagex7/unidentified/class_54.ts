import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.bre.a
// 822 obf: bootstrap.bre
export class class_54 {
    private constructor() {}

    // 822 obf: bootstrap.bre._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.bre._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nattribute vec2 _gs;\nattribute vec3 _gt;\nattribute vec3 _gu;\n\nuniform mat4 _c;\n\nvarying vec3 _hv;\nvarying vec3 _hw;\n\nvoid main(void) {\n	gl_Position=_c*vec4(_gs,-9999.99,1.0);\n	_hv=_gt;\n	//World _op is actually stored in vertex _lr attribute\n	_hw=_gu.xyz;\n}';
    }

    // 822 obf: bootstrap.bre._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_362);
        var1.push(ShaderElement.field_363);
        var1.push(ShaderElement.field_364);
        var1.push(ShaderElement.field_243);
        return var1;
    }
}
