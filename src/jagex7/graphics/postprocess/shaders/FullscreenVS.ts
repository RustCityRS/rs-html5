import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.yj.a
// 855 obf: bootstrap.yj
export class FullscreenVS {
    private constructor() {}

    // 855 obf: bootstrap.yj._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.yj._nk
    static getSource<T>(arg0: T): string {
        return 'attribute vec2 _hg;\nattribute vec2 _hq;\n\nuniform mat4 _c;\n\nvarying vec2 _ix;\n\nvoid main(void) {\n	gl_Position=_c*vec4(_hg,-1.0,1.0);\n	_ix=_hq;\n}';
    }

    // 855 obf: bootstrap.yj._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_297);
        var1.push(ShaderElement.field_171);
        return var1;
    }
}
