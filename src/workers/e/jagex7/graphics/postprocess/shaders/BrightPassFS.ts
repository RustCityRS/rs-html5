import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 822 obf: e.ebh.a
// 822 obf: e.ebh
export class BrightPassFS {
    private constructor() {}

    // 822 obf: e.ebh._oi
    static method_5469(): string {
        return '';
    }

    // 822 obf: e.ebh._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform float _cz;\n\nconst vec3 _je=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _qd=texture2D(_cw,_jc);\n	gl_FragColor=_qd*step(_cz,dot(_je,_qd.rgb));\n}';
    }

    // 822 obf: e.ebh._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_7267);
        return var1;
    }
}
