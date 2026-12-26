import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.wa.a
// 783 obf: bootstrap.wa
export class class_160 {
    private constructor() {}

    // 783 obf: bootstrap.wa._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.wa._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform vec2 _db;\n\nvoid main(void) {\n	vec4 _or=vec4(0.0,0.0,0.0,0.0);\n   _or+=texture2D(_cw,_iv)*0.091396265;\n   _or+=texture2D(_cw,_iv+(-1.0*_db))*0.088584304;\n   _or+=texture2D(_cw,_iv+( 1.0*_db))*0.088584304;\n   _or+=texture2D(_cw,_iv+(-2.0*_db))*0.08065692;\n   _or+=texture2D(_cw,_iv+( 2.0*_db))*0.08065692;\n   _or+=texture2D(_cw,_iv+(-3.0*_db))*0.068989515;\n   _or+=texture2D(_cw,_iv+( 3.0*_db))*0.068989515;\n   _or+=texture2D(_cw,_iv+(-4.0*_db))*0.055434637;\n   _or+=texture2D(_cw,_iv+( 4.0*_db))*0.055434637;\n   _or+=texture2D(_cw,_iv+(-5.0*_db))*0.04184426;\n   _or+=texture2D(_cw,_iv+( 5.0*_db))*0.04184426;\n   _or+=texture2D(_cw,_iv+(-6.0*_db))*0.029672023;\n   _or+=texture2D(_cw,_iv+( 6.0*_db))*0.029672023;\n   _or+=texture2D(_cw,_iv+(-7.0*_db))*0.019765828;\n   _or+=texture2D(_cw,_iv+( 7.0*_db))*0.019765828;\n   _or+=texture2D(_cw,_iv+(-8.0*_db))*0.012369139;\n   _or+=texture2D(_cw,_iv+( 8.0*_db))*0.012369139;\n	gl_FragColor=vec4(_or.rgb,1.0);\n}';
    }

    // 783 obf: bootstrap.wa._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_279);
        return var1;
    }
}
