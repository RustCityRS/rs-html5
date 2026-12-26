import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bii.a
// 780 obf: bootstrap.bii
export class class_35 {
    private constructor() {}

    // 780 obf: bootstrap.bii._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bii._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform sampler2D _cu;\nuniform float _cy;\nuniform float _cz;\n\nconst vec3 _in=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _ip=texture2D(_ct,_im);\n	vec4 _ir=texture2D(_cu,_im);\n	float _is=0.99*dot(_in,_ir.rgb)+0.01;\n	float _it=_is*(1.0+(_is/_cz))/(_is+1.0);\n	gl_FragColor=_ir*(_it/_is)+_ip*_cy;\n}';
    }

    // 780 obf: bootstrap.bii._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_111);
        var1.push(ShaderElement.field_114);
        var1.push(ShaderElement.field_115);
        return var1;
    }
}
