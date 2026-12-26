import { BaseVarType } from './BaseVarType';

// 858 obf: bootstrap.bog
export type ScriptVarType = NonNullable<ReturnType<typeof ScriptVarType.getByID>>;

// 858 obf: bootstrap.bog.a
const field_4070 = {
    // 858 obf: bootstrap.bog._hqi
    INT: {
        serialID: 0,
        legacyChar: 'i',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: 0
    },
    // 858 obf: bootstrap.bog._hqm
    BOOLEAN: {
        serialID: 1,
        legacyChar: '1',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: 0
    },
    // 858 obf: bootstrap.bog._hqo
    QUEST: {
        serialID: 3,
        legacyChar: ':',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hqp
    QUESTHELP: {
        serialID: 4,
        legacyChar: ';',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hqq
    CURSOR: {
        serialID: 5,
        legacyChar: '@',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hqs
    SEQ: {
        serialID: 6,
        legacyChar: 'A',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hqt
    COLOUR: {
        serialID: 7,
        legacyChar: 'C',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hqv
    LOC_SHAPE: {
        serialID: 8,
        legacyChar: 'H',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hqw
    COMPONENT: {
        serialID: 9,
        legacyChar: 'I',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hqx
    IDKIT: {
        serialID: 10,
        legacyChar: 'K',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hqz
    MIDI: {
        serialID: 11,
        legacyChar: 'M',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hra
    NPC_MODE: {
        serialID: 12,
        legacyChar: 'N',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrb
    SYNTH: {
        serialID: 14,
        legacyChar: 'P',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrc
    AREA: {
        serialID: 16,
        legacyChar: 'R',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrd
    STAT: {
        serialID: 17,
        legacyChar: 'S',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrf
    NPC_STAT: {
        serialID: 18,
        legacyChar: 'T',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrh
    WRITEINV: {
        serialID: 19,
        legacyChar: 'V',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrj
    MESH: {
        serialID: 20,
        legacyChar: '^',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrk
    MAPAREA: {
        serialID: 21,
        legacyChar: '`',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrl
    COORDGRID: {
        serialID: 22,
        legacyChar: 'c',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrm
    GRAPHIC: {
        serialID: 23,
        legacyChar: 'd',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrn
    CHATPHRASE: {
        serialID: 24,
        legacyChar: 'e',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hro
    FONTMETRICS: {
        serialID: 25,
        legacyChar: 'f',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrp
    ENUM: {
        serialID: 26,
        legacyChar: 'g',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrr
    JINGLE: {
        serialID: 28,
        legacyChar: 'j',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrt
    CHATCAT: {
        serialID: 29,
        legacyChar: 'k',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrv
    LOC: {
        serialID: 30,
        legacyChar: 'l',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrw
    MODEL: {
        serialID: 31,
        legacyChar: 'm',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._drc
    NPC: {
        serialID: 32,
        legacyChar: 'n',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hrx
    OBJ: {
        serialID: 33,
        legacyChar: 'o',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hry
    PLAYER_UID: {
        serialID: 34,
        legacyChar: 'p',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsa
    STRING: {
        serialID: 36,
        legacyChar: 's',
        baseVarType: BaseVarType.STRING,
        defaultValue: ''
    },
    // 858 obf: bootstrap.bog._drh
    SPOTANIM: {
        serialID: 37,
        legacyChar: 't',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsc
    NPC_UID: {
        serialID: 38,
        legacyChar: 'u',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsd
    INV: {
        serialID: 39,
        legacyChar: 'v',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hse
    TEXTURE: {
        serialID: 40,
        legacyChar: 'x',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._dh
    CATEGORY: {
        serialID: 41,
        legacyChar: 'y',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsf
    CHAR: {
        serialID: 42,
        legacyChar: 'z',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsg
    LASER: {
        serialID: 43,
        legacyChar: '|',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsh
    BAS: {
        serialID: 44,
        legacyChar: '',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsj
    COLLISION_GEOMETRY: {
        serialID: 46,
        legacyChar: '',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsm
    PHYSICS_MODEL: {
        serialID: 47,
        legacyChar: '',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsn
    PHYSICS_CONTROL_MODIFIER: {
        serialID: 48,
        legacyChar: '',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsp
    CLANHASH: {
        serialID: 49,
        legacyChar: '',
        baseVarType: BaseVarType.LONG,
        defaultValue: {
            high: 0xffffffff,
            low: 0xffffffff
        }
    },
    // 858 obf: bootstrap.bog._hst
    COORDFINE: {
        serialID: 50,
        legacyChar: '',
        baseVarType: BaseVarType.COORDFINE,
        defaultValue: undefined
    },
    // 858 obf: bootstrap.bog._fnc
    CUTSCENE: {
        serialID: 51,
        legacyChar: '',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsu
    ITEMCODE: {
        serialID: 53,
        legacyChar: '¡',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsw
    MAPSCENEICON: {
        serialID: 55,
        legacyChar: '£',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hsy
    CLANFORUMQFC: {
        serialID: 56,
        legacyChar: '§',
        baseVarType: BaseVarType.LONG,
        defaultValue: {
            high: 0xffffffff,
            low: 0xffffffff
        }
    },
    // 858 obf: bootstrap.bog._hsz
    VORBIS: {
        serialID: 57,
        legacyChar: '«',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htb
    VERIFY_OBJECT: {
        serialID: 58,
        legacyChar: '®',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htd
    MAPELEMENT: {
        serialID: 59,
        legacyChar: 'µ',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._et
    CATEGORYTYPE: {
        serialID: 60,
        legacyChar: '¶',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htf
    SOCIAL_NETWORK: {
        serialID: 61,
        legacyChar: 'Æ',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hth
    HITMARK: {
        serialID: 62,
        legacyChar: '×',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htj
    PACKAGE: {
        serialID: 63,
        legacyChar: 'Þ',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htl
    PARTICLE_EFFECTOR: {
        serialID: 64,
        legacyChar: 'á',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htn
    PARTICLE_EMITTER: {
        serialID: 66,
        legacyChar: 'é',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hto
    PLOGTYPE: {
        serialID: 67,
        legacyChar: 'í',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog.UNSIGNED_INT
    UNSIGNED_INT: {
        serialID: 68,
        legacyChar: 'î',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._ln
    SKYBOX: {
        serialID: 69,
        legacyChar: 'ó',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htq
    SKYDECOR: {
        serialID: 70,
        legacyChar: 'ú',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htr
    HASH64: {
        serialID: 71,
        legacyChar: 'û',
        baseVarType: BaseVarType.LONG,
        defaultValue: {
            high: 0xffffffff,
            low: 0xffffffff
        }
    },
    // 858 obf: bootstrap.bog._eu
    INPUTTYPE: {
        serialID: 72,
        legacyChar: 'Î',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hts
    STRUCT: {
        serialID: 73,
        legacyChar: 'J',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htu
    GWC_PLATFORM: {
        serialID: 89,
        legacyChar: 'ò',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htv
    BUG_TEMPLATE: {
        serialID: 94,
        legacyChar: 'ê',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htw
    BILLING_AUTH_FLAG: {
        serialID: 95,
        legacyChar: 'ð',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hty
    ACCOUNT_FEATURE_FLAG: {
        serialID: 96,
        legacyChar: 'å',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._htz
    INTERFACE: {
        serialID: 97,
        legacyChar: 'a',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hub
    TOPLEVELINTERFACE: {
        serialID: 98,
        legacyChar: 'F',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hud
    OVERLAYINTERFACE: {
        serialID: 99,
        legacyChar: 'L',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._huf
    CLIENTINTERFACE: {
        serialID: 100,
        legacyChar: '©',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._huh
    MOVESPEED: {
        serialID: 101,
        legacyChar: 'Ý',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._huj
    MATERIAL: {
        serialID: 102,
        legacyChar: '¬',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._huk
    SEQGROUP: {
        serialID: 103,
        legacyChar: 'ø',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hul
    TEMP_HISCORE: {
        serialID: 104,
        legacyChar: 'ä',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hun
    TEMP_HISCORE_LENGTH_TYPE: {
        serialID: 105,
        legacyChar: 'ã',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hup
    TEMP_HISCORE_DISPLAY_TYPE: {
        serialID: 106,
        legacyChar: 'â',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hur
    TEMP_HISCORE_CONTRIBUTE_RESULT: {
        serialID: 107,
        legacyChar: 'à',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hus
    AUDIOGROUP: {
        serialID: 108,
        legacyChar: 'À',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._huu
    AUDIOMIXBUSS: {
        serialID: 109,
        legacyChar: 'Ò',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._huw
    LONG: {
        serialID: 110,
        legacyChar: 'Ï',
        baseVarType: BaseVarType.LONG,
        defaultValue: {
            high: 0,
            low: 0
        }
    },
    // 858 obf: bootstrap.bog._huy
    CRM_CHANNEL: {
        serialID: 111,
        legacyChar: 'Ì',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._huz
    HTTP_IMAGE: {
        serialID: 112,
        legacyChar: 'É',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hva
    POP_UP_DISPLAY_BEHAVIOUR: {
        serialID: 113,
        legacyChar: 'Ê',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hvc
    POLL: {
        serialID: 114,
        legacyChar: '÷',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._gzl
    POINTLIGHT: {
        serialID: 117,
        legacyChar: '',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hve
    PLAYER_GROUP: {
        serialID: 118,
        legacyChar: 'Â',
        baseVarType: BaseVarType.LONG,
        defaultValue: {
            high: 0xffffffff,
            low: 0xffffffff
        }
    },
    // 858 obf: bootstrap.bog._hvg
    PLAYER_GROUP_STATUS: {
        serialID: 119,
        legacyChar: 'Ã',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hvh
    PLAYER_GROUP_INVITE_RESULT: {
        serialID: 120,
        legacyChar: 'Å',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hvi
    PLAYER_GROUP_MODIFY_RESULT: {
        serialID: 121,
        legacyChar: 'Ë',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hvj
    PLAYER_GROUP_JOIN_OR_CREATE_RESULT: {
        serialID: 122,
        legacyChar: 'Í',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hvl
    PLAYER_GROUP_AFFINITY_MODIFY_RESULT: {
        serialID: 123,
        legacyChar: 'Õ',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hvn
    PLAYER_GROUP_DELTA_TYPE: {
        serialID: 124,
        legacyChar: '²',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hvo
    CLIENT_TYPE: {
        serialID: 125,
        legacyChar: 'ª',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: -1
    },
    // 858 obf: bootstrap.bog._hvq
    TELEMETRY_INTERVAL: {
        serialID: 126,
        legacyChar: '?',
        baseVarType: BaseVarType.INTEGER,
        defaultValue: 0
    }
};

// 858 mapped synthetic type
type Entry = (typeof field_4070)[keyof typeof field_4070];

// 858 mapped synthetic type
type Member =
    | Entry
    | ({
          // 858 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 858 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 858 obf: bootstrap.bog.b
const method_3508 = (arg0: number): Entry | null => {
    for (const var1 in field_4070) {
        const var2 = (field_4070 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 858 obf: bootstrap.bog.getByID
(
    field_4070 as typeof field_4070 & {
        // 858 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_3508;

// 858 obf: bootstrap.bog
export const ScriptVarType = field_4070 as typeof field_4070 & {
    // 858 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
