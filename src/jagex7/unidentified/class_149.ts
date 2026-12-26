import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.rc.a
// 780 obf: bootstrap.rc
export class class_149 {
    private constructor() {}

    // 780 obf: bootstrap.rc._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.rc._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_ct,_im);\n}';
    }

    // 780 obf: bootstrap.rc._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        return var1;
    }
}
