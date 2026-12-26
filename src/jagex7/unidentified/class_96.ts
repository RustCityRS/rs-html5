import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.df.a
// 822 obf: bootstrap.df
export class class_96 {
    private constructor() {}

    // 822 obf: bootstrap.df._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.df._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_cr,_il);\n}';
    }

    // 822 obf: bootstrap.df._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        return var1;
    }
}
