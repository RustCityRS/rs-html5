import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.ik.a
// 854 obf: bootstrap.ik
export class class_94 {
    private constructor() {}

    // 854 obf: bootstrap.ik._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.ik._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform float _cw;\n\nconst vec3 _iv=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _oa=texture2D(_cs,_iu);\n	gl_FragColor=_oa*step(_cw,dot(_iv,_oa.rgb));\n}';
    }

    // 854 obf: bootstrap.ik._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_150);
        return var1;
    }
}
