import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.sz.a
// 822 obf: bootstrap.sz
export class class_134 {
    private constructor() {}

    // 822 obf: bootstrap.sz._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.sz._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform vec2 _ej;\nuniform vec4 _el;\n\nvoid main(void) {\n   vec4 _oh=texture2D(_cr,_il);\n   if (_oh.a<1.0) {\n       vec4 _oi=vec4(0.0,0.0,0.0,0.0);\n       _oi+=texture2D(_cr,_il)*0.091396265;\n       _oi+=texture2D(_cr,_il+(-1.0*_ej))*0.088584304;\n       _oi+=texture2D(_cr,_il+( 1.0*_ej))*0.088584304;\n       _oi+=texture2D(_cr,_il+(-2.0*_ej))*0.08065692;\n       _oi+=texture2D(_cr,_il+( 2.0*_ej))*0.08065692;\n       _oi+=texture2D(_cr,_il+(-3.0*_ej))*0.068989515;\n       _oi+=texture2D(_cr,_il+( 3.0*_ej))*0.068989515;\n       _oi+=texture2D(_cr,_il+(-4.0*_ej))*0.055434637;\n       _oi+=texture2D(_cr,_il+( 4.0*_ej))*0.055434637;\n       _oi+=texture2D(_cr,_il+(-5.0*_ej))*0.04184426;\n       _oi+=texture2D(_cr,_il+( 5.0*_ej))*0.04184426;\n       _oi+=texture2D(_cr,_il+(-6.0*_ej))*0.029672023;\n       _oi+=texture2D(_cr,_il+( 6.0*_ej))*0.029672023;\n       _oi+=texture2D(_cr,_il+(-7.0*_ej))*0.019765828;\n       _oi+=texture2D(_cr,_il+( 7.0*_ej))*0.019765828;\n       _oi+=texture2D(_cr,_il+(-8.0*_ej))*0.012369139;\n       _oi+=texture2D(_cr,_il+( 8.0*_ej))*0.012369139;\n       _oi*=2.0;\n       gl_FragColor=_oi*_el;\n   }\n   else {\n       gl_FragColor=_oh;\n   }\n}';
    }

    // 822 obf: bootstrap.sz._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_320);
        var1.push(ShaderElement.field_321);
        return var1;
    }
}
