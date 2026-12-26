import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.bbv.a
// 831 obf: bootstrap.bbv
export class class_9 {
    private constructor() {}

    // 831 obf: bootstrap.bbv._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.bbv._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform vec2 _es;\nuniform vec4 _eu;\n\nvoid main(void) {\n   vec4 _oy=texture2D(_cv,_jd);\n   if (_oy.a<1.0) {\n       vec4 _oz=vec4(0.0,0.0,0.0,0.0);\n       _oz+=texture2D(_cv,_jd)*0.091396265;\n       _oz+=texture2D(_cv,_jd+(-1.0*_es))*0.088584304;\n       _oz+=texture2D(_cv,_jd+( 1.0*_es))*0.088584304;\n       _oz+=texture2D(_cv,_jd+(-2.0*_es))*0.08065692;\n       _oz+=texture2D(_cv,_jd+( 2.0*_es))*0.08065692;\n       _oz+=texture2D(_cv,_jd+(-3.0*_es))*0.068989515;\n       _oz+=texture2D(_cv,_jd+( 3.0*_es))*0.068989515;\n       _oz+=texture2D(_cv,_jd+(-4.0*_es))*0.055434637;\n       _oz+=texture2D(_cv,_jd+( 4.0*_es))*0.055434637;\n       _oz+=texture2D(_cv,_jd+(-5.0*_es))*0.04184426;\n       _oz+=texture2D(_cv,_jd+( 5.0*_es))*0.04184426;\n       _oz+=texture2D(_cv,_jd+(-6.0*_es))*0.029672023;\n       _oz+=texture2D(_cv,_jd+( 6.0*_es))*0.029672023;\n       _oz+=texture2D(_cv,_jd+(-7.0*_es))*0.019765828;\n       _oz+=texture2D(_cv,_jd+( 7.0*_es))*0.019765828;\n       _oz+=texture2D(_cv,_jd+(-8.0*_es))*0.012369139;\n       _oz+=texture2D(_cv,_jd+( 8.0*_es))*0.012369139;\n       _oz*=2.0;\n       gl_FragColor=_oz*_eu;\n   }\n   else {\n       gl_FragColor=_oy;\n   }\n}';
    }

    // 831 obf: bootstrap.bbv._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_785);
        var1.push(ShaderElement.field_786);
        return var1;
    }
}
