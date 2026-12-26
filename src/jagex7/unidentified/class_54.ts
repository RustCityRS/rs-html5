import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.byp.a
// 855 obf: bootstrap.byp
export class class_54 {
    private constructor() {}

    // 855 obf: bootstrap.byp._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.byp._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform vec2 _db;\n\nvoid main(void) {\n	vec4 _oq=vec4(0.0,0.0,0.0,0.0);\n	_oq+=texture2D(_cx,_ix-_db*4.0)*0.05;\n	_oq+=texture2D(_cx,_ix-_db*3.0)*0.09;\n	_oq+=texture2D(_cx,_ix-_db*2.0)*0.12;\n	_oq+=texture2D(_cx,_ix-_db)*0.15;\n	_oq+=texture2D(_cx,_ix)*0.16;\n	_oq+=texture2D(_cx,_ix+_db*1.0)*0.15;\n	_oq+=texture2D(_cx,_ix+_db*2.0)*0.12;\n	_oq+=texture2D(_cx,_ix+_db*3.0)*0.09;\n	_oq+=texture2D(_cx,_ix+_db*4.0)*0.05;\n	gl_FragColor=vec4(_oq.rgb,1.0);\n}';
    }

    // 855 obf: bootstrap.byp._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_221);
        return var1;
    }
}
