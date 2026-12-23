// 858 f.dlm, g.eqs, bootstrap.bey (module 72)
export const EffectId = {
    POINTLIGHT: 0,
    member96: 1,
    SUNLIGHT_SHADOWS: 2,
    member500: 3,
    member501: 4,
    member502: 5,
    LEVELS: 6,
    member503: 7,
    SKYBOX: 8,
    member504: 9,
    member505: 10,
    member102: 11,
    FXAA: 12,
    member407: 13,
    member416: 14,
    member117: 15,
    LIGHT_SCATTERING: 16
} as const;

export type EffectId = (typeof EffectId)[keyof typeof EffectId];
