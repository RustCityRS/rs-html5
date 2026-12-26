import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 780 obf: e.dct.a
// 780 obf: e.dct
export class DownsampleFS {
    private constructor() {}

    // 780 obf: e.dct._oi
    static method_5204(): string {
        return '';
    }

    // 780 obf: e.dct._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform vec2 _db;\n\nvoid main(void) {\n	vec4 _jl=vec4(0.0,0.0,0.0,0.0);\n	_jl+=texture2D(_cw,_jc+_db*0.5);\n	gl_FragColor=vec4(_jl.rgb,1.0);\n}';
    }

    // 780 obf: e.dct._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uTextureStep);
        return var1;
    }
}
