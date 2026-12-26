import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.buz.a
// 858 obf: bootstrap.buz
export class BloomCompositeFS {
    private constructor() {}

    // 858 obf: bootstrap.buz._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.buz._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform sampler2D _de;\nuniform float _dj;\nuniform float _dk;\n\nconst vec3 _jh=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _jj=texture2D(_dc,_jf);\n	vec4 _jk=texture2D(_de,_jf);\n	float _jm=0.99*dot(_jh,_jk.rgb)+0.01;\n	float _jn=_jm*(1.0+(_jm/_dk))/(_jm+1.0);\n	gl_FragColor=_jk*(_jn/_jm)+_jj*_dj;\n}';
    }

    // 858 obf: bootstrap.buz._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.field_130);
        var1.push(ShaderElement.field_131);
        return var1;
    }
}
