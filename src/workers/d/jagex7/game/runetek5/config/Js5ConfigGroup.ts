import { Priority } from '../../../constants/Priority';

// 831 obf: d.dwf
export class Js5ConfigGroup {
    private constructor() {}

    // 831 obf: d.dwf._cv
    static readonly FLUTYPE = {
        groupId: 1,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._cz
    static readonly HUNTTYPE = {
        groupId: 2,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._de
    static readonly IDKTYPE = {
        groupId: 3,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._df
    static readonly FLOTYPE = {
        groupId: 4,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._dg
    static readonly INVTYPE = {
        groupId: 5,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._di
    static readonly LOCTYPE = {
        groupId: 6,
        fileBits: 8,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._dl
    static readonly MESANIMTYPE = {
        groupId: 7,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._dm
    static readonly ENUMTYPE = {
        groupId: 8,
        fileBits: 8,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._dn
    static readonly NPCTYPE = {
        groupId: 9,
        fileBits: 7,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._dr
    static readonly OBJTYPE = {
        groupId: 10,
        fileBits: 8,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._dv
    static readonly PARAMTYPE = {
        groupId: 11,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._dw
    static readonly SEQTYPE = {
        groupId: 12,
        fileBits: 7,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._dz
    static readonly SPOTTYPE = {
        groupId: 13,
        fileBits: 8,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._ea
    static readonly CATEGORY = {
        groupId: 17,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._ec
    static readonly AREATYPE = {
        groupId: 18,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._ed
    static readonly STRUCTTYPE = {
        groupId: 26,
        fileBits: 5,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._eh
    static readonly CHATPHRASETYPE = {
        groupId: 27,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._ej
    static readonly CHATCATTYPE = {
        groupId: 28,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._ek
    static readonly SKYBOXTYPE = {
        groupId: 29,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._eo
    static readonly SKYDECORTYPE = {
        groupId: 30,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._ep
    static readonly LIGHTTYPE = {
        groupId: 31,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._er
    static readonly BASTYPE = {
        groupId: 32,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._et
    static readonly CURSORTYPE = {
        groupId: 33,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._eu
    static readonly MSITYPE = {
        groupId: 34,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._ew
    static readonly QUESTTYPE = {
        groupId: 35,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._ey
    static readonly MELTYPE = {
        groupId: 36,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._ez
    static readonly DBTABLETYPE = {
        groupId: 40,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._fb
    static readonly DBROWTYPE = {
        groupId: 41,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._fe
    static readonly CONTROLLERTYPE = {
        groupId: 42,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._fg
    static readonly HITMARKTYPE = {
        groupId: 46,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._fi
    static readonly VARCLANTYPE = {
        groupId: 47,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._fk
    static readonly ITEMCODETYPE = {
        groupId: 48,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._fm
    static readonly CATEGORYTYPE = {
        groupId: 49,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._fo
    static readonly INPUTTYPE = {
        groupId: 52,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._fq
    static readonly field_7594 = {
        groupId: 54,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._ft
    static readonly field_7595 = {
        groupId: 55,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._fu
    static readonly field_7596 = {
        groupId: 56,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._fw
    static readonly field_7597 = {
        groupId: 57,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._ga
    static readonly field_7598 = {
        groupId: 58,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._gb
    static readonly field_7599 = {
        groupId: 59,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._gd
    static readonly VAR_PLAYER = {
        groupId: 60,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._gf
    static readonly VAR_NPC = {
        groupId: 61,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._gh
    static readonly VAR_CLIENT = {
        groupId: 62,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._gj
    static readonly VAR_WORLD = {
        groupId: 63,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._gm
    static readonly VAR_REGION = {
        groupId: 64,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._go
    static readonly VAR_OBJECT = {
        groupId: 65,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._gp
    static readonly VAR_CLAN = {
        groupId: 66,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._gr
    static readonly VAR_CLAN_SETTING = {
        groupId: 67,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._gu
    static readonly VAR_CONTROLLER = {
        groupId: 68,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._gv
    static readonly VAR_BIT = {
        groupId: 69,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._gx
    static readonly GAMELOGEVENT = {
        groupId: 70,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._gz
    static readonly HEADBARTYPE = {
        groupId: 72,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._hb
    static readonly VAR_GLOBAL = {
        groupId: 75,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._hd
    static readonly WATERTYPE = {
        groupId: 76,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._internal_he
    static readonly SEQGROUPTYPE = {
        groupId: 77,
        priority: Priority.HIGH
    };

    // 831 obf: d.dwf._hg
    static readonly VAR_PLAYER_GROUP = {
        groupId: 80,
        priority: Priority.HIGHEST
    };

    // 831 obf: d.dwf._hj
    static readonly field_7600 = 80;

    // 831 obf: d.dwf._hk
    static getGroupSize(arg0: number): number {
        return 1 << arg0;
    }

    // 831 obf: d.dwf._hl
    static getClientGroupID(arg0: number, arg1: number): number {
        return arg0 >>> arg1;
    }

    // 831 obf: d.dwf._hm
    static getClientFileID(arg0: number, arg1: number): number {
        return arg0 & ((1 << arg1) - 1);
    }
}
