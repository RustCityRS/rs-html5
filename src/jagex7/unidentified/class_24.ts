import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.beh.a
// 789 obf: bootstrap.beh
export class class_24 {
    private constructor() {}

    // 789 obf: bootstrap.beh._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.beh._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform vec2 _es;\nuniform vec4 _et;\n\nvoid main(void) {\n   vec4 _oq=texture2D(_cx,_is);\n   if (_oq.a<1.0) {\n       vec4 _or=vec4(0.0,0.0,0.0,0.0);\n       _or+=texture2D(_cx,_is)*0.091396265;\n       _or+=texture2D(_cx,_is+(-1.0*_es))*0.088584304;\n       _or+=texture2D(_cx,_is+( 1.0*_es))*0.088584304;\n       _or+=texture2D(_cx,_is+(-2.0*_es))*0.08065692;\n       _or+=texture2D(_cx,_is+( 2.0*_es))*0.08065692;\n       _or+=texture2D(_cx,_is+(-3.0*_es))*0.068989515;\n       _or+=texture2D(_cx,_is+( 3.0*_es))*0.068989515;\n       _or+=texture2D(_cx,_is+(-4.0*_es))*0.055434637;\n       _or+=texture2D(_cx,_is+( 4.0*_es))*0.055434637;\n       _or+=texture2D(_cx,_is+(-5.0*_es))*0.04184426;\n       _or+=texture2D(_cx,_is+( 5.0*_es))*0.04184426;\n       _or+=texture2D(_cx,_is+(-6.0*_es))*0.029672023;\n       _or+=texture2D(_cx,_is+( 6.0*_es))*0.029672023;\n       _or+=texture2D(_cx,_is+(-7.0*_es))*0.019765828;\n       _or+=texture2D(_cx,_is+( 7.0*_es))*0.019765828;\n       _or+=texture2D(_cx,_is+(-8.0*_es))*0.012369139;\n       _or+=texture2D(_cx,_is+( 8.0*_es))*0.012369139;\n       _or*=2.0;\n       gl_FragColor=_or*_et;\n   }\n   else {\n       gl_FragColor=_oq;\n   }\n}';
    }

    // 789 obf: bootstrap.beh._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_417);
        var1.push(ShaderElement.field_418);
        return var1;
    }
}
