import type { Packet } from '../../../../bytepacking/Packet';
import { MoveSpeed } from '../../movement/MoveSpeed';

// 831 mapped synthetic binding
const records = {
    // 831 obf: bootstrap.cbl._fjf
    field_104: {
        field_105: 101,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fjh
    field_107: {
        field_105: 156,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._fji
    field_108: {
        field_105: 21,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fjj
    field_109: {
        field_105: 113,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fjk
    field_110: {
        field_105: 165,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fjm
    field_111: {
        field_105: 132,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fjn
    field_112: {
        field_105: 154,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fjp
    field_113: {
        field_105: 147,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fjq
    field_114: {
        field_105: 85,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fjr
    field_115: {
        field_105: 143,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fjs
    field_116: {
        field_105: 102,
        field_106: 3
    },
    // 831 obf: bootstrap.cbl._fjt
    field_117: {
        field_105: 9,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fjv
    field_118: {
        field_105: 125,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fjw
    field_119: {
        field_105: 170,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fjy
    field_120: {
        field_105: 70,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fka
    field_121: {
        field_105: 112,
        field_106: 3
    },
    // 831 obf: bootstrap.cbl._fkc
    field_122: {
        field_105: 176,
        field_106: 11
    },
    // 831 obf: bootstrap.cbl._fke
    field_123: {
        field_105: 8,
        field_106: 3
    },
    // 831 obf: bootstrap.cbl._fkg
    field_124: {
        field_105: 84,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fkh
    field_125: {
        field_105: 28,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fki
    field_126: {
        field_105: 23,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._fkj
    field_127: {
        field_105: 68,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._fkl
    field_128: {
        field_105: 109,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fkm
    field_129: {
        field_105: 135,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._fkn
    field_130: {
        field_105: 160,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._fkp
    field_131: {
        field_105: 88,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._fkq
    field_132: {
        field_105: 22,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._fkr
    field_133: {
        field_105: 133,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fkt
    field_134: {
        field_105: 104,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fku
    field_135: {
        field_105: 146,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._fkv
    field_136: {
        field_105: 79,
        field_106: 14
    },
    // 831 obf: bootstrap.cbl._fkx
    field_137: {
        field_105: 136,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fkz
    field_138: {
        field_105: 17,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fla
    field_139: {
        field_105: 29,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._flc
    field_140: {
        field_105: 40,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._fle
    field_141: {
        field_105: 82,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._flf
    field_142: {
        field_105: 129,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._flh
    field_143: {
        field_105: 117,
        field_106: 3
    },
    // 831 obf: bootstrap.cbl._flj
    field_144: {
        field_105: 24,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._flk
    field_145: {
        field_105: 75,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._flm
    field_146: {
        field_105: 78,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._flo
    field_147: {
        field_105: 155,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._flq
    field_148: {
        field_105: 116,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fls
    field_149: {
        field_105: 37,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._flu
    field_150: {
        field_105: 99,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._flw
    field_151: {
        field_105: 127,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._flx
    field_152: {
        field_105: 87,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._flz
    field_153: {
        field_105: 163,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fma
    field_154: {
        field_105: 153,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fmc
    field_155: {
        field_105: 6,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fme
    field_156: {
        field_105: 27,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fmg
    field_157: {
        field_105: 106,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fmi
    field_158: {
        field_105: 51,
        field_106: 4
    },
    // 831 obf: bootstrap.cbl._fmj
    field_159: {
        field_105: 89,
        field_106: 4
    },
    // 831 obf: bootstrap.cbl._fml
    field_160: {
        field_105: 137,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fmm
    field_161: {
        field_105: 66,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fmo
    field_162: {
        field_105: 73,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fmq
    field_163: {
        field_105: 178,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fms
    field_164: {
        field_105: 2,
        field_106: 20
    },
    // 831 obf: bootstrap.cbl._fmu
    field_165: {
        field_105: 45,
        field_106: 28
    },
    // 831 obf: bootstrap.cbl._fmv
    field_166: {
        field_105: 172,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fmx
    field_167: {
        field_105: 31,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fmz
    field_168: {
        field_105: 83,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fnb
    field_169: {
        field_105: 175,
        field_106: 3 + MoveSpeed.field_103 * 4
    },
    // 831 obf: bootstrap.cbl._fnd
    field_170: {
        field_105: 105,
        field_106: 10
    },
    // 831 obf: bootstrap.cbl._fne
    field_171: {
        field_105: 59,
        field_106: 12
    },
    // 831 obf: bootstrap.cbl._fnf
    field_172: {
        field_105: 98,
        field_106: 22
    },
    // 831 obf: bootstrap.cbl._fnh
    field_173: {
        field_105: 1,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fnj
    field_174: {
        field_105: 16,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fnl
    field_175: {
        field_105: 149,
        field_106: 5
    },
    // 831 obf: bootstrap.cbl._fnm
    field_176: {
        field_105: 179,
        field_106: 10
    },
    // 831 obf: bootstrap.cbl._fnn
    field_177: {
        field_105: 93,
        field_106: 4
    },
    // 831 obf: bootstrap.cbl._fno
    field_178: {
        field_105: 97,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._fnq
    field_179: {
        field_105: 26,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._fnr
    field_180: {
        field_105: 96,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._fns
    field_181: {
        field_105: 110,
        field_106: 4
    },
    // 831 obf: bootstrap.cbl._fnt
    field_182: {
        field_105: 120,
        field_106: 10
    },
    // 831 obf: bootstrap.cbl._fnu
    field_183: {
        field_105: 18,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fnv
    field_184: {
        field_105: 81,
        field_106: 5
    },
    // 831 obf: bootstrap.cbl._foa
    field_185: {
        field_105: 103,
        field_106: 10
    },
    // 831 obf: bootstrap.cbl._fob
    field_186: {
        field_105: 111,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._foc
    field_187: {
        field_105: 36,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fod
    field_188: {
        field_105: 161,
        field_106: 10
    },
    // 831 obf: bootstrap.cbl._foe
    field_189: {
        field_105: 157,
        field_106: 10
    },
    // 831 obf: bootstrap.cbl._fog
    field_190: {
        field_105: 128,
        field_106: 10
    },
    // 831 obf: bootstrap.cbl._foh
    field_191: {
        field_105: 35,
        field_106: 12
    },
    // 831 obf: bootstrap.cbl._foj
    field_192: {
        field_105: 34,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fol
    field_193: {
        field_105: 49,
        field_106: 19
    },
    // 831 obf: bootstrap.cbl._fom
    field_194: {
        field_105: 14,
        field_106: 23
    },
    // 831 obf: bootstrap.cbl._fon
    field_195: {
        field_105: 173,
        field_106: 25
    },
    // 831 obf: bootstrap.cbl._fop
    field_196: {
        field_105: 114,
        field_106: 25
    },
    // 831 obf: bootstrap.cbl._fot
    field_197: {
        field_105: 118,
        field_106: 32
    },
    // 831 obf: bootstrap.cbl._fou
    field_198: {
        field_105: 119,
        field_106: 29
    },
    // 831 obf: bootstrap.cbl._fow
    field_199: {
        field_105: 57,
        field_106: 4
    },
    // 831 obf: bootstrap.cbl._fox
    field_200: {
        field_105: 107,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._foy
    field_201: {
        field_105: 142,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._foz
    field_202: {
        field_105: 121,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._fpa
    field_203: {
        field_105: 134,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._fpb
    field_204: {
        field_105: 123,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._fpd
    field_205: {
        field_105: 41,
        field_106: 3
    },
    // 831 obf: bootstrap.cbl._fpf
    field_206: {
        field_105: 42,
        field_106: 3
    },
    // 831 obf: bootstrap.cbl._fph
    field_207: {
        field_105: 32,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fpj
    field_208: {
        field_105: 171,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fpk
    field_209: {
        field_105: 164,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._fpl
    field_210: {
        field_105: 61,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fpm
    field_211: {
        field_105: 162,
        field_106: 7
    },
    // 831 obf: bootstrap.cbl._fpn
    field_212: {
        field_105: 0,
        field_106: 5
    },
    // 831 obf: bootstrap.cbl._fpo
    field_213: {
        field_105: 48,
        field_106: 3
    },
    // 831 obf: bootstrap.cbl._fpq
    field_214: {
        field_105: 90,
        field_106: 18
    },
    // 831 obf: bootstrap.cbl._fpr
    field_215: {
        field_105: 169,
        field_106: 10
    },
    // 831 obf: bootstrap.cbl._fpt
    field_216: {
        field_105: 25,
        field_106: 7
    },
    // 831 obf: bootstrap.cbl._fpu
    field_217: {
        field_105: 151,
        field_106: 7
    },
    // 831 obf: bootstrap.cbl._fpw
    field_218: {
        field_105: 43,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fpy
    field_219: {
        field_105: 86,
        field_106: 21
    },
    // 831 obf: bootstrap.cbl._fqa
    field_220: {
        field_105: 130,
        field_106: 5
    },
    // 831 obf: bootstrap.cbl._fqc
    field_221: {
        field_105: 91,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fqd
    field_222: {
        field_105: 11,
        field_106: 3
    },
    // 831 obf: bootstrap.cbl._fqf
    field_223: {
        field_105: 46,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fqg
    field_224: {
        field_105: 77,
        field_106: 3
    },
    // 831 obf: bootstrap.cbl._fqi
    field_225: {
        field_105: 33,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fqj
    field_226: {
        field_105: 20,
        field_106: 3
    },
    // 831 obf: bootstrap.cbl._fqk
    field_227: {
        field_105: 39,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fqm
    field_228: {
        field_105: 60,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fqn
    field_229: {
        field_105: 74,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fqp
    field_230: {
        field_105: 4,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._fqr
    field_231: {
        field_105: 76,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fqs
    field_232: {
        field_105: 150,
        field_106: 4
    },
    // 831 obf: bootstrap.cbl._fqt
    field_233: {
        field_105: 7,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._fqu
    field_234: {
        field_105: 168,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fqv
    field_235: {
        field_105: 62,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fqx
    field_236: {
        field_105: 3,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fqz
    field_237: {
        field_105: 56,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._frb
    field_238: {
        field_105: 50,
        field_106: 4
    },
    // 831 obf: bootstrap.cbl._frc
    field_239: {
        field_105: 65,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fre
    field_240: {
        field_105: 138,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._frf
    field_241: {
        field_105: 47,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._frg
    field_242: {
        field_105: 145,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._frh
    field_243: {
        field_105: 30,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._frj
    field_244: {
        field_105: 80,
        field_106: 9
    },
    // 831 obf: bootstrap.cbl._frk
    field_245: {
        field_105: 139,
        field_106: 9
    },
    // 831 obf: bootstrap.cbl._frm
    field_246: {
        field_105: 140,
        field_106: 5
    },
    // 831 obf: bootstrap.cbl._frn
    field_247: {
        field_105: 10,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._fro
    method_41: {
        field_105: 55,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._frp
    field_248: {
        field_105: 141,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._frq
    field_249: {
        field_105: 131,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._frr
    field_250: {
        field_105: 19,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._frs
    field_251: {
        field_105: 69,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._frt
    field_252: {
        field_105: 95,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fru
    field_253: {
        field_105: 15,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._frw
    field_254: {
        field_105: 167,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._frx
    field_255: {
        field_105: 100,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fry
    field_256: {
        field_105: 72,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fsa
    field_257: {
        field_105: 152,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fsb
    field_258: {
        field_105: 44,
        field_106: 4
    },
    // 831 obf: bootstrap.cbl._fsd
    field_259: {
        field_105: 144,
        field_106: 4
    },
    // 831 obf: bootstrap.cbl._fsf
    field_260: {
        field_105: 126,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fsh
    field_261: {
        field_105: 92,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._fsj
    field_262: {
        field_105: 94,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._fsk
    field_263: {
        field_105: 158,
        field_106: 0
    },
    // 831 obf: bootstrap.cbl._fsl
    field_264: {
        field_105: 13,
        field_106: 10
    },
    // 831 obf: bootstrap.cbl._fsm
    field_265: {
        field_105: 38,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._fso
    field_266: {
        field_105: 115,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._fsp
    field_267: {
        field_105: 52,
        field_106: 6
    },
    // 831 obf: bootstrap.cbl._fsq
    field_268: {
        field_105: 148,
        field_106: 4
    },
    // 831 obf: bootstrap.cbl._fss
    field_269: {
        field_105: 64,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._fst
    field_270: {
        field_105: 122,
        field_106: 1
    },
    // 831 obf: bootstrap.cbl._fsv
    field_271: {
        field_105: 166,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._fsw
    field_272: {
        field_105: 108,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._fsy
    field_273: {
        field_105: 177,
        field_106: 2
    },
    // 831 obf: bootstrap.cbl._fsz
    field_274: {
        field_105: 58,
        field_106: 9
    },
    // 831 obf: bootstrap.cbl._ftb
    field_275: {
        field_105: 5,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._ftd
    field_276: {
        field_105: 71,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._ftf
    field_277: {
        field_105: 12,
        field_106: 8
    },
    // 831 obf: bootstrap.cbl._ftg
    field_278: {
        field_105: 54,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fth
    field_279: {
        field_105: 174,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._ftj
    field_280: {
        field_105: 53,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._ftl
    field_281: {
        field_105: 159,
        field_106: -1
    },
    // 831 obf: bootstrap.cbl._ftm
    field_282: {
        field_105: 63,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._fto
    field_283: {
        field_105: 124,
        field_106: -2
    },
    // 831 obf: bootstrap.cbl._ftq
    field_284: {
        field_105: 67,
        field_106: 4
    }
};
// 831 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { handler?: (arg0: Packet, arg1: number) => unknown };
// 831 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 831 mapped synthetic binding
const byId = new Array<Entry | undefined>(255);
// 831 mapped synthetic binding
const namesById = new Array<string | undefined>(255);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_105] = entry;
    namesById[entry.field_105] = key;
}

// 831 obf: bootstrap.cbl.d
// 831 obf: bootstrap.cbl
export const ServerProt = records as Record<keyof typeof records, Entry> & {
    field_285: (Entry | undefined)[];
    field_286: (string | undefined)[];
};
// 831 obf: bootstrap.cbl._eas
ServerProt.field_285 = byId;
// 831 obf: bootstrap.cbl._eat
ServerProt.field_286 = namesById;
