// 858 f.ecb, g.elp, bootstrap.bhc (module 7)
import { GLType } from '../../../../hal/render/GLType';

export const ShaderElement = {
    uProjectionMatrix: {
        id: 0,
        name: 'uProjectionMatrix',
        type: GLType.MAT4
    },
    uViewMatrix: {
        id: 1,
        name: 'uViewMatrix',
        type: GLType.MAT4
    },
    uModelMatrix: {
        id: 2,
        name: 'uModelMatrix',
        type: GLType.MAT4
    },
    member145: {
        id: 3,
        name: '_f',
        type: GLType.MAT3
    },
    member146: {
        id: 4,
        name: '_g',
        type: GLType.MAT4
    },
    member147: {
        id: 5,
        name: '_i',
        type: GLType.MAT3
    },
    member148: {
        id: 6,
        name: '_k',
        type: GLType.MAT3
    },
    member149: {
        id: 10,
        name: '_m',
        type: GLType.VEC3
    },
    member150: {
        id: 11,
        name: '_o',
        type: GLType.VEC3
    },
    member151: {
        id: 12,
        name: '_p',
        type: GLType.VEC3
    },
    member152: {
        id: 13,
        name: '_r',
        type: GLType.VEC3
    },
    uSpecularIntensity: {
        id: 14,
        name: 'uSpecularIntensity',
        type: GLType.FLOAT
    },
    member154: {
        id: 20,
        name: '_u',
        type: GLType.SAMPLER2D
    },
    uTextureAtlasPrimary: {
        id: 21,
        name: 'uTextureAtlasPrimary',
        type: GLType.SAMPLER2D
    },
    uAtlasMetaPrimary: {
        id: 22,
        name: 'uAtlasMetaPrimary',
        type: GLType.VEC3
    },
    uTextureAtlasSecondary: {
        id: 23,
        name: 'uTextureAtlasSecondary',
        type: GLType.SAMPLER2D
    },
    uAtlasMetaSecondary: {
        id: 24,
        name: 'uAtlasMetaSecondary',
        type: GLType.VEC3
    },
    member159: {
        id: 25,
        name: '_bc'
    },
    member160: {
        id: 26,
        name: '_be',
        type: GLType.FLOAT
    },
    uBoneTransforms: {
        id: 40,
        name: 'uBoneTransforms',
        type: GLType.member138
    },
    uLabelDeltas: {
        id: 41,
        name: 'uLabelDeltas',
        type: GLType.member138
    },
    uBillboardLabelTransforms: {
        id: 42,
        name: 'uBillboardLabelTransforms',
        type: GLType.member138
    },
    member164: {
        id: 50,
        name: '_bm',
        type: GLType.FLOAT
    },
    uSunlightViewMatrix: {
        id: 51,
        name: 'uSunlightViewMatrix',
        type: GLType.MAT4
    },
    member166: {
        id: 52,
        name: '_bp',
        type: GLType.SAMPLER2D
    },
    member167: {
        id: 53,
        name: '_bq',
        type: GLType.VEC4
    },
    uPointLightCount: {
        id: 60,
        name: 'uPointLightCount',
        type: GLType.FLOAT
    },
    uPointLightPositions: {
        id: 61,
        name: 'uPointLightPositions',
        type: GLType.member138
    },
    uPointLightColours: {
        id: 62,
        name: 'uPointLightColours',
        type: GLType.member141
    },
    member171: {
        id: 70,
        name: '_bw',
        type: GLType.VEC2
    },
    member172: {
        id: 71,
        name: '_by',
        type: GLType.FLOAT
    },
    member173: {
        id: 72,
        name: '_bz',
        type: GLType.FLOAT
    },
    member174: {
        id: 73,
        name: '_cb',
        type: GLType.FLOAT
    },
    member175: {
        id: 70,
        name: '_cc',
        type: GLType.FLOAT
    },
    member176: {
        id: 110,
        name: '_ce'
    },
    member177: {
        id: 111,
        name: '_cf'
    },
    member178: {
        id: 112,
        name: '_ch'
    },
    uFogColour: {
        id: 120,
        name: 'uFogColour',
        type: GLType.VEC4
    },
    uFogFar: {
        id: 121,
        name: 'uFogFar',
        type: GLType.FLOAT
    },
    uFogNear: {
        id: 122,
        name: 'uFogNear',
        type: GLType.FLOAT
    },
    member182: {
        id: 123,
        name: '_cp',
        type: GLType.VEC4
    },
    member183: {
        id: 124,
        name: '_cr',
        type: GLType.VEC3
    },
    member184: {
        id: 125,
        name: '_ct',
        type: GLType.VEC3
    },
    member185: {
        id: 126,
        name: '_cv',
        type: GLType.VEC3
    },
    member186: {
        id: 127,
        name: '_cw',
        type: GLType.VEC4
    },
    member187: {
        id: 130,
        name: '_cy',
        type: GLType.SAMPLER2D
    },
    member188: {
        id: 131,
        name: '_da',
        type: GLType.SAMPLER2D
    },
    uColorTexture: {
        id: 140,
        name: 'uColorTexture'
    },
    uWobbleTexture: {
        id: 141,
        name: 'uWobbleTexture'
    },
    member191: {
        id: 150,
        name: '_dg'
    },
    uTextureStep: {
        id: 151,
        name: 'uTextureStep'
    },
    member193: {
        id: 152,
        name: '_dj'
    },
    member194: {
        id: 153,
        name: '_dk'
    },
    member195: {
        id: 160,
        name: '_dm'
    },
    member196: {
        id: 161,
        name: '_dn'
    },
    uColourRemapWeightings: {
        id: 170,
        name: 'uColourRemapWeightings'
    },
    sColourRemapTex1: {
        id: 171,
        name: 'sColourRemapTex1'
    },
    sColourRemapTex2: {
        id: 172,
        name: 'sColourRemapTex2'
    },
    sColourRemapTex3: {
        id: 173,
        name: 'sColourRemapTex3'
    },
    member201: {
        id: 180,
        name: '_dt'
    },
    member202: {
        id: 181,
        name: '_du'
    },
    member203: {
        id: 182,
        name: '_dw'
    },
    member204: {
        id: 183,
        name: '_dx'
    },
    member205: {
        id: 184,
        name: '_dz'
    },
    member206: {
        id: 190,
        name: '_eb'
    },
    uGlobalEnvironmentMap: {
        id: 191,
        name: 'uGlobalEnvironmentMap'
    },
    member208: {
        id: 192,
        name: '_ef',
        type: GLType.VEC2
    },
    uReflectionMap: {
        id: 193,
        name: 'uReflectionMap'
    },
    member210: {
        id: 200,
        name: '_ei',
        type: GLType.VEC3
    },
    member211: {
        id: 201,
        name: '_ek',
        type: GLType.FLOAT
    },
    member212: {
        id: 202,
        name: '_em',
        type: GLType.FLOAT
    },
    member213: {
        id: 210,
        name: '_eo',
        type: GLType.FLOAT
    },
    member214: {
        id: 211,
        name: '_eq',
        type: GLType.FLOAT
    },
    member215: {
        id: 215,
        name: '_es',
        type: GLType.FLOAT
    },
    member216: {
        id: 220,
        name: '_et',
        type: GLType.VEC3
    },
    member217: {
        id: 230,
        name: '_eu',
        type: GLType.VEC4
    },
    member218: {
        id: 231,
        name: '_ew',
        type: GLType.VEC2
    },
    uAlphaTestThreshold: {
        id: 240,
        name: 'uAlphaTestThreshold',
        type: GLType.FLOAT
    },
    member220: {
        id: 250,
        name: '_ey',
        type: GLType.VEC2
    },
    member221: {
        id: 251,
        name: '_fa',
        type: GLType.VEC4
    },
    member222: {
        id: 252,
        name: '_fb',
        type: GLType.VEC4
    },
    member223: {
        id: 260,
        name: '_fc',
        type: GLType.VEC2
    },
    member224: {
        id: 261,
        name: '_fe',
        type: GLType.VEC2
    },
    member225: {
        id: 262,
        name: '_fg',
        type: GLType.VEC4
    },
    uTime: {
        id: 270,
        name: 'uTime',
        type: GLType.FLOAT
    },
    member227: {
        id: 271,
        name: '_fj',
        type: GLType.VEC3
    },
    member228: {
        id: 272,
        name: '_fl',
        type: GLType.FLOAT
    },
    uCameraPosition: {
        id: 273,
        name: 'uCameraPosition',
        type: GLType.VEC3
    },
    member230: {
        id: 274,
        name: '_fo',
        type: GLType.VEC4
    },
    member231: {
        id: 280,
        name: '_fp',
        type: GLType.VEC2
    },
    member232: {
        id: 281,
        name: '_fq',
        type: GLType.FLOAT
    },
    member233: {
        id: 282,
        name: '_fr',
        type: GLType.SAMPLER2D
    },
    member234: {
        id: 283,
        name: '_ft',
        type: GLType.FLOAT
    },
    member235: {
        id: 284,
        name: '_fv',
        type: GLType.VEC4
    },
    member236: {
        id: 285,
        name: '_fw',
        type: GLType.VEC4
    },
    member237: {
        id: 286,
        name: '_fx',
        type: GLType.VEC4
    },
    member238: {
        id: 287,
        name: '_fy',
        type: GLType.FLOAT
    },
    member239: {
        id: 288,
        name: '_ga',
        type: GLType.FLOAT
    },
    member240: {
        id: 289,
        name: '_gc',
        type: GLType.FLOAT
    },
    member241: {
        id: 290,
        name: '_gd',
        type: GLType.VEC4
    },
    member242: {
        id: 291,
        name: '_gf',
        type: GLType.FLOAT
    },
    member243: {
        id: 292,
        name: '_gh',
        type: GLType.FLOAT
    },
    member244: {
        id: 293,
        name: '_gj',
        type: GLType.FLOAT
    },
    member245: {
        id: 294,
        name: '_gk',
        type: GLType.FLOAT
    },
    member246: {
        id: 295,
        name: '_gm',
        type: GLType.FLOAT
    },
    member247: {
        id: 296,
        name: '_go',
        type: GLType.FLOAT
    },
    member248: {
        id: 297,
        name: '_gq',
        type: GLType.FLOAT
    },
    member249: {
        id: 298,
        name: '_gs',
        type: GLType.VEC4
    },
    member250: {
        id: 299,
        name: '_gu',
        type: GLType.FLOAT
    },
    uSpecularShininess: {
        id: 300,
        name: 'uSpecularShininess',
        type: GLType.FLOAT
    },
    uSunColour: {
        id: 301,
        name: 'uSunColour',
        type: GLType.VEC3
    },
    member253: {
        id: 302,
        name: '_gy',
        type: GLType.FLOAT
    },
    member254: {
        id: 303,
        name: '_gz',
        type: GLType.FLOAT
    },
    member255: {
        id: 304,
        name: '_hb',
        type: GLType.FLOAT
    },
    member256: {
        id: 310,
        name: '_hc'
    },
    member257: {
        id: 311,
        name: '_hd'
    },
    member258: {
        id: 312,
        name: '_hf'
    },
    member259: {
        id: 313,
        name: '_hg'
    },
    member260: {
        id: 320,
        name: '_hi',
        type: GLType.VEC3
    },
    member261: {
        id: 321,
        name: '_hj',
        type: GLType.VEC4
    },
    aVertexPosition: {
        id: 0,
        name: 'aVertexPosition',
        isAttribute: true
    },
    member264: {
        id: 1,
        name: '_hn',
        isAttribute: true
    },
    member265: {
        id: 2,
        name: '_ho',
        isAttribute: true
    },
    member266: {
        id: 3,
        name: '_hq',
        isAttribute: true
    },
    member267: {
        id: 4,
        name: '_hs',
        isAttribute: true
    },
    member268: {
        id: 5,
        name: '_hu',
        isAttribute: true
    },
    member269: {
        id: 6,
        name: '_hv',
        isAttribute: true
    },
    uTextureAtlas: {
        id: 7,
        name: '_hx',
        isAttribute: true
    },
    member271: {
        id: 8,
        name: '_hz',
        isAttribute: true
    },
    member272: {
        id: 9,
        name: '_ib',
        isAttribute: true
    },
    member273: {
        id: 10,
        name: '_ic',
        isAttribute: true
    },
    member274: {
        id: 11,
        name: '_ie',
        isAttribute: true
    },
    member275: {
        id: 12,
        name: '_if',
        isAttribute: true
    },
    member276: {
        id: 13,
        name: '_ih',
        isAttribute: true
    },
    member277: {
        id: 14,
        name: '_ij',
        isAttribute: true
    },
    member278: {
        id: 15,
        name: '_ik',
        isAttribute: true
    },
    member279: {
        id: 16,
        name: '_il',
        isAttribute: true
    },
    member280: {
        id: 17,
        name: '_in',
        isAttribute: true
    },
    member281: {
        id: 18,
        name: '_io',
        isAttribute: true
    },
    member282: {
        id: 19,
        name: '_ip',
        isAttribute: true
    }
};
