// 858 f.dly, g.fts, bootstrap.dm (module 59)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

export class ShadowFilterFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = `precision mediump float;

uniform sampler2D uColorTexture;
uniform vec4 _fb;

varying vec2 uTextureUv;

float _bbh[10];


float _bbj ( float _bbk, float _bbl, float _bbn, float _bbo ) {
	return ( _bbl + log( _bbk + (_bbn * exp(_bbo - _bbl) ) ) );
}

vec4 _bbq() {
	_bbh[0] = 0.0882357;
	_bbh[1] = 0.0957407;
	_bbh[2] = 0.101786;
	_bbh[3] = 0.106026;
	_bbh[4] = 0.108212;
	_bbh[5] = 0.108212;
	_bbh[6] = 0.106026;
	_bbh[7] = 0.101786;
	_bbh[8] = 0.0957407;
	_bbh[9] = 0.0882357;

	float _bbs[10];

	for (int i = 0; i < 10; i++) {
		float _bbt = float(i) - 4.5;
		vec2 _bbv = vec2(uTextureUv.x + _bbt * _fb.x, uTextureUv.y + _bbt * _fb.y);
`;
        if (b.isEnabled(EffectType.member111)) {
            c += '\t\t_bbs[i] = texture2D(uColorTexture, _bbv).r;\n';
        } else {
            c += '\t\t_bbs[i] = dot(texture2D(uColorTexture, _bbv),bitShifts);\n';
        }
        c += `	}

	float _bbw;
	_bbw = _bbj(_bbh[0], _bbs[0], _bbh[1], _bbs[1]);
	for (int i = 2; i < 10; i++) {
		_bbw = _bbj(1.0, _bbw, _bbh[i], _bbs[i]);
	}

	return vec4(_bbw, 0.0, 0.0, 0.0);
}

void main() {
	gl_FragColor = _bbq();
}
`;
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uColorTexture);
        c.push(ShaderElement.member222);
        return c;
    }
}
