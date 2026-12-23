// 858 f.dwf, g.fuh, bootstrap.vy (module 131)
import { Priority } from '../../../constants/Priority';

export const Js5ConfigGroup = {
    FLUTYPE: {
        groupId: 1,
        priority: Priority.HIGH
    },
    HUNTTYPE: {
        groupId: 2,
        priority: Priority.HIGH
    },
    IDKTYPE: {
        groupId: 3,
        priority: Priority.HIGH
    },
    FLOTYPE: {
        groupId: 4,
        priority: Priority.HIGH
    },
    INVTYPE: {
        groupId: 5,
        priority: Priority.HIGH
    },
    LOCTYPE: {
        groupId: 6,
        fileBits: 8,
        priority: Priority.HIGH
    },
    MESANIMTYPE: {
        groupId: 7,
        priority: Priority.HIGH
    },
    ENUMTYPE: {
        groupId: 8,
        fileBits: 8,
        priority: Priority.HIGHEST
    },
    NPCTYPE: {
        groupId: 9,
        fileBits: 7,
        priority: Priority.HIGH
    },
    OBJTYPE: {
        groupId: 10,
        fileBits: 8,
        priority: Priority.HIGHEST
    },
    PARAMTYPE: {
        groupId: 11,
        priority: Priority.HIGHEST
    },
    SEQTYPE: {
        groupId: 12,
        fileBits: 7,
        priority: Priority.HIGH
    },
    SPOTTYPE: {
        groupId: 13,
        fileBits: 8,
        priority: Priority.HIGH
    },
    CATEGORY: {
        groupId: 17,
        priority: Priority.HIGHEST
    },
    AREATYPE: {
        groupId: 18,
        priority: Priority.HIGH
    },
    STRUCTTYPE: {
        groupId: 26,
        fileBits: 5,
        priority: Priority.HIGHEST
    },
    CHATPHRASETYPE: {
        groupId: 27,
        priority: Priority.HIGHEST
    },
    CHATCATTYPE: {
        groupId: 28,
        priority: Priority.HIGHEST
    },
    SKYBOXTYPE: {
        groupId: 29,
        priority: Priority.HIGH
    },
    SKYDECORTYPE: {
        groupId: 30,
        priority: Priority.HIGH
    },
    LIGHTTYPE: {
        groupId: 31,
        priority: Priority.HIGH
    },
    BASTYPE: {
        groupId: 32,
        priority: Priority.HIGHEST
    },
    CURSORTYPE: {
        groupId: 33,
        priority: Priority.HIGHEST
    },
    MSITYPE: {
        groupId: 34,
        priority: Priority.HIGH
    },
    QUESTTYPE: {
        groupId: 35,
        priority: Priority.HIGHEST
    },
    MELTYPE: {
        groupId: 36,
        priority: Priority.HIGH
    },
    DBTABLETYPE: {
        groupId: 40,
        priority: Priority.HIGH
    },
    DBROWTYPE: {
        groupId: 41,
        priority: Priority.HIGH
    },
    CONTROLLERTYPE: {
        groupId: 42,
        priority: Priority.HIGH
    },
    HITMARKTYPE: {
        groupId: 46,
        priority: Priority.HIGH
    },
    VARCLANTYPE: {
        groupId: 47,
        priority: Priority.HIGHEST
    },
    ITEMCODETYPE: {
        groupId: 48,
        priority: Priority.HIGH
    },
    CATEGORYTYPE: {
        groupId: 49,
        priority: Priority.HIGH
    },
    INPUTTYPE: {
        groupId: 52,
        priority: Priority.HIGH
    },
    member1239: {
        groupId: 54,
        priority: Priority.HIGH
    },
    member1240: {
        groupId: 55,
        priority: Priority.HIGH
    },
    member1241: {
        groupId: 56,
        priority: Priority.HIGH
    },
    member1242: {
        groupId: 57,
        priority: Priority.HIGH
    },
    member1243: {
        groupId: 58,
        priority: Priority.HIGH
    },
    member1244: {
        groupId: 59,
        priority: Priority.HIGH
    },
    VAR_PLAYER: {
        groupId: 60,
        priority: Priority.HIGHEST
    },
    VAR_NPC: {
        groupId: 61,
        priority: Priority.HIGH
    },
    VAR_CLIENT: {
        groupId: 62,
        priority: Priority.HIGHEST
    },
    VAR_WORLD: {
        groupId: 63,
        priority: Priority.HIGH
    },
    VAR_REGION: {
        groupId: 64,
        priority: Priority.HIGH
    },
    VAR_OBJECT: {
        groupId: 65,
        priority: Priority.HIGH
    },
    VAR_CLAN: {
        groupId: 66,
        priority: Priority.HIGHEST
    },
    VAR_CLAN_SETTING: {
        groupId: 67,
        priority: Priority.HIGHEST
    },
    VAR_CONTROLLER: {
        groupId: 68,
        priority: Priority.HIGH
    },
    VAR_BIT: {
        groupId: 69,
        priority: Priority.HIGHEST
    },
    GAMELOGEVENT: {
        groupId: 70,
        priority: Priority.HIGH
    },
    HEADBARTYPE: {
        groupId: 72,
        priority: Priority.HIGH
    },
    VAR_GLOBAL: {
        groupId: 75,
        priority: Priority.HIGH
    },
    WATERTYPE: {
        groupId: 76,
        priority: Priority.HIGH
    },
    SEQGROUPTYPE: {
        groupId: 77,
        priority: Priority.HIGH
    },
    VAR_PLAYER_GROUP: {
        groupId: 80,
        priority: Priority.HIGHEST
    },
    MAX_GROUP_ID: 80,
    getGroupSize(fileBits: number): number {
        return 1 << fileBits;
    },
    getClientGroupID(id: number, fileBits: number): number {
        return id >>> fileBits;
    },
    getClientFileID(id: number, fileBits: number): number {
        return id & ((1 << fileBits) - 1);
    }
} as const;
