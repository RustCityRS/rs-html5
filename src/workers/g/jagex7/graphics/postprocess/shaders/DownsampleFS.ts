import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 854 obf: g.eth.a
// 854 obf: g.eth
export class DownsampleFS {
    private constructor() {}

    // 854 obf: g.eth._oi
    static method_6448(): string {
        return '';
    }

    // 854 obf: g.eth._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform vec2 _cw;\n\nvoid main(void) {\n	vec4 _je=vec4(0.0,0.0,0.0,0.0);\n	_je+=texture2D(_cs,_iw+_cw*0.5);\n	gl_FragColor=vec4(_je.rgb,1.0);\n}';
    }

    // 854 obf: g.eth._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uTextureStep);
        return var1;
    }
}
