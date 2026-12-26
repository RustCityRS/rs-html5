import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bnt.a
// 780 obf: bootstrap.bnt
export class class_58 {
    private constructor() {}

    // 780 obf: bootstrap.bnt._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bnt._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform vec2 _eh;\nuniform vec4 _ef;\n\nvoid main(void) {\n	float _sv=_rg(gl_FragCoord.xy,_ef.xy);\n	float _sx=_sv-_ef.z;\n	float _sy=clamp(((_ef.w-abs(_sx))/_ef.w),0.0,1.0);\n	vec4 _oj=vec4(0.0,0.0,0.0,0.0);\n	if (_sx>-_ef.w && _sx<_ef.w) {\n		vec2 _ta=_sy*_eh;\n   	_oj+=texture2D(_ct,_im)*0.091396265;\n   	_oj+=texture2D(_ct,_im+(-1.0*_ta))*0.088584304;\n   	_oj+=texture2D(_ct,_im+( 1.0*_ta))*0.088584304;\n   	_oj+=texture2D(_ct,_im+(-2.0*_ta))*0.08065692;\n   	_oj+=texture2D(_ct,_im+( 2.0*_ta))*0.08065692;\n   	_oj+=texture2D(_ct,_im+(-3.0*_ta))*0.068989515;\n   	_oj+=texture2D(_ct,_im+( 3.0*_ta))*0.068989515;\n   	_oj+=texture2D(_ct,_im+(-4.0*_ta))*0.055434637;\n   	_oj+=texture2D(_ct,_im+( 4.0*_ta))*0.055434637;\n   	_oj+=texture2D(_ct,_im+(-5.0*_ta))*0.04184426;\n   	_oj+=texture2D(_ct,_im+( 5.0*_ta))*0.04184426;\n   	_oj+=texture2D(_ct,_im+(-6.0*_ta))*0.029672023;\n   	_oj+=texture2D(_ct,_im+( 6.0*_ta))*0.029672023;\n   	_oj+=texture2D(_ct,_im+(-7.0*_ta))*0.019765828;\n   	_oj+=texture2D(_ct,_im+( 7.0*_ta))*0.019765828;\n   	_oj+=texture2D(_ct,_im+(-8.0*_ta))*0.012369139;\n   	_oj+=texture2D(_ct,_im+( 8.0*_ta))*0.012369139;\n	}\n	gl_FragColor=(1.0-_sy)*texture2D(_ct,_im)+_sy*_oj;\n}';
    }

    // 780 obf: bootstrap.bnt._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_138);
        var1.push(ShaderElement.field_137);
        return var1;
    }
}
