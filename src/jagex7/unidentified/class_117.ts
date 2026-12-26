import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.rc.a
// 831 obf: bootstrap.rc
export class class_117 {
    private constructor() {}

    // 831 obf: bootstrap.rc._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.rc._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_cv,_jd);\n}';
    }

    // 831 obf: bootstrap.rc._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        return var1;
    }
}
