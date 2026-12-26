import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.mj.a
// 831 obf: bootstrap.mj
export class class_101 {
    private constructor() {}

    // 831 obf: bootstrap.mj._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.mj._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform float _cy;\n\nconst vec3 _jf=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _ok=texture2D(_cv,_jd);\n	gl_FragColor=_ok*step(_cy,dot(_jf,_ok.rgb));\n}';
    }

    // 831 obf: bootstrap.mj._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_757);
        return var1;
    }
}
