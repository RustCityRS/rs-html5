import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.za.a
// 854 obf: bootstrap.za
export class class_123 {
    private constructor() {}

    // 854 obf: bootstrap.za._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.za._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform vec2 _en;\nuniform vec4 _eo;\n\nvoid main(void) {\n   vec4 _on=texture2D(_cs,_iu);\n   if (_on.a<1.0) {\n       vec4 _oo=vec4(0.0,0.0,0.0,0.0);\n       _oo+=texture2D(_cs,_iu)*0.091396265;\n       _oo+=texture2D(_cs,_iu+(-1.0*_en))*0.088584304;\n       _oo+=texture2D(_cs,_iu+( 1.0*_en))*0.088584304;\n       _oo+=texture2D(_cs,_iu+(-2.0*_en))*0.08065692;\n       _oo+=texture2D(_cs,_iu+( 2.0*_en))*0.08065692;\n       _oo+=texture2D(_cs,_iu+(-3.0*_en))*0.068989515;\n       _oo+=texture2D(_cs,_iu+( 3.0*_en))*0.068989515;\n       _oo+=texture2D(_cs,_iu+(-4.0*_en))*0.055434637;\n       _oo+=texture2D(_cs,_iu+( 4.0*_en))*0.055434637;\n       _oo+=texture2D(_cs,_iu+(-5.0*_en))*0.04184426;\n       _oo+=texture2D(_cs,_iu+( 5.0*_en))*0.04184426;\n       _oo+=texture2D(_cs,_iu+(-6.0*_en))*0.029672023;\n       _oo+=texture2D(_cs,_iu+( 6.0*_en))*0.029672023;\n       _oo+=texture2D(_cs,_iu+(-7.0*_en))*0.019765828;\n       _oo+=texture2D(_cs,_iu+( 7.0*_en))*0.019765828;\n       _oo+=texture2D(_cs,_iu+(-8.0*_en))*0.012369139;\n       _oo+=texture2D(_cs,_iu+( 8.0*_en))*0.012369139;\n       _oo*=2.0;\n       gl_FragColor=_oo*_eo;\n   }\n   else {\n       gl_FragColor=_on;\n   }\n}';
    }

    // 854 obf: bootstrap.za._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_178);
        var1.push(ShaderElement.field_179);
        return var1;
    }
}
