import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.bly.a
// 822 obf: bootstrap.bly
export class FullscreenVS {
    private constructor() {}

    // 822 obf: bootstrap.bly._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.bly._ng
    static getSource<T>(arg0: T): string {
        return 'attribute vec2 _gs;\nattribute vec2 _hb;\n\nuniform mat4 _c;\n\nvarying vec2 _il;\n\nvoid main(void) {\n	gl_Position=_c*vec4(_gs,-1.0,1.0);\n	_il=_hb;\n}';
    }

    // 822 obf: bootstrap.bly._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_362);
        var1.push(ShaderElement.field_369);
        var1.push(ShaderElement.field_243);
        return var1;
    }
}
