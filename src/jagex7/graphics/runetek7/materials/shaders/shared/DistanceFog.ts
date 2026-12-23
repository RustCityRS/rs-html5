// 858 f.dxz, g.epg, bootstrap.sr (module 14)
import type { EffectList } from '../../../effects/EffectList';

export class DistanceFog {
    static getSource(b: EffectList) {
        return `
vec4 FogBasedOnDistance(vec4 fragColour, vec4 fogColour, float fogNear, float fogFar) {
	float fragDepth=gl_FragCoord.z/gl_FragCoord.w;
	float factor=(fogFar-fragDepth)/(fogFar-fogNear);
	factor=1.0-clamp(factor,0.0,1.0);
	return vec4(fragColour.rgb*(1.0-factor*fogColour.a)+fogColour.rgb*(factor*fogColour.a),fragColour.a*(1.0-(factor*(1.0-fogColour.a))));
}
`;
    }
}
