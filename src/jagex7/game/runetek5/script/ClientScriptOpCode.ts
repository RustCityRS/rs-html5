// 789 obf: bootstrap.ww
export interface ClientScriptOpCode {
    // 789 obf: bootstrap.ww._qew
    readonly opcode: number;
    // 789 obf: bootstrap.ww._qex
    readonly largeOperand: boolean;

    // 789 obf: bootstrap._bbn
    execute?(state: ClientScriptState): boolean | void;

    // 789 obf: bootstrap._ijg
    method_1944?(index: number, intOperands: Int32Array): void;
}

// 789 mapped synthetic binding
const commands = {
    // 789 obf: bootstrap.ww._vz
    _push_constant_int: { opcode: 26, largeOperand: true },
    // 789 obf: bootstrap.ww._qey
    _push_var: { opcode: 1054, largeOperand: true },
    // 789 obf: bootstrap.ww._qfa
    _pop_var: { opcode: 892, largeOperand: true },
    // 789 obf: bootstrap.ww._qfb
    _push_varbit: { opcode: 923, largeOperand: true },
    // 789 obf: bootstrap.ww._qfd
    _pop_varbit: { opcode: 819, largeOperand: true },
    // 789 obf: bootstrap.ww._qfe
    _push_constant_string: { opcode: 188, largeOperand: true },
    // 789 obf: bootstrap.ww._qfg
    _branch: { opcode: 430, largeOperand: true },
    // 789 obf: bootstrap.ww._qfh
    _branch_not: { opcode: 338, largeOperand: true },
    // 789 obf: bootstrap.ww._qfi
    _branch_equals: { opcode: 713, largeOperand: true },
    // 789 obf: bootstrap.ww._qfk
    _branch_less_than: { opcode: 599, largeOperand: true },
    // 789 obf: bootstrap.ww._qfm
    _branch_greater_than: { opcode: 454, largeOperand: true },
    // 789 obf: bootstrap.ww._qfn
    _branch_less_than_or_equals: { opcode: 853, largeOperand: true },
    // 789 obf: bootstrap.ww._qfp
    _branch_greater_than_or_equals: { opcode: 31, largeOperand: true },
    // 789 obf: bootstrap.ww._qfr
    _push_int_local: { opcode: 172, largeOperand: true },
    // 789 obf: bootstrap.ww._qfs
    _pop_int_local: { opcode: 962, largeOperand: true },
    // 789 obf: bootstrap.ww._qfu
    _push_string_local: { opcode: 592, largeOperand: true },
    // 789 obf: bootstrap.ww._qfv
    _pop_string_local: { opcode: 768, largeOperand: true },
    // 789 obf: bootstrap.ww._qfw
    _join_string: { opcode: 1019, largeOperand: true },
    // 789 obf: bootstrap.ww._qfx
    _pop_int_discard: { opcode: 1090, largeOperand: false },
    // 789 obf: bootstrap.ww._qfy
    _pop_string_discard: { opcode: 947, largeOperand: false },
    // 789 obf: bootstrap.ww._qga
    _gosub_with_params: { opcode: 221, largeOperand: true },
    // 789 obf: bootstrap.ww._qgb
    field_2016: { opcode: 728, largeOperand: true },
    // 789 obf: bootstrap.ww._qgc
    _push_array_int: { opcode: 755, largeOperand: true },
    // 789 obf: bootstrap.ww._qge
    _pop_array_int: { opcode: 726, largeOperand: true },
    // 789 obf: bootstrap.ww._qgg
    _switch: { opcode: 1109, largeOperand: true },
    // 789 obf: bootstrap.ww._wb
    _push_long_constant: { opcode: 171, largeOperand: true },
    // 789 obf: bootstrap.ww._qgi
    _pop_long_discard: { opcode: 553, largeOperand: true },
    // 789 obf: bootstrap.ww._qgk
    _push_long_local: { opcode: 253, largeOperand: true },
    // 789 obf: bootstrap.ww._qgm
    _pop_long_local: { opcode: 1082, largeOperand: true },
    // 789 obf: bootstrap.ww._qgo
    _long_branch_not: { opcode: 426, largeOperand: true },
    // 789 obf: bootstrap.ww._qgq
    _long_branch_equals: { opcode: 852, largeOperand: true },
    // 789 obf: bootstrap.ww._qgs
    _long_branch_less_than: { opcode: 1029, largeOperand: true },
    // 789 obf: bootstrap.ww._qgu
    _long_branch_greater_than: { opcode: 489, largeOperand: true },
    // 789 obf: bootstrap.ww._qgw
    _long_branch_less_than_or_equals: { opcode: 896, largeOperand: true },
    // 789 obf: bootstrap.ww._qgy
    _long_branch_greater_than_or_equals: { opcode: 287, largeOperand: true },
    // 789 obf: bootstrap.ww._qha
    _branch_if_true: { opcode: 71, largeOperand: true },
    // 789 obf: bootstrap.ww._qhb
    _branch_if_false: { opcode: 818, largeOperand: true },
    // 789 obf: bootstrap.ww._qhc
    _cc_create: { opcode: 257, largeOperand: false },
    // 789 obf: bootstrap.ww._qhe
    _cc_delete: { opcode: 840, largeOperand: false },
    // 789 obf: bootstrap.ww._qhf
    _cc_deleteall: { opcode: 883, largeOperand: false },
    // 789 obf: bootstrap.ww._qhg
    field_2017: { opcode: 784, largeOperand: false },
    // 789 obf: bootstrap.ww._qhh
    _if_sendtofront: { opcode: 494, largeOperand: false },
    // 789 obf: bootstrap.ww._qhi
    _if_sendtoback: { opcode: 357, largeOperand: false },
    // 789 obf: bootstrap.ww._qhj
    _cc_sendtofront: { opcode: 797, largeOperand: false },
    // 789 obf: bootstrap.ww._qhk
    _cc_sendtoback: { opcode: 69, largeOperand: false },
    // 789 obf: bootstrap.ww._qhl
    _if_resume_pausebutton: { opcode: 55, largeOperand: false },
    // 789 obf: bootstrap.ww._qhm
    _cc_resume_pausebutton: { opcode: 908, largeOperand: false },
    // 789 obf: bootstrap.ww._qho
    field_2018: { opcode: 249, largeOperand: false },
    // 789 obf: bootstrap.ww._qhp
    field_2019: { opcode: 423, largeOperand: false },
    // 789 obf: bootstrap.ww._qhr
    field_2020: { opcode: 702, largeOperand: false },
    // 789 obf: bootstrap.ww._qht
    field_2021: { opcode: 137, largeOperand: false },
    // 789 obf: bootstrap.ww._qhv
    field_2022: { opcode: 961, largeOperand: false },
    // 789 obf: bootstrap.ww._qhw
    field_2023: { opcode: 591, largeOperand: false },
    // 789 obf: bootstrap.ww._qhx
    _cc_sethide: { opcode: 424, largeOperand: false },
    // 789 obf: bootstrap.ww._qhy
    field_2024: { opcode: 922, largeOperand: false },
    // 789 obf: bootstrap.ww._qia
    _cc_setnoclickthrough: { opcode: 733, largeOperand: false },
    // 789 obf: bootstrap.ww._qib
    _cc_setscrollpos: { opcode: 331, largeOperand: false },
    // 789 obf: bootstrap.ww._qic
    _cc_setcolour: { opcode: 41, largeOperand: false },
    // 789 obf: bootstrap.ww._qid
    _cc_setfill: { opcode: 158, largeOperand: false },
    // 789 obf: bootstrap.ww._qie
    _cc_settrans: { opcode: 811, largeOperand: false },
    // 789 obf: bootstrap.ww._qig
    _cc_setlinewid: { opcode: 1106, largeOperand: false },
    // 789 obf: bootstrap.ww._qih
    _cc_setgraphic: { opcode: 104, largeOperand: false },
    // 789 obf: bootstrap.ww._qij
    _cc_set2dangle: { opcode: 410, largeOperand: false },
    // 789 obf: bootstrap.ww._qik
    _cc_settiling: { opcode: 866, largeOperand: false },
    // 789 obf: bootstrap.ww._qil
    _cc_setmodel: { opcode: 284, largeOperand: false },
    // 789 obf: bootstrap.ww._qim
    _cc_setmodelangle: { opcode: 345, largeOperand: false },
    // 789 obf: bootstrap.ww._qio
    _cc_setmodelanim: { opcode: 681, largeOperand: false },
    // 789 obf: bootstrap.ww._qip
    _cc_setmodelorthog: { opcode: 1021, largeOperand: false },
    // 789 obf: bootstrap.ww._qiq
    _cc_setmodeltint: { opcode: 549, largeOperand: false },
    // 789 obf: bootstrap.ww._qir
    _cc_settext: { opcode: 665, largeOperand: false },
    // 789 obf: bootstrap.ww._qit
    _cc_settextfont: { opcode: 1009, largeOperand: false },
    // 789 obf: bootstrap.ww._qiu
    _cc_settextalign: { opcode: 60, largeOperand: false },
    // 789 obf: bootstrap.ww._qiw
    _cc_settextshadow: { opcode: 128, largeOperand: false },
    // 789 obf: bootstrap.ww._qix
    _cc_settextantimacro: { opcode: 1132, largeOperand: false },
    // 789 obf: bootstrap.ww._qiz
    _cc_setoutline: { opcode: 946, largeOperand: false },
    // 789 obf: bootstrap.ww._qjb
    _cc_setgraphicshadow: { opcode: 232, largeOperand: false },
    // 789 obf: bootstrap.ww._qjc
    _cc_setvflip: { opcode: 843, largeOperand: false },
    // 789 obf: bootstrap.ww._qjd
    _cc_sethflip: { opcode: 93, largeOperand: false },
    // 789 obf: bootstrap.ww._qjf
    _cc_setscrollsize: { opcode: 751, largeOperand: false },
    // 789 obf: bootstrap.ww._qjg
    _cc_setalpha: { opcode: 320, largeOperand: false },
    // 789 obf: bootstrap.ww._qjh
    _cc_setmodelzoom: { opcode: 53, largeOperand: false },
    // 789 obf: bootstrap.ww._qji
    _cc_setlinedirection: { opcode: 359, largeOperand: false },
    // 789 obf: bootstrap.ww._qjj
    _cc_setmodelorigin: { opcode: 66, largeOperand: false },
    // 789 obf: bootstrap.ww._qjk
    _cc_setmaxlines: { opcode: 1002, largeOperand: false },
    // 789 obf: bootstrap.ww._qjl
    _cc_setparam_int: { opcode: 77, largeOperand: false },
    // 789 obf: bootstrap.ww._qjm
    _cc_setparam_string: { opcode: 544, largeOperand: false },
    // 789 obf: bootstrap.ww._qjo
    field_2025: { opcode: 678, largeOperand: false },
    // 789 obf: bootstrap.ww._qjp
    field_2026: { opcode: 629, largeOperand: false },
    // 789 obf: bootstrap.ww._qjq
    _cc_setrecol: { opcode: 305, largeOperand: false },
    // 789 obf: bootstrap.ww._qjs
    _cc_setretex: { opcode: 971, largeOperand: false },
    // 789 obf: bootstrap.ww._qjt
    _cc_setfontmono: { opcode: 392, largeOperand: false },
    // 789 obf: bootstrap.ww._qju
    _cc_setparam: { opcode: 911, largeOperand: false },
    // 789 obf: bootstrap.ww._qjw
    _cc_setclickmask: { opcode: 49, largeOperand: false },
    // 789 obf: bootstrap.ww._qjx
    _cc_setobject: { opcode: 675, largeOperand: false },
    // 789 obf: bootstrap.ww._qjy
    _cc_setnpchead: { opcode: 988, largeOperand: false },
    // 789 obf: bootstrap.ww._qjz
    _cc_setplayerhead_self: { opcode: 1025, largeOperand: false },
    // 789 obf: bootstrap.ww._qka
    _cc_setnpcmodel: { opcode: 157, largeOperand: false },
    // 789 obf: bootstrap.ww._qkc
    _cc_setplayermodel: { opcode: 585, largeOperand: false },
    // 789 obf: bootstrap.ww._qke
    _cc_setobject_nonum: { opcode: 844, largeOperand: false },
    // 789 obf: bootstrap.ww._qkg
    field_2027: { opcode: 210, largeOperand: false },
    // 789 obf: bootstrap.ww._qki
    field_2028: { opcode: 228, largeOperand: false },
    // 789 obf: bootstrap.ww._qkk
    field_2029: { opcode: 932, largeOperand: false },
    // 789 obf: bootstrap.ww._qkm
    _cc_setobject_wearcol: { opcode: 1119, largeOperand: false },
    // 789 obf: bootstrap.ww._qko
    _cc_setobject_wearcol_nonum: { opcode: 636, largeOperand: false },
    // 789 obf: bootstrap.ww._qkp
    field_2030: { opcode: 417, largeOperand: false },
    // 789 obf: bootstrap.ww._qkr
    _cc_setplayermodel_self: { opcode: 235, largeOperand: false },
    // 789 obf: bootstrap.ww._qks
    _cc_setobject_alwaysnum: { opcode: 564, largeOperand: false },
    // 789 obf: bootstrap.ww._qkt
    _cc_setobject_wearcol_alwaysnum: { opcode: 328, largeOperand: false },
    // 789 obf: bootstrap.ww._qku
    _cc_setop: { opcode: 39, largeOperand: false },
    // 789 obf: bootstrap.ww._qkw
    _cc_setdraggable: { opcode: 562, largeOperand: false },
    // 789 obf: bootstrap.ww._qky
    _cc_setdragrenderbehaviour: { opcode: 315, largeOperand: false },
    // 789 obf: bootstrap.ww._qla
    _cc_setdragdeadzone: { opcode: 882, largeOperand: false },
    // 789 obf: bootstrap.ww._qlc
    _cc_setdragdeadtime: { opcode: 1073, largeOperand: false },
    // 789 obf: bootstrap.ww._qle
    _cc_setopbase: { opcode: 762, largeOperand: false },
    // 789 obf: bootstrap.ww._qlg
    _cc_settargetverb: { opcode: 767, largeOperand: false },
    // 789 obf: bootstrap.ww._qli
    _cc_clearops: { opcode: 938, largeOperand: false },
    // 789 obf: bootstrap.ww._qlk
    _cc_settargetcursors: { opcode: 1052, largeOperand: false },
    // 789 obf: bootstrap.ww._qll
    _cc_setopcursor: { opcode: 994, largeOperand: false },
    // 789 obf: bootstrap.ww._qlm
    _cc_setpausetext: { opcode: 113, largeOperand: false },
    // 789 obf: bootstrap.ww._qlo
    _cc_settargetopcursor: { opcode: 335, largeOperand: false },
    // 789 obf: bootstrap.ww._qlq
    field_2031: { opcode: 864, largeOperand: false },
    // 789 obf: bootstrap.ww._qlr
    _cc_setoptchar: { opcode: 972, largeOperand: false },
    // 789 obf: bootstrap.ww._qlt
    _cc_setopkey: { opcode: 120, largeOperand: false },
    // 789 obf: bootstrap.ww._qlv
    _cc_setoptkey: { opcode: 984, largeOperand: false },
    // 789 obf: bootstrap.ww._qlx
    field_2032: { opcode: 293, largeOperand: false },
    // 789 obf: bootstrap.ww._qlz
    field_2033: { opcode: 714, largeOperand: false },
    // 789 obf: bootstrap.ww._qma
    field_2034: { opcode: 244, largeOperand: false },
    // 789 obf: bootstrap.ww._qmb
    _cc_setoptkeyignoreheld: { opcode: 1126, largeOperand: false },
    // 789 obf: bootstrap.ww._qmc
    _cc_setmouseovercursor: { opcode: 407, largeOperand: false },
    // 789 obf: bootstrap.ww._qme
    _cc_setonclick: { opcode: 518, largeOperand: false },
    // 789 obf: bootstrap.ww._qmf
    _cc_setonhold: { opcode: 1059, largeOperand: false },
    // 789 obf: bootstrap.ww._qmg
    _cc_setonrelease: { opcode: 880, largeOperand: false },
    // 789 obf: bootstrap.ww._qmh
    _cc_setonmouseover: { opcode: 205, largeOperand: false },
    // 789 obf: bootstrap.ww._qmi
    _cc_setonmouseleave: { opcode: 419, largeOperand: false },
    // 789 obf: bootstrap.ww._qmj
    _cc_setondrag: { opcode: 699, largeOperand: false },
    // 789 obf: bootstrap.ww._qml
    _cc_setontargetleave: { opcode: 50, largeOperand: false },
    // 789 obf: bootstrap.ww._qmn
    _cc_setonvartransmit: { opcode: 408, largeOperand: false },
    // 789 obf: bootstrap.ww._qmo
    _cc_setontimer: { opcode: 662, largeOperand: false },
    // 789 obf: bootstrap.ww._qmp
    _cc_setonop: { opcode: 816, largeOperand: false },
    // 789 obf: bootstrap.ww._qmq
    _cc_setondragcomplete: { opcode: 381, largeOperand: false },
    // 789 obf: bootstrap.ww._qmr
    _cc_setonclickrepeat: { opcode: 1020, largeOperand: false },
    // 789 obf: bootstrap.ww._qmt
    _cc_setonmouserepeat: { opcode: 218, largeOperand: false },
    // 789 obf: bootstrap.ww._qmu
    _cc_setoninvtransmit: { opcode: 72, largeOperand: false },
    // 789 obf: bootstrap.ww._qmw
    _cc_setonstattransmit: { opcode: 594, largeOperand: false },
    // 789 obf: bootstrap.ww._qmy
    _cc_setontargetenter: { opcode: 82, largeOperand: false },
    // 789 obf: bootstrap.ww._qna
    _cc_setonscrollwheel: { opcode: 1049, largeOperand: false },
    // 789 obf: bootstrap.ww._qnc
    _cc_setonchattransmit: { opcode: 144, largeOperand: false },
    // 789 obf: bootstrap.ww._qnd
    field_2035: { opcode: 658, largeOperand: false },
    // 789 obf: bootstrap.ww._qne
    _cc_setonfriendtransmit: { opcode: 470, largeOperand: false },
    // 789 obf: bootstrap.ww._qng
    _cc_setonclantransmit: { opcode: 164, largeOperand: false },
    // 789 obf: bootstrap.ww._qnh
    _cc_setonmisctransmit: { opcode: 622, largeOperand: false },
    // 789 obf: bootstrap.ww._qnj
    _cc_setondialogabort: { opcode: 996, largeOperand: false },
    // 789 obf: bootstrap.ww._qnk
    _cc_setonsubchange: { opcode: 668, largeOperand: false },
    // 789 obf: bootstrap.ww._qnl
    _cc_setonstocktransmit: { opcode: 496, largeOperand: false },
    // 789 obf: bootstrap.ww._qnm
    _cc_setoncamfinished: { opcode: 153, largeOperand: false },
    // 789 obf: bootstrap.ww._qno
    _cc_setonresize: { opcode: 765, largeOperand: false },
    // 789 obf: bootstrap.ww._qnq
    _cc_setonvarctransmit: { opcode: 314, largeOperand: false },
    // 789 obf: bootstrap.ww._qns
    _cc_setonvarcstrtransmit: { opcode: 916, largeOperand: false },
    // 789 obf: bootstrap.ww._qnu
    _cc_setonopt: { opcode: 406, largeOperand: false },
    // 789 obf: bootstrap.ww._qnw
    field_2036: { opcode: 354, largeOperand: false },
    // 789 obf: bootstrap.ww._qnx
    field_2037: { opcode: 368, largeOperand: false },
    // 789 obf: bootstrap.ww._qnz
    field_2038: { opcode: 263, largeOperand: false },
    // 789 obf: bootstrap.ww._qob
    _cc_clearscripthooks: { opcode: 763, largeOperand: false },
    // 789 obf: bootstrap.ww._qod
    _cc_callonresize: { opcode: 173, largeOperand: false },
    // 789 obf: bootstrap.ww._qoe
    field_2039: { opcode: 1087, largeOperand: false },
    // 789 obf: bootstrap.ww._qog
    field_2040: { opcode: 250, largeOperand: false },
    // 789 obf: bootstrap.ww._qoi
    _if_sethide: { opcode: 353, largeOperand: false },
    // 789 obf: bootstrap.ww._qok
    field_2041: { opcode: 248, largeOperand: false },
    // 789 obf: bootstrap.ww._qol
    _if_setnoclickthrough: { opcode: 533, largeOperand: false },
    // 789 obf: bootstrap.ww._qom
    _if_setscrollpos: { opcode: 297, largeOperand: false },
    // 789 obf: bootstrap.ww._qoo
    _if_setcolour: { opcode: 524, largeOperand: false },
    // 789 obf: bootstrap.ww._qoq
    _if_setfill: { opcode: 876, largeOperand: false },
    // 789 obf: bootstrap.ww._qos
    _if_settrans: { opcode: 437, largeOperand: false },
    // 789 obf: bootstrap.ww._qou
    _if_setlinewid: { opcode: 630, largeOperand: false },
    // 789 obf: bootstrap.ww._qov
    _if_setgraphic: { opcode: 503, largeOperand: false },
    // 789 obf: bootstrap.ww._qow
    _if_set2dangle: { opcode: 986, largeOperand: false },
    // 789 obf: bootstrap.ww._qoy
    _if_settiling: { opcode: 871, largeOperand: false },
    // 789 obf: bootstrap.ww._qoz
    _if_setmodel: { opcode: 754, largeOperand: false },
    // 789 obf: bootstrap.ww._qpb
    _if_setmodelangle: { opcode: 966, largeOperand: false },
    // 789 obf: bootstrap.ww._qpd
    _if_setmodelanim: { opcode: 969, largeOperand: false },
    // 789 obf: bootstrap.ww._qpe
    _if_setmodelorthog: { opcode: 8, largeOperand: false },
    // 789 obf: bootstrap.ww._qpg
    _if_setmodeltint: { opcode: 1043, largeOperand: false },
    // 789 obf: bootstrap.ww._qpi
    _if_settext: { opcode: 196, largeOperand: false },
    // 789 obf: bootstrap.ww._qpj
    _if_settextfont: { opcode: 815, largeOperand: false },
    // 789 obf: bootstrap.ww._qpl
    _if_settextalign: { opcode: 402, largeOperand: false },
    // 789 obf: bootstrap.ww._qpm
    _if_settextshadow: { opcode: 812, largeOperand: false },
    // 789 obf: bootstrap.ww._qpo
    _if_settextantimacro: { opcode: 151, largeOperand: false },
    // 789 obf: bootstrap.ww._qpq
    _if_setoutline: { opcode: 459, largeOperand: false },
    // 789 obf: bootstrap.ww._qpr
    _if_setgraphicshadow: { opcode: 600, largeOperand: false },
    // 789 obf: bootstrap.ww._qps
    _if_setvflip: { opcode: 1070, largeOperand: false },
    // 789 obf: bootstrap.ww._qpu
    _if_sethflip: { opcode: 634, largeOperand: false },
    // 789 obf: bootstrap.ww._qpv
    _if_setscrollsize: { opcode: 385, largeOperand: false },
    // 789 obf: bootstrap.ww._qpw
    _if_setalpha: { opcode: 676, largeOperand: false },
    // 789 obf: bootstrap.ww._qpx
    _if_setmodelzoom: { opcode: 537, largeOperand: false },
    // 789 obf: bootstrap.ww._qpz
    _if_setlinedirection: { opcode: 631, largeOperand: false },
    // 789 obf: bootstrap.ww._qqb
    _if_setmodelorigin: { opcode: 531, largeOperand: false },
    // 789 obf: bootstrap.ww._qqc
    _if_setmaxlines: { opcode: 906, largeOperand: false },
    // 789 obf: bootstrap.ww._qqe
    _if_setparam_int: { opcode: 51, largeOperand: false },
    // 789 obf: bootstrap.ww._qqg
    _if_setparam_string: { opcode: 937, largeOperand: false },
    // 789 obf: bootstrap.ww._qqi
    field_2042: { opcode: 773, largeOperand: false },
    // 789 obf: bootstrap.ww._qqj
    field_2043: { opcode: 464, largeOperand: false },
    // 789 obf: bootstrap.ww._qqk
    _if_setrecol: { opcode: 30, largeOperand: false },
    // 789 obf: bootstrap.ww._qql
    _if_setretex: { opcode: 500, largeOperand: false },
    // 789 obf: bootstrap.ww._qqn
    _if_setfontmono: { opcode: 1076, largeOperand: false },
    // 789 obf: bootstrap.ww._qqo
    _if_setclickmask: { opcode: 822, largeOperand: false },
    // 789 obf: bootstrap.ww._qqq
    _if_setobject: { opcode: 387, largeOperand: false },
    // 789 obf: bootstrap.ww._qqs
    _if_setnpchead: { opcode: 523, largeOperand: false },
    // 789 obf: bootstrap.ww._qqu
    _if_setplayerhead_self: { opcode: 1053, largeOperand: false },
    // 789 obf: bootstrap.ww._qqv
    _if_setnpcmodel: { opcode: 879, largeOperand: false },
    // 789 obf: bootstrap.ww._qqx
    _if_setplayermodel: { opcode: 614, largeOperand: false },
    // 789 obf: bootstrap.ww._qqy
    _if_setobject_nonum: { opcode: 807, largeOperand: false },
    // 789 obf: bootstrap.ww._qqz
    field_2044: { opcode: 666, largeOperand: false },
    // 789 obf: bootstrap.ww._qrb
    field_2045: { opcode: 579, largeOperand: false },
    // 789 obf: bootstrap.ww._qrd
    field_2046: { opcode: 59, largeOperand: false },
    // 789 obf: bootstrap.ww._qrf
    _if_setobject_wearcol: { opcode: 941, largeOperand: false },
    // 789 obf: bootstrap.ww._qrg
    _if_setobject_wearcol_nonum: { opcode: 302, largeOperand: false },
    // 789 obf: bootstrap.ww._qri
    field_2047: { opcode: 299, largeOperand: false },
    // 789 obf: bootstrap.ww._qrj
    _if_setplayermodel_self: { opcode: 444, largeOperand: false },
    // 789 obf: bootstrap.ww._qrl
    _if_setobject_alwaysnum: { opcode: 458, largeOperand: false },
    // 789 obf: bootstrap.ww._qrm
    _if_setobject_wearcol_alwaysnum: { opcode: 526, largeOperand: false },
    // 789 obf: bootstrap.ww._qro
    _if_setop: { opcode: 4, largeOperand: false },
    // 789 obf: bootstrap.ww._qrp
    _if_setdraggable: { opcode: 573, largeOperand: false },
    // 789 obf: bootstrap.ww._qrq
    _if_setdragrenderbehaviour: { opcode: 182, largeOperand: false },
    // 789 obf: bootstrap.ww._qrs
    _if_setdragdeadzone: { opcode: 465, largeOperand: false },
    // 789 obf: bootstrap.ww._qru
    _if_setdragdeadtime: { opcode: 412, largeOperand: false },
    // 789 obf: bootstrap.ww._qrw
    _if_setopbase: { opcode: 731, largeOperand: false },
    // 789 obf: bootstrap.ww._qry
    _if_settargetverb: { opcode: 869, largeOperand: false },
    // 789 obf: bootstrap.ww._qsa
    _if_clearops: { opcode: 706, largeOperand: false },
    // 789 obf: bootstrap.ww._qsc
    _if_settargetcursors: { opcode: 1077, largeOperand: false },
    // 789 obf: bootstrap.ww._qse
    _if_setopcursor: { opcode: 674, largeOperand: false },
    // 789 obf: bootstrap.ww._qsg
    _if_setpausetext: { opcode: 949, largeOperand: false },
    // 789 obf: bootstrap.ww._qsh
    _if_settargetopcursor: { opcode: 821, largeOperand: false },
    // 789 obf: bootstrap.ww._qsj
    field_2048: { opcode: 1016, largeOperand: false },
    // 789 obf: bootstrap.ww._qsl
    _if_setoptchar: { opcode: 394, largeOperand: false },
    // 789 obf: bootstrap.ww._qsn
    _if_setopkey: { opcode: 318, largeOperand: false },
    // 789 obf: bootstrap.ww._qso
    _if_setoptkey: { opcode: 582, largeOperand: false },
    // 789 obf: bootstrap.ww._qsq
    field_2049: { opcode: 748, largeOperand: false },
    // 789 obf: bootstrap.ww._qsr
    field_2050: { opcode: 87, largeOperand: false },
    // 789 obf: bootstrap.ww._qss
    field_2051: { opcode: 750, largeOperand: false },
    // 789 obf: bootstrap.ww._qsu
    _if_setoptkeyignoreheld: { opcode: 890, largeOperand: false },
    // 789 obf: bootstrap.ww._qsw
    _if_setmouseovercursor: { opcode: 46, largeOperand: false },
    // 789 obf: bootstrap.ww._qsx
    _if_setonclick: { opcode: 37, largeOperand: false },
    // 789 obf: bootstrap.ww._qsy
    _if_setonhold: { opcode: 507, largeOperand: false },
    // 789 obf: bootstrap.ww._qta
    _if_setonrelease: { opcode: 580, largeOperand: false },
    // 789 obf: bootstrap.ww._qtb
    _if_setonmouseover: { opcode: 476, largeOperand: false },
    // 789 obf: bootstrap.ww._qtc
    _if_setonmouseleave: { opcode: 578, largeOperand: false },
    // 789 obf: bootstrap.ww._qte
    _if_setondrag: { opcode: 286, largeOperand: false },
    // 789 obf: bootstrap.ww._qtg
    _if_setontargetleave: { opcode: 332, largeOperand: false },
    // 789 obf: bootstrap.ww._qth
    _if_setonvartransmit: { opcode: 898, largeOperand: false },
    // 789 obf: bootstrap.ww._qti
    _if_setontimer: { opcode: 309, largeOperand: false },
    // 789 obf: bootstrap.ww._qtk
    _if_setonop: { opcode: 229, largeOperand: false },
    // 789 obf: bootstrap.ww._qtm
    _if_setondragcomplete: { opcode: 319, largeOperand: false },
    // 789 obf: bootstrap.ww._qtn
    _if_setonclickrepeat: { opcode: 449, largeOperand: false },
    // 789 obf: bootstrap.ww._qto
    _if_setonmouserepeat: { opcode: 1123, largeOperand: false },
    // 789 obf: bootstrap.ww._qtq
    _if_setoninvtransmit: { opcode: 236, largeOperand: false },
    // 789 obf: bootstrap.ww._qts
    _if_setonstattransmit: { opcode: 56, largeOperand: false },
    // 789 obf: bootstrap.ww._qtt
    _if_setontargetenter: { opcode: 619, largeOperand: false },
    // 789 obf: bootstrap.ww._qtv
    _if_setonscrollwheel: { opcode: 234, largeOperand: false },
    // 789 obf: bootstrap.ww._qtw
    _if_setonchattransmit: { opcode: 61, largeOperand: false },
    // 789 obf: bootstrap.ww._qtx
    field_2052: { opcode: 255, largeOperand: false },
    // 789 obf: bootstrap.ww._qty
    _if_setonfriendtransmit: { opcode: 527, largeOperand: false },
    // 789 obf: bootstrap.ww._qua
    _if_setonclantransmit: { opcode: 792, largeOperand: false },
    // 789 obf: bootstrap.ww._quc
    _if_setonmisctransmit: { opcode: 868, largeOperand: false },
    // 789 obf: bootstrap.ww._qud
    _if_setondialogabort: { opcode: 79, largeOperand: false },
    // 789 obf: bootstrap.ww._quf
    _if_setonsubchange: { opcode: 605, largeOperand: false },
    // 789 obf: bootstrap.ww._qug
    _if_setonstocktransmit: { opcode: 467, largeOperand: false },
    // 789 obf: bootstrap.ww._quh
    _if_setoncamfinished: { opcode: 84, largeOperand: false },
    // 789 obf: bootstrap.ww._quj
    _if_setonresize: { opcode: 97, largeOperand: false },
    // 789 obf: bootstrap.ww._qul
    _if_setonvarctransmit: { opcode: 607, largeOperand: false },
    // 789 obf: bootstrap.ww._qun
    _if_setonvarcstrtransmit: { opcode: 29, largeOperand: false },
    // 789 obf: bootstrap.ww._quo
    _if_setonopt: { opcode: 102, largeOperand: false },
    // 789 obf: bootstrap.ww._qup
    field_2053: { opcode: 974, largeOperand: false },
    // 789 obf: bootstrap.ww._quq
    field_2054: { opcode: 48, largeOperand: false },
    // 789 obf: bootstrap.ww._qur
    field_2055: { opcode: 185, largeOperand: false },
    // 789 obf: bootstrap.ww._qus
    _if_clearscripthooks: { opcode: 395, largeOperand: false },
    // 789 obf: bootstrap.ww._quu
    _if_callonresize: { opcode: 667, largeOperand: false },
    // 789 obf: bootstrap.ww._quw
    _if_npc_setcustombodymodel: { opcode: 110, largeOperand: false },
    // 789 obf: bootstrap.ww._quy
    _cc_npc_setcustombodymodel: { opcode: 568, largeOperand: false },
    // 789 obf: bootstrap.ww._qva
    _if_npc_setcustomheadmodel: { opcode: 511, largeOperand: false },
    // 789 obf: bootstrap.ww._qvc
    _cc_npc_setcustomheadmodel: { opcode: 222, largeOperand: false },
    // 789 obf: bootstrap.ww._qve
    _if_npc_setcustomrecol: { opcode: 547, largeOperand: false },
    // 789 obf: bootstrap.ww._qvf
    _cc_npc_setcustomrecol: { opcode: 307, largeOperand: false },
    // 789 obf: bootstrap.ww._qvg
    _if_npc_setcustomretex: { opcode: 488, largeOperand: false },
    // 789 obf: bootstrap.ww._qvh
    _cc_npc_setcustomretex: { opcode: 593, largeOperand: false },
    // 789 obf: bootstrap.ww._qvi
    _mes: { opcode: 369, largeOperand: false },
    // 789 obf: bootstrap.ww._qvj
    field_2056: { opcode: 5, largeOperand: false },
    // 789 obf: bootstrap.ww._qvl
    _return: { opcode: 125, largeOperand: false },
    // 789 obf: bootstrap.ww._qvm
    _if_close: { opcode: 612, largeOperand: false },
    // 789 obf: bootstrap.ww._qvn
    _resume_countdialog: { opcode: 752, largeOperand: false },
    // 789 obf: bootstrap.ww._qvo
    _resume_namedialog: { opcode: 399, largeOperand: false },
    // 789 obf: bootstrap.ww._qvq
    _resume_stringdialog: { opcode: 928, largeOperand: false },
    // 789 obf: bootstrap.ww._qvs
    _abort_dialog: { opcode: 1130, largeOperand: false },
    // 789 obf: bootstrap.ww._qvt
    _opplayer: { opcode: 254, largeOperand: false },
    // 789 obf: bootstrap.ww._qvv
    _resume_objdialog: { opcode: 1085, largeOperand: false },
    // 789 obf: bootstrap.ww._qvx
    _if_dragpickup: { opcode: 413, largeOperand: false },
    // 789 obf: bootstrap.ww._qvy
    _cc_dragpickup: { opcode: 98, largeOperand: false },
    // 789 obf: bootstrap.ww._qwa
    _if_opensubclient: { opcode: 862, largeOperand: false },
    // 789 obf: bootstrap.ww._qwc
    _if_closesubclient: { opcode: 780, largeOperand: false },
    // 789 obf: bootstrap.ww._qwd
    _opplayert: { opcode: 517, largeOperand: false },
    // 789 obf: bootstrap.ww._qwe
    _mes_typed: { opcode: 779, largeOperand: false },
    // 789 obf: bootstrap.ww._qwf
    _setup_messagebox: { opcode: 965, largeOperand: false },
    // 789 obf: bootstrap.ww._qwg
    _resume_hsldialog: { opcode: 789, largeOperand: false },
    // 789 obf: bootstrap.ww._qwi
    _resume_clanforumqfcdialog: { opcode: 246, largeOperand: false },
    // 789 obf: bootstrap.ww._qwk
    _sound_synth: { opcode: 83, largeOperand: false },
    // 789 obf: bootstrap.ww._qwl
    _sound_song: { opcode: 970, largeOperand: false },
    // 789 obf: bootstrap.ww._qwn
    _sound_jingle: { opcode: 839, largeOperand: false },
    // 789 obf: bootstrap.ww._qwp
    _sound_synth_volume: { opcode: 653, largeOperand: false },
    // 789 obf: bootstrap.ww._qwr
    _sound_song_volume: { opcode: 834, largeOperand: false },
    // 789 obf: bootstrap.ww._qwt
    _sound_jingle_volume: { opcode: 976, largeOperand: false },
    // 789 obf: bootstrap.ww._qwv
    field_2057: { opcode: 1084, largeOperand: false },
    // 789 obf: bootstrap.ww._qwx
    _sound_speech_volume: { opcode: 371, largeOperand: false },
    // 789 obf: bootstrap.ww._qwz
    _sound_synth_rate: { opcode: 362, largeOperand: false },
    // 789 obf: bootstrap.ww._qxa
    field_2058: { opcode: 770, largeOperand: false },
    // 789 obf: bootstrap.ww._qxb
    _email_validation_submit_code: { opcode: 909, largeOperand: false },
    // 789 obf: bootstrap.ww._qxc
    _email_validation_change_address: { opcode: 1064, largeOperand: false },
    // 789 obf: bootstrap.ww._qxe
    _email_validation_add_new_address: { opcode: 893, largeOperand: false },
    // 789 obf: bootstrap.ww._qxf
    _friend_setrank: { opcode: 793, largeOperand: false },
    // 789 obf: bootstrap.ww._qxh
    field_2059: { opcode: 914, largeOperand: false },
    // 789 obf: bootstrap.ww._qxi
    _friend_add: { opcode: 723, largeOperand: false },
    // 789 obf: bootstrap.ww._qxk
    _friend_del: { opcode: 921, largeOperand: false },
    // 789 obf: bootstrap.ww._qxl
    _ignore_add: { opcode: 425, largeOperand: false },
    // 789 obf: bootstrap.ww._qxm
    _ignore_del: { opcode: 685, largeOperand: false },
    // 789 obf: bootstrap.ww._qxo
    field_2060: { opcode: 1116, largeOperand: false },
    // 789 obf: bootstrap.ww._qxq
    _clan_kickuser: { opcode: 1040, largeOperand: false },
    // 789 obf: bootstrap.ww._qxr
    _clan_joinchat: { opcode: 456, largeOperand: false },
    // 789 obf: bootstrap.ww._qxt
    _clan_leavechat: { opcode: 225, largeOperand: false },
    // 789 obf: bootstrap.ww._qxu
    _ignore_add_temp: { opcode: 1134, largeOperand: false },
    // 789 obf: bootstrap.ww._qxw
    _affinedclansettings_addbanned_fromchannel: { opcode: 1081, largeOperand: false },
    // 789 obf: bootstrap.ww._qxy
    _affinedclansettings_setmuted_fromchannel: { opcode: 804, largeOperand: false },
    // 789 obf: bootstrap.ww._qya
    _activeclanchannel_kickuser: { opcode: 854, largeOperand: false },
    // 789 obf: bootstrap.ww._qyc
    _oc_findrestart: { opcode: 199, largeOperand: false },
    // 789 obf: bootstrap.ww._qyd
    _chat_setfilter: { opcode: 384, largeOperand: false },
    // 789 obf: bootstrap.ww._qye
    _chat_sendabusereport: { opcode: 187, largeOperand: false },
    // 789 obf: bootstrap.ww._qyf
    _chat_setmode: { opcode: 194, largeOperand: false },
    // 789 obf: bootstrap.ww._qyh
    _chat_sendpublic: { opcode: 824, largeOperand: false },
    // 789 obf: bootstrap.ww._qyi
    _chat_sendprivate: { opcode: 308, largeOperand: false },
    // 789 obf: bootstrap.ww._qyk
    _activechatphrase_prepare: { opcode: 251, largeOperand: false },
    // 789 obf: bootstrap.ww._qyl
    field_2061: { opcode: 1005, largeOperand: false },
    // 789 obf: bootstrap.ww._qym
    _activechatphrase_sendprivate: { opcode: 935, largeOperand: false },
    // 789 obf: bootstrap.ww._qyn
    field_2062: { opcode: 274, largeOperand: false },
    // 789 obf: bootstrap.ww._qyp
    _activechatphrase_setdynamicint: { opcode: 800, largeOperand: false },
    // 789 obf: bootstrap.ww._qyq
    _activechatphrase_setdynamicobj: { opcode: 107, largeOperand: false },
    // 789 obf: bootstrap.ww._qyr
    _chatphrase_findrestart: { opcode: 181, largeOperand: false },
    // 789 obf: bootstrap.ww._qys
    field_2063: { opcode: 860, largeOperand: false },
    // 789 obf: bootstrap.ww._qyu
    field_2064: { opcode: 975, largeOperand: false },
    // 789 obf: bootstrap.ww._qyw
    _worldmap_3dview_enable: { opcode: 953, largeOperand: false },
    // 789 obf: bootstrap.ww._qyy
    _worldmap_3dview_disable: { opcode: 304, largeOperand: false },
    // 789 obf: bootstrap.ww._qza
    _worldmap_3dview_setloddistance: { opcode: 628, largeOperand: false },
    // 789 obf: bootstrap.ww._qzc
    _worldmap_setcategorypriority: { opcode: 577, largeOperand: false },
    // 789 obf: bootstrap.ww._qzd
    _worldmap_3dview_settextfont: { opcode: 448, largeOperand: false },
    // 789 obf: bootstrap.ww._qzf
    _worldmap_disabletextsize: { opcode: 495, largeOperand: false },
    // 789 obf: bootstrap.ww._qzg
    _worldmap_disabletype: { opcode: 1, largeOperand: false },
    // 789 obf: bootstrap.ww._qzi
    _worldmap_3dview_setlighting: { opcode: 168, largeOperand: false },
    // 789 obf: bootstrap.ww._qzk
    _worldmap_setzoom: { opcode: 447, largeOperand: false },
    // 789 obf: bootstrap.ww._qzl
    _worldmap_setmap: { opcode: 559, largeOperand: false },
    // 789 obf: bootstrap.ww._qzm
    _worldmap_jumptosourcecoord: { opcode: 720, largeOperand: false },
    // 789 obf: bootstrap.ww._qzn
    _worldmap_jumptodisplaycoord: { opcode: 575, largeOperand: false },
    // 789 obf: bootstrap.ww._qzo
    _worldmap_setmap_coord: { opcode: 85, largeOperand: false },
    // 789 obf: bootstrap.ww._qzq
    _worldmap_flashelement: { opcode: 1092, largeOperand: false },
    // 789 obf: bootstrap.ww._qzr
    _worldmap_setmap_coord_override: { opcode: 115, largeOperand: false },
    // 789 obf: bootstrap.ww._qzt
    _worldmap_disableelements: { opcode: 950, largeOperand: false },
    // 789 obf: bootstrap.ww._qzv
    _worldmap_flashelementcategory: { opcode: 1079, largeOperand: false },
    // 789 obf: bootstrap.ww._qzx
    _worldmap_disableelementcategory: { opcode: 139, largeOperand: false },
    // 789 obf: bootstrap.ww._qzz
    _worldmap_disableelement: { opcode: 756, largeOperand: false },
    // 789 obf: bootstrap.ww._raa
    _worldmap_closemap: { opcode: 484, largeOperand: false },
    // 789 obf: bootstrap.ww._rab
    _fullscreen_exit: { opcode: 980, largeOperand: false },
    // 789 obf: bootstrap.ww._raf
    _setwindowmode: { opcode: 443, largeOperand: false },
    // 789 obf: bootstrap.ww._rah
    _setdefaultwindowmode: { opcode: 471, largeOperand: false },
    // 789 obf: bootstrap.ww._rai
    _openurl: { opcode: 283, largeOperand: false },
    // 789 obf: bootstrap.ww._rak
    _urlencode: { opcode: 317, largeOperand: false },
    // 789 obf: bootstrap.ww._ral
    field_2065: { opcode: 801, largeOperand: false },
    // 789 obf: bootstrap.ww._ram
    _spline_new: { opcode: 313, largeOperand: false },
    // 789 obf: bootstrap.ww._rao
    _spline_addpoint: { opcode: 659, largeOperand: false },
    // 789 obf: bootstrap.ww._raq
    _quit: { opcode: 541, largeOperand: false },
    // 789 obf: bootstrap.ww._ras
    _openurl_nologin: { opcode: 857, largeOperand: false },
    // 789 obf: bootstrap.ww._rat
    _writeconsole: { opcode: 165, largeOperand: false },
    // 789 obf: bootstrap.ww._rau
    _formatminimenu: { opcode: 897, largeOperand: false },
    // 789 obf: bootstrap.ww._rav
    _defaultminimenu: { opcode: 623, largeOperand: false },
    // 789 obf: bootstrap.ww._raw
    _setdefaultcursors: { opcode: 632, largeOperand: false },
    // 789 obf: bootstrap.ww._rax
    _sethardcodedopcursors: { opcode: 608, largeOperand: false },
    // 789 obf: bootstrap.ww._ray
    _docheat: { opcode: 461, largeOperand: false },
    // 789 obf: bootstrap.ww._raz
    _notify_accountcreated: { opcode: 1058, largeOperand: false },
    // 789 obf: bootstrap.ww._rbb
    _notify_accountcreatestarted: { opcode: 979, largeOperand: false },
    // 789 obf: bootstrap.ww._rbd
    _setsubmenuminlength: { opcode: 52, largeOperand: false },
    // 789 obf: bootstrap.ww._rbf
    _openurl_shim: { opcode: 964, largeOperand: false },
    // 789 obf: bootstrap.ww._rbh
    field_2066: { opcode: 452, largeOperand: false },
    // 789 obf: bootstrap.ww._rbj
    _cam_moveto: { opcode: 1105, largeOperand: false },
    // 789 obf: bootstrap.ww._rbk
    _cam_lookat: { opcode: 1120, largeOperand: false },
    // 789 obf: bootstrap.ww._rbl
    _cam_movealong: { opcode: 609, largeOperand: false },
    // 789 obf: bootstrap.ww._rbm
    _cam_reset: { opcode: 288, largeOperand: false },
    // 789 obf: bootstrap.ww._rbn
    _cam_forceangle: { opcode: 620, largeOperand: false },
    // 789 obf: bootstrap.ww._rbo
    _cam_inc_x: { opcode: 1007, largeOperand: false },
    // 789 obf: bootstrap.ww._rbq
    _cam_dec_x: { opcode: 256, largeOperand: false },
    // 789 obf: bootstrap.ww._rbr
    _cam_inc_y: { opcode: 509, largeOperand: false },
    // 789 obf: bootstrap.ww._rbt
    _cam_dec_y: { opcode: 846, largeOperand: false },
    // 789 obf: bootstrap.ww._rbu
    _cam_setfollowheight: { opcode: 760, largeOperand: false },
    // 789 obf: bootstrap.ww._rbw
    _cam_followcoord: { opcode: 766, largeOperand: false },
    // 789 obf: bootstrap.ww._rbx
    _cam_smoothreset: { opcode: 660, largeOperand: false },
    // 789 obf: bootstrap.ww._rbz
    _cam_removeroof: { opcode: 356, largeOperand: false },
    // 789 obf: bootstrap.ww._rcb
    _cam2_setlookatmode: { opcode: 262, largeOperand: false },
    // 789 obf: bootstrap.ww._rcc
    _cam2_setpositionmode: { opcode: 899, largeOperand: false },
    // 789 obf: bootstrap.ww._rcd
    _cam2_setlookatacceleration: { opcode: 337, largeOperand: false },
    // 789 obf: bootstrap.ww._rce
    _cam2_setpositionacceleration: { opcode: 482, largeOperand: false },
    // 789 obf: bootstrap.ww._rcf
    _cam2_setlookatmaxspeed: { opcode: 123, largeOperand: false },
    // 789 obf: bootstrap.ww._rch
    _cam2_setpositionmaxspeed: { opcode: 841, largeOperand: false },
    // 789 obf: bootstrap.ww._rci
    _cam2_setdepthplanes: { opcode: 873, largeOperand: false },
    // 789 obf: bootstrap.ww._rcj
    _cam2_setfieldofview: { opcode: 934, largeOperand: false },
    // 789 obf: bootstrap.ww._rck
    _cam2_setlookatpoint_point: { opcode: 957, largeOperand: false },
    // 789 obf: bootstrap.ww._rcm
    _cam2_setpositionpoint_point: { opcode: 1118, largeOperand: false },
    // 789 obf: bootstrap.ww._rco
    field_2067: { opcode: 828, largeOperand: false },
    // 789 obf: bootstrap.ww._rcq
    _cam2_setlookatentity_npc: { opcode: 150, largeOperand: false },
    // 789 obf: bootstrap.ww._rcs
    field_2068: { opcode: 460, largeOperand: false },
    // 789 obf: bootstrap.ww._rcu
    _cam2_setpositionentity_npc: { opcode: 686, largeOperand: false },
    // 789 obf: bootstrap.ww._rcv
    _cam2_setfieldofviewscreen: { opcode: 298, largeOperand: false },
    // 789 obf: bootstrap.ww._rcw
    _cam2_setpositionspline_spline: { opcode: 1004, largeOperand: false },
    // 789 obf: bootstrap.ww._rcy
    _cam2_setlookatspline_spline: { opcode: 491, largeOperand: false },
    // 789 obf: bootstrap.ww._rda
    _cam2_removeeffect: { opcode: 835, largeOperand: false },
    // 789 obf: bootstrap.ww._rdb
    _cam2_removealleffects: { opcode: 364, largeOperand: false },
    // 789 obf: bootstrap.ww._rdc
    _cam2_setlookatacceleration_axis: { opcode: 833, largeOperand: false },
    // 789 obf: bootstrap.ww._rde
    _cam2_setpositionacceleration_axis: { opcode: 446, largeOperand: false },
    // 789 obf: bootstrap.ww._rdf
    _cam2_setlookatmaxspeed_axis: { opcode: 100, largeOperand: false },
    // 789 obf: bootstrap.ww._rdg
    _cam2_setpositionmaxspeed_axis: { opcode: 1110, largeOperand: false },
    // 789 obf: bootstrap.ww._rdh
    _cam2_setcollisionmode: { opcode: 355, largeOperand: false },
    // 789 obf: bootstrap.ww._rdj
    _cam2_updateeffect_ztilt: { opcode: 588, largeOperand: false },
    // 789 obf: bootstrap.ww._rdk
    _cam2_settraildistance: { opcode: 233, largeOperand: false },
    // 789 obf: bootstrap.ww._rdl
    _cam2_setlinearmovementmode: { opcode: 63, largeOperand: false },
    // 789 obf: bootstrap.ww._rdm
    _cam2_setspringproperties: { opcode: 183, largeOperand: false },
    // 789 obf: bootstrap.ww._rdn
    _cam2_setlookatangularinterpolation: { opcode: 1015, largeOperand: false },
    // 789 obf: bootstrap.ww._rdo
    _cam2_setpositionangularinterpolation: { opcode: 829, largeOperand: false },
    // 789 obf: bootstrap.ww._rdq
    _cam2_setlookatspringproperties: { opcode: 226, largeOperand: false },
    // 789 obf: bootstrap.ww._rds
    _cam2_setpositionspringproperties: { opcode: 1133, largeOperand: false },
    // 789 obf: bootstrap.ww._rdt
    _cam2_enable: { opcode: 156, largeOperand: false },
    // 789 obf: bootstrap.ww._rdu
    _cam2_setsnapdistances: { opcode: 405, largeOperand: false },
    // 789 obf: bootstrap.ww._rdw
    _cam2_resetsnapdistances: { opcode: 657, largeOperand: false },
    // 789 obf: bootstrap.ww._rdx
    field_2069: { opcode: 1069, largeOperand: false },
    // 789 obf: bootstrap.ww._rdy
    _login_continue: { opcode: 539, largeOperand: false },
    // 789 obf: bootstrap.ww._rea
    _login_resetreply: { opcode: 450, largeOperand: false },
    // 789 obf: bootstrap.ww._reb
    _resend_uid_passport_request: { opcode: 334, largeOperand: false },
    // 789 obf: bootstrap.ww._red
    _create_availablerequest: { opcode: 1010, largeOperand: false },
    // 789 obf: bootstrap.ww._ree
    _create_name_availablerequest: { opcode: 1063, largeOperand: false },
    // 789 obf: bootstrap.ww._reg
    _create_suggest_name_request: { opcode: 294, largeOperand: false },
    // 789 obf: bootstrap.ww._rei
    _create_createrequest: { opcode: 554, largeOperand: false },
    // 789 obf: bootstrap.ww._rek
    _create_connectrequest: { opcode: 878, largeOperand: false },
    // 789 obf: bootstrap.ww._rel
    _create_step_reached: { opcode: 552, largeOperand: false },
    // 789 obf: bootstrap.ww._rem
    field_2070: { opcode: 483, largeOperand: false },
    // 789 obf: bootstrap.ww._ren
    field_2071: { opcode: 111, largeOperand: false },
    // 789 obf: bootstrap.ww._rep
    _lobby_leavelobby: { opcode: 764, largeOperand: false },
    // 789 obf: bootstrap.ww._rer
    _create_setunder13: { opcode: 912, largeOperand: false },
    // 789 obf: bootstrap.ww._reu
    _login_cancel: { opcode: 415, largeOperand: false },
    // 789 obf: bootstrap.ww._rew
    field_2072: { opcode: 697, largeOperand: false },
    // 789 obf: bootstrap.ww._rex
    field_2073: { opcode: 118, largeOperand: false },
    // 789 obf: bootstrap.ww._rez
    _detail_brightness: { opcode: 795, largeOperand: false },
    // 789 obf: bootstrap.ww._rfb
    field_2074: { opcode: 121, largeOperand: false },
    // 789 obf: bootstrap.ww._rfc
    _detail_grounddecor_on: { opcode: 17, largeOperand: false },
    // 789 obf: bootstrap.ww._rfe
    _detail_idleanims_many: { opcode: 477, largeOperand: false },
    // 789 obf: bootstrap.ww._rff
    _detail_flickering_on: { opcode: 1046, largeOperand: false },
    // 789 obf: bootstrap.ww._rfg
    _detail_spotshadows_on: { opcode: 44, largeOperand: false },
    // 789 obf: bootstrap.ww._rfi
    _detail_hardshadows: { opcode: 212, largeOperand: false },
    // 789 obf: bootstrap.ww._rfk
    _detail_shadowquality: { opcode: 197, largeOperand: false },
    // 789 obf: bootstrap.ww._rfm
    _detail_lightdetail_high: { opcode: 1102, largeOperand: false },
    // 789 obf: bootstrap.ww._rfo
    _detail_waterdetail_high: { opcode: 170, largeOperand: false },
    // 789 obf: bootstrap.ww._rfq
    _detail_fog_on: { opcode: 133, largeOperand: false },
    // 789 obf: bootstrap.ww._rfr
    _detail_antialiasing: { opcode: 856, largeOperand: false },
    // 789 obf: bootstrap.ww._rft
    _detail_antialiasing_quality: { opcode: 583, largeOperand: false },
    // 789 obf: bootstrap.ww._rfv
    _detail_stereo: { opcode: 21, largeOperand: false },
    // 789 obf: bootstrap.ww._rfx
    _detail_soundvol: { opcode: 269, largeOperand: false },
    // 789 obf: bootstrap.ww._rfy
    _detail_musicvol: { opcode: 1013, largeOperand: false },
    // 789 obf: bootstrap.ww._rfz
    _detail_bgsoundvol: { opcode: 613, largeOperand: false },
    // 789 obf: bootstrap.ww._rga
    _detail_removeroofs_option_override: { opcode: 987, largeOperand: false },
    // 789 obf: bootstrap.ww._rgd
    _detail_particles: { opcode: 70, largeOperand: false },
    // 789 obf: bootstrap.ww._rge
    _detail_antialiasing_default: { opcode: 967, largeOperand: false },
    // 789 obf: bootstrap.ww._rgf
    _detail_buildarea: { opcode: 563, largeOperand: false },
    // 789 obf: bootstrap.ww._rgg
    _detail_bloom: { opcode: 422, largeOperand: false },
    // 789 obf: bootstrap.ww._rgi
    _detail_customcursors: { opcode: 1089, largeOperand: false },
    // 789 obf: bootstrap.ww._rgk
    _detail_idleanims: { opcode: 565, largeOperand: false },
    // 789 obf: bootstrap.ww._rgl
    _detail_groundblending: { opcode: 420, largeOperand: false },
    // 789 obf: bootstrap.ww._rgm
    _detail_toolkit: { opcode: 247, largeOperand: false },
    // 789 obf: bootstrap.ww._rgn
    _detail_toolkit_default: { opcode: 231, largeOperand: false },
    // 789 obf: bootstrap.ww._rgp
    _detail_cpuusage: { opcode: 475, largeOperand: false },
    // 789 obf: bootstrap.ww._rgr
    _detail_texturing: { opcode: 621, largeOperand: false },
    // 789 obf: bootstrap.ww._rgs
    _detail_maxscreensize: { opcode: 1117, largeOperand: false },
    // 789 obf: bootstrap.ww._rgt
    _detail_speechvol: { opcode: 705, largeOperand: false },
    // 789 obf: bootstrap.ww._rgu
    _detail_loginvol: { opcode: 617, largeOperand: false },
    // 789 obf: bootstrap.ww._rgv
    _detail_loadingscreentype: { opcode: 136, largeOperand: false },
    // 789 obf: bootstrap.ww._rgw
    _detail_drawdistance: { opcode: 306, largeOperand: false },
    // 789 obf: bootstrap.ww._rgx
    _detail_skydetail: { opcode: 743, largeOperand: false },
    // 789 obf: bootstrap.ww._rgy
    _detail_animdetail: { opcode: 550, largeOperand: false },
    // 789 obf: bootstrap.ww._rgz
    _detail_diskcachesize: { opcode: 741, largeOperand: false },
    // 789 obf: bootstrap.ww._rha
    _viewport_setfov: { opcode: 162, largeOperand: false },
    // 789 obf: bootstrap.ww._rhc
    _viewport_setzoom: { opcode: 398, largeOperand: false },
    // 789 obf: bootstrap.ww._rhe
    _viewport_clampfov: { opcode: 276, largeOperand: false },
    // 789 obf: bootstrap.ww._rhf
    _worldlist_sort: { opcode: 895, largeOperand: false },
    // 789 obf: bootstrap.ww._rhg
    _worldlist_autoworld: { opcode: 479, largeOperand: false },
    // 789 obf: bootstrap.ww._rhi
    _worldlist_pingworlds: { opcode: 655, largeOperand: false },
    // 789 obf: bootstrap.ww._rhj
    field_2075: { opcode: 997, largeOperand: false },
    // 789 obf: bootstrap.ww._rhl
    field_2076: { opcode: 116, largeOperand: false },
    // 789 obf: bootstrap.ww._rhn
    field_2077: { opcode: 863, largeOperand: false },
    // 789 obf: bootstrap.ww._rhp
    field_2078: { opcode: 739, largeOperand: false },
    // 789 obf: bootstrap.ww._rhr
    field_2079: { opcode: 174, largeOperand: false },
    // 789 obf: bootstrap.ww._rhs
    field_2080: { opcode: 1078, largeOperand: false },
    // 789 obf: bootstrap.ww._rhu
    field_2081: { opcode: 109, largeOperand: false },
    // 789 obf: bootstrap.ww._rhv
    field_2082: { opcode: 740, largeOperand: false },
    // 789 obf: bootstrap.ww._rhx
    field_2083: { opcode: 1127, largeOperand: false },
    // 789 obf: bootstrap.ww._rhy
    field_2084: { opcode: 1014, largeOperand: false },
    // 789 obf: bootstrap.ww._rhz
    field_2085: { opcode: 870, largeOperand: false },
    // 789 obf: bootstrap.ww._ria
    _if_debug_target: { opcode: 352, largeOperand: false },
    // 789 obf: bootstrap.ww._ric
    _force_interface_drag: { opcode: 783, largeOperand: false },
    // 789 obf: bootstrap.ww._rie
    _cancel_interface_drag: { opcode: 734, largeOperand: false },
    // 789 obf: bootstrap.ww._rig
    _targetmode_active: { opcode: 375, largeOperand: false },
    // 789 obf: bootstrap.ww._rii
    _targetmode_cancel: { opcode: 602, largeOperand: false },
    // 789 obf: bootstrap.ww._rij
    _autosetup_sethigh: { opcode: 625, largeOperand: false },
    // 789 obf: bootstrap.ww._ril
    _autosetup_setmedium: { opcode: 224, largeOperand: false },
    // 789 obf: bootstrap.ww._rim
    _autosetup_setlow: { opcode: 735, largeOperand: false },
    // 789 obf: bootstrap.ww._rio
    _autosetup_setmin: { opcode: 441, largeOperand: false },
    // 789 obf: bootstrap.ww._riq
    _autosetup_setcustom: { opcode: 529, largeOperand: false },
    // 789 obf: bootstrap.ww._rir
    _autosetup_blackflaglast: { opcode: 241, largeOperand: false },
    // 789 obf: bootstrap.ww._ris
    field_2086: { opcode: 280, largeOperand: false },
    // 789 obf: bootstrap.ww._rit
    field_2087: { opcode: 1050, largeOperand: false },
    // 789 obf: bootstrap.ww._riu
    field_2088: { opcode: 952, largeOperand: false },
    // 789 obf: bootstrap.ww._riw
    _video_advert_force_remove: { opcode: 386, largeOperand: false },
    // 789 obf: bootstrap.ww._riy
    _video_advert_allow_skip: { opcode: 1031, largeOperand: false },
    // 789 obf: bootstrap.ww._rja
    field_2089: { opcode: 796, largeOperand: false },
    // 789 obf: bootstrap.ww._rjc
    field_2090: { opcode: 603, largeOperand: false },
    // 789 obf: bootstrap.ww._rjd
    field_2091: { opcode: 268, largeOperand: false },
    // 789 obf: bootstrap.ww._rje
    field_2092: { opcode: 1128, largeOperand: false },
    // 789 obf: bootstrap.ww._rjf
    _bug_report: { opcode: 380, largeOperand: false },
    // 789 obf: bootstrap.ww._rjg
    field_2093: { opcode: 81, largeOperand: false },
    // 789 obf: bootstrap.ww._rjh
    _cc_find: { opcode: 382, largeOperand: false },
    // 789 obf: bootstrap.ww._rjj
    _if_find: { opcode: 64, largeOperand: false },
    // 789 obf: bootstrap.ww._rjl
    _cc_getx: { opcode: 1051, largeOperand: false },
    // 789 obf: bootstrap.ww._rjm
    _cc_gety: { opcode: 849, largeOperand: false },
    // 789 obf: bootstrap.ww._rjn
    _cc_getwidth: { opcode: 28, largeOperand: false },
    // 789 obf: bootstrap.ww._rjo
    _cc_getheight: { opcode: 1035, largeOperand: false },
    // 789 obf: bootstrap.ww._rjp
    _cc_gethide: { opcode: 1086, largeOperand: false },
    // 789 obf: bootstrap.ww._rjq
    _cc_getlayer: { opcode: 1037, largeOperand: false },
    // 789 obf: bootstrap.ww._rjs
    _cc_getparentlayer: { opcode: 926, largeOperand: false },
    // 789 obf: bootstrap.ww._rju
    _cc_getcolour: { opcode: 466, largeOperand: false },
    // 789 obf: bootstrap.ww._rjw
    _cc_getscrollx: { opcode: 242, largeOperand: false },
    // 789 obf: bootstrap.ww._rjy
    _cc_getscrolly: { opcode: 266, largeOperand: false },
    // 789 obf: bootstrap.ww._rka
    _cc_gettext: { opcode: 930, largeOperand: false },
    // 789 obf: bootstrap.ww._rkc
    _cc_getscrollwidth: { opcode: 204, largeOperand: false },
    // 789 obf: bootstrap.ww._rkd
    _cc_getscrollheight: { opcode: 1034, largeOperand: false },
    // 789 obf: bootstrap.ww._rke
    _cc_getmodelzoom: { opcode: 114, largeOperand: false },
    // 789 obf: bootstrap.ww._rkf
    _cc_getmodelangle_x: { opcode: 92, largeOperand: false },
    // 789 obf: bootstrap.ww._rkg
    _cc_getmodelangle_z: { opcode: 480, largeOperand: false },
    // 789 obf: bootstrap.ww._rkh
    _cc_getmodelangle_y: { opcode: 940, largeOperand: false },
    // 789 obf: bootstrap.ww._rki
    _cc_gettrans: { opcode: 701, largeOperand: false },
    // 789 obf: bootstrap.ww._rkk
    _cc_getmodelxof: { opcode: 463, largeOperand: false },
    // 789 obf: bootstrap.ww._rkm
    _cc_getmodelyof: { opcode: 155, largeOperand: false },
    // 789 obf: bootstrap.ww._rko
    _cc_getgraphic: { opcode: 1097, largeOperand: false },
    // 789 obf: bootstrap.ww._rkq
    _cc_param: { opcode: 530, largeOperand: false },
    // 789 obf: bootstrap.ww._rks
    _cc_get2dangle: { opcode: 536, largeOperand: false },
    // 789 obf: bootstrap.ww._rku
    _cc_getmodel: { opcode: 859, largeOperand: false },
    // 789 obf: bootstrap.ww._rkw
    _cc_getfontgraphic: { opcode: 663, largeOperand: false },
    // 789 obf: bootstrap.ww._rkx
    _cc_getgraphicdimensions: { opcode: 711, largeOperand: false },
    // 789 obf: bootstrap.ww._rkz
    _cc_getfontmetrics: { opcode: 555, largeOperand: false },
    // 789 obf: bootstrap.ww._rlb
    field_2094: { opcode: 671, largeOperand: false },
    // 789 obf: bootstrap.ww._rlc
    field_2095: { opcode: 989, largeOperand: false },
    // 789 obf: bootstrap.ww._rle
    _cc_getid: { opcode: 1017, largeOperand: false },
    // 789 obf: bootstrap.ww._rlf
    _cc_gettargetmask: { opcode: 203, largeOperand: false },
    // 789 obf: bootstrap.ww._rlh
    _cc_getop: { opcode: 462, largeOperand: false },
    // 789 obf: bootstrap.ww._rli
    _cc_getopbase: { opcode: 117, largeOperand: false },
    // 789 obf: bootstrap.ww._rlj
    _cc_getcharindexatpos: { opcode: 744, largeOperand: false },
    // 789 obf: bootstrap.ww._rll
    _cc_getcharposatindex: { opcode: 732, largeOperand: false },
    // 789 obf: bootstrap.ww._rln
    _if_getx: { opcode: 566, largeOperand: false },
    // 789 obf: bootstrap.ww._rlo
    _if_gety: { opcode: 11, largeOperand: false },
    // 789 obf: bootstrap.ww._rlp
    _if_getwidth: { opcode: 9, largeOperand: false },
    // 789 obf: bootstrap.ww._rlr
    _if_getheight: { opcode: 501, largeOperand: false },
    // 789 obf: bootstrap.ww._rls
    _if_gethide: { opcode: 992, largeOperand: false },
    // 789 obf: bootstrap.ww._rlu
    _if_getlayer: { opcode: 200, largeOperand: false },
    // 789 obf: bootstrap.ww._rlv
    _if_getparentlayer: { opcode: 327, largeOperand: false },
    // 789 obf: bootstrap.ww._rlw
    _if_getcolour: { opcode: 626, largeOperand: false },
    // 789 obf: bootstrap.ww._rly
    _if_getscrollx: { opcode: 1006, largeOperand: false },
    // 789 obf: bootstrap.ww._rlz
    _if_getscrolly: { opcode: 693, largeOperand: false },
    // 789 obf: bootstrap.ww._rma
    _if_gettext: { opcode: 929, largeOperand: false },
    // 789 obf: bootstrap.ww._rmc
    _if_getscrollwidth: { opcode: 478, largeOperand: false },
    // 789 obf: bootstrap.ww._rme
    _if_getscrollheight: { opcode: 506, largeOperand: false },
    // 789 obf: bootstrap.ww._rmg
    _if_getmodelzoom: { opcode: 374, largeOperand: false },
    // 789 obf: bootstrap.ww._rmh
    _if_getmodelangle_x: { opcode: 325, largeOperand: false },
    // 789 obf: bootstrap.ww._rmi
    _if_getmodelangle_z: { opcode: 894, largeOperand: false },
    // 789 obf: bootstrap.ww._rmk
    _if_getmodelangle_y: { opcode: 445, largeOperand: false },
    // 789 obf: bootstrap.ww._rml
    _if_gettrans: { opcode: 753, largeOperand: false },
    // 789 obf: bootstrap.ww._rmn
    _if_getmodelxof: { opcode: 817, largeOperand: false },
    // 789 obf: bootstrap.ww._rmp
    _if_getmodelyof: { opcode: 178, largeOperand: false },
    // 789 obf: bootstrap.ww._rmr
    _if_getgraphic: { opcode: 75, largeOperand: false },
    // 789 obf: bootstrap.ww._rmt
    _if_get2dangle: { opcode: 416, largeOperand: false },
    // 789 obf: bootstrap.ww._rmv
    _if_getmodel: { opcode: 669, largeOperand: false },
    // 789 obf: bootstrap.ww._rmw
    _if_getfontgraphic: { opcode: 421, largeOperand: false },
    // 789 obf: bootstrap.ww._rmx
    _if_getgraphicdimensions: { opcode: 825, largeOperand: false },
    // 789 obf: bootstrap.ww._rmy
    _if_getfontmetrics: { opcode: 640, largeOperand: false },
    // 789 obf: bootstrap.ww._rna
    field_2096: { opcode: 370, largeOperand: false },
    // 789 obf: bootstrap.ww._rnc
    field_2097: { opcode: 891, largeOperand: false },
    // 789 obf: bootstrap.ww._rnd
    _if_hassub: { opcode: 757, largeOperand: false },
    // 789 obf: bootstrap.ww._rnf
    _if_getnextsubid: { opcode: 881, largeOperand: false },
    // 789 obf: bootstrap.ww._rng
    _if_hassubmodal: { opcode: 710, largeOperand: false },
    // 789 obf: bootstrap.ww._rni
    _if_hassuboverlay: { opcode: 1131, largeOperand: false },
    // 789 obf: bootstrap.ww._rnk
    _if_gettargetmask: { opcode: 944, largeOperand: false },
    // 789 obf: bootstrap.ww._rnl
    _if_getop: { opcode: 339, largeOperand: false },
    // 789 obf: bootstrap.ww._rnm
    _if_getopbase: { opcode: 73, largeOperand: false },
    // 789 obf: bootstrap.ww._rnn
    _if_getcharindexatpos: { opcode: 347, largeOperand: false },
    // 789 obf: bootstrap.ww._rno
    _if_getcharposatindex: { opcode: 351, largeOperand: false },
    // 789 obf: bootstrap.ww._rnq
    _clientclock: { opcode: 40, largeOperand: false },
    // 789 obf: bootstrap.ww._rnr
    _inv_getobj: { opcode: 925, largeOperand: false },
    // 789 obf: bootstrap.ww._rnt
    _inv_getnum: { opcode: 258, largeOperand: false },
    // 789 obf: bootstrap.ww._rnu
    _inv_total: { opcode: 606, largeOperand: false },
    // 789 obf: bootstrap.ww._rnw
    _inv_totalcat: { opcode: 147, largeOperand: false },
    // 789 obf: bootstrap.ww._rnx
    _inv_size: { opcode: 1056, largeOperand: false },
    // 789 obf: bootstrap.ww._rny
    _inv_stockbase: { opcode: 329, largeOperand: false },
    // 789 obf: bootstrap.ww._roa
    _stat: { opcode: 377, largeOperand: false },
    // 789 obf: bootstrap.ww._rob
    _stat_base: { opcode: 1093, largeOperand: false },
    // 789 obf: bootstrap.ww._rod
    _stat_visible_xp: { opcode: 131, largeOperand: false },
    // 789 obf: bootstrap.ww._rof
    _stat_base_actual: { opcode: 138, largeOperand: false },
    // 789 obf: bootstrap.ww._roh
    _stat_visible_xp_actual: { opcode: 1041, largeOperand: false },
    // 789 obf: bootstrap.ww._roj
    _facing_fine: { opcode: 927, largeOperand: false },
    // 789 obf: bootstrap.ww._rok
    _coord: { opcode: 1055, largeOperand: false },
    // 789 obf: bootstrap.ww._rol
    _coordx: { opcode: 3, largeOperand: false },
    // 789 obf: bootstrap.ww._rom
    _coordy: { opcode: 132, largeOperand: false },
    // 789 obf: bootstrap.ww._roo
    _coordz: { opcode: 323, largeOperand: false },
    // 789 obf: bootstrap.ww._roq
    _coord_fine: { opcode: 432, largeOperand: false },
    // 789 obf: bootstrap.ww._ros
    _coordx_fine: { opcode: 913, largeOperand: false },
    // 789 obf: bootstrap.ww._rou
    _coordy_fine: { opcode: 633, largeOperand: false },
    // 789 obf: bootstrap.ww._rov
    _coordz_fine: { opcode: 917, largeOperand: false },
    // 789 obf: bootstrap.ww._rox
    _coordlevel_fine: { opcode: 1048, largeOperand: false },
    // 789 obf: bootstrap.ww._roy
    _movecoord_fine: { opcode: 545, largeOperand: false },
    // 789 obf: bootstrap.ww._roz
    _coord_gridtofine: { opcode: 154, largeOperand: false },
    // 789 obf: bootstrap.ww._rpa
    _coord_finetogrid: { opcode: 747, largeOperand: false },
    // 789 obf: bootstrap.ww._rpc
    field_2098: { opcode: 278, largeOperand: false },
    // 789 obf: bootstrap.ww._rpd
    field_2099: { opcode: 397, largeOperand: false },
    // 789 obf: bootstrap.ww._rpe
    _map_members: { opcode: 532, largeOperand: false },
    // 789 obf: bootstrap.ww._rpf
    field_2100: { opcode: 91, largeOperand: false },
    // 789 obf: bootstrap.ww._rph
    _map_loadedpercent: { opcode: 546, largeOperand: false },
    // 789 obf: bootstrap.ww._rpj
    _invother_getobj: { opcode: 1104, largeOperand: false },
    // 789 obf: bootstrap.ww._rpk
    _invother_getnum: { opcode: 703, largeOperand: false },
    // 789 obf: bootstrap.ww._rpm
    _invother_total: { opcode: 643, largeOperand: false },
    // 789 obf: bootstrap.ww._rpn
    _staffmodlevel: { opcode: 396, largeOperand: false },
    // 789 obf: bootstrap.ww._rpp
    _reboottimer: { opcode: 191, largeOperand: false },
    // 789 obf: bootstrap.ww._rpq
    _map_world: { opcode: 348, largeOperand: false },
    // 789 obf: bootstrap.ww._rpr
    _runenergy_visible: { opcode: 101, largeOperand: false },
    // 789 obf: bootstrap.ww._rps
    _runweight_visible: { opcode: 638, largeOperand: false },
    // 789 obf: bootstrap.ww._rpu
    field_2101: { opcode: 742, largeOperand: false },
    // 789 obf: bootstrap.ww._rpw
    field_2102: { opcode: 827, largeOperand: false },
    // 789 obf: bootstrap.ww._rpx
    _playermember: { opcode: 1098, largeOperand: false },
    // 789 obf: bootstrap.ww._rpz
    _comlevel_active: { opcode: 206, largeOperand: false },
    // 789 obf: bootstrap.ww._rqa
    _gender: { opcode: 968, largeOperand: false },
    // 789 obf: bootstrap.ww._rqc
    _map_quickchat: { opcode: 799, largeOperand: false },
    // 789 obf: bootstrap.ww._rqe
    _inv_freespace: { opcode: 404, largeOperand: false },
    // 789 obf: bootstrap.ww._rqg
    _inv_totalparam: { opcode: 798, largeOperand: false },
    // 789 obf: bootstrap.ww._rqi
    _inv_totalparam_stack: { opcode: 637, largeOperand: false },
    // 789 obf: bootstrap.ww._rqj
    _map_lang: { opcode: 513, largeOperand: false },
    // 789 obf: bootstrap.ww._rql
    _movecoord: { opcode: 689, largeOperand: false },
    // 789 obf: bootstrap.ww._rqm
    _affiliate: { opcode: 982, largeOperand: false },
    // 789 obf: bootstrap.ww._rqo
    _profile_cpu: { opcode: 273, largeOperand: false },
    // 789 obf: bootstrap.ww._rqp
    _playerdemo: { opcode: 1028, largeOperand: false },
    // 789 obf: bootstrap.ww._rqr
    _applet_hasfocus: { opcode: 300, largeOperand: false },
    // 789 obf: bootstrap.ww._rqs
    _frombilling: { opcode: 202, largeOperand: false },
    // 789 obf: bootstrap.ww._rqt
    _get_mousex: { opcode: 558, largeOperand: false },
    // 789 obf: bootstrap.ww._rqu
    _get_mousey: { opcode: 627, largeOperand: false },
    // 789 obf: bootstrap.ww._rqv
    _get_active_minimenu_entry: { opcode: 32, largeOperand: false },
    // 789 obf: bootstrap.ww._rqx
    _get_second_minimenu_entry: { opcode: 341, largeOperand: false },
    // 789 obf: bootstrap.ww._rqz
    _get_minimenu_length: { opcode: 1100, largeOperand: false },
    // 789 obf: bootstrap.ww._rra
    field_2103: { opcode: 296, largeOperand: false },
    // 789 obf: bootstrap.ww._rrc
    field_2104: { opcode: 440, largeOperand: false },
    // 789 obf: bootstrap.ww._rrd
    _get_currentcursor: { opcode: 497, largeOperand: false },
    // 789 obf: bootstrap.ww._rrf
    _get_selfyangle: { opcode: 12, largeOperand: false },
    // 789 obf: bootstrap.ww._rrh
    _map_isowner: { opcode: 27, largeOperand: false },
    // 789 obf: bootstrap.ww._rri
    _get_mousebuttons: { opcode: 919, largeOperand: false },
    // 789 obf: bootstrap.ww._rrj
    _self_player_uid: { opcode: 915, largeOperand: false },
    // 789 obf: bootstrap.ww._rrk
    _get_minimenu_target: { opcode: 490, largeOperand: false },
    // 789 obf: bootstrap.ww._rrm
    field_2105: { opcode: 514, largeOperand: false },
    // 789 obf: bootstrap.ww._rrn
    field_2106: { opcode: 227, largeOperand: false },
    // 789 obf: bootstrap.ww._rrp
    field_2107: { opcode: 498, largeOperand: false },
    // 789 obf: bootstrap.ww._rrr
    field_2108: { opcode: 1022, largeOperand: false },
    // 789 obf: bootstrap.ww._rrt
    _enum_getoutputcount: { opcode: 427, largeOperand: false },
    // 789 obf: bootstrap.ww._rrv
    field_2109: { opcode: 696, largeOperand: false },
    // 789 obf: bootstrap.ww._rrw
    field_2110: { opcode: 995, largeOperand: false },
    // 789 obf: bootstrap.ww._rrx
    field_2111: { opcode: 1094, largeOperand: false },
    // 789 obf: bootstrap.ww._rrz
    field_2112: { opcode: 1088, largeOperand: false },
    // 789 obf: bootstrap.ww._rsb
    _friend_count: { opcode: 403, largeOperand: false },
    // 789 obf: bootstrap.ww._rsd
    _friend_getname: { opcode: 587, largeOperand: false },
    // 789 obf: bootstrap.ww._rse
    _friend_getworld: { opcode: 738, largeOperand: false },
    // 789 obf: bootstrap.ww._rsg
    _friend_getrank: { opcode: 694, largeOperand: false },
    // 789 obf: bootstrap.ww._rsi
    _friend_getnotes: { opcode: 644, largeOperand: false },
    // 789 obf: bootstrap.ww._rsk
    _friend_getworldflags: { opcode: 1095, largeOperand: false },
    // 789 obf: bootstrap.ww._rsm
    _friend_test: { opcode: 806, largeOperand: false },
    // 789 obf: bootstrap.ww._rso
    _friend_getworldname: { opcode: 903, largeOperand: false },
    // 789 obf: bootstrap.ww._rsp
    _clan_getchatdisplayname: { opcode: 990, largeOperand: false },
    // 789 obf: bootstrap.ww._rsr
    _clan_getchatcount: { opcode: 103, largeOperand: false },
    // 789 obf: bootstrap.ww._rss
    _clan_getchatusername: { opcode: 838, largeOperand: false },
    // 789 obf: bootstrap.ww._rst
    _clan_getchatuserworld: { opcode: 624, largeOperand: false },
    // 789 obf: bootstrap.ww._rsu
    _clan_getchatuserrank: { opcode: 167, largeOperand: false },
    // 789 obf: bootstrap.ww._rsv
    _clan_getchatminkick: { opcode: 33, largeOperand: false },
    // 789 obf: bootstrap.ww._rsx
    _clan_getchatrank: { opcode: 24, largeOperand: false },
    // 789 obf: bootstrap.ww._rsz
    field_2113: { opcode: 652, largeOperand: false },
    // 789 obf: bootstrap.ww._rta
    _ignore_getname: { opcode: 1074, largeOperand: false },
    // 789 obf: bootstrap.ww._rtc
    _ignore_getnotes: { opcode: 214, largeOperand: false },
    // 789 obf: bootstrap.ww._rte
    _ignore_test: { opcode: 209, largeOperand: false },
    // 789 obf: bootstrap.ww._rtf
    _clan_isself: { opcode: 1103, largeOperand: false },
    // 789 obf: bootstrap.ww._rth
    _clan_getchatownername: { opcode: 1071, largeOperand: false },
    // 789 obf: bootstrap.ww._rti
    _clan_getchatuserworldname: { opcode: 365, largeOperand: false },
    // 789 obf: bootstrap.ww._rtk
    _friend_platform: { opcode: 963, largeOperand: false },
    // 789 obf: bootstrap.ww._rtm
    _friend_getslotfromname: { opcode: 372, largeOperand: false },
    // 789 obf: bootstrap.ww._rto
    _ignore_getslotfromname: { opcode: 596, largeOperand: false },
    // 789 obf: bootstrap.ww._rtp
    _playercountry: { opcode: 690, largeOperand: false },
    // 789 obf: bootstrap.ww._rtr
    _ignore_is_temp: { opcode: 219, largeOperand: false },
    // 789 obf: bootstrap.ww._rtt
    _clan_getchatusername_unfiltered: { opcode: 282, largeOperand: false },
    // 789 obf: bootstrap.ww._rtu
    _ignore_getname_unfiltered: { opcode: 1000, largeOperand: false },
    // 789 obf: bootstrap.ww._rtw
    _friend_is_referrer: { opcode: 774, largeOperand: false },
    // 789 obf: bootstrap.ww._rtx
    _friend_is_referred: { opcode: 515, largeOperand: false },
    // 789 obf: bootstrap.ww._rty
    _activeclansettings_find_listened: { opcode: 324, largeOperand: false },
    // 789 obf: bootstrap.ww._rtz
    _activeclansettings_find_affined: { opcode: 126, largeOperand: false },
    // 789 obf: bootstrap.ww._rub
    _activeclansettings_getclanname: { opcode: 998, largeOperand: false },
    // 789 obf: bootstrap.ww._rud
    _activeclansettings_getallowunaffined: { opcode: 654, largeOperand: false },
    // 789 obf: bootstrap.ww._ruf
    _activeclansettings_getranktalk: { opcode: 956, largeOperand: false },
    // 789 obf: bootstrap.ww._rug
    _activeclansettings_getrankkick: { opcode: 918, largeOperand: false },
    // 789 obf: bootstrap.ww._ruh
    _activeclansettings_getranklootshare: { opcode: 730, largeOperand: false },
    // 789 obf: bootstrap.ww._ruj
    _activeclansettings_getcoinshare: { opcode: 1129, largeOperand: false },
    // 789 obf: bootstrap.ww._rul
    _activeclansettings_getaffinedcount: { opcode: 434, largeOperand: false },
    // 789 obf: bootstrap.ww._run
    _activeclansettings_getaffineddisplayname: { opcode: 67, largeOperand: false },
    // 789 obf: bootstrap.ww._rup
    _activeclansettings_getaffinedrank: { opcode: 745, largeOperand: false },
    // 789 obf: bootstrap.ww._ruq
    _activeclansettings_getaffinedmuted: { opcode: 428, largeOperand: false },
    // 789 obf: bootstrap.ww._rur
    _activeclansettings_getbannedcount: { opcode: 391, largeOperand: false },
    // 789 obf: bootstrap.ww._rus
    _activeclansettings_getbanneddisplayname: { opcode: 736, largeOperand: false },
    // 789 obf: bootstrap.ww._ruu
    _activeclansettings_getaffinedextrainfo: { opcode: 943, largeOperand: false },
    // 789 obf: bootstrap.ww._ruv
    _activeclansettings_getcurrentowner_slot: { opcode: 310, largeOperand: false },
    // 789 obf: bootstrap.ww._rux
    _activeclansettings_getreplacementowner_slot: { opcode: 492, largeOperand: false },
    // 789 obf: bootstrap.ww._ruz
    _activeclansettings_getaffinedslot: { opcode: 106, largeOperand: false },
    // 789 obf: bootstrap.ww._rvb
    _activeclansettings_getsortedaffinedslot: { opcode: 902, largeOperand: false },
    // 789 obf: bootstrap.ww._rvd
    _activeclansettings_getaffinedjoinruneday: { opcode: 616, largeOperand: false },
    // 789 obf: bootstrap.ww._rve
    _activeclanchannel_find_listened: { opcode: 981, largeOperand: false },
    // 789 obf: bootstrap.ww._rvf
    _activeclanchannel_find_affined: { opcode: 672, largeOperand: false },
    // 789 obf: bootstrap.ww._rvg
    _activeclanchannel_getclanname: { opcode: 574, largeOperand: false },
    // 789 obf: bootstrap.ww._rvi
    _activeclanchannel_getrankkick: { opcode: 586, largeOperand: false },
    // 789 obf: bootstrap.ww._rvk
    _activeclanchannel_getranktalk: { opcode: 237, largeOperand: false },
    // 789 obf: bootstrap.ww._rvm
    _activeclanchannel_getusercount: { opcode: 1115, largeOperand: false },
    // 789 obf: bootstrap.ww._rvn
    _activeclanchannel_getuserdisplayname: { opcode: 80, largeOperand: false },
    // 789 obf: bootstrap.ww._rvp
    _activeclanchannel_getuserrank: { opcode: 23, largeOperand: false },
    // 789 obf: bootstrap.ww._rvr
    _activeclanchannel_getuserworld: { opcode: 688, largeOperand: false },
    // 789 obf: bootstrap.ww._rvt
    _activeclanchannel_getuserslot: { opcode: 198, largeOperand: false },
    // 789 obf: bootstrap.ww._rvv
    _activeclanchannel_getsorteduserslot: { opcode: 105, largeOperand: false },
    // 789 obf: bootstrap.ww._rvw
    _clanprofile_find: { opcode: 648, largeOperand: false },
    // 789 obf: bootstrap.ww._rvx
    field_2114: { opcode: 259, largeOperand: false },
    // 789 obf: bootstrap.ww._rvy
    field_2115: { opcode: 639, largeOperand: false },
    // 789 obf: bootstrap.ww._rvz
    field_2116: { opcode: 1101, largeOperand: false },
    // 789 obf: bootstrap.ww._rwb
    field_2117: { opcode: 942, largeOperand: false },
    // 789 obf: bootstrap.ww._rwc
    field_2118: { opcode: 781, largeOperand: false },
    // 789 obf: bootstrap.ww._rwd
    field_2119: { opcode: 776, largeOperand: false },
    // 789 obf: bootstrap.ww._rwe
    field_2120: { opcode: 508, largeOperand: false },
    // 789 obf: bootstrap.ww._rwf
    field_2121: { opcode: 855, largeOperand: false },
    // 789 obf: bootstrap.ww._rwh
    field_2122: { opcode: 924, largeOperand: false },
    // 789 obf: bootstrap.ww._rwj
    field_2123: { opcode: 1036, largeOperand: false },
    // 789 obf: bootstrap.ww._rwk
    _add: { opcode: 604, largeOperand: false },
    // 789 obf: bootstrap.ww._rwm
    _sub: { opcode: 1067, largeOperand: false },
    // 789 obf: bootstrap.ww._rwn
    _multiply: { opcode: 724, largeOperand: false },
    // 789 obf: bootstrap.ww._rwp
    _divide: { opcode: 803, largeOperand: false },
    // 789 obf: bootstrap.ww._rwr
    _random: { opcode: 959, largeOperand: false },
    // 789 obf: bootstrap.ww._rws
    _randominc: { opcode: 272, largeOperand: false },
    // 789 obf: bootstrap.ww._rwt
    _interpolate: { opcode: 939, largeOperand: false },
    // 789 obf: bootstrap.ww._rwv
    _addpercent: { opcode: 47, largeOperand: false },
    // 789 obf: bootstrap.ww._rwx
    _setbit: { opcode: 718, largeOperand: false },
    // 789 obf: bootstrap.ww._rwz
    _clearbit: { opcode: 429, largeOperand: false },
    // 789 obf: bootstrap.ww._rxb
    _testbit: { opcode: 414, largeOperand: false },
    // 789 obf: bootstrap.ww._rxc
    _modulo: { opcode: 215, largeOperand: false },
    // 789 obf: bootstrap.ww._rxe
    _pow: { opcode: 842, largeOperand: false },
    // 789 obf: bootstrap.ww._rxg
    _invpow: { opcode: 589, largeOperand: false },
    // 789 obf: bootstrap.ww._rxh
    _and: { opcode: 129, largeOperand: false },
    // 789 obf: bootstrap.ww._rxj
    _or: { opcode: 721, largeOperand: false },
    // 789 obf: bootstrap.ww._rxk
    _min: { opcode: 1065, largeOperand: false },
    // 789 obf: bootstrap.ww._rxm
    _max: { opcode: 1113, largeOperand: false },
    // 789 obf: bootstrap.ww._rxn
    _scale: { opcode: 376, largeOperand: false },
    // 789 obf: bootstrap.ww._rxp
    _random_sound_pitch: { opcode: 571, largeOperand: false },
    // 789 obf: bootstrap.ww._rxq
    _hsvtorgb: { opcode: 867, largeOperand: false },
    // 789 obf: bootstrap.ww._rxs
    _not: { opcode: 601, largeOperand: false },
    // 789 obf: bootstrap.ww._rxt
    _append_num: { opcode: 141, largeOperand: false },
    // 789 obf: bootstrap.ww._rxv
    _append: { opcode: 34, largeOperand: false },
    // 789 obf: bootstrap.ww._rxw
    _append_signnum: { opcode: 457, largeOperand: false },
    // 789 obf: bootstrap.ww._rxy
    _get_col_tag: { opcode: 145, largeOperand: false },
    // 789 obf: bootstrap.ww._rya
    _lowercase: { opcode: 615, largeOperand: false },
    // 789 obf: bootstrap.ww._ryb
    _fromdate: { opcode: 707, largeOperand: false },
    // 789 obf: bootstrap.ww._ryc
    _text_gender: { opcode: 1024, largeOperand: false },
    // 789 obf: bootstrap.ww._rye
    _tostring: { opcode: 727, largeOperand: false },
    // 789 obf: bootstrap.ww._ryg
    _compare: { opcode: 985, largeOperand: false },
    // 789 obf: bootstrap.ww._ryi
    _paraheight: { opcode: 948, largeOperand: false },
    // 789 obf: bootstrap.ww._ryk
    _parawidth: { opcode: 502, largeOperand: false },
    // 789 obf: bootstrap.ww._rym
    _text_switch: { opcode: 761, largeOperand: false },
    // 789 obf: bootstrap.ww._ryn
    _escape: { opcode: 771, largeOperand: false },
    // 789 obf: bootstrap.ww._ryp
    _append_char: { opcode: 830, largeOperand: false },
    // 789 obf: bootstrap.ww._ryr
    _char_isprintable: { opcode: 2, largeOperand: false },
    // 789 obf: bootstrap.ww._rys
    _char_isalphanumeric: { opcode: 597, largeOperand: false },
    // 789 obf: bootstrap.ww._ryu
    _char_isalpha: { opcode: 143, largeOperand: false },
    // 789 obf: bootstrap.ww._ryv
    _char_isnumeric: { opcode: 1083, largeOperand: false },
    // 789 obf: bootstrap.ww._ryw
    _string_length: { opcode: 884, largeOperand: false },
    // 789 obf: bootstrap.ww._ryy
    _substring: { opcode: 782, largeOperand: false },
    // 789 obf: bootstrap.ww._ryz
    _removetags: { opcode: 679, largeOperand: false },
    // 789 obf: bootstrap.ww._rza
    _string_indexof_char: { opcode: 295, largeOperand: false },
    // 789 obf: bootstrap.ww._rzb
    _string_indexof_string: { opcode: 677, largeOperand: false },
    // 789 obf: bootstrap.ww._rzd
    _char_tolowercase: { opcode: 649, largeOperand: false },
    // 789 obf: bootstrap.ww._rze
    _char_touppercase: { opcode: 848, largeOperand: false },
    // 789 obf: bootstrap.ww._rzg
    _tostring_localised: { opcode: 1042, largeOperand: false },
    // 789 obf: bootstrap.ww._rzi
    _stringwidth: { opcode: 438, largeOperand: false },
    // 789 obf: bootstrap.ww._rzk
    _string_distance: { opcode: 108, largeOperand: false },
    // 789 obf: bootstrap.ww._rzl
    _format_datetime_from_minutes: { opcode: 1027, largeOperand: false },
    // 789 obf: bootstrap.ww._rzm
    _clanforumqfc_tostring: { opcode: 590, largeOperand: false },
    // 789 obf: bootstrap.ww._rzo
    _oc_name: { opcode: 78, largeOperand: false },
    // 789 obf: bootstrap.ww._rzp
    _oc_op: { opcode: 845, largeOperand: false },
    // 789 obf: bootstrap.ww._rzr
    _oc_iop: { opcode: 189, largeOperand: false },
    // 789 obf: bootstrap.ww._rzs
    _oc_cost: { opcode: 610, largeOperand: false },
    // 789 obf: bootstrap.ww._rzt
    _oc_stackable: { opcode: 904, largeOperand: false },
    // 789 obf: bootstrap.ww._rzu
    _oc_category: { opcode: 1038, largeOperand: false },
    // 789 obf: bootstrap.ww._rzw
    _oc_cert: { opcode: 584, largeOperand: false },
    // 789 obf: bootstrap.ww._rzx
    _oc_uncert: { opcode: 851, largeOperand: false },
    // 789 obf: bootstrap.ww._rzz
    _oc_shard: { opcode: 595, largeOperand: false },
    // 789 obf: bootstrap.ww._sab
    _oc_unshard: { opcode: 542, largeOperand: false },
    // 789 obf: bootstrap.ww._sad
    _oc_shardcount: { opcode: 290, largeOperand: false },
    // 789 obf: bootstrap.ww._saf
    _oc_wearpos: { opcode: 820, largeOperand: false },
    // 789 obf: bootstrap.ww._sah
    _oc_wearpos2: { opcode: 1108, largeOperand: false },
    // 789 obf: bootstrap.ww._saj
    _oc_wearpos3: { opcode: 708, largeOperand: false },
    // 789 obf: bootstrap.ww._sak
    _oc_members: { opcode: 88, largeOperand: false },
    // 789 obf: bootstrap.ww._sam
    _oc_param: { opcode: 920, largeOperand: false },
    // 789 obf: bootstrap.ww._sao
    _oc_icursor: { opcode: 907, largeOperand: false },
    // 789 obf: bootstrap.ww._saq
    _oc_multistacksize: { opcode: 134, largeOperand: false },
    // 789 obf: bootstrap.ww._sas
    _oc_find: { opcode: 261, largeOperand: false },
    // 789 obf: bootstrap.ww._sau
    _oc_findnext: { opcode: 837, largeOperand: false },
    // 789 obf: bootstrap.ww._saw
    _oc_minimenu_colour_overridden: { opcode: 45, largeOperand: false },
    // 789 obf: bootstrap.ww._sax
    _oc_minimenu_colour: { opcode: 223, largeOperand: false },
    // 789 obf: bootstrap.ww._saz
    _nc_param: { opcode: 95, largeOperand: false },
    // 789 obf: bootstrap.ww._sba
    _lc_param: { opcode: 389, largeOperand: false },
    // 789 obf: bootstrap.ww._sbb
    _struct_param: { opcode: 346, largeOperand: false },
    // 789 obf: bootstrap.ww._sbd
    _seq_param: { opcode: 239, largeOperand: false },
    // 789 obf: bootstrap.ww._sbf
    _seqlength: { opcode: 275, largeOperand: false },
    // 789 obf: bootstrap.ww._sbh
    _bas_getanim_ready: { opcode: 14, largeOperand: false },
    // 789 obf: bootstrap.ww._sbj
    _chat_getfilter_public: { opcode: 213, largeOperand: false },
    // 789 obf: bootstrap.ww._sbl
    field_2124: { opcode: 22, largeOperand: false },
    // 789 obf: bootstrap.ww._sbn
    field_2125: { opcode: 349, largeOperand: false },
    // 789 obf: bootstrap.ww._sbo
    _chat_getfilter_private: { opcode: 646, largeOperand: false },
    // 789 obf: bootstrap.ww._sbp
    _chat_playername: { opcode: 163, largeOperand: false },
    // 789 obf: bootstrap.ww._sbq
    _chat_getfilter_trade: { opcode: 504, largeOperand: false },
    // 789 obf: bootstrap.ww._sbr
    _chat_gethistorylength: { opcode: 1026, largeOperand: false },
    // 789 obf: bootstrap.ww._sbs
    _chat_getnextuid: { opcode: 983, largeOperand: false },
    // 789 obf: bootstrap.ww._sbu
    _chat_getprevuid: { opcode: 1030, largeOperand: false },
    // 789 obf: bootstrap.ww._sbw
    _chat_playername_unfiltered: { opcode: 847, largeOperand: false },
    // 789 obf: bootstrap.ww._sbx
    _chatcat_getdesc: { opcode: 551, largeOperand: false },
    // 789 obf: bootstrap.ww._sbz
    _chatcat_getsubcatcount: { opcode: 695, largeOperand: false },
    // 789 obf: bootstrap.ww._scb
    _chatcat_getsubcat: { opcode: 333, largeOperand: false },
    // 789 obf: bootstrap.ww._scd
    _chatcat_getphrasecount: { opcode: 516, largeOperand: false },
    // 789 obf: bootstrap.ww._scf
    _chatcat_getphrase: { opcode: 89, largeOperand: false },
    // 789 obf: bootstrap.ww._scg
    _chatphrase_gettext: { opcode: 581, largeOperand: false },
    // 789 obf: bootstrap.ww._sch
    _chatphrase_getautoresponsecount: { opcode: 451, largeOperand: false },
    // 789 obf: bootstrap.ww._scj
    _chatphrase_getautoresponse: { opcode: 772, largeOperand: false },
    // 789 obf: bootstrap.ww._scl
    _chatcat_getsubcatshortcut: { opcode: 473, largeOperand: false },
    // 789 obf: bootstrap.ww._scm
    _chatcat_getphraseshortcut: { opcode: 719, largeOperand: false },
    // 789 obf: bootstrap.ww._sco
    _chatcat_findsubcatbyshortcut: { opcode: 712, largeOperand: false },
    // 789 obf: bootstrap.ww._scq
    _chatcat_findphrasebyshortcut: { opcode: 94, largeOperand: false },
    // 789 obf: bootstrap.ww._scr
    _chatphrase_getdynamiccommandcount: { opcode: 390, largeOperand: false },
    // 789 obf: bootstrap.ww._sct
    _chatphrase_getdynamiccommand: { opcode: 805, largeOperand: false },
    // 789 obf: bootstrap.ww._scv
    _chatphrase_getdynamiccommandparam_enum: { opcode: 993, largeOperand: false },
    // 789 obf: bootstrap.ww._scx
    _chatphrase_find: { opcode: 1096, largeOperand: false },
    // 789 obf: bootstrap.ww._scy
    _chatphrase_findnext: { opcode: 238, largeOperand: false },
    // 789 obf: bootstrap.ww._sda
    _keyheld_alt: { opcode: 1068, largeOperand: false },
    // 789 obf: bootstrap.ww._sdb
    _keyheld_ctrl: { opcode: 130, largeOperand: false },
    // 789 obf: bootstrap.ww._sdd
    _keyheld_shift: { opcode: 535, largeOperand: false },
    // 789 obf: bootstrap.ww._sdf
    _worldmap_3dview_active: { opcode: 360, largeOperand: false },
    // 789 obf: bootstrap.ww._sdh
    _worldmap_3dview_getcoordfine: { opcode: 301, largeOperand: false },
    // 789 obf: bootstrap.ww._sdi
    _worldmap_3dview_getloddistance: { opcode: 270, largeOperand: false },
    // 789 obf: bootstrap.ww._sdj
    _worldmap_getcategorypriority: { opcode: 336, largeOperand: false },
    // 789 obf: bootstrap.ww._sdk
    _worldmap_3dview_gettextfont: { opcode: 442, largeOperand: false },
    // 789 obf: bootstrap.ww._sdl
    _worldmap_3dview_getscreenposition: { opcode: 1011, largeOperand: false },
    // 789 obf: bootstrap.ww._sdn
    _worldmap_getdisabletextsize: { opcode: 486, largeOperand: false },
    // 789 obf: bootstrap.ww._sdp
    _worldmap_getdisabletype: { opcode: 528, largeOperand: false },
    // 789 obf: bootstrap.ww._sdr
    _worldmap_getzoom: { opcode: 861, largeOperand: false },
    // 789 obf: bootstrap.ww._sdt
    _worldmap_getmap: { opcode: 826, largeOperand: false },
    // 789 obf: bootstrap.ww._sdv
    _worldmap_getmapname: { opcode: 785, largeOperand: false },
    // 789 obf: bootstrap.ww._sdw
    _worldmap_getsize: { opcode: 1061, largeOperand: false },
    // 789 obf: bootstrap.ww._sdy
    _worldmap_getdisplayposition: { opcode: 279, largeOperand: false },
    // 789 obf: bootstrap.ww._sea
    _worldmap_getconfigorigin: { opcode: 321, largeOperand: false },
    // 789 obf: bootstrap.ww._sec
    _worldmap_getconfigsize: { opcode: 664, largeOperand: false },
    // 789 obf: bootstrap.ww._see
    _worldmap_getconfigbounds: { opcode: 285, largeOperand: false },
    // 789 obf: bootstrap.ww._sef
    _worldmap_listelement_start: { opcode: 303, largeOperand: false },
    // 789 obf: bootstrap.ww._seg
    _worldmap_listelement_next: { opcode: 418, largeOperand: false },
    // 789 obf: bootstrap.ww._sei
    _worldmap_coordinmap: { opcode: 875, largeOperand: false },
    // 789 obf: bootstrap.ww._sek
    _worldmap_getconfigzoom: { opcode: 525, largeOperand: false },
    // 789 obf: bootstrap.ww._sem
    _worldmap_isloaded: { opcode: 999, largeOperand: false },
    // 789 obf: bootstrap.ww._seo
    _worldmap_getsourceposition: { opcode: 778, largeOperand: false },
    // 789 obf: bootstrap.ww._ses
    _worldmap_getdisplaycoord: { opcode: 889, largeOperand: false },
    // 789 obf: bootstrap.ww._seu
    _worldmap_getsourcecoord: { opcode: 905, largeOperand: false },
    // 789 obf: bootstrap.ww._sev
    _worldmap_getdisableelements: { opcode: 62, largeOperand: false },
    // 789 obf: bootstrap.ww._sew
    _worldmap_getdisableelementcategory: { opcode: 641, largeOperand: false },
    // 789 obf: bootstrap.ww._sey
    _worldmap_getdisableelement: { opcode: 737, largeOperand: false },
    // 789 obf: bootstrap.ww._sfa
    _worldmap_getcurrentmap: { opcode: 175, largeOperand: false },
    // 789 obf: bootstrap.ww._sfc
    _worldmap_findnearestelement: { opcode: 311, largeOperand: false },
    // 789 obf: bootstrap.ww._sfd
    _fullscreen_enter: { opcode: 951, largeOperand: false },
    // 789 obf: bootstrap.ww._sff
    _fullscreen_modecount: { opcode: 363, largeOperand: false },
    // 789 obf: bootstrap.ww._sfg
    _fullscreen_getmode: { opcode: 472, largeOperand: false },
    // 789 obf: bootstrap.ww._sfh
    _fullscreen_lastmode: { opcode: 43, largeOperand: false },
    // 789 obf: bootstrap.ww._sfj
    _getwindowmode: { opcode: 378, largeOperand: false },
    // 789 obf: bootstrap.ww._sfl
    _getdefaultwindowmode: { opcode: 207, largeOperand: false },
    // 789 obf: bootstrap.ww._sfm
    _spline_length: { opcode: 791, largeOperand: false },
    // 789 obf: bootstrap.ww._sfn
    field_2126: { opcode: 977, largeOperand: false },
    // 789 obf: bootstrap.ww._sfp
    _minimenuopen: { opcode: 777, largeOperand: false },
    // 789 obf: bootstrap.ww._sfr
    _getclipboard: { opcode: 99, largeOperand: false },
    // 789 obf: bootstrap.ww._sfs
    field_2127: { opcode: 802, largeOperand: false },
    // 789 obf: bootstrap.ww._sft
    field_2128: { opcode: 35, largeOperand: false },
    // 789 obf: bootstrap.ww._sfu
    field_2129: { opcode: 611, largeOperand: false },
    // 789 obf: bootstrap.ww._sfw
    _is_gamescreen_state: { opcode: 877, largeOperand: false },
    // 789 obf: bootstrap.ww._sfx
    field_2130: { opcode: 186, largeOperand: false },
    // 789 obf: bootstrap.ww._sfy
    field_2131: { opcode: 0, largeOperand: false },
    // 789 obf: bootstrap.ww._sga
    field_2132: { opcode: 560, largeOperand: false },
    // 789 obf: bootstrap.ww._sgc
    _cam_getangle_xa: { opcode: 887, largeOperand: false },
    // 789 obf: bootstrap.ww._sgd
    _cam_getangle_ya: { opcode: 112, largeOperand: false },
    // 789 obf: bootstrap.ww._sge
    _cam_getfollowheight: { opcode: 468, largeOperand: false },
    // 789 obf: bootstrap.ww._sgf
    _cam2_getcontrolmode: { opcode: 277, largeOperand: false },
    // 789 obf: bootstrap.ww._sgh
    _cam2_getlookatmode: { opcode: 435, largeOperand: false },
    // 789 obf: bootstrap.ww._sgi
    _cam2_getpositionmode: { opcode: 790, largeOperand: false },
    // 789 obf: bootstrap.ww._sgj
    _cam2_getpositionentity_angleoffsets: { opcode: 865, largeOperand: false },
    // 789 obf: bootstrap.ww._sgl
    field_2133: { opcode: 86, largeOperand: false },
    // 789 obf: bootstrap.ww._sgn
    _cam2_getpositionentity_lookatangleoffsets: { opcode: 344, largeOperand: false },
    // 789 obf: bootstrap.ww._sgo
    _cam2_getpositionentity_lookatangle: { opcode: 598, largeOperand: false },
    // 789 obf: bootstrap.ww._sgp
    _cam2_getpositionentity_lookatdistance: { opcode: 510, largeOperand: false },
    // 789 obf: bootstrap.ww._sgr
    _cam2_addeffect_ztilt: { opcode: 436, largeOperand: false },
    // 789 obf: bootstrap.ww._sgs
    _cam2_isenabled: { opcode: 931, largeOperand: false },
    // 789 obf: bootstrap.ww._sgt
    _cam2_legacycam_ready: { opcode: 704, largeOperand: false },
    // 789 obf: bootstrap.ww._sgv
    _cam_modeisfollowplayer: { opcode: 788, largeOperand: false },
    // 789 obf: bootstrap.ww._sgx
    _login_reply: { opcode: 888, largeOperand: false },
    // 789 obf: bootstrap.ww._sgz
    _login_hoptime: { opcode: 1045, largeOperand: false },
    // 789 obf: bootstrap.ww._shb
    _login_ban_duration: { opcode: 260, largeOperand: false },
    // 789 obf: bootstrap.ww._shd
    _create_reply: { opcode: 1125, largeOperand: false },
    // 789 obf: bootstrap.ww._she
    _create_email_validate_reply: { opcode: 543, largeOperand: false },
    // 789 obf: bootstrap.ww._shg
    _create_name_validate_reply: { opcode: 901, largeOperand: false },
    // 789 obf: bootstrap.ww._shh
    _create_suggest_name_reply: { opcode: 379, largeOperand: false },
    // 789 obf: bootstrap.ww._shj
    _create_connect_reply: { opcode: 1112, largeOperand: false },
    // 789 obf: bootstrap.ww._shk
    _login_disallowresult: { opcode: 184, largeOperand: false },
    // 789 obf: bootstrap.ww._shl
    _lobby_entergamereply: { opcode: 7, largeOperand: false },
    // 789 obf: bootstrap.ww._shn
    _lobby_enterlobbyreply: { opcode: 858, largeOperand: false },
    // 789 obf: bootstrap.ww._shp
    field_2134: { opcode: 160, largeOperand: false },
    // 789 obf: bootstrap.ww._shr
    field_2135: { opcode: 910, largeOperand: false },
    // 789 obf: bootstrap.ww._sht
    _create_under13: { opcode: 220, largeOperand: false },
    // 789 obf: bootstrap.ww._shv
    _login_last_transfer_reply: { opcode: 119, largeOperand: false },
    // 789 obf: bootstrap.ww._shx
    _login_inprogress: { opcode: 569, largeOperand: false },
    // 789 obf: bootstrap.ww._shy
    _login_queue_position: { opcode: 787, largeOperand: false },
    // 789 obf: bootstrap.ww._sia
    _login_disallowtrigger: { opcode: 195, largeOperand: false },
    // 789 obf: bootstrap.ww._sic
    _create_get_email: { opcode: 217, largeOperand: false },
    // 789 obf: bootstrap.ww._sid
    _login_accountappeal: { opcode: 831, largeOperand: false },
    // 789 obf: bootstrap.ww._sie
    _detailget_brightness: { opcode: 455, largeOperand: false },
    // 789 obf: bootstrap.ww._sig
    field_2136: { opcode: 161, largeOperand: false },
    // 789 obf: bootstrap.ww._sih
    _detailget_grounddecor_on: { opcode: 1039, largeOperand: false },
    // 789 obf: bootstrap.ww._sii
    _detailget_idleanims_many: { opcode: 485, largeOperand: false },
    // 789 obf: bootstrap.ww._sik
    _detailget_flickering_on: { opcode: 635, largeOperand: false },
    // 789 obf: bootstrap.ww._sil
    _detailget_spotshadows_on: { opcode: 152, largeOperand: false },
    // 789 obf: bootstrap.ww._sim
    _detailget_hardshadows: { opcode: 474, largeOperand: false },
    // 789 obf: bootstrap.ww._sio
    _detailget_shadowquality: { opcode: 749, largeOperand: false },
    // 789 obf: bootstrap.ww._sip
    _detailget_lightdetail_high: { opcode: 521, largeOperand: false },
    // 789 obf: bootstrap.ww._sir
    _detailget_waterdetail_high: { opcode: 361, largeOperand: false },
    // 789 obf: bootstrap.ww._sit
    _detailget_fog_on: { opcode: 716, largeOperand: false },
    // 789 obf: bootstrap.ww._siv
    _detailget_antialiasing: { opcode: 954, largeOperand: false },
    // 789 obf: bootstrap.ww._siw
    _detailget_antialiasing_quality: { opcode: 945, largeOperand: false },
    // 789 obf: bootstrap.ww._siy
    _detailget_stereo: { opcode: 267, largeOperand: false },
    // 789 obf: bootstrap.ww._siz
    _detailget_soundvol: { opcode: 1032, largeOperand: false },
    // 789 obf: bootstrap.ww._sja
    _detailget_musicvol: { opcode: 19, largeOperand: false },
    // 789 obf: bootstrap.ww._sjb
    _detailget_bgsoundvol: { opcode: 656, largeOperand: false },
    // 789 obf: bootstrap.ww._sjd
    _detailget_particles: { opcode: 393, largeOperand: false },
    // 789 obf: bootstrap.ww._sjf
    _detailget_antialiasing_default: { opcode: 146, largeOperand: false },
    // 789 obf: bootstrap.ww._sjh
    _detailget_buildarea: { opcode: 673, largeOperand: false },
    // 789 obf: bootstrap.ww._sjj
    _detailget_bloom: { opcode: 680, largeOperand: false },
    // 789 obf: bootstrap.ww._sjk
    _detailget_customcursors: { opcode: 505, largeOperand: false },
    // 789 obf: bootstrap.ww._sjm
    _detailget_idleanims: { opcode: 647, largeOperand: false },
    // 789 obf: bootstrap.ww._sjo
    _detailget_groundblending: { opcode: 698, largeOperand: false },
    // 789 obf: bootstrap.ww._sjp
    _detailget_toolkit: { opcode: 955, largeOperand: false },
    // 789 obf: bootstrap.ww._sjr
    _detailget_toolkit_default: { opcode: 190, largeOperand: false },
    // 789 obf: bootstrap.ww._sjs
    _detailget_cpuusage: { opcode: 289, largeOperand: false },
    // 789 obf: bootstrap.ww._sjt
    _detailget_texturing: { opcode: 439, largeOperand: false },
    // 789 obf: bootstrap.ww._sjv
    _detailget_performance_metric: { opcode: 350, largeOperand: false },
    // 789 obf: bootstrap.ww._sjx
    _detailget_maxscreensize: { opcode: 180, largeOperand: false },
    // 789 obf: bootstrap.ww._sjy
    _detailget_speechvol: { opcode: 1099, largeOperand: false },
    // 789 obf: bootstrap.ww._ska
    _detailget_loginvol: { opcode: 193, largeOperand: false },
    // 789 obf: bootstrap.ww._skc
    _detailget_safemode: { opcode: 90, largeOperand: false },
    // 789 obf: bootstrap.ww._ske
    _detailget_loadingscreentype: { opcode: 20, largeOperand: false },
    // 789 obf: bootstrap.ww._skf
    _detailget_orthographic: { opcode: 561, largeOperand: false },
    // 789 obf: bootstrap.ww._skg
    _detailget_canchoosesafemode: { opcode: 872, largeOperand: false },
    // 789 obf: bootstrap.ww._skh
    _detailget_chosesafemode: { opcode: 1033, largeOperand: false },
    // 789 obf: bootstrap.ww._ski
    _detailget_skydetail: { opcode: 836, largeOperand: false },
    // 789 obf: bootstrap.ww._skj
    _detailget_drawdistance: { opcode: 991, largeOperand: false },
    // 789 obf: bootstrap.ww._skk
    _detailget_maxdiskcachesize: { opcode: 38, largeOperand: false },
    // 789 obf: bootstrap.ww._skl
    _detailget_mindiskcachesize: { opcode: 409, largeOperand: false },
    // 789 obf: bootstrap.ww._skm
    _detailget_recommendeddiskcachesize: { opcode: 149, largeOperand: false },
    // 789 obf: bootstrap.ww._skn
    _detailget_diskcachesize: { opcode: 1012, largeOperand: false },
    // 789 obf: bootstrap.ww._sko
    _detailget_animdetail: { opcode: 142, largeOperand: false },
    // 789 obf: bootstrap.ww._skp
    _viewport_geteffectivesize: { opcode: 208, largeOperand: false },
    // 789 obf: bootstrap.ww._skq
    _viewport_getzoom: { opcode: 148, largeOperand: false },
    // 789 obf: bootstrap.ww._skr
    _viewport_getfov: { opcode: 645, largeOperand: false },
    // 789 obf: bootstrap.ww._skt
    _date_minutes: { opcode: 245, largeOperand: false },
    // 789 obf: bootstrap.ww._sku
    _date_runeday: { opcode: 13, largeOperand: false },
    // 789 obf: bootstrap.ww._skw
    _date_runeday_fromdate: { opcode: 230, largeOperand: false },
    // 789 obf: bootstrap.ww._sky
    _date_year: { opcode: 201, largeOperand: false },
    // 789 obf: bootstrap.ww._skz
    _date_isleapyear: { opcode: 684, largeOperand: false },
    // 789 obf: bootstrap.ww._sla
    _date_runeday_todate: { opcode: 358, largeOperand: false },
    // 789 obf: bootstrap.ww._slc
    _date_minutes_fromruneday: { opcode: 400, largeOperand: false },
    // 789 obf: bootstrap.ww._sld
    field_2137: { opcode: 192, largeOperand: false },
    // 789 obf: bootstrap.ww._sle
    _worldlist_start: { opcode: 572, largeOperand: false },
    // 789 obf: bootstrap.ww._slf
    _worldlist_next: { opcode: 618, largeOperand: false },
    // 789 obf: bootstrap.ww._slg
    field_2138: { opcode: 683, largeOperand: false },
    // 789 obf: bootstrap.ww._sli
    _worldlist_specific: { opcode: 216, largeOperand: false },
    // 789 obf: bootstrap.ww._slj
    _worldlist_specific_thisworld: { opcode: 499, largeOperand: false },
    // 789 obf: bootstrap.ww._sll
    _if_gettop: { opcode: 725, largeOperand: false },
    // 789 obf: bootstrap.ww._sln
    _if_debug_getopenifcount: { opcode: 74, largeOperand: false },
    // 789 obf: bootstrap.ww._slp
    _if_debug_getopenifid: { opcode: 538, largeOperand: false },
    // 789 obf: bootstrap.ww._slq
    _if_debug_getname: { opcode: 243, largeOperand: false },
    // 789 obf: bootstrap.ww._sls
    _if_debug_getcomcount: { opcode: 520, largeOperand: false },
    // 789 obf: bootstrap.ww._slu
    _if_debug_getcomname: { opcode: 900, largeOperand: false },
    // 789 obf: bootstrap.ww._slw
    _if_debug_getservertriggers: { opcode: 1124, largeOperand: false },
    // 789 obf: bootstrap.ww._slx
    _opcount: { opcode: 252, largeOperand: false },
    // 789 obf: bootstrap.ww._sly
    _mec_text: { opcode: 383, largeOperand: false },
    // 789 obf: bootstrap.ww._slz
    _mec_sprite: { opcode: 340, largeOperand: false },
    // 789 obf: bootstrap.ww._smb
    _mec_textsize: { opcode: 534, largeOperand: false },
    // 789 obf: bootstrap.ww._smd
    _mec_category: { opcode: 519, largeOperand: false },
    // 789 obf: bootstrap.ww._sme
    _mec_param: { opcode: 786, largeOperand: false },
    // 789 obf: bootstrap.ww._smf
    _userdetail_quickchat: { opcode: 960, largeOperand: false },
    // 789 obf: bootstrap.ww._smh
    _userdetail_lobby_membership: { opcode: 15, largeOperand: false },
    // 789 obf: bootstrap.ww._smj
    _userdetail_lobby_recoveryday: { opcode: 570, largeOperand: false },
    // 789 obf: bootstrap.ww._smk
    _userdetail_lobby_unreadmessages: { opcode: 687, largeOperand: false },
    // 789 obf: bootstrap.ww._smm
    _userdetail_lobby_lastloginday: { opcode: 1023, largeOperand: false },
    // 789 obf: bootstrap.ww._smn
    _userdetail_lobby_lastloginaddress: { opcode: 36, largeOperand: false },
    // 789 obf: bootstrap.ww._smp
    _userdetail_lobby_emailstatus: { opcode: 809, largeOperand: false },
    // 789 obf: bootstrap.ww._smr
    _userdetail_lobby_ccexpiry: { opcode: 556, largeOperand: false },
    // 789 obf: bootstrap.ww._smt
    _userdetail_lobby_graceexpiry: { opcode: 177, largeOperand: false },
    // 789 obf: bootstrap.ww._smu
    _userdetail_lobby_dobrequested: { opcode: 1111, largeOperand: false },
    // 789 obf: bootstrap.ww._smv
    _userdetail_dob: { opcode: 68, largeOperand: false },
    // 789 obf: bootstrap.ww._smw
    _userdetail_lobby_membersstats: { opcode: 642, largeOperand: false },
    // 789 obf: bootstrap.ww._smy
    _userdetail_lobby_playage: { opcode: 433, largeOperand: false },
    // 789 obf: bootstrap.ww._smz
    _userdetail_lobby_jcoins_balance: { opcode: 1091, largeOperand: false },
    // 789 obf: bootstrap.ww._sna
    _userdetail_lobby_loyalty_balance: { opcode: 1072, largeOperand: false },
    // 789 obf: bootstrap.ww._snb
    _autosetup_dosetup: { opcode: 1008, largeOperand: false },
    // 789 obf: bootstrap.ww._snd
    _autosetup_getlevel: { opcode: 281, largeOperand: false },
    // 789 obf: bootstrap.ww._snf
    field_2139: { opcode: 1047, largeOperand: false },
    // 789 obf: bootstrap.ww._snh
    _video_advert_play: { opcode: 810, largeOperand: false },
    // 789 obf: bootstrap.ww._snj
    _video_advert_has_finished: { opcode: 651, largeOperand: false },
    // 789 obf: bootstrap.ww._snl
    field_2140: { opcode: 312, largeOperand: false },
    // 789 obf: bootstrap.ww._snm
    field_2141: { opcode: 682, largeOperand: false },
    // 789 obf: bootstrap.ww._sno
    _detailcanmod_grounddecor: { opcode: 6, largeOperand: false },
    // 789 obf: bootstrap.ww._snp
    _detailcanmod_spotshadows: { opcode: 211, largeOperand: false },
    // 789 obf: bootstrap.ww._snr
    _detailcanmod_hardshadows: { opcode: 1044, largeOperand: false },
    // 789 obf: bootstrap.ww._sns
    _detailcanmod_shadowquality: { opcode: 1122, largeOperand: false },
    // 789 obf: bootstrap.ww._snu
    _detailcanmod_waterdetail: { opcode: 292, largeOperand: false },
    // 789 obf: bootstrap.ww._snv
    _detailcanmod_antialiasing: { opcode: 823, largeOperand: false },
    // 789 obf: bootstrap.ww._snw
    _detailcanmod_antialiasing_quality: { opcode: 388, largeOperand: false },
    // 789 obf: bootstrap.ww._snx
    _detailcanmod_particles: { opcode: 715, largeOperand: false },
    // 789 obf: bootstrap.ww._snz
    _detailcanmod_buildarea: { opcode: 775, largeOperand: false },
    // 789 obf: bootstrap.ww._sob
    _detailcanmod_bloom: { opcode: 1057, largeOperand: false },
    // 789 obf: bootstrap.ww._soc
    _detailcanmod_groundblending: { opcode: 469, largeOperand: false },
    // 789 obf: bootstrap.ww._soe
    _detailcanmod_texturing: { opcode: 16, largeOperand: false },
    // 789 obf: bootstrap.ww._sof
    _detailcanmod_maxscreensize: { opcode: 54, largeOperand: false },
    // 789 obf: bootstrap.ww._soh
    _detailcanmod_fog: { opcode: 1121, largeOperand: false },
    // 789 obf: bootstrap.ww._soi
    _detailcanmod_orthographic: { opcode: 973, largeOperand: false },
    // 789 obf: bootstrap.ww._soj
    _detailcanmod_toolkit_default: { opcode: 342, largeOperand: false },
    // 789 obf: bootstrap.ww._sok
    _detailcanmod_skydetail: { opcode: 179, largeOperand: false },
    // 789 obf: bootstrap.ww._sol
    _detailcanmod_animdetail: { opcode: 576, largeOperand: false },
    // 789 obf: bootstrap.ww._som
    _detailcanset_grounddecor: { opcode: 729, largeOperand: false },
    // 789 obf: bootstrap.ww._soo
    _detailcanset_spotshadows: { opcode: 670, largeOperand: false },
    // 789 obf: bootstrap.ww._sop
    _detailcanset_hardshadows: { opcode: 343, largeOperand: false },
    // 789 obf: bootstrap.ww._soq
    _detailcanset_shadowquality: { opcode: 936, largeOperand: false },
    // 789 obf: bootstrap.ww._sos
    _detailcanset_waterdetail: { opcode: 76, largeOperand: false },
    // 789 obf: bootstrap.ww._sou
    _detailcanset_antialiasing: { opcode: 832, largeOperand: false },
    // 789 obf: bootstrap.ww._sov
    _detailcanset_antialiasing_quality: { opcode: 25, largeOperand: false },
    // 789 obf: bootstrap.ww._sox
    _detailcanset_particles: { opcode: 540, largeOperand: false },
    // 789 obf: bootstrap.ww._soz
    _detailcanset_buildarea: { opcode: 65, largeOperand: false },
    // 789 obf: bootstrap.ww._spa
    _detailcanset_bloom: { opcode: 886, largeOperand: false },
    // 789 obf: bootstrap.ww._spc
    _detailcanset_groundblending: { opcode: 722, largeOperand: false },
    // 789 obf: bootstrap.ww._spd
    _detailcanset_texturing: { opcode: 958, largeOperand: false },
    // 789 obf: bootstrap.ww._spe
    _detailcanset_maxscreensize: { opcode: 1114, largeOperand: false },
    // 789 obf: bootstrap.ww._spg
    _detailcanset_fog: { opcode: 326, largeOperand: false },
    // 789 obf: bootstrap.ww._sph
    _detailcanset_orthographic: { opcode: 264, largeOperand: false },
    // 789 obf: bootstrap.ww._spi
    _detailcanset_toolkit_default: { opcode: 1075, largeOperand: false },
    // 789 obf: bootstrap.ww._spk
    _detailcanset_skydetail: { opcode: 978, largeOperand: false },
    // 789 obf: bootstrap.ww._spl
    _detailcanset_animdetail: { opcode: 135, largeOperand: false },
    // 789 obf: bootstrap.ww._spm
    field_2142: { opcode: 692, largeOperand: false },
    // 789 obf: bootstrap.ww._spo
    _get_entity_say: { opcode: 58, largeOperand: false },
    // 789 obf: bootstrap.ww._spp
    _get_displayname_withextras: { opcode: 487, largeOperand: false },
    // 789 obf: bootstrap.ww._spq
    field_2143: { opcode: 373, largeOperand: false },
    // 789 obf: bootstrap.ww._sps
    _get_npc_name: { opcode: 567, largeOperand: false },
    // 789 obf: bootstrap.ww._spt
    _get_npc_vislevel: { opcode: 411, largeOperand: false },
    // 789 obf: bootstrap.ww._spv
    field_2144: { opcode: 933, largeOperand: false },
    // 789 obf: bootstrap.ww._spx
    _get_entity_screen_position: { opcode: 169, largeOperand: false },
    // 789 obf: bootstrap.ww._spz
    _if_get_gamescreen: { opcode: 42, largeOperand: false },
    // 789 obf: bootstrap.ww._sqa
    _if_set_gamescreen_enabled: { opcode: 850, largeOperand: false },
    // 789 obf: bootstrap.ww._sqb
    _get_entity_overlay_height: { opcode: 813, largeOperand: false },
    // 789 obf: bootstrap.ww._sqd
    _get_npc_stat: { opcode: 874, largeOperand: false },
    // 789 obf: bootstrap.ww._sqf
    _is_npc_active: { opcode: 453, largeOperand: false },
    // 789 obf: bootstrap.ww._sqh
    _is_npc_visible: { opcode: 808, largeOperand: false },
    // 789 obf: bootstrap.ww._sqi
    _is_targeted_entity: { opcode: 291, largeOperand: false },
    // 789 obf: bootstrap.ww._sqk
    _npc_type: { opcode: 1003, largeOperand: false },
    // 789 obf: bootstrap.ww._sql
    _get_loc_screen_position: { opcode: 885, largeOperand: false },
    // 789 obf: bootstrap.ww._sqn
    _get_obj_screen_position: { opcode: 650, largeOperand: false },
    // 789 obf: bootstrap.ww._sqp
    _get_loc_overlay_height: { opcode: 481, largeOperand: false },
    // 789 obf: bootstrap.ww._sqr
    _get_obj_overlay_height: { opcode: 557, largeOperand: false },
    // 789 obf: bootstrap.ww._sqs
    _get_loc_bounding_box: { opcode: 271, largeOperand: false },
    // 789 obf: bootstrap.ww._sqt
    _get_obj_bounding_box: { opcode: 322, largeOperand: false },
    // 789 obf: bootstrap.ww._squ
    _get_entity_bounding_box: { opcode: 401, largeOperand: false },
    // 789 obf: bootstrap.ww._sqv
    _quest_getname: { opcode: 548, largeOperand: false },
    // 789 obf: bootstrap.ww._sqw
    _quest_getsortname: { opcode: 124, largeOperand: false },
    // 789 obf: bootstrap.ww._sqy
    _quest_type: { opcode: 717, largeOperand: false },
    // 789 obf: bootstrap.ww._sqz
    _quest_getdifficulty: { opcode: 1001, largeOperand: false },
    // 789 obf: bootstrap.ww._sra
    _quest_getmembers: { opcode: 512, largeOperand: false },
    // 789 obf: bootstrap.ww._srb
    _quest_points: { opcode: 330, largeOperand: false },
    // 789 obf: bootstrap.ww._sre
    _quest_questreq_count: { opcode: 794, largeOperand: false },
    // 789 obf: bootstrap.ww._srf
    _quest_questreq: { opcode: 140, largeOperand: false },
    // 789 obf: bootstrap.ww._srh
    _quest_questreq_met: { opcode: 769, largeOperand: false },
    // 789 obf: bootstrap.ww._srj
    _quest_pointsreq: { opcode: 522, largeOperand: false },
    // 789 obf: bootstrap.ww._srk
    _quest_pointsreq_met: { opcode: 1060, largeOperand: false },
    // 789 obf: bootstrap.ww._srm
    _quest_statreq_count: { opcode: 691, largeOperand: false },
    // 789 obf: bootstrap.ww._srn
    _quest_statreq_stat: { opcode: 431, largeOperand: false },
    // 789 obf: bootstrap.ww._srp
    _quest_statreq_level: { opcode: 265, largeOperand: false },
    // 789 obf: bootstrap.ww._srr
    _quest_statreq_met: { opcode: 758, largeOperand: false },
    // 789 obf: bootstrap.ww._srs
    _quest_varpreq_count: { opcode: 661, largeOperand: false },
    // 789 obf: bootstrap.ww._srt
    _quest_varpreq_desc: { opcode: 709, largeOperand: false },
    // 789 obf: bootstrap.ww._sru
    _quest_varpreq_met: { opcode: 122, largeOperand: false },
    // 789 obf: bootstrap.ww._srv
    _quest_varbitreq_count: { opcode: 1066, largeOperand: false },
    // 789 obf: bootstrap.ww._srx
    _quest_varbitreq_desc: { opcode: 814, largeOperand: false },
    // 789 obf: bootstrap.ww._sry
    _quest_varbitreq_met: { opcode: 240, largeOperand: false },
    // 789 obf: bootstrap.ww._srz
    _quest_allreqmet: { opcode: 1107, largeOperand: false },
    // 789 obf: bootstrap.ww._ssb
    _quest_started: { opcode: 1018, largeOperand: false },
    // 789 obf: bootstrap.ww._ssd
    _quest_finished: { opcode: 57, largeOperand: false },
    // 789 obf: bootstrap.ww._sse
    _quest_param: { opcode: 10, largeOperand: false },
    // 789 obf: bootstrap.ww._ssg
    _map_build_complete: { opcode: 700, largeOperand: false },
    // 789 obf: bootstrap.ww._ssi
    _sound_song_stop: { opcode: 759, largeOperand: false },
    // 789 obf: bootstrap.ww._ssj
    _sound_group_start: { opcode: 366, largeOperand: false },
    // 789 obf: bootstrap.ww._ssn
    _sound_group_stop: { opcode: 493, largeOperand: false },
    // 789 obf: bootstrap.ww._sso
    field_2145: { opcode: 316, largeOperand: false },
    // 789 obf: bootstrap.ww._ssq
    _sound_mixbuss_add: { opcode: 18, largeOperand: false },
    // 789 obf: bootstrap.ww._sss
    _sound_mixbuss_setlevel: { opcode: 1062, largeOperand: false },
    // 789 obf: bootstrap.ww._ssu
    _sound_distancefocusfilter_setparams: { opcode: 166, largeOperand: false },
    // 789 obf: bootstrap.ww._ssv
    _preload_percent: { opcode: 127, largeOperand: false },
    // 789 obf: bootstrap.ww._ssx
    field_2146: { opcode: 367, largeOperand: false },
    // 789 obf: bootstrap.ww._ssy
    field_2147: { opcode: 1080, largeOperand: false },
    // 789 obf: bootstrap.ww._ssz
    field_2148: { opcode: 176, largeOperand: false },
    // 789 obf: bootstrap.ww._stb
    _can_run_java_client: { opcode: 746, largeOperand: false },
    // 789 obf: bootstrap.ww._std
    _fps_stats: { opcode: 159, largeOperand: false },
    // 789 obf: bootstrap.ww._stf
    field_2149: { opcode: 96, largeOperand: false }
};
// 789 mapped synthetic binding
const entries: Record<string, ClientScriptOpCode> = commands;
// 789 mapped synthetic binding
let maxId = -1;
for (const key in entries) {
    const command = entries[key];
    if (command.opcode > maxId) {
        maxId = command.opcode;
    }
}

// 789 mapped synthetic binding
const byId = new Array<ClientScriptOpCode>(maxId);
// 789 mapped synthetic binding
const namesById = new Array<string>(maxId);
for (const key in entries) {
    const command = entries[key];
    byId[command.opcode] = command;
    namesById[command.opcode] = key;
}

// 789 mapped synthetic binding
// 789 obf: bootstrap.ww
export const ClientScriptOpCode = commands as Record<keyof typeof commands, ClientScriptOpCode> & {
    field_2150: number;
    field_2151: ClientScriptOpCode[];
    field_2152: string[];
};
// 789 obf: bootstrap.ww._stg
ClientScriptOpCode.field_2150 = maxId;
// 789 obf: bootstrap.ww._dyf
ClientScriptOpCode.field_2151 = byId;
// 789 obf: bootstrap.ww._dyh
ClientScriptOpCode.field_2152 = namesById;

export type ClientScriptState<
    ObjectValue = string,
    LongValue = {
        // 789 obf: bootstrap._hnq
        high: number;
        // 789 obf: bootstrap._hns
        low: number;
    }
> = {
    // 789 mapped synthetic member
    readonly arraySize: Int32Array;
    // 789 mapped synthetic member
    readonly arrayData: Int32Array[];
    // 789 obf: bootstrap._vew
    readonly field_2153: Int32Array;
    // 789 obf: bootstrap._td
    field_2154: number;
    // 789 obf: bootstrap._vey
    readonly field_2155: ObjectValue[];
    // 789 obf: bootstrap._tf
    field_2156: number;
    // 789 obf: bootstrap._vfa
    readonly longStack: LongValue[];
    // 789 obf: bootstrap._vfb
    longStackPointer: number;
};
