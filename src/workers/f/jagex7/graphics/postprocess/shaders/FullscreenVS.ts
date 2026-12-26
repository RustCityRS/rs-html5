import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: f.dyx.a
// 858 obf: f.dyx
export class FullscreenVS {
    private constructor() {}

    // 858 obf: f.dyx._oi
    static method_4264(): string {
        return '';
    }

    // 858 obf: f.dyx._om
    static getSource<T>(arg0: T): string {
        return 'attribute vec2 _he;\nattribute vec2 _hp;\n\nuniform mat4 _b;\n\nvarying vec2 _jc;\n\nvoid main(void) {\n	gl_Position=_b*vec4(_he,-1.0,1.0);\n	_jc=_hp;\n}';
    }

    // 858 obf: f.dyx._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.uTextureAtlas);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
