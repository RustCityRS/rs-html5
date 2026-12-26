import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.nu.a
// 783 obf: bootstrap.nu
export class class_135 {
    private constructor() {}

    // 783 obf: bootstrap.nu._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.nu._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform sampler2D _cy;\nuniform float _dd;\nuniform float _df;\n\nconst vec3 _iw=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _iy=texture2D(_cw,_iv);\n	vec4 _iz=texture2D(_cy,_iv);\n	float _ja=0.99*dot(_iw,_iz.rgb)+0.01;\n	float _jc=_ja*(1.0+(_ja/_df))/(_ja+1.0);\n	gl_FragColor=_iz*(_jc/_ja)+_iy*_dd;\n}';
    }

    // 783 obf: bootstrap.nu._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_277);
        var1.push(ShaderElement.field_280);
        var1.push(ShaderElement.field_281);
        return var1;
    }
}
