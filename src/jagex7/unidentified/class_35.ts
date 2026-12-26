import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.bpt.a
// 855 obf: bootstrap.bpt
export class class_35 {
    private constructor() {}

    // 855 obf: bootstrap.bpt._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.bpt._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_cx,_ix);\n}';
    }

    // 855 obf: bootstrap.bpt._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        return var1;
    }
}
