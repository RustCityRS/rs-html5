import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.brx.a
// 780 obf: bootstrap.brx
export class class_74 {
    private constructor() {}

    // 780 obf: bootstrap.brx._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.brx._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform vec2 _en;\nuniform vec2 _ep;\nuniform vec4 _er;\n\nvoid main(void) {\n   vec4 _oh=texture2D(_ct,_im);\n   float _sg=_oh.a;\n   if (_sg==0.0) {\n       _sg+=texture2D(_ct,_im+(1.0*_en)).a;\n       _sg+=texture2D(_ct,_im+(-1.0*_en)).a;\n       _sg+=texture2D(_ct,_im+(1.0*_ep)).a;\n       _sg+=texture2D(_ct,_im+(-1.0*_ep)).a;\n       if (_sg!=0.0) {\n           _oh=_er;\n       }\n   }\n   gl_FragColor=_oh;\n}';
    }

    // 780 obf: bootstrap.brx._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_143);
        var1.push(ShaderElement.field_144);
        var1.push(ShaderElement.field_145);
        return var1;
    }
}
