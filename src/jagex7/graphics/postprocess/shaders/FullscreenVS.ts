import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.bnu.a
// 858 obf: bootstrap.bnu
export class FullscreenVS {
    private constructor() {}

    // 858 obf: bootstrap.bnu._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bnu._nc
    static getSource<T>(arg0: T): string {
        return 'attribute vec2 _hl;\nattribute vec2 _hx;\n\nuniform mat4 _c;\n\nvarying vec2 _jf;\n\nvoid main(void) {\n	gl_Position=_c*vec4(_hl,-1.0,1.0);\n	_jf=_hx;\n}';
    }

    // 858 obf: bootstrap.bnu._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.uTextureAtlas);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
