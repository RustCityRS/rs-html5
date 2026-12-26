import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bgi.a
// 789 obf: bootstrap.bgi
export class class_32 {
    private constructor() {}

    // 789 obf: bootstrap.bgi._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bgi._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_cx,_is);\n}';
    }

    // 789 obf: bootstrap.bgi._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        return var1;
    }
}
