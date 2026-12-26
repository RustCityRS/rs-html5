import type { Packet } from '../../../../bytepacking/Packet';
import { MoveSpeed } from '../../movement/MoveSpeed';

// 858 mapped synthetic binding
const records = {
    // 858 obf: bootstrap.bih._ffj
    CAMERA_UPDATE: {
        protID: 1,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._ffk
    CAM2_ENABLE: {
        protID: 70,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._ffm
    PLAYER_INFO: {
        protID: 89,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._ffn
    MESSAGE_GAME: {
        protID: 2,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._ffo
    UPDATE_FRIENDLIST: {
        protID: 180,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._ffp
    UPDATE_STAT: {
        protID: 48,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._ffq
    UPDATE_INV_PARTIAL: {
        protID: 5,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._ffs
    UPDATE_INV_FULL: {
        protID: 153,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._ffu
    NPC_INFO: {
        protID: 11,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._ffv
    VARP_SMALL: {
        protID: 157,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._ffw
    VARP_LARGE: {
        protID: 105,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._ffy
    VARCLAN: {
        protID: 37,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fga
    VARCLAN_ENABLE: {
        protID: 68,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fgb
    VARCLAN_DISABLE: {
        protID: 171,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fgc
    MIDI_SONG: {
        protID: 117,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fgd
    MIDI_SONG_LOCATION: {
        protID: 123,
        protSize: 11
    },
    // 858 obf: bootstrap.bih._fge
    MIDI_JINGLE: {
        protID: 39,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fgg
    UPDATE_IGNORELIST: {
        protID: 31,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fgi
    MESSAGE_PRIVATE: {
        protID: 118,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fgk
    CHAT_FILTER_SETTINGS: {
        protID: 17,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fgm
    CHAT_FILTER_SETTINGS_PRIVATECHAT: {
        protID: 42,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fgn
    RESET_ANIMS: {
        protID: 129,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fgp
    UPDATE_RUNENERGY: {
        protID: 13,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fgq
    UPDATE_RUNWEIGHT: {
        protID: 190,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fgs
    SYNTH_SOUND: {
        protID: 149,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fgt
    VORBIS_SOUND: {
        protID: 111,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fgu
    VORBIS_SPEECH_SOUND: {
        protID: 69,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fgv
    VORBIS_SPEECH_STOP: {
        protID: 78,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fgx
    SET_MAP_FLAG: {
        protID: 10,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fgz
    HINT_ARROW: {
        protID: 130,
        protSize: 14
    },
    // 858 obf: bootstrap.bih._fhb
    HINT_TRAIL: {
        protID: 22,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fhc
    SET_PLAYER_OP: {
        protID: 104,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fhd
    FRIENDLIST_LOADED: {
        protID: 14,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fhf
    MINIMAP_TOGGLE: {
        protID: 124,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fhg
    RESET_CLIENT_VARCACHE: {
        protID: 7,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fhi
    MESSAGE_PRIVATE_ECHO: {
        protID: 20,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fhk
    UPDATE_INV_STOP_TRANSMIT: {
        protID: 133,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fhm
    MESSAGE_FRIENDCHANNEL: {
        protID: 175,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fho
    MESSAGE_CLANCHANNEL: {
        protID: 120,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fhp
    MESSAGE_CLANCHANNEL_SYSTEM: {
        protID: 179,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fhr
    UPDATE_FRIENDCHAT_CHANNEL_FULL: {
        protID: 121,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fht
    UPDATE_FRIENDCHAT_CHANNEL_SINGLEUSER: {
        protID: 24,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fhv
    CLANSETTINGS_FULL: {
        protID: 83,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fhw
    CLANSETTINGS_DELTA: {
        protID: 0,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fhy
    CLANCHANNEL_FULL: {
        protID: 162,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fia
    CLANCHANNEL_DELTA: {
        protID: 44,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fic
    TRIGGER_ONDIALOGABORT: {
        protID: 113,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fie
    CAM_MOVETO: {
        protID: 25,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fif
    CAM_LOOKAT: {
        protID: 80,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fih
    CAM_SHAKE: {
        protID: 145,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fii
    CAM_RESET: {
        protID: 99,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fij
    CAM_FORCEANGLE: {
        protID: 182,
        protSize: 4
    },
    // 858 obf: bootstrap.bih._fik
    CAM_REMOVEROOF: {
        protID: 56,
        protSize: 4
    },
    // 858 obf: bootstrap.bih._fim
    MESSAGE_QUICKCHAT_PRIVATE_ECHO: {
        protID: 66,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fin
    MESSAGE_QUICKCHAT_PRIVATE: {
        protID: 26,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fio
    MESSAGE_QUICKCHAT_FRIENDCHAT: {
        protID: 16,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fip
    MESSAGE_QUICKCHAT_CLANCHANNEL: {
        protID: 3,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fiq
    UPDATE_STOCKMARKET_SLOT: {
        protID: 110,
        protSize: 21
    },
    // 858 obf: bootstrap.bih._fir
    UPDATE_UID192: {
        protID: 90,
        protSize: 28
    },
    // 858 obf: bootstrap.bih._fit
    UPDATE_SITESETTINGS: {
        protID: 159,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fiv
    URL_OPEN: {
        protID: 85,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fiw
    SET_MOVEACTION: {
        protID: 106,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fiy
    NPC_ANIM_SPECIFIC: {
        protID: 60,
        protSize: 3 + MoveSpeed.COUNT * 4
    },
    // 858 obf: bootstrap.bih._fiz
    LOC_ANIM_SPECIFIC: {
        protID: 6,
        protSize: 10
    },
    // 858 obf: bootstrap.bih._fja
    SPOTANIM_SPECIFIC: {
        protID: 19,
        protSize: 12
    },
    // 858 obf: bootstrap.bih._fjc
    PROJANIM_SPECIFIC: {
        protID: 150,
        protSize: 22
    },
    // 858 obf: bootstrap.bih._fjd
    CAM_SMOOTHRESET: {
        protID: 82,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fjf
    IF_SETTEXT: {
        protID: 34,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fjh
    IF_SETTEXTANTIMACRO: {
        protID: 101,
        protSize: 5
    },
    // 858 obf: bootstrap.bih._fjj
    IF_SETPLAYERMODEL_OTHER: {
        protID: 47,
        protSize: 10
    },
    // 858 obf: bootstrap.bih._fjk
    IF_SETPLAYERMODEL_SELF: {
        protID: 116,
        protSize: 4
    },
    // 858 obf: bootstrap.bih._fjm
    IF_SETMODEL: {
        protID: 187,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fjn
    IF_SETANIM: {
        protID: 30,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fjp
    IF_SETNPCHEAD: {
        protID: 73,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fjq
    IF_SETPLAYERHEAD: {
        protID: 181,
        protSize: 4
    },
    // 858 obf: bootstrap.bih._fjs
    IF_SETPLAYERHEAD_OTHER: {
        protID: 63,
        protSize: 10
    },
    // 858 obf: bootstrap.bih._fjt
    IF_SETCOLOUR: {
        protID: 154,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fjv
    IF_SETHIDE: {
        protID: 52,
        protSize: 5
    },
    // 858 obf: bootstrap.bih._fjx
    IF_SETOBJECT: {
        protID: 23,
        protSize: 10
    },
    // 858 obf: bootstrap.bih._fjy
    IF_SETPOSITION: {
        protID: 138,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fjz
    IF_SETSCROLLPOS: {
        protID: 8,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fka
    IF_SETANGLE: {
        protID: 112,
        protSize: 10
    },
    // 858 obf: bootstrap.bih._fkc
    IF_SETPLAYERHEAD_IGNOREWORN: {
        protID: 98,
        protSize: 10
    },
    // 858 obf: bootstrap.bih._fkd
    IF_SETTARGETPARAM: {
        protID: 4,
        protSize: 10
    },
    // 858 obf: bootstrap.bih._fke
    IF_SETEVENTS: {
        protID: 100,
        protSize: 12
    },
    // 858 obf: bootstrap.bih._fkf
    RUNCLIENTSCRIPT: {
        protID: 33,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fkh
    IF_OPENTOP: {
        protID: 141,
        protSize: 19
    },
    // 858 obf: bootstrap.bih._fki
    IF_OPENSUB: {
        protID: 49,
        protSize: 23
    },
    // 858 obf: bootstrap.bih._fkj
    IF_OPENSUB_ACTIVE_PLAYER: {
        protID: 28,
        protSize: 25
    },
    // 858 obf: bootstrap.bih._fkk
    IF_OPENSUB_ACTIVE_NPC: {
        protID: 32,
        protSize: 25
    },
    // 858 obf: bootstrap.bih._fkl
    IF_OPENSUB_ACTIVE_LOC: {
        protID: 95,
        protSize: 32
    },
    // 858 obf: bootstrap.bih._fkm
    IF_OPENSUB_ACTIVE_OBJ: {
        protID: 81,
        protSize: 29
    },
    // 858 obf: bootstrap.bih._fko
    IF_CLOSESUB: {
        protID: 125,
        protSize: 4
    },
    // 858 obf: bootstrap.bih._fkp
    IF_MOVESUB: {
        protID: 75,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fkr
    DEBUG_SERVER_TRIGGERS: {
        protID: 115,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fks
    IF_SETGRAPHIC: {
        protID: 87,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fku
    IF_SET_HTTP_IMAGE: {
        protID: 102,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fkw
    IF_SETTEXTFONT: {
        protID: 161,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fky
    UPDATE_ZONE_PARTIAL_FOLLOWS: {
        protID: 114,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fkz
    UPDATE_ZONE_FULL_FOLLOWS: {
        protID: 65,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fla
    UPDATE_ZONE_PARTIAL_ENCLOSED: {
        protID: 119,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._flb
    LOC_ADD_CHANGE: {
        protID: 86,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fld
    LOC_DEL: {
        protID: 148,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fle
    LOC_CUSTOMISE: {
        protID: 188,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fli
    LOC_ANIM: {
        protID: 109,
        protSize: 7
    },
    // 858 obf: bootstrap.bih._flk
    OBJ_ADD: {
        protID: 167,
        protSize: 5
    },
    // 858 obf: bootstrap.bih._flm
    OBJ_DEL: {
        protID: 64,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._flo
    MAP_PROJANIM: {
        protID: 76,
        protSize: 18
    },
    // 858 obf: bootstrap.bih._flq
    MAP_ANIM: {
        protID: 71,
        protSize: 10
    },
    // 858 obf: bootstrap.bih._flr
    OBJ_REVEAL: {
        protID: 152,
        protSize: 7
    },
    // 858 obf: bootstrap.bih._fls
    OBJ_COUNT: {
        protID: 55,
        protSize: 7
    },
    // 858 obf: bootstrap.bih._flu
    SOUND_AREA: {
        protID: 127,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._flv
    MAP_PROJANIM_HALFSQ: {
        protID: 131,
        protSize: 21
    },
    // 858 obf: bootstrap.bih._flx
    LOC_PREFETCH: {
        protID: 142,
        protSize: 5
    },
    // 858 obf: bootstrap.bih._fly
    TEXT_COORD: {
        protID: 156,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fma
    VARBIT_SMALL: {
        protID: 184,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fmb
    VARBIT_LARGE: {
        protID: 135,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fmd
    CLIENT_SETVARC_SMALL: {
        protID: 108,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fmf
    CLIENT_SETVARC_LARGE: {
        protID: 38,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fmg
    CLIENT_SETVARCBIT_SMALL: {
        protID: 54,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fmh
    CLIENT_SETVARCBIT_LARGE: {
        protID: 122,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fmi
    CLIENT_SETVARCSTR_SMALL: {
        protID: 147,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fmk
    CLIENT_SETVARCSTR_LARGE: {
        protID: 57,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fmm
    SETDRAWORDER: {
        protID: 128,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fmn
    REFLECTION_CHECKER: {
        protID: 53,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fmo
    LAST_LOGIN_INFO: {
        protID: 51,
        protSize: 4
    },
    // 858 obf: bootstrap.bih._fmq
    UPDATE_REBOOT_TIMER: {
        protID: 79,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fmr
    LOGOUT: {
        protID: 103,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fms
    LOGOUT_FULL: {
        protID: 88,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fmt
    REBUILD_REGION: {
        protID: 139,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fmv
    REBUILD_NORMAL: {
        protID: 36,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fmw
    UPDATE_DOB: {
        protID: 132,
        protSize: 4
    },
    // 858 obf: bootstrap.bih._fmx
    MESSAGE_PUBLIC: {
        protID: 18,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fmz
    SHOW_FACE_HERE: {
        protID: 45,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fna
    SONG_PRELOAD: {
        protID: 186,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fnc
    CUTSCENE: {
        protID: 72,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fne
    LOGOUT_TRANSFER: {
        protID: 61,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fng
    IF_SETRECOL: {
        protID: 137,
        protSize: 9
    },
    // 858 obf: bootstrap.bih._fnh
    IF_SETRETEX: {
        protID: 94,
        protSize: 9
    },
    // 858 obf: bootstrap.bih._fni
    IF_SETCLICKMASK: {
        protID: 158,
        protSize: 5
    },
    // 858 obf: bootstrap.bih._fnk
    REDUCE_ATTACK_PRIORITY: {
        protID: 59,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fnm
    SOCIAL_NETWORK_LOGOUT: {
        protID: 15,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fnn
    SEND_PING: {
        protID: 144,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fnp
    SET_TARGET: {
        protID: 176,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fnr
    EXECUTE_CLIENT_CHEAT: {
        protID: 58,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fns
    DO_CHEAT: {
        protID: 189,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fnu
    JS5_RELOAD: {
        protID: 146,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fnw
    STORE_SERVERPERM_VARCS_ACK: {
        protID: 40,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fob
    CHANGE_LOBBY: {
        protID: 93,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fod
    WORLDLIST_FETCH_REPLY: {
        protID: 27,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._foe
    NO_TIMEOUT: {
        protID: 97,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fog
    JCOINS_UPDATE: {
        protID: 164,
        protSize: 4
    },
    // 858 obf: bootstrap.bih._foh
    LOYALTY_UPDATE: {
        protID: 96,
        protSize: 4
    },
    // 858 obf: bootstrap.bih._foj
    LOBBY_APPEARANCE: {
        protID: 136,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fol
    CREATE_ACCOUNT_REPLY: {
        protID: 151,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fon
    CREATE_CHECK_EMAIL_REPLY: {
        protID: 107,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fop
    MIDI_SONG_STOP: {
        protID: 41,
        protSize: 0
    },
    // 858 obf: bootstrap.bih._fos
    VORBIS_SOUND_GROUP: {
        protID: 84,
        protSize: 10
    },
    // 858 obf: bootstrap.bih._fot
    VORBIS_SOUND_GROUP_START: {
        protID: 74,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fou
    VORBIS_SOUND_GROUP_STOP: {
        protID: 134,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fov
    SOUND_MIXBUSS_ADD: {
        protID: 160,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fow
    SOUND_MIXBUSS_SETLEVEL: {
        protID: 35,
        protSize: 4
    },
    // 858 obf: bootstrap.bih._fox
    CREATE_CHECK_NAME_REPLY: {
        protID: 126,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._foz
    CREATE_SUGGEST_NAME_ERROR: {
        protID: 163,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fpa
    CREATE_SUGGEST_NAME_REPLY: {
        protID: 173,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fpc
    VORBIS_PRELOAD_SOUNDS: {
        protID: 170,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fpd
    VORBIS_PRELOAD_SOUND_GROUP: {
        protID: 166,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fpf
    NPC_HEADICON_SPECIFIC: {
        protID: 143,
        protSize: 9
    },
    // 858 obf: bootstrap.bih._fpg
    ENVIRONMENT_OVERRIDE: {
        protID: 92,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fpi
    SERVER_REPLY: {
        protID: 174,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fpj
    POINTLIGHT_COLOUR: {
        protID: 165,
        protSize: 8
    },
    // 858 obf: bootstrap.bih._fpl
    PLAYER_GROUP_DELTA: {
        protID: 172,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fpm
    PLAYER_GROUP_FULL: {
        protID: 91,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fpo
    MESSAGE_PLAYER_GROUP: {
        protID: 140,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fpp
    MESSAGE_QUICKCHAT_PLAYER_GROUP: {
        protID: 46,
        protSize: -1
    },
    // 858 obf: bootstrap.bih._fpq
    PLAYER_GROUP_VARPS: {
        protID: 77,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fpu
    PLAYER_SNAPSHOT: {
        protID: 62,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fpv
    CLEAR_PLAYER_SNAPSHOT: {
        protID: 177,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fpw
    IF_SETPLAYERMODEL_SNAPSHOT: {
        protID: 67,
        protSize: 5
    },
    // 858 obf: bootstrap.bih._fpy
    TELEMETRY_GRID_FULL: {
        protID: 168,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fqa
    TELEMETRY_GRID_VALUES_DELTA: {
        protID: 191,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fqc
    TELEMETRY_GRID_ADD_GROUP: {
        protID: 9,
        protSize: 5
    },
    // 858 obf: bootstrap.bih._fqd
    TELEMETRY_GRID_REMOVE_GROUP: {
        protID: 29,
        protSize: 1
    },
    // 858 obf: bootstrap.bih._fqe
    TELEMETRY_GRID_ADD_ROW: {
        protID: 183,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fqf
    TELEMETRY_GRID_REMOVE_ROW: {
        protID: 50,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fqg
    TELEMETRY_GRID_SET_ROW_PINNED: {
        protID: 185,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fqh
    TELEMETRY_GRID_MOVE_ROW: {
        protID: 155,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fqi
    TELEMETRY_GRID_ADD_COLUMN: {
        protID: 178,
        protSize: 6
    },
    // 858 obf: bootstrap.bih._fqk
    TELEMETRY_GRID_REMOVE_COLUMN: {
        protID: 12,
        protSize: 2
    },
    // 858 obf: bootstrap.bih._fqm
    TELEMETRY_GRID_MOVE_COLUMN: {
        protID: 21,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fqn
    TELEMETRY_CLEAR_GRID_VALUE: {
        protID: 43,
        protSize: 3
    },
    // 858 obf: bootstrap.bih._fqo
    CONSOLE_FEEDBACK: {
        protID: 169,
        protSize: -2
    },
    // 858 obf: bootstrap.bih._fqp
    SERVER_TICK_END: {
        protID: 192,
        protSize: 0
    }
};
// 858 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { handler?: (arg0: Packet, arg1: number) => unknown };
// 858 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 858 mapped synthetic binding
const byId = new Array<Entry | undefined>(255);
// 858 mapped synthetic binding
const namesById = new Array<string | undefined>(255);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.protID] = entry;
    namesById[entry.protID] = key;
}

// 858 obf: bootstrap.bih.b
// 858 obf: bootstrap.bih
export const ServerProt = records as Record<keyof typeof records, Entry> & {
    byId: (Entry | undefined)[];
    namesById: (string | undefined)[];
};
// 858 obf: bootstrap.bih._sb
ServerProt.byId = byId;
// 858 obf: bootstrap.bih._dya
ServerProt.namesById = namesById;
