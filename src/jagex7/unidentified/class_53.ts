import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.bny.a
// 783 obf: bootstrap.bny
export class class_53 {
    private constructor() {}

    // 783 obf: bootstrap.bny._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.bny._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_cw,_iv);\n}';
    }

    // 783 obf: bootstrap.bny._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        return var1;
    }
}
