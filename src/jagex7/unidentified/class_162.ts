import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.xg.a
// 783 obf: bootstrap.xg
export class class_162 {
    private constructor() {}

    // 783 obf: bootstrap.xg._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.xg._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform vec2 _ev;\nuniform vec2 _ex;\nuniform vec4 _ey;\n\nvoid main(void) {\n   vec4 _oq=texture2D(_cw,_iv);\n   float _st=_oq.a;\n   if (_st==0.0) {\n       _st+=texture2D(_cw,_iv+(1.0*_ev)).a;\n       _st+=texture2D(_cw,_iv+(-1.0*_ev)).a;\n       _st+=texture2D(_cw,_iv+(1.0*_ex)).a;\n       _st+=texture2D(_cw,_iv+(-1.0*_ex)).a;\n       if (_st!=0.0) {\n           _oq=_ey;\n       }\n   }\n   gl_FragColor=_oq;\n}';
    }

    // 783 obf: bootstrap.xg._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_309);
        var1.push(ShaderElement.field_310);
        var1.push(ShaderElement.field_311);
        return var1;
    }
}
