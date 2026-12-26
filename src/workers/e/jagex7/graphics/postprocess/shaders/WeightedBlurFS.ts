import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 822 obf: e.dpi.a
// 822 obf: e.dpi
export class WeightedBlurFS {
    private constructor() {}

    // 822 obf: e.dpi._oi
    static method_5469(): string {
        return '';
    }

    // 822 obf: e.dpi._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform vec2 _db;\n\nvoid main(void) {\n	vec4 _jl=vec4(0.0,0.0,0.0,0.0);\n	_jl+=texture2D(_cw,_jc-_db*4.0)*0.05;\n	_jl+=texture2D(_cw,_jc-_db*3.0)*0.09;\n	_jl+=texture2D(_cw,_jc-_db*2.0)*0.12;\n	_jl+=texture2D(_cw,_jc-_db)*0.15;\n	_jl+=texture2D(_cw,_jc)*0.16;\n	_jl+=texture2D(_cw,_jc+_db*1.0)*0.15;\n	_jl+=texture2D(_cw,_jc+_db*2.0)*0.12;\n	_jl+=texture2D(_cw,_jc+_db*3.0)*0.09;\n	_jl+=texture2D(_cw,_jc+_db*4.0)*0.05;\n	gl_FragColor=vec4(_jl.rgb,1.0);\n}';
    }

    // 822 obf: e.dpi._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uTextureStep);
        return var1;
    }
}
