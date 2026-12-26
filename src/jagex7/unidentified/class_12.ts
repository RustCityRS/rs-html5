import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.bdk.a
// 855 obf: bootstrap.bdk
export class class_12 {
    private constructor() {}

    // 855 obf: bootstrap.bdk._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.bdk._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform sampler2D _cy;\nuniform float _dc;\nuniform float _dd;\n\nconst vec3 _iy=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _iz=texture2D(_cx,_ix);\n	vec4 _jb=texture2D(_cy,_ix);\n	float _jc=0.99*dot(_iy,_jb.rgb)+0.01;\n	float _je=_jc*(1.0+(_jc/_dd))/(_jc+1.0);\n	gl_FragColor=_jb*(_je/_jc)+_iz*_dc;\n}';
    }

    // 855 obf: bootstrap.bdk._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_219);
        var1.push(ShaderElement.field_222);
        var1.push(ShaderElement.field_223);
        return var1;
    }
}
