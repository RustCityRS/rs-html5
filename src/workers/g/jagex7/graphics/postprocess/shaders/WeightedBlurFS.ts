import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 783 obf: g.fej.a
// 783 obf: g.fej
export class WeightedBlurFS {
    private constructor() {}

    // 783 obf: g.fej._oi
    static method_6225(): string {
        return '';
    }

    // 783 obf: g.fej._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform vec2 _cw;\n\nvoid main(void) {\n	vec4 _je=vec4(0.0,0.0,0.0,0.0);\n	_je+=texture2D(_cs,_iw-_cw*4.0)*0.05;\n	_je+=texture2D(_cs,_iw-_cw*3.0)*0.09;\n	_je+=texture2D(_cs,_iw-_cw*2.0)*0.12;\n	_je+=texture2D(_cs,_iw-_cw)*0.15;\n	_je+=texture2D(_cs,_iw)*0.16;\n	_je+=texture2D(_cs,_iw+_cw*1.0)*0.15;\n	_je+=texture2D(_cs,_iw+_cw*2.0)*0.12;\n	_je+=texture2D(_cs,_iw+_cw*3.0)*0.09;\n	_je+=texture2D(_cs,_iw+_cw*4.0)*0.05;\n	gl_FragColor=vec4(_je.rgb,1.0);\n}';
    }

    // 783 obf: g.fej._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uTextureStep);
        return var1;
    }
}
