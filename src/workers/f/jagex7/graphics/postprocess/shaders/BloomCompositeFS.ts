import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: f.dlh.a
// 858 obf: f.dlh
export class BloomCompositeFS {
    private constructor() {}

    // 858 obf: f.dlh._oi
    static method_4264(): string {
        return '';
    }

    // 858 obf: f.dlh._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform sampler2D _cy;\nuniform float _dc;\nuniform float _de;\n\nconst vec3 _je=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _jf=texture2D(_cw,_jc);\n	vec4 _jh=texture2D(_cy,_jc);\n	float _ji=0.99*dot(_je,_jh.rgb)+0.01;\n	float _jj=_ji*(1.0+(_ji/_de))/(_ji+1.0);\n	gl_FragColor=_jh*(_jj/_ji)+_jf*_dc;\n}';
    }

    // 858 obf: f.dlh._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.field_5516);
        var1.push(ShaderElement.field_5517);
        return var1;
    }
}
