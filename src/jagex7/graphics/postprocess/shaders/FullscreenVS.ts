import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.btj.a
// 854 obf: bootstrap.btj
export class FullscreenVS {
    private constructor() {}

    // 854 obf: bootstrap.btj._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.btj._no
    static getSource<T>(arg0: T): string {
        return 'attribute vec2 _ha;\nattribute vec2 _hl;\n\nuniform mat4 _c;\n\nvarying vec2 _iu;\n\nvoid main(void) {\n	gl_Position=_c*vec4(_ha,-1.0,1.0);\n	_iu=_hl;\n}';
    }

    // 854 obf: bootstrap.btj._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_220);
        var1.push(ShaderElement.field_227);
        var1.push(ShaderElement.field_101);
        return var1;
    }
}
