import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 855 obf: h.fro.a
// 855 obf: h.fro
export class FullscreenVS {
    private constructor() {}

    // 855 obf: h.fro._oi
    static method_6453(): string {
        return '';
    }

    // 855 obf: h.fro._om
    static getSource<T>(arg0: T): string {
        return 'attribute vec2 _gx;\nattribute vec2 _hi;\n\nuniform mat4 _b;\n\nvarying vec2 _iw;\n\nvoid main(void) {\n	gl_Position=_b*vec4(_gx,-1.0,1.0);\n	_iw=_hi;\n}';
    }

    // 855 obf: h.fro._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.uTextureAtlas);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
