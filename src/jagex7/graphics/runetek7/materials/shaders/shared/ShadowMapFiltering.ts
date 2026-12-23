// 858 f.dhj, g.fid, bootstrap.bdp (module 30)
import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';

export class ShadowMapFiltering {
    static member309(e: EffectList) {
        let g = `
float ShadowMapTap(sampler2D shadowMap, vec2 shadowTexCoords) {
`;
        if (e.isEnabled(EffectType.member111)) {
            g += '\treturn texture2D(shadowMap,shadowTexCoords).r;\n';
        } else {
            g += '\treturn UnpackRGBAToFloat(texture2D(shadowMap,shadowTexCoords));\n';
        }
        g += '}\n';
        return g;
    }

    static getSource(e: EffectList) {
        let i = '\n';
        i +=
            `precision mediump float;
float nrand(vec2 n){
    return fract(sin(dot(n.xy,vec2(12.9898,78.233)))*43758.5453);
}
` +
            ShadowMapFiltering.member309(e) +
            `float _ju(sampler2D shadowMap, vec4 _jy, vec2 _jx, float _jv) {
	vec4 _ka = vec4(
		_jy.x + (_jx.x * _jv * _jy.w),
		_jy.y + (_jx.y * _jv * _jy.w),
		_jy.z, _jy.w);
`;
        if (e.isEnabled(EffectType.member111)) {
            i += '\treturn texture2DProj(shadowMap, _ka).r;\n';
        } else {
            i += '\treturn UnpackRGBAToFloat(texture2DProj(shadowMap, _ka));\n';
        }
        i += `}
float _kb(vec4 _ke, sampler2D shadowMap, float _kc, vec2 shadowTexelSize) {
	float shadowFactor;
	vec3 _jy=_ke.xyz/_ke.w;
	_jy.z-=_jy.z*shadowTexelSize.x;
	if (_jy.x<0.0 || _jy.x>1.0 || _jy.y<0.0 || _jy.y>1.0 || _jy.z<0.0 || _jy.z>0.45) {
		shadowFactor=1.0;
	}
	else {
		float _kh=0.0, shadowTotal = 0.0;
		_kh=ShadowMapTap(shadowMap,_jy.xy);
`;
        i += `		float _ki=30.0;
		shadowTotal = clamp(exp(-_ki * (_jy.z - _kh)), 0.0, 1.0);
		shadowFactor=max(shadowTotal, 0.0);
	}
	return shadowFactor;
}
float _kj(vec4 _ke, sampler2D shadowMap, float _kc, vec2 shadowTexelSize) {
	float shadowFactor;
	vec3 _jy=_ke.xyz/_ke.w;
	_jy.z-=_jy.z*shadowTexelSize.x;
	if (_jy.x<0.0 || _jy.x>1.0 || _jy.y<0.0 || _jy.y>1.0 || _jy.z<0.0 || _jy.z>0.45) {
		shadowFactor=1.0;
	}
	else {
		float _kh=0.0, shadowTotal = 0.0;
		_kh=ShadowMapTap(shadowMap,_jy.xy);
		shadowTotal+=step(_kh,_jy.z)*_kc;
		shadowFactor=max(1.0-shadowTotal, 0.0);
	}
	return shadowFactor;
}
float ShadowMapFilter2x2Box(vec4 _ke, sampler2D shadowMap, float _kc, vec2 shadowTexelSize) {
	float shadowFactor;
	vec3 _jy=_ke.xyz/_ke.w;
	_jy.z-=_jy.z*shadowTexelSize.x;
	if (_jy.x<0.0 || _jy.x>1.0 || _jy.y<0.0 || _jy.y>1.0 || _jy.z<0.0 || _jy.z>0.45) {
		shadowFactor=1.0;
	}
	else {
		float shadowTotal=0.0, _kh=0.0;
		vec2 shadowTexCoords = vec2(_jy.xy);
		_kh=ShadowMapTap(shadowMap,shadowTexCoords.xy);
		shadowTotal+=step(_kh,_jy.z);
		_kh=ShadowMapTap(shadowMap,shadowTexCoords.xy+(vec2(-1.0, -1.0)*shadowTexelSize.y));
		shadowTotal+=step(_kh,_jy.z);
		_kh=ShadowMapTap(shadowMap,shadowTexCoords.xy+(vec2(0.0, -1.0)*shadowTexelSize.y));
		shadowTotal+=step(_kh,_jy.z);
		_kh=ShadowMapTap(shadowMap,shadowTexCoords.xy+(vec2(-1.0, 0.0)*shadowTexelSize.y));
		shadowTotal+=step(_kh,_jy.z);
		shadowFactor = max(1.0-((shadowTotal*_kc)*0.25), 0.0);
	}
	return shadowFactor;
}
float _ko(vec4 _ke, sampler2D shadowMap, float _kc, vec2 shadowTexelSize) {
	float shadowFactor;
	vec3 _jy=_ke.xyz/_ke.w;
	_jy.z-=_jy.z*shadowTexelSize.x;
	if (_jy.x<0.0 || _jy.x>1.0 || _jy.y<0.0 || _jy.y>1.0 || _jy.z<0.0 || _jy.z>0.45) shadowFactor=1.0;
	else {
		float shadowTotal=0.0, _kh=0.0;
		vec2 shadowTexCoords;
`;
        for (let h = -a; h <= a; h += 1) {
            for (let g = -a; g <= a; g += 1) {
                i +=
                    '\t\tshadowTexCoords=_jy.xy+shadowTexelSize.y*( vec2(cos(nrand(_ke.xy))+(' +
                    h +
                    '),sin(nrand(_ke.yx))+(' +
                    g +
                    `)) );
		_kh=ShadowMapTap(shadowMap,shadowTexCoords);
		shadowTotal+=step(_kh,_jy.z);
`;
            }
        }
        i +=
            '\t\tshadowFactor=max(1.0-((shadowTotal*_kc)*' +
            d +
            `),0.0);
	}
	return shadowFactor;
}
float _kp(vec4 _ke, sampler2D shadowMap, float _kc, vec4 pixelViewSpace, float _kq) {
`;
        if (e.isEnabled(EffectType.member114)) {
            i += '\tfloat _kt=_kj(_ke,shadowMap,_kc,pixelViewSpace.zw);\n';
        } else if (e.isEnabled(EffectType.member116)) {
            i += '\tfloat _kt=_ko(_ke,shadowMap,_kc,pixelViewSpace.zw);\n';
        } else {
            i += '\tfloat _kt=ShadowMapFilter2x2Box(_ke,shadowMap,_kc,pixelViewSpace.zw);\n';
        }
        i += `	float _kv=clamp((_kq-pixelViewSpace.x)*pixelViewSpace.y,0.0,1.0);
	_kt=mix(_kt,1.0,_kv);
	return _kt;
}
`;
        return i;
    }
}
const b = 2;
const a = b / 2 - 0.5;
const d = 1 / (b * b);
