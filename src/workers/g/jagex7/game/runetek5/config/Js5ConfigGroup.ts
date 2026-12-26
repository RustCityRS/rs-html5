import { Priority } from '../../../constants/Priority';

// 822 obf: g.fuh
export class Js5ConfigGroup {
    private constructor() {}

    // 822 obf: g.fuh._cv
    static readonly FLUTYPE = {
        groupId: 1,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._cz
    static readonly HUNTTYPE = {
        groupId: 2,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._de
    static readonly IDKTYPE = {
        groupId: 3,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._df
    static readonly FLOTYPE = {
        groupId: 4,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._dg
    static readonly INVTYPE = {
        groupId: 5,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._di
    static readonly LOCTYPE = {
        groupId: 6,
        fileBits: 8,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._dl
    static readonly MESANIMTYPE = {
        groupId: 7,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._dm
    static readonly ENUMTYPE = {
        groupId: 8,
        fileBits: 8,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._dn
    static readonly NPCTYPE = {
        groupId: 9,
        fileBits: 7,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._dr
    static readonly OBJTYPE = {
        groupId: 10,
        fileBits: 8,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._dv
    static readonly PARAMTYPE = {
        groupId: 11,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._dw
    static readonly SEQTYPE = {
        groupId: 12,
        fileBits: 7,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._dz
    static readonly SPOTTYPE = {
        groupId: 13,
        fileBits: 8,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._ea
    static readonly CATEGORY = {
        groupId: 17,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._ec
    static readonly AREATYPE = {
        groupId: 18,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._ed
    static readonly STRUCTTYPE = {
        groupId: 26,
        fileBits: 5,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._eh
    static readonly CHATPHRASETYPE = {
        groupId: 27,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._ej
    static readonly CHATCATTYPE = {
        groupId: 28,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._ek
    static readonly SKYBOXTYPE = {
        groupId: 29,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._eo
    static readonly SKYDECORTYPE = {
        groupId: 30,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._ep
    static readonly LIGHTTYPE = {
        groupId: 31,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._er
    static readonly BASTYPE = {
        groupId: 32,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._et
    static readonly CURSORTYPE = {
        groupId: 33,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._eu
    static readonly MSITYPE = {
        groupId: 34,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._ew
    static readonly QUESTTYPE = {
        groupId: 35,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._ey
    static readonly MELTYPE = {
        groupId: 36,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._ez
    static readonly DBTABLETYPE = {
        groupId: 40,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._fb
    static readonly DBROWTYPE = {
        groupId: 41,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._fe
    static readonly CONTROLLERTYPE = {
        groupId: 42,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._fg
    static readonly HITMARKTYPE = {
        groupId: 46,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._fi
    static readonly VARCLANTYPE = {
        groupId: 47,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._fk
    static readonly ITEMCODETYPE = {
        groupId: 48,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._fm
    static readonly CATEGORYTYPE = {
        groupId: 49,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._fo
    static readonly INPUTTYPE = {
        groupId: 52,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._fq
    static readonly field_8936 = {
        groupId: 54,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._ft
    static readonly field_8937 = {
        groupId: 55,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._fu
    static readonly field_8938 = {
        groupId: 56,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._fw
    static readonly field_8939 = {
        groupId: 57,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._ga
    static readonly field_8940 = {
        groupId: 58,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._gb
    static readonly field_8941 = {
        groupId: 59,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._gd
    static readonly VAR_PLAYER = {
        groupId: 60,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._gf
    static readonly VAR_NPC = {
        groupId: 61,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._gh
    static readonly VAR_CLIENT = {
        groupId: 62,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._gj
    static readonly VAR_WORLD = {
        groupId: 63,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._gm
    static readonly VAR_REGION = {
        groupId: 64,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._go
    static readonly VAR_OBJECT = {
        groupId: 65,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._gp
    static readonly VAR_CLAN = {
        groupId: 66,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._gr
    static readonly VAR_CLAN_SETTING = {
        groupId: 67,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._gu
    static readonly VAR_CONTROLLER = {
        groupId: 68,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._gv
    static readonly VAR_BIT = {
        groupId: 69,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._gx
    static readonly GAMELOGEVENT = {
        groupId: 70,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._gz
    static readonly HEADBARTYPE = {
        groupId: 72,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._hb
    static readonly VAR_GLOBAL = {
        groupId: 75,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._hd
    static readonly WATERTYPE = {
        groupId: 76,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._internal_he
    static readonly SEQGROUPTYPE = {
        groupId: 77,
        priority: Priority.HIGH
    };

    // 822 obf: g.fuh._hg
    static readonly VAR_PLAYER_GROUP = {
        groupId: 80,
        priority: Priority.HIGHEST
    };

    // 822 obf: g.fuh._hj
    static readonly field_8942 = 80;

    // 822 obf: g.fuh._hk
    static getGroupSize(arg0: number): number {
        return 1 << arg0;
    }

    // 822 obf: g.fuh._hl
    static getClientGroupID(arg0: number, arg1: number): number {
        return arg0 >>> arg1;
    }

    // 822 obf: g.fuh._hm
    static getClientFileID(arg0: number, arg1: number): number {
        return arg0 & ((1 << arg1) - 1);
    }
}
