import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.bwt.a
// 822 obf: bootstrap.bwt
export class class_77 {
    private constructor() {}

    // 822 obf: bootstrap.bwt._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.bwt._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform vec2 _eo;\nuniform vec2 _eq;\nuniform vec4 _es;\n\nvoid main(void) {\n   vec4 _oh=texture2D(_cr,_il);\n   float _sk=_oh.a;\n   if (_sk==0.0) {\n       _sk+=texture2D(_cr,_il+(1.0*_eo)).a;\n       _sk+=texture2D(_cr,_il+(-1.0*_eo)).a;\n       _sk+=texture2D(_cr,_il+(1.0*_eq)).a;\n       _sk+=texture2D(_cr,_il+(-1.0*_eq)).a;\n       if (_sk!=0.0) {\n           _oh=_es;\n       }\n   }\n   gl_FragColor=_oh;\n}';
    }

    // 822 obf: bootstrap.bwt._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_323);
        var1.push(ShaderElement.field_324);
        var1.push(ShaderElement.field_325);
        return var1;
    }
}
