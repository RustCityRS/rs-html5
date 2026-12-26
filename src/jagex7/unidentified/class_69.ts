import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.boc.a
// 789 obf: bootstrap.boc
export class class_69 {
    private constructor() {}

    // 789 obf: bootstrap.boc._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.boc._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform sampler2D _cy;\nuniform float _dd;\nuniform float _de;\n\nconst vec3 _iu=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _iw=texture2D(_cx,_is);\n	vec4 _ix=texture2D(_cy,_is);\n	float _iz=0.99*dot(_iu,_ix.rgb)+0.01;\n	float _ja=_iz*(1.0+(_iz/_de))/(_iz+1.0);\n	gl_FragColor=_ix*(_ja/_iz)+_iw*_dd;\n}';
    }

    // 789 obf: bootstrap.boc._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_388);
        var1.push(ShaderElement.field_391);
        var1.push(ShaderElement.field_392);
        return var1;
    }
}
