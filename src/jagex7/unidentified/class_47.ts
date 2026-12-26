import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.brl.a
// 854 obf: bootstrap.brl
export class class_47 {
    private constructor() {}

    // 854 obf: bootstrap.brl._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.brl._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_cs,_iu);\n}';
    }

    // 854 obf: bootstrap.brl._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        return var1;
    }
}
