import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.cbj.a
// 822 obf: bootstrap.cbj
export class class_91 {
    private constructor() {}

    // 822 obf: bootstrap.cbj._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.cbj._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform vec2 _cv;\n\nvoid main(void) {\n	vec4 _oi=vec4(0.0,0.0,0.0,0.0);\n   _oi+=texture2D(_cr,_il)*0.091396265;\n   _oi+=texture2D(_cr,_il+(-1.0*_cv))*0.088584304;\n   _oi+=texture2D(_cr,_il+( 1.0*_cv))*0.088584304;\n   _oi+=texture2D(_cr,_il+(-2.0*_cv))*0.08065692;\n   _oi+=texture2D(_cr,_il+( 2.0*_cv))*0.08065692;\n   _oi+=texture2D(_cr,_il+(-3.0*_cv))*0.068989515;\n   _oi+=texture2D(_cr,_il+( 3.0*_cv))*0.068989515;\n   _oi+=texture2D(_cr,_il+(-4.0*_cv))*0.055434637;\n   _oi+=texture2D(_cr,_il+( 4.0*_cv))*0.055434637;\n   _oi+=texture2D(_cr,_il+(-5.0*_cv))*0.04184426;\n   _oi+=texture2D(_cr,_il+( 5.0*_cv))*0.04184426;\n   _oi+=texture2D(_cr,_il+(-6.0*_cv))*0.029672023;\n   _oi+=texture2D(_cr,_il+( 6.0*_cv))*0.029672023;\n   _oi+=texture2D(_cr,_il+(-7.0*_cv))*0.019765828;\n   _oi+=texture2D(_cr,_il+( 7.0*_cv))*0.019765828;\n   _oi+=texture2D(_cr,_il+(-8.0*_cv))*0.012369139;\n   _oi+=texture2D(_cr,_il+( 8.0*_cv))*0.012369139;\n	gl_FragColor=vec4(_oi.rgb,1.0);\n}';
    }

    // 822 obf: bootstrap.cbj._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_293);
        return var1;
    }
}
