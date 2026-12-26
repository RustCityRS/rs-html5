import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 855 obf: h.esa.a
// 855 obf: h.esa
export class SpriteOutlineFS {
    private constructor() {}

    // 855 obf: h.esa._oi
    static method_6453(): string {
        return '';
    }

    // 855 obf: h.esa._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform vec2 _er;\nuniform vec2 _et;\nuniform vec4 _ev;\n\nvoid main(void) {\n   vec4 _vq=texture2D(_cs,_iw);\n   float _bbg=_vq.a;\n   if (_bbg==0.0) {\n       _bbg+=texture2D(_cs,_iw+(1.0*_er)).a;\n       _bbg+=texture2D(_cs,_iw+(-1.0*_er)).a;\n       _bbg+=texture2D(_cs,_iw+(1.0*_et)).a;\n       _bbg+=texture2D(_cs,_iw+(-1.0*_et)).a;\n       if (_bbg!=0.0) {\n           _vq=_ev;\n       }\n   }\n   gl_FragColor=_vq;\n}';
    }

    // 855 obf: h.esa._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_8592);
        var1.push(ShaderElement.field_8593);
        var1.push(ShaderElement.field_8594);
        return var1;
    }
}
