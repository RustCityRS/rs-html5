import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bky.a
// 780 obf: bootstrap.bky
export class class_48 {
    private constructor() {}

    // 780 obf: bootstrap.bky._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bky._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform float _cv;\n\nconst vec3 _in=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _nt=texture2D(_ct,_im);\n	gl_FragColor=_nt*step(_cv,dot(_in,_nt.rgb));\n}';
    }

    // 780 obf: bootstrap.bky._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_112);
        return var1;
    }
}
