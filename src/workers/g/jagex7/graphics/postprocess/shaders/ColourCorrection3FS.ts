import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: g.fkh.a
// 858 obf: g.fkh
export class ColourCorrection3FS {
    private constructor() {}

    // 858 obf: g.fkh._oi
    static method_5265(): string {
        return '';
    }

    // 858 obf: g.fkh._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform sampler2D _dh;\nuniform sampler2D _dj;\nuniform sampler2D _dk;\nuniform vec4 _df;\n\nvec3 _pa(sampler2D _pc, vec3 _pb) {\n	vec2 _js=vec2(0.5/256.0, 0.5/16.0);\n	float _pd=15.0/16.0;\n	float _pf=floor(_pb.b*14.9999)/16.0;\n	float _ph=(_pb.b*15.0)-(_pf*16.0);\n	float _pj=_pf+(_pb.r*_pd/16.0);\n	float _pk=_pb.g*_pd;\n	vec3 _pm=texture2D(_pc,_js+vec2(_pj,_pk) ).rgb;\n	vec3 _po=texture2D(_pc,_js+vec2(_pj+(1.0/16.0),_pk) ).rgb;\n	return mix(_pm,_po,_ph);\n}\n\nvoid main(void) {\n	vec3 _pq=clamp(texture2D(_cs,_iw).rgb,0.0,1.0);\n	vec3 _ps=_pq*_df.x;\n	_ps+=_pa(_dh,_pq)*_df.y;\n	_ps+=_pa(_dj,_pq)*_df.z;\n	_ps+=_pa(_dk,_pq)*_df.w;\n	gl_FragColor=vec4(_ps,1.0);\n}';
    }

    // 858 obf: g.fkh._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.sColourRemapTex1);
        var1.push(ShaderElement.sColourRemapTex2);
        var1.push(ShaderElement.sColourRemapTex3);
        var1.push(ShaderElement.uColourRemapWeightings);
        return var1;
    }
}
