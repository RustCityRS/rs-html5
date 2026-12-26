import { GLType } from '../../../../hal/render/GLType';

// 858 mapped synthetic type
export type ShaderConstant = {
    // 858 mapped synthetic member
    id: number;
    // 858 mapped synthetic member
    name: string;
};

// 858 obf: bootstrap.bhc
export const ShaderElement = {
    // 858 obf: bootstrap.bhc._dfh
    uProjectionMatrix: {
        id: 0,
        name: '_c',
        type: GLType.MAT4
    },
    // 858 obf: bootstrap.bhc._dfi
    uViewMatrix: {
        id: 1,
        name: '_d',
        type: GLType.MAT4
    },
    // 858 obf: bootstrap.bhc._dfj
    uModelMatrix: {
        id: 2,
        name: '_e',
        type: GLType.MAT4
    },
    // 858 obf: bootstrap.bhc._dfl
    field_100: {
        id: 3,
        name: '_f',
        type: GLType.MAT3
    },
    // 858 obf: bootstrap.bhc._dfn
    field_101: {
        id: 4,
        name: '_g',
        type: GLType.MAT4
    },
    // 858 obf: bootstrap.bhc._dfp
    field_102: {
        id: 5,
        name: '_i',
        type: GLType.MAT3
    },
    // 858 obf: bootstrap.bhc._dfr
    field_103: {
        id: 6,
        name: '_k',
        type: GLType.MAT3
    },
    // 858 obf: bootstrap.bhc._dft
    field_104: {
        id: 10,
        name: '_m',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dfu
    field_105: {
        id: 11,
        name: '_o',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dfv
    field_106: {
        id: 12,
        name: '_p',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dfx
    field_107: {
        id: 13,
        name: '_r',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dfy
    uSpecularIntensity: {
        id: 14,
        name: '_s',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dfz
    field_108: {
        id: 20,
        name: '_u',
        type: GLType.SAMPLER2D
    },
    // 858 obf: bootstrap.bhc._dga
    uTextureAtlasPrimary: {
        id: 21,
        name: '_w',
        type: GLType.SAMPLER2D
    },
    // 858 obf: bootstrap.bhc._dgc
    uAtlasMetaPrimary: {
        id: 22,
        name: '_y',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dge
    uTextureAtlasSecondary: {
        id: 23,
        name: '_z',
        type: GLType.SAMPLER2D
    },
    // 858 obf: bootstrap.bhc._dgf
    uAtlasMetaSecondary: {
        id: 24,
        name: '_ba',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dgg
    field_109: {
        id: 25,
        name: '_bc'
    },
    // 858 obf: bootstrap.bhc._dgh
    field_110: {
        id: 26,
        name: '_be',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dgj
    uBoneTransforms: {
        id: 40,
        name: '_bg',
        type: GLType.field_97
    },
    // 858 obf: bootstrap.bhc._dgk
    uLabelDeltas: {
        id: 41,
        name: '_bi',
        type: GLType.field_97
    },
    // 858 obf: bootstrap.bhc._dgm
    uBillboardLabelTransforms: {
        id: 42,
        name: '_bk',
        type: GLType.field_97
    },
    // 858 obf: bootstrap.bhc._dgn
    field_111: {
        id: 50,
        name: '_bm',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dgp
    uSunlightViewMatrix: {
        id: 51,
        name: '_bo',
        type: GLType.MAT4
    },
    // 858 obf: bootstrap.bhc._dgr
    field_112: {
        id: 52,
        name: '_bp',
        type: GLType.SAMPLER2D
    },
    // 858 obf: bootstrap.bhc._dgt
    field_113: {
        id: 53,
        name: '_bq',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dgu
    uPointLightCount: {
        id: 60,
        name: '_bs',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dgw
    uPointLightPositions: {
        id: 61,
        name: '_bt',
        type: GLType.field_97
    },
    // 858 obf: bootstrap.bhc._dgx
    uPointLightColours: {
        id: 62,
        name: '_bu',
        type: GLType.field_99
    },
    // 858 obf: bootstrap.bhc._dgz
    field_114: {
        id: 70,
        name: '_bw',
        type: GLType.VEC2
    },
    // 858 obf: bootstrap.bhc._dha
    field_115: {
        id: 71,
        name: '_by',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dhb
    field_116: {
        id: 72,
        name: '_bz',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dhc
    field_117: {
        id: 73,
        name: '_cb',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dhd
    field_118: {
        id: 70,
        name: '_cc',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dhe
    field_119: {
        id: 110,
        name: '_ce'
    },
    // 858 obf: bootstrap.bhc._dhf
    field_120: {
        id: 111,
        name: '_cf'
    },
    // 858 obf: bootstrap.bhc._dhh
    field_121: {
        id: 112,
        name: '_ch'
    },
    // 858 obf: bootstrap.bhc._dhj
    uFogColour: {
        id: 120,
        name: '_cj',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dhk
    uFogFar: {
        id: 121,
        name: '_cl',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dhm
    uFogNear: {
        id: 122,
        name: '_cn',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dho
    field_122: {
        id: 123,
        name: '_cp',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dhq
    field_123: {
        id: 124,
        name: '_cr',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dhr
    field_124: {
        id: 125,
        name: '_ct',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dht
    field_125: {
        id: 126,
        name: '_cv',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dhv
    field_126: {
        id: 127,
        name: '_cw',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dhx
    field_127: {
        id: 130,
        name: '_cy',
        type: GLType.SAMPLER2D
    },
    // 858 obf: bootstrap.bhc._dhy
    field_128: {
        id: 131,
        name: '_da',
        type: GLType.SAMPLER2D
    },
    // 858 obf: bootstrap.bhc._dhz
    uColorTexture: {
        id: 140,
        name: '_dc'
    },
    // 858 obf: bootstrap.bhc._dib
    uWobbleTexture: {
        id: 141,
        name: '_de'
    },
    // 858 obf: bootstrap.bhc._did
    field_129: {
        id: 150,
        name: '_dg'
    },
    // 858 obf: bootstrap.bhc._dih
    uTextureStep: {
        id: 151,
        name: '_di'
    },
    // 858 obf: bootstrap.bhc._dij
    field_130: {
        id: 152,
        name: '_dj'
    },
    // 858 obf: bootstrap.bhc._dil
    field_131: {
        id: 153,
        name: '_dk'
    },
    // 858 obf: bootstrap.bhc._dim
    field_132: {
        id: 160,
        name: '_dm'
    },
    // 858 obf: bootstrap.bhc._din
    field_133: {
        id: 161,
        name: '_dn'
    },
    // 858 obf: bootstrap.bhc._dio
    uColourRemapWeightings: {
        id: 170,
        name: '_dp'
    },
    // 858 obf: bootstrap.bhc._diq
    sColourRemapTex1: {
        id: 171,
        name: '_dq'
    },
    // 858 obf: bootstrap.bhc._dis
    sColourRemapTex2: {
        id: 172,
        name: '_dr'
    },
    // 858 obf: bootstrap.bhc._diu
    sColourRemapTex3: {
        id: 173,
        name: '_ds'
    },
    // 858 obf: bootstrap.bhc._diw
    field_134: {
        id: 180,
        name: '_dt'
    },
    // 858 obf: bootstrap.bhc._dix
    field_135: {
        id: 181,
        name: '_du'
    },
    // 858 obf: bootstrap.bhc._diz
    field_136: {
        id: 182,
        name: '_dw'
    },
    // 858 obf: bootstrap.bhc._dja
    field_137: {
        id: 183,
        name: '_dx'
    },
    // 858 obf: bootstrap.bhc._djc
    field_138: {
        id: 184,
        name: '_dz'
    },
    // 858 obf: bootstrap.bhc._dje
    field_139: {
        id: 190,
        name: '_eb'
    },
    // 858 obf: bootstrap.bhc._djf
    uGlobalEnvironmentMap: {
        id: 191,
        name: '_ed'
    },
    // 858 obf: bootstrap.bhc._djh
    field_140: {
        id: 192,
        name: '_ef',
        type: GLType.VEC2
    },
    // 858 obf: bootstrap.bhc._djj
    uReflectionMap: {
        id: 193,
        name: '_eg'
    },
    // 858 obf: bootstrap.bhc._djk
    field_141: {
        id: 200,
        name: '_ei',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._djm
    field_142: {
        id: 201,
        name: '_ek',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._djn
    field_143: {
        id: 202,
        name: '_em',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._djp
    field_144: {
        id: 210,
        name: '_eo',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._djq
    field_145: {
        id: 211,
        name: '_eq',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._djs
    field_146: {
        id: 215,
        name: '_es',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._djt
    field_147: {
        id: 220,
        name: '_et',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._djv
    field_148: {
        id: 230,
        name: '_eu',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._djw
    field_149: {
        id: 231,
        name: '_ew',
        type: GLType.VEC2
    },
    // 858 obf: bootstrap.bhc._djy
    uAlphaTestThreshold: {
        id: 240,
        name: '_ex',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dka
    field_150: {
        id: 250,
        name: '_ey',
        type: GLType.VEC2
    },
    // 858 obf: bootstrap.bhc._dkc
    field_151: {
        id: 251,
        name: '_fa',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dkd
    field_152: {
        id: 252,
        name: '_fb',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dke
    field_153: {
        id: 260,
        name: '_fc',
        type: GLType.VEC2
    },
    // 858 obf: bootstrap.bhc._dkf
    field_154: {
        id: 261,
        name: '_fe',
        type: GLType.VEC2
    },
    // 858 obf: bootstrap.bhc._dkg
    field_155: {
        id: 262,
        name: '_fg',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dkh
    uTime: {
        id: 270,
        name: '_fh',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dki
    field_156: {
        id: 271,
        name: '_fj',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dkj
    field_157: {
        id: 272,
        name: '_fl',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dkl
    uCameraPosition: {
        id: 273,
        name: '_fm',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dkn
    field_158: {
        id: 274,
        name: '_fo',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dkp
    field_159: {
        id: 280,
        name: '_fp',
        type: GLType.VEC2
    },
    // 858 obf: bootstrap.bhc._dkq
    field_160: {
        id: 281,
        name: '_fq',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dkr
    field_161: {
        id: 282,
        name: '_fr',
        type: GLType.SAMPLER2D
    },
    // 858 obf: bootstrap.bhc._dks
    field_162: {
        id: 283,
        name: '_ft',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dkt
    field_163: {
        id: 284,
        name: '_fv',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dkv
    field_164: {
        id: 285,
        name: '_fw',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dkx
    field_165: {
        id: 286,
        name: '_fx',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dky
    field_166: {
        id: 287,
        name: '_fy',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dla
    field_167: {
        id: 288,
        name: '_ga',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dlc
    field_168: {
        id: 289,
        name: '_gc',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dld
    field_169: {
        id: 290,
        name: '_gd',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dlf
    field_170: {
        id: 291,
        name: '_gf',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dlh
    field_171: {
        id: 292,
        name: '_gh',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dlj
    field_172: {
        id: 293,
        name: '_gj',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dll
    field_173: {
        id: 294,
        name: '_gk',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dlm
    field_174: {
        id: 295,
        name: '_gm',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dlo
    field_175: {
        id: 296,
        name: '_go',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dlq
    field_176: {
        id: 297,
        name: '_gq',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dls
    field_177: {
        id: 298,
        name: '_gs',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dlu
    field_178: {
        id: 299,
        name: '_gu',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dlw
    uSpecularShininess: {
        id: 300,
        name: '_gw',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dly
    uSunColour: {
        id: 301,
        name: '_gx',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dma
    field_179: {
        id: 302,
        name: '_gy',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dmb
    field_180: {
        id: 303,
        name: '_gz',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dmd
    field_181: {
        id: 304,
        name: '_hb',
        type: GLType.FLOAT
    },
    // 858 obf: bootstrap.bhc._dmf
    field_182: {
        id: 310,
        name: '_hc'
    },
    // 858 obf: bootstrap.bhc._dmg
    field_183: {
        id: 311,
        name: '_hd'
    },
    // 858 obf: bootstrap.bhc._dmi
    field_184: {
        id: 312,
        name: '_hf'
    },
    // 858 obf: bootstrap.bhc._dmj
    field_185: {
        id: 313,
        name: '_hg'
    },
    // 858 obf: bootstrap.bhc._dml
    field_186: {
        id: 320,
        name: '_hi',
        type: GLType.VEC3
    },
    // 858 obf: bootstrap.bhc._dmm
    field_187: {
        id: 321,
        name: '_hj',
        type: GLType.VEC4
    },
    // 858 obf: bootstrap.bhc._dmo
    aVertexPosition: {
        id: 0,
        name: '_hl',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dmr
    field_188: {
        id: 1,
        name: '_hn',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dmt
    field_189: {
        id: 2,
        name: '_ho',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dmv
    field_190: {
        id: 3,
        name: '_hq',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dmw
    field_191: {
        id: 4,
        name: '_hs',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dmy
    field_192: {
        id: 5,
        name: '_hu',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dna
    field_193: {
        id: 6,
        name: '_hv',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnb
    uTextureAtlas: {
        id: 7,
        name: '_hx',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnc
    field_194: {
        id: 8,
        name: '_hz',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnd
    field_195: {
        id: 9,
        name: '_ib',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnf
    field_196: {
        id: 10,
        name: '_ic',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnh
    field_197: {
        id: 11,
        name: '_ie',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dni
    field_198: {
        id: 12,
        name: '_if',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnj
    field_199: {
        id: 13,
        name: '_ih',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnk
    field_200: {
        id: 14,
        name: '_ij',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnm
    field_201: {
        id: 15,
        name: '_ik',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dno
    field_202: {
        id: 16,
        name: '_il',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnp
    field_203: {
        id: 17,
        name: '_in',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnr
    field_204: {
        id: 18,
        name: '_io',
        isAttribute: true
    },
    // 858 obf: bootstrap.bhc._dnt
    field_205: {
        id: 19,
        name: '_ip',
        isAttribute: true
    }
};
