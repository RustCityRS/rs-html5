import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.buo.a
// 855 obf: bootstrap.buo
export class class_48 {
    private constructor() {}

    // 855 obf: bootstrap.buo._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.buo._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform vec2 _db;\n\nvoid main(void) {\n	vec4 _oq=vec4(0.0,0.0,0.0,0.0);\n   _oq+=texture2D(_cx,_ix)*0.091396265;\n   _oq+=texture2D(_cx,_ix+(-1.0*_db))*0.088584304;\n   _oq+=texture2D(_cx,_ix+( 1.0*_db))*0.088584304;\n   _oq+=texture2D(_cx,_ix+(-2.0*_db))*0.08065692;\n   _oq+=texture2D(_cx,_ix+( 2.0*_db))*0.08065692;\n   _oq+=texture2D(_cx,_ix+(-3.0*_db))*0.068989515;\n   _oq+=texture2D(_cx,_ix+( 3.0*_db))*0.068989515;\n   _oq+=texture2D(_cx,_ix+(-4.0*_db))*0.055434637;\n   _oq+=texture2D(_cx,_ix+( 4.0*_db))*0.055434637;\n   _oq+=texture2D(_cx,_ix+(-5.0*_db))*0.04184426;\n   _oq+=texture2D(_cx,_ix+( 5.0*_db))*0.04184426;\n   _oq+=texture2D(_cx,_ix+(-6.0*_db))*0.029672023;\n   _oq+=texture2D(_cx,_ix+( 6.0*_db))*0.029672023;\n   _oq+=texture2D(_cx,_ix+(-7.0*_db))*0.019765828;\n   _oq+=texture2D(_cx,_ix+( 7.0*_db))*0.019765828;\n   _oq+=texture2D(_cx,_ix+(-8.0*_db))*0.012369139;\n   _oq+=texture2D(_cx,_ix+( 8.0*_db))*0.012369139;\n	gl_FragColor=vec4(_oq.rgb,1.0);\n}';
    }

    // 855 obf: bootstrap.buo._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_221);
        return var1;
    }
}
