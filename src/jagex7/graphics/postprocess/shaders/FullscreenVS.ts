import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bwz.a
// 780 obf: bootstrap.bwz
export class FullscreenVS {
    private constructor() {}

    // 780 obf: bootstrap.bwz._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bwz._mq
    static getSource<T>(arg0: T): string {
        return 'attribute vec2 _gu;\nattribute vec2 _hd;\n\nuniform mat4 _b;\n\nvarying vec2 _im;\n\nvoid main(void) {\n	gl_Position=_b*vec4(_gu,-1.0,1.0);\n	_im=_hd;\n}';
    }

    // 780 obf: bootstrap.bwz._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_182);
        var1.push(ShaderElement.field_189);
        var1.push(ShaderElement.field_63);
        return var1;
    }
}
