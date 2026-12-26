import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.qh.a
// 783 obf: bootstrap.qh
export class FullscreenVS {
    private constructor() {}

    // 783 obf: bootstrap.qh._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.qh._mz
    static getSource<T>(arg0: T): string {
        return 'attribute vec2 _gz;\nattribute vec2 _hl;\n\nuniform mat4 _c;\n\nvarying vec2 _iv;\n\nvoid main(void) {\n	gl_Position=_c*vec4(_gz,-1.0,1.0);\n	_iv=_hl;\n}';
    }

    // 783 obf: bootstrap.qh._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_348);
        var1.push(ShaderElement.field_355);
        var1.push(ShaderElement.field_229);
        return var1;
    }
}
