import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 780 obf: e.dgh.a
// 780 obf: e.dgh
export class GaussianBlurAlphaFS {
    private constructor() {}

    // 780 obf: e.dgh._oi
    static method_5204(): string {
        return '';
    }

    // 780 obf: e.dgh._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform vec2 _ev;\nuniform vec4 _ew;\n\nvoid main(void) {\n   vec4 _wk=texture2D(_cw,_jc);\n   if (_wk.a<1.0) {\n       vec4 _jl=vec4(0.0,0.0,0.0,0.0);\n       _jl+=texture2D(_cw,_jc)*0.091396265;\n       _jl+=texture2D(_cw,_jc+(-1.0*_ev))*0.088584304;\n       _jl+=texture2D(_cw,_jc+( 1.0*_ev))*0.088584304;\n       _jl+=texture2D(_cw,_jc+(-2.0*_ev))*0.08065692;\n       _jl+=texture2D(_cw,_jc+( 2.0*_ev))*0.08065692;\n       _jl+=texture2D(_cw,_jc+(-3.0*_ev))*0.068989515;\n       _jl+=texture2D(_cw,_jc+( 3.0*_ev))*0.068989515;\n       _jl+=texture2D(_cw,_jc+(-4.0*_ev))*0.055434637;\n       _jl+=texture2D(_cw,_jc+( 4.0*_ev))*0.055434637;\n       _jl+=texture2D(_cw,_jc+(-5.0*_ev))*0.04184426;\n       _jl+=texture2D(_cw,_jc+( 5.0*_ev))*0.04184426;\n       _jl+=texture2D(_cw,_jc+(-6.0*_ev))*0.029672023;\n       _jl+=texture2D(_cw,_jc+( 6.0*_ev))*0.029672023;\n       _jl+=texture2D(_cw,_jc+(-7.0*_ev))*0.019765828;\n       _jl+=texture2D(_cw,_jc+( 7.0*_ev))*0.019765828;\n       _jl+=texture2D(_cw,_jc+(-8.0*_ev))*0.012369139;\n       _jl+=texture2D(_cw,_jc+( 8.0*_ev))*0.012369139;\n       _jl*=2.0;\n       gl_FragColor=_jl*_ew;\n   }\n   else {\n       gl_FragColor=_wk;\n   }\n}';
    }

    // 780 obf: e.dgh._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_6923);
        var1.push(ShaderElement.field_6924);
        return var1;
    }
}
