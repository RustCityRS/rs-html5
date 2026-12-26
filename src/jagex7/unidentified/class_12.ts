import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.bcg.a
// 831 obf: bootstrap.bcg
export class class_12 {
    private constructor() {}

    // 831 obf: bootstrap.bcg._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.bcg._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform vec2 _cz;\n\nvoid main(void) {\n	vec4 _oz=vec4(0.0,0.0,0.0,0.0);\n   _oz+=texture2D(_cv,_jd)*0.091396265;\n   _oz+=texture2D(_cv,_jd+(-1.0*_cz))*0.088584304;\n   _oz+=texture2D(_cv,_jd+( 1.0*_cz))*0.088584304;\n   _oz+=texture2D(_cv,_jd+(-2.0*_cz))*0.08065692;\n   _oz+=texture2D(_cv,_jd+( 2.0*_cz))*0.08065692;\n   _oz+=texture2D(_cv,_jd+(-3.0*_cz))*0.068989515;\n   _oz+=texture2D(_cv,_jd+( 3.0*_cz))*0.068989515;\n   _oz+=texture2D(_cv,_jd+(-4.0*_cz))*0.055434637;\n   _oz+=texture2D(_cv,_jd+( 4.0*_cz))*0.055434637;\n   _oz+=texture2D(_cv,_jd+(-5.0*_cz))*0.04184426;\n   _oz+=texture2D(_cv,_jd+( 5.0*_cz))*0.04184426;\n   _oz+=texture2D(_cv,_jd+(-6.0*_cz))*0.029672023;\n   _oz+=texture2D(_cv,_jd+( 6.0*_cz))*0.029672023;\n   _oz+=texture2D(_cv,_jd+(-7.0*_cz))*0.019765828;\n   _oz+=texture2D(_cv,_jd+( 7.0*_cz))*0.019765828;\n   _oz+=texture2D(_cv,_jd+(-8.0*_cz))*0.012369139;\n   _oz+=texture2D(_cv,_jd+( 8.0*_cz))*0.012369139;\n	gl_FragColor=vec4(_oz.rgb,1.0);\n}';
    }

    // 831 obf: bootstrap.bcg._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_758);
        return var1;
    }
}
