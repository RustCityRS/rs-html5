import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: f.djs.a
// 858 obf: f.djs
export class SpriteOutlineFS {
    private constructor() {}

    // 858 obf: f.djs._oi
    static method_4264(): string {
        return '';
    }

    // 858 obf: f.djs._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform vec2 _ey;\nuniform vec2 _fa;\nuniform vec4 _fb;\n\nvoid main(void) {\n   vec4 _wk=texture2D(_cw,_jc);\n   float _bbt=_wk.a;\n   if (_bbt==0.0) {\n       _bbt+=texture2D(_cw,_jc+(1.0*_ey)).a;\n       _bbt+=texture2D(_cw,_jc+(-1.0*_ey)).a;\n       _bbt+=texture2D(_cw,_jc+(1.0*_fa)).a;\n       _bbt+=texture2D(_cw,_jc+(-1.0*_fa)).a;\n       if (_bbt!=0.0) {\n           _wk=_fb;\n       }\n   }\n   gl_FragColor=_wk;\n}';
    }

    // 858 obf: f.djs._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_5539);
        var1.push(ShaderElement.field_5540);
        var1.push(ShaderElement.field_5541);
        return var1;
    }
}
