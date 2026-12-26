import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bzx.a
// 780 obf: bootstrap.bzx
export class class_108 {
    private constructor() {}

    // 780 obf: bootstrap.bzx._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bzx._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform vec2 _cw;\n\nvoid main(void) {\n	vec4 _oj=vec4(0.0,0.0,0.0,0.0);\n	_oj+=texture2D(_ct,_im-_cw*4.0)*0.05;\n	_oj+=texture2D(_ct,_im-_cw*3.0)*0.09;\n	_oj+=texture2D(_ct,_im-_cw*2.0)*0.12;\n	_oj+=texture2D(_ct,_im-_cw)*0.15;\n	_oj+=texture2D(_ct,_im)*0.16;\n	_oj+=texture2D(_ct,_im+_cw*1.0)*0.15;\n	_oj+=texture2D(_ct,_im+_cw*2.0)*0.12;\n	_oj+=texture2D(_ct,_im+_cw*3.0)*0.09;\n	_oj+=texture2D(_ct,_im+_cw*4.0)*0.05;\n	gl_FragColor=vec4(_oj.rgb,1.0);\n}';
    }

    // 780 obf: bootstrap.bzx._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_113);
        return var1;
    }
}
