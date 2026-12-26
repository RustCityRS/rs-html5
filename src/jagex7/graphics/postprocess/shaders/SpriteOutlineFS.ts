import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.bkd.a
// 858 obf: bootstrap.bkd
export class SpriteOutlineFS {
    private constructor() {}

    // 858 obf: bootstrap.bkd._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bkd._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform vec2 _fc;\nuniform vec2 _fe;\nuniform vec4 _fg;\n\nvoid main(void) {\n   vec4 _ot=texture2D(_dc,_jf);\n   float _su=_ot.a;\n   if (_su==0.0) {\n       _su+=texture2D(_dc,_jf+(1.0*_fc)).a;\n       _su+=texture2D(_dc,_jf+(-1.0*_fc)).a;\n       _su+=texture2D(_dc,_jf+(1.0*_fe)).a;\n       _su+=texture2D(_dc,_jf+(-1.0*_fe)).a;\n       if (_su!=0.0) {\n           _ot=_fg;\n       }\n   }\n   gl_FragColor=_ot;\n}';
    }

    // 858 obf: bootstrap.bkd._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_153);
        var1.push(ShaderElement.field_154);
        var1.push(ShaderElement.field_155);
        return var1;
    }
}
