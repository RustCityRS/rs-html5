// 822 obf: bootstrap.wt
export interface ClientScriptOpCode {
    // 822 obf: bootstrap.wt._qol
    readonly opcode: number;
    // 822 obf: bootstrap.wt._qon
    readonly largeOperand: boolean;

    // 822 obf: bootstrap._bcg
    execute?(state: ClientScriptState): boolean | void;

    // 822 obf: bootstrap._ion
    method_2182?(index: number, intOperands: Int32Array): void;
}

// 822 mapped synthetic binding
const commands = {
    // 822 obf: bootstrap.wt._wh
    _push_constant_int: { opcode: 1203, largeOperand: true },
    // 822 obf: bootstrap.wt._qoo
    _push_var: { opcode: 374, largeOperand: true },
    // 822 obf: bootstrap.wt._qop
    _pop_var: { opcode: 357, largeOperand: true },
    // 822 obf: bootstrap.wt._qor
    _push_varbit: { opcode: 584, largeOperand: true },
    // 822 obf: bootstrap.wt._qot
    _pop_varbit: { opcode: 91, largeOperand: true },
    // 822 obf: bootstrap.wt._qov
    _push_constant_string: { opcode: 103, largeOperand: true },
    // 822 obf: bootstrap.wt._qow
    _branch: { opcode: 34, largeOperand: true },
    // 822 obf: bootstrap.wt._qoy
    _branch_not: { opcode: 534, largeOperand: true },
    // 822 obf: bootstrap.wt._qoz
    _branch_equals: { opcode: 724, largeOperand: true },
    // 822 obf: bootstrap.wt._qpa
    _branch_less_than: { opcode: 148, largeOperand: true },
    // 822 obf: bootstrap.wt._qpc
    _branch_greater_than: { opcode: 1067, largeOperand: true },
    // 822 obf: bootstrap.wt._qpe
    _branch_less_than_or_equals: { opcode: 1125, largeOperand: true },
    // 822 obf: bootstrap.wt._qpf
    _branch_greater_than_or_equals: { opcode: 1155, largeOperand: true },
    // 822 obf: bootstrap.wt._qph
    _push_int_local: { opcode: 582, largeOperand: true },
    // 822 obf: bootstrap.wt._qpi
    _pop_int_local: { opcode: 753, largeOperand: true },
    // 822 obf: bootstrap.wt._qpj
    _push_string_local: { opcode: 224, largeOperand: true },
    // 822 obf: bootstrap.wt._qpk
    _pop_string_local: { opcode: 494, largeOperand: true },
    // 822 obf: bootstrap.wt._qpl
    _join_string: { opcode: 480, largeOperand: true },
    // 822 obf: bootstrap.wt._qpm
    _pop_int_discard: { opcode: 353, largeOperand: false },
    // 822 obf: bootstrap.wt._qpn
    _pop_string_discard: { opcode: 163, largeOperand: false },
    // 822 obf: bootstrap.wt._qpp
    _gosub_with_params: { opcode: 993, largeOperand: true },
    // 822 obf: bootstrap.wt._qpr
    field_2581: { opcode: 363, largeOperand: true },
    // 822 obf: bootstrap.wt._qps
    _push_array_int: { opcode: 551, largeOperand: true },
    // 822 obf: bootstrap.wt._qpu
    _pop_array_int: { opcode: 569, largeOperand: true },
    // 822 obf: bootstrap.wt._qpv
    _switch: { opcode: 797, largeOperand: true },
    // 822 obf: bootstrap.wt._wk
    _push_long_constant: { opcode: 604, largeOperand: true },
    // 822 obf: bootstrap.wt._qpw
    _pop_long_discard: { opcode: 344, largeOperand: true },
    // 822 obf: bootstrap.wt._qpy
    _push_long_local: { opcode: 652, largeOperand: true },
    // 822 obf: bootstrap.wt._qqa
    _pop_long_local: { opcode: 180, largeOperand: true },
    // 822 obf: bootstrap.wt._qqc
    _long_branch_not: { opcode: 146, largeOperand: true },
    // 822 obf: bootstrap.wt._qqd
    _long_branch_equals: { opcode: 436, largeOperand: true },
    // 822 obf: bootstrap.wt._qqf
    _long_branch_less_than: { opcode: 1015, largeOperand: true },
    // 822 obf: bootstrap.wt._qqg
    _long_branch_greater_than: { opcode: 188, largeOperand: true },
    // 822 obf: bootstrap.wt._qqi
    _long_branch_less_than_or_equals: { opcode: 92, largeOperand: true },
    // 822 obf: bootstrap.wt._qqj
    _long_branch_greater_than_or_equals: { opcode: 1076, largeOperand: true },
    // 822 obf: bootstrap.wt._qqk
    _branch_if_true: { opcode: 916, largeOperand: true },
    // 822 obf: bootstrap.wt._qql
    _branch_if_false: { opcode: 1062, largeOperand: true },
    // 822 obf: bootstrap.wt._qqm
    _cc_create: { opcode: 956, largeOperand: false },
    // 822 obf: bootstrap.wt._qqn
    _cc_delete: { opcode: 298, largeOperand: false },
    // 822 obf: bootstrap.wt._qqp
    _cc_deleteall: { opcode: 417, largeOperand: false },
    // 822 obf: bootstrap.wt._qqq
    field_2582: { opcode: 794, largeOperand: false },
    // 822 obf: bootstrap.wt._qqs
    _if_sendtofront: { opcode: 397, largeOperand: false },
    // 822 obf: bootstrap.wt._qqt
    _if_sendtoback: { opcode: 473, largeOperand: false },
    // 822 obf: bootstrap.wt._qqv
    _cc_sendtofront: { opcode: 642, largeOperand: false },
    // 822 obf: bootstrap.wt._qqx
    _cc_sendtoback: { opcode: 367, largeOperand: false },
    // 822 obf: bootstrap.wt._qqy
    _if_resume_pausebutton: { opcode: 1084, largeOperand: false },
    // 822 obf: bootstrap.wt._qra
    _cc_resume_pausebutton: { opcode: 96, largeOperand: false },
    // 822 obf: bootstrap.wt._qrc
    field_2583: { opcode: 638, largeOperand: false },
    // 822 obf: bootstrap.wt._qre
    field_2584: { opcode: 462, largeOperand: false },
    // 822 obf: bootstrap.wt._qrg
    _setgender: { opcode: 811, largeOperand: false },
    // 822 obf: bootstrap.wt._qrh
    _setobj: { opcode: 922, largeOperand: false },
    // 822 obf: bootstrap.wt._qrj
    _cc_setposition: { opcode: 691, largeOperand: false },
    // 822 obf: bootstrap.wt._qrl
    _cc_setsize: { opcode: 150, largeOperand: false },
    // 822 obf: bootstrap.wt._qrn
    _cc_sethide: { opcode: 699, largeOperand: false },
    // 822 obf: bootstrap.wt._qrp
    _cc_setaspect: { opcode: 704, largeOperand: false },
    // 822 obf: bootstrap.wt._qrq
    _cc_setnoclickthrough: { opcode: 231, largeOperand: false },
    // 822 obf: bootstrap.wt._qrs
    _cc_setscrollpos: { opcode: 222, largeOperand: false },
    // 822 obf: bootstrap.wt._qrt
    _cc_setcolour: { opcode: 80, largeOperand: false },
    // 822 obf: bootstrap.wt._qrv
    _cc_setfill: { opcode: 774, largeOperand: false },
    // 822 obf: bootstrap.wt._qrx
    _cc_settrans: { opcode: 618, largeOperand: false },
    // 822 obf: bootstrap.wt._qrz
    _cc_setlinewid: { opcode: 1042, largeOperand: false },
    // 822 obf: bootstrap.wt._qsb
    _cc_setgraphic: { opcode: 294, largeOperand: false },
    // 822 obf: bootstrap.wt._qsc
    _cc_set2dangle: { opcode: 872, largeOperand: false },
    // 822 obf: bootstrap.wt._qsd
    _cc_settiling: { opcode: 1072, largeOperand: false },
    // 822 obf: bootstrap.wt._qsf
    _cc_setmodel: { opcode: 749, largeOperand: false },
    // 822 obf: bootstrap.wt._qsh
    _cc_setmodelangle: { opcode: 966, largeOperand: false },
    // 822 obf: bootstrap.wt._qsi
    _cc_setmodelanim: { opcode: 702, largeOperand: false },
    // 822 obf: bootstrap.wt._qsk
    _cc_setmodelorthog: { opcode: 18, largeOperand: false },
    // 822 obf: bootstrap.wt._qsm
    _cc_setmodeltint: { opcode: 420, largeOperand: false },
    // 822 obf: bootstrap.wt._qsn
    _cc_setmodellighting: { opcode: 32, largeOperand: false },
    // 822 obf: bootstrap.wt._qso
    _cc_resetmodellighting: { opcode: 68, largeOperand: false },
    // 822 obf: bootstrap.wt._qsp
    _cc_settext: { opcode: 12, largeOperand: false },
    // 822 obf: bootstrap.wt._qsr
    _cc_settextfont: { opcode: 160, largeOperand: false },
    // 822 obf: bootstrap.wt._qss
    _cc_settextalign: { opcode: 635, largeOperand: false },
    // 822 obf: bootstrap.wt._qsu
    _cc_settextshadow: { opcode: 29, largeOperand: false },
    // 822 obf: bootstrap.wt._qsv
    _cc_settextantimacro: { opcode: 1188, largeOperand: false },
    // 822 obf: bootstrap.wt._qsx
    _cc_setoutline: { opcode: 617, largeOperand: false },
    // 822 obf: bootstrap.wt._qsy
    _cc_setgraphicshadow: { opcode: 998, largeOperand: false },
    // 822 obf: bootstrap.wt._qta
    _cc_setvflip: { opcode: 1070, largeOperand: false },
    // 822 obf: bootstrap.wt._qtb
    _cc_sethflip: { opcode: 221, largeOperand: false },
    // 822 obf: bootstrap.wt._qtc
    _cc_setscrollsize: { opcode: 912, largeOperand: false },
    // 822 obf: bootstrap.wt._qtd
    _cc_setalpha: { opcode: 1172, largeOperand: false },
    // 822 obf: bootstrap.wt._qtf
    _cc_setmodelzoom: { opcode: 48, largeOperand: false },
    // 822 obf: bootstrap.wt._qtg
    _cc_setlinedirection: { opcode: 507, largeOperand: false },
    // 822 obf: bootstrap.wt._qth
    _cc_setmodelorigin: { opcode: 1081, largeOperand: false },
    // 822 obf: bootstrap.wt._qtj
    _cc_setmaxlines: { opcode: 228, largeOperand: false },
    // 822 obf: bootstrap.wt._qtk
    _cc_setparam_int: { opcode: 491, largeOperand: false },
    // 822 obf: bootstrap.wt._qtl
    _cc_setparam_string: { opcode: 734, largeOperand: false },
    // 822 obf: bootstrap.wt._qtn
    _cc_setrecol: { opcode: 83, largeOperand: false },
    // 822 obf: bootstrap.wt._qtp
    _cc_setretex: { opcode: 924, largeOperand: false },
    // 822 obf: bootstrap.wt._qtq
    _cc_setfontmono: { opcode: 250, largeOperand: false },
    // 822 obf: bootstrap.wt._qts
    _cc_setparam: { opcode: 879, largeOperand: false },
    // 822 obf: bootstrap.wt._qtu
    _cc_setclickmask: { opcode: 718, largeOperand: false },
    // 822 obf: bootstrap.wt._qtw
    _cc_setobject: { opcode: 820, largeOperand: false },
    // 822 obf: bootstrap.wt._qtx
    _cc_setnpchead: { opcode: 602, largeOperand: false },
    // 822 obf: bootstrap.wt._qtz
    _cc_setplayerhead_self: { opcode: 552, largeOperand: false },
    // 822 obf: bootstrap.wt._qub
    _cc_setnpcmodel: { opcode: 236, largeOperand: false },
    // 822 obf: bootstrap.wt._quc
    _cc_setplayermodel: { opcode: 822, largeOperand: false },
    // 822 obf: bootstrap.wt._que
    _cc_setobject_nonum: { opcode: 205, largeOperand: false },
    // 822 obf: bootstrap.wt._quf
    field_2585: { opcode: 133, largeOperand: false },
    // 822 obf: bootstrap.wt._quh
    field_2586: { opcode: 515, largeOperand: false },
    // 822 obf: bootstrap.wt._quj
    _cc_setlinkfriend: { opcode: 472, largeOperand: false },
    // 822 obf: bootstrap.wt._qul
    _cc_setlinkplayergroup: { opcode: 555, largeOperand: false },
    // 822 obf: bootstrap.wt._qun
    _cc_setlinkactiveclanchannel: { opcode: 168, largeOperand: false },
    // 822 obf: bootstrap.wt._quo
    _cc_resetlinkplayer: { opcode: 452, largeOperand: false },
    // 822 obf: bootstrap.wt._qup
    _cc_setobject_wearcol: { opcode: 157, largeOperand: false },
    // 822 obf: bootstrap.wt._quq
    _cc_setobject_wearcol_nonum: { opcode: 812, largeOperand: false },
    // 822 obf: bootstrap.wt._qus
    field_2587: { opcode: 775, largeOperand: false },
    // 822 obf: bootstrap.wt._qut
    _cc_setplayermodel_self: { opcode: 791, largeOperand: false },
    // 822 obf: bootstrap.wt._quv
    _cc_setobject_alwaysnum: { opcode: 547, largeOperand: false },
    // 822 obf: bootstrap.wt._qux
    _cc_setobject_wearcol_alwaysnum: { opcode: 93, largeOperand: false },
    // 822 obf: bootstrap.wt._quy
    _cc_setop: { opcode: 1035, largeOperand: false },
    // 822 obf: bootstrap.wt._quz
    _cc_setdraggable: { opcode: 138, largeOperand: false },
    // 822 obf: bootstrap.wt._qva
    _cc_setdragrenderbehaviour: { opcode: 474, largeOperand: false },
    // 822 obf: bootstrap.wt._qvc
    _cc_setdragdeadzone: { opcode: 384, largeOperand: false },
    // 822 obf: bootstrap.wt._qvd
    _cc_setdragdeadtime: { opcode: 26, largeOperand: false },
    // 822 obf: bootstrap.wt._qvf
    _cc_setopbase: { opcode: 958, largeOperand: false },
    // 822 obf: bootstrap.wt._qvg
    _cc_settargetverb: { opcode: 1175, largeOperand: false },
    // 822 obf: bootstrap.wt._qvh
    _cc_clearops: { opcode: 790, largeOperand: false },
    // 822 obf: bootstrap.wt._qvi
    _cc_settargetcursors: { opcode: 934, largeOperand: false },
    // 822 obf: bootstrap.wt._qvj
    _cc_setopcursor: { opcode: 394, largeOperand: false },
    // 822 obf: bootstrap.wt._qvk
    _cc_setpausetext: { opcode: 845, largeOperand: false },
    // 822 obf: bootstrap.wt._qvm
    _cc_settargetopcursor: { opcode: 189, largeOperand: false },
    // 822 obf: bootstrap.wt._qvo
    field_2588: { opcode: 30, largeOperand: false },
    // 822 obf: bootstrap.wt._qvq
    _cc_setoptchar: { opcode: 637, largeOperand: false },
    // 822 obf: bootstrap.wt._qvs
    _cc_setopkey: { opcode: 741, largeOperand: false },
    // 822 obf: bootstrap.wt._qvt
    _cc_setoptkey: { opcode: 577, largeOperand: false },
    // 822 obf: bootstrap.wt._qvv
    field_2589: { opcode: 955, largeOperand: false },
    // 822 obf: bootstrap.wt._qvx
    _cc_setoptkeyrate: { opcode: 1060, largeOperand: false },
    // 822 obf: bootstrap.wt._qvz
    field_2590: { opcode: 1044, largeOperand: false },
    // 822 obf: bootstrap.wt._qwa
    _cc_setoptkeyignoreheld: { opcode: 843, largeOperand: false },
    // 822 obf: bootstrap.wt._qwb
    _cc_setmouseovercursor: { opcode: 197, largeOperand: false },
    // 822 obf: bootstrap.wt._qwc
    _cc_setonclick: { opcode: 768, largeOperand: false },
    // 822 obf: bootstrap.wt._qwd
    _cc_setonhold: { opcode: 937, largeOperand: false },
    // 822 obf: bootstrap.wt._qwf
    _cc_setonrelease: { opcode: 145, largeOperand: false },
    // 822 obf: bootstrap.wt._qwg
    _cc_setonmouseover: { opcode: 51, largeOperand: false },
    // 822 obf: bootstrap.wt._qwi
    _cc_setonmouseleave: { opcode: 470, largeOperand: false },
    // 822 obf: bootstrap.wt._qwk
    _cc_setondrag: { opcode: 154, largeOperand: false },
    // 822 obf: bootstrap.wt._qwl
    _cc_setontargetleave: { opcode: 529, largeOperand: false },
    // 822 obf: bootstrap.wt._qwm
    _cc_setonvartransmit: { opcode: 761, largeOperand: false },
    // 822 obf: bootstrap.wt._qwo
    _cc_setontimer: { opcode: 1092, largeOperand: false },
    // 822 obf: bootstrap.wt._qwp
    _cc_setonop: { opcode: 989, largeOperand: false },
    // 822 obf: bootstrap.wt._qwq
    _cc_setondragcomplete: { opcode: 771, largeOperand: false },
    // 822 obf: bootstrap.wt._qws
    _cc_setonclickrepeat: { opcode: 66, largeOperand: false },
    // 822 obf: bootstrap.wt._qwt
    _cc_setonmouserepeat: { opcode: 666, largeOperand: false },
    // 822 obf: bootstrap.wt._qwu
    _cc_setoninvtransmit: { opcode: 425, largeOperand: false },
    // 822 obf: bootstrap.wt._qwv
    _cc_setonstattransmit: { opcode: 972, largeOperand: false },
    // 822 obf: bootstrap.wt._qwx
    _cc_setontargetenter: { opcode: 288, largeOperand: false },
    // 822 obf: bootstrap.wt._qwz
    _cc_setonscrollwheel: { opcode: 970, largeOperand: false },
    // 822 obf: bootstrap.wt._qxa
    _cc_setonchattransmit: { opcode: 1, largeOperand: false },
    // 822 obf: bootstrap.wt._qxc
    field_2591: { opcode: 185, largeOperand: false },
    // 822 obf: bootstrap.wt._qxe
    _cc_setonfriendtransmit: { opcode: 248, largeOperand: false },
    // 822 obf: bootstrap.wt._qxf
    _cc_setonclantransmit: { opcode: 1077, largeOperand: false },
    // 822 obf: bootstrap.wt._qxg
    _cc_setonmisctransmit: { opcode: 409, largeOperand: false },
    // 822 obf: bootstrap.wt._qxi
    _cc_setondialogabort: { opcode: 756, largeOperand: false },
    // 822 obf: bootstrap.wt._qxk
    _cc_setonsubchange: { opcode: 1169, largeOperand: false },
    // 822 obf: bootstrap.wt._qxm
    _cc_setonstocktransmit: { opcode: 654, largeOperand: false },
    // 822 obf: bootstrap.wt._qxn
    _cc_setoncamfinished: { opcode: 15, largeOperand: false },
    // 822 obf: bootstrap.wt._qxp
    _cc_setonresize: { opcode: 860, largeOperand: false },
    // 822 obf: bootstrap.wt._qxq
    _cc_setonvarctransmit: { opcode: 1016, largeOperand: false },
    // 822 obf: bootstrap.wt._qxs
    _cc_setonvarcstrtransmit: { opcode: 20, largeOperand: false },
    // 822 obf: bootstrap.wt._qxu
    _cc_setonopt: { opcode: 84, largeOperand: false },
    // 822 obf: bootstrap.wt._qxv
    field_2592: { opcode: 1160, largeOperand: false },
    // 822 obf: bootstrap.wt._qxw
    field_2593: { opcode: 352, largeOperand: false },
    // 822 obf: bootstrap.wt._qxx
    field_2594: { opcode: 304, largeOperand: false },
    // 822 obf: bootstrap.wt._qxz
    field_2595: { opcode: 391, largeOperand: false },
    // 822 obf: bootstrap.wt._qya
    field_2596: { opcode: 1174, largeOperand: false },
    // 822 obf: bootstrap.wt._qyc
    _cc_clearscripthooks: { opcode: 712, largeOperand: false },
    // 822 obf: bootstrap.wt._qyd
    _cc_callonresize: { opcode: 19, largeOperand: false },
    // 822 obf: bootstrap.wt._qyf
    _if_setposition: { opcode: 598, largeOperand: false },
    // 822 obf: bootstrap.wt._qyh
    _if_setsize: { opcode: 448, largeOperand: false },
    // 822 obf: bootstrap.wt._qyj
    _if_sethide: { opcode: 572, largeOperand: false },
    // 822 obf: bootstrap.wt._qyk
    _if_setaspect: { opcode: 1127, largeOperand: false },
    // 822 obf: bootstrap.wt._qym
    _if_setnoclickthrough: { opcode: 382, largeOperand: false },
    // 822 obf: bootstrap.wt._qyo
    _if_setscrollpos: { opcode: 1048, largeOperand: false },
    // 822 obf: bootstrap.wt._qyp
    _if_setcolour: { opcode: 10, largeOperand: false },
    // 822 obf: bootstrap.wt._qyr
    _if_setfill: { opcode: 508, largeOperand: false },
    // 822 obf: bootstrap.wt._qys
    _if_settrans: { opcode: 1191, largeOperand: false },
    // 822 obf: bootstrap.wt._qyt
    _if_setlinewid: { opcode: 1197, largeOperand: false },
    // 822 obf: bootstrap.wt._qyv
    _if_setgraphic: { opcode: 903, largeOperand: false },
    // 822 obf: bootstrap.wt._qyx
    _if_set2dangle: { opcode: 1089, largeOperand: false },
    // 822 obf: bootstrap.wt._qyz
    _if_settiling: { opcode: 957, largeOperand: false },
    // 822 obf: bootstrap.wt._qza
    _if_setmodel: { opcode: 266, largeOperand: false },
    // 822 obf: bootstrap.wt._qzc
    _if_setmodelangle: { opcode: 509, largeOperand: false },
    // 822 obf: bootstrap.wt._qze
    _if_setmodelanim: { opcode: 1115, largeOperand: false },
    // 822 obf: bootstrap.wt._qzf
    _if_setmodelorthog: { opcode: 1001, largeOperand: false },
    // 822 obf: bootstrap.wt._qzg
    _if_setmodeltint: { opcode: 1184, largeOperand: false },
    // 822 obf: bootstrap.wt._qzh
    _if_setmodellighting: { opcode: 297, largeOperand: false },
    // 822 obf: bootstrap.wt._qzj
    _if_resetmodellighting: { opcode: 378, largeOperand: false },
    // 822 obf: bootstrap.wt._qzk
    _if_settext: { opcode: 477, largeOperand: false },
    // 822 obf: bootstrap.wt._qzm
    _if_settextfont: { opcode: 162, largeOperand: false },
    // 822 obf: bootstrap.wt._qzo
    _if_settextalign: { opcode: 368, largeOperand: false },
    // 822 obf: bootstrap.wt._qzp
    _if_settextshadow: { opcode: 275, largeOperand: false },
    // 822 obf: bootstrap.wt._qzr
    _if_settextantimacro: { opcode: 1014, largeOperand: false },
    // 822 obf: bootstrap.wt._qzs
    _if_setoutline: { opcode: 318, largeOperand: false },
    // 822 obf: bootstrap.wt._qzu
    _if_setgraphicshadow: { opcode: 707, largeOperand: false },
    // 822 obf: bootstrap.wt._qzv
    _if_setvflip: { opcode: 717, largeOperand: false },
    // 822 obf: bootstrap.wt._qzw
    _if_sethflip: { opcode: 527, largeOperand: false },
    // 822 obf: bootstrap.wt._qzy
    _if_setscrollsize: { opcode: 606, largeOperand: false },
    // 822 obf: bootstrap.wt._raa
    _if_setalpha: { opcode: 1018, largeOperand: false },
    // 822 obf: bootstrap.wt._rab
    _if_setmodelzoom: { opcode: 137, largeOperand: false },
    // 822 obf: bootstrap.wt._rac
    _if_setlinedirection: { opcode: 1028, largeOperand: false },
    // 822 obf: bootstrap.wt._rae
    _if_setmodelorigin: { opcode: 695, largeOperand: false },
    // 822 obf: bootstrap.wt._raf
    _if_setmaxlines: { opcode: 386, largeOperand: false },
    // 822 obf: bootstrap.wt._rah
    _if_setparam_int: { opcode: 373, largeOperand: false },
    // 822 obf: bootstrap.wt._rai
    _if_setparam_string: { opcode: 1173, largeOperand: false },
    // 822 obf: bootstrap.wt._rak
    _if_setrecol: { opcode: 1064, largeOperand: false },
    // 822 obf: bootstrap.wt._ram
    _if_setretex: { opcode: 267, largeOperand: false },
    // 822 obf: bootstrap.wt._ran
    _if_setfontmono: { opcode: 170, largeOperand: false },
    // 822 obf: bootstrap.wt._rap
    _if_setclickmask: { opcode: 580, largeOperand: false },
    // 822 obf: bootstrap.wt._rar
    _if_setobject: { opcode: 975, largeOperand: false },
    // 822 obf: bootstrap.wt._ras
    _if_setnpchead: { opcode: 1161, largeOperand: false },
    // 822 obf: bootstrap.wt._rat
    _if_setplayerhead_self: { opcode: 166, largeOperand: false },
    // 822 obf: bootstrap.wt._rau
    _if_setnpcmodel: { opcode: 548, largeOperand: false },
    // 822 obf: bootstrap.wt._rav
    _if_setplayermodel: { opcode: 643, largeOperand: false },
    // 822 obf: bootstrap.wt._rax
    _if_setobject_nonum: { opcode: 1097, largeOperand: false },
    // 822 obf: bootstrap.wt._ray
    field_2597: { opcode: 798, largeOperand: false },
    // 822 obf: bootstrap.wt._rba
    field_2598: { opcode: 732, largeOperand: false },
    // 822 obf: bootstrap.wt._rbc
    _if_setlinkfriend: { opcode: 640, largeOperand: false },
    // 822 obf: bootstrap.wt._rbd
    _if_setlinkplayergroup: { opcode: 850, largeOperand: false },
    // 822 obf: bootstrap.wt._rbf
    _if_setlinkactiveclanchannel: { opcode: 28, largeOperand: false },
    // 822 obf: bootstrap.wt._rbh
    _if_resetlinkplayer: { opcode: 354, largeOperand: false },
    // 822 obf: bootstrap.wt._rbi
    _if_setobject_wearcol: { opcode: 1153, largeOperand: false },
    // 822 obf: bootstrap.wt._rbj
    _if_setobject_wearcol_nonum: { opcode: 156, largeOperand: false },
    // 822 obf: bootstrap.wt._rbk
    field_2599: { opcode: 585, largeOperand: false },
    // 822 obf: bootstrap.wt._rbl
    _if_setplayermodel_self: { opcode: 174, largeOperand: false },
    // 822 obf: bootstrap.wt._rbm
    _if_setobject_alwaysnum: { opcode: 857, largeOperand: false },
    // 822 obf: bootstrap.wt._rbn
    _if_setobject_wearcol_alwaysnum: { opcode: 848, largeOperand: false },
    // 822 obf: bootstrap.wt._rbp
    _if_setop: { opcode: 672, largeOperand: false },
    // 822 obf: bootstrap.wt._rbr
    _if_setdraggable: { opcode: 52, largeOperand: false },
    // 822 obf: bootstrap.wt._rbs
    _if_setdragrenderbehaviour: { opcode: 313, largeOperand: false },
    // 822 obf: bootstrap.wt._rbu
    _if_setdragdeadzone: { opcode: 466, largeOperand: false },
    // 822 obf: bootstrap.wt._rbv
    _if_setdragdeadtime: { opcode: 1065, largeOperand: false },
    // 822 obf: bootstrap.wt._rbx
    _if_setopbase: { opcode: 495, largeOperand: false },
    // 822 obf: bootstrap.wt._rbz
    _if_settargetverb: { opcode: 430, largeOperand: false },
    // 822 obf: bootstrap.wt._rca
    _if_clearops: { opcode: 953, largeOperand: false },
    // 822 obf: bootstrap.wt._rcb
    _if_settargetcursors: { opcode: 465, largeOperand: false },
    // 822 obf: bootstrap.wt._rcd
    _if_setopcursor: { opcode: 1134, largeOperand: false },
    // 822 obf: bootstrap.wt._rcf
    _if_setpausetext: { opcode: 1157, largeOperand: false },
    // 822 obf: bootstrap.wt._rcg
    _if_settargetopcursor: { opcode: 193, largeOperand: false },
    // 822 obf: bootstrap.wt._rch
    field_2600: { opcode: 455, largeOperand: false },
    // 822 obf: bootstrap.wt._rcj
    _if_setoptchar: { opcode: 595, largeOperand: false },
    // 822 obf: bootstrap.wt._rcl
    _if_setopkey: { opcode: 1139, largeOperand: false },
    // 822 obf: bootstrap.wt._rcm
    _if_setoptkey: { opcode: 846, largeOperand: false },
    // 822 obf: bootstrap.wt._rco
    field_2601: { opcode: 431, largeOperand: false },
    // 822 obf: bootstrap.wt._rcp
    _if_setoptkeyrate: { opcode: 387, largeOperand: false },
    // 822 obf: bootstrap.wt._rcq
    field_2602: { opcode: 439, largeOperand: false },
    // 822 obf: bootstrap.wt._rcs
    _if_setoptkeyignoreheld: { opcode: 190, largeOperand: false },
    // 822 obf: bootstrap.wt._rcu
    _if_setmouseovercursor: { opcode: 407, largeOperand: false },
    // 822 obf: bootstrap.wt._rcv
    _if_setonclick: { opcode: 1130, largeOperand: false },
    // 822 obf: bootstrap.wt._rcx
    _if_setonhold: { opcode: 111, largeOperand: false },
    // 822 obf: bootstrap.wt._rcy
    _if_setonrelease: { opcode: 659, largeOperand: false },
    // 822 obf: bootstrap.wt._rcz
    _if_setonmouseover: { opcode: 11, largeOperand: false },
    // 822 obf: bootstrap.wt._rda
    _if_setonmouseleave: { opcode: 910, largeOperand: false },
    // 822 obf: bootstrap.wt._rdb
    _if_setondrag: { opcode: 390, largeOperand: false },
    // 822 obf: bootstrap.wt._rdc
    _if_setontargetleave: { opcode: 286, largeOperand: false },
    // 822 obf: bootstrap.wt._rde
    _if_setonvartransmit: { opcode: 50, largeOperand: false },
    // 822 obf: bootstrap.wt._rdg
    _if_setontimer: { opcode: 1100, largeOperand: false },
    // 822 obf: bootstrap.wt._rdh
    _if_setonop: { opcode: 1031, largeOperand: false },
    // 822 obf: bootstrap.wt._rdi
    _if_setondragcomplete: { opcode: 773, largeOperand: false },
    // 822 obf: bootstrap.wt._rdj
    _if_setonclickrepeat: { opcode: 389, largeOperand: false },
    // 822 obf: bootstrap.wt._rdl
    _if_setonmouserepeat: { opcode: 561, largeOperand: false },
    // 822 obf: bootstrap.wt._rdn
    _if_setoninvtransmit: { opcode: 902, largeOperand: false },
    // 822 obf: bootstrap.wt._rdo
    _if_setonstattransmit: { opcode: 979, largeOperand: false },
    // 822 obf: bootstrap.wt._rdp
    _if_setontargetenter: { opcode: 589, largeOperand: false },
    // 822 obf: bootstrap.wt._rdq
    _if_setonscrollwheel: { opcode: 365, largeOperand: false },
    // 822 obf: bootstrap.wt._rdr
    _if_setonchattransmit: { opcode: 568, largeOperand: false },
    // 822 obf: bootstrap.wt._rdt
    field_2603: { opcode: 131, largeOperand: false },
    // 822 obf: bootstrap.wt._rdv
    _if_setonfriendtransmit: { opcode: 649, largeOperand: false },
    // 822 obf: bootstrap.wt._rdx
    _if_setonclantransmit: { opcode: 308, largeOperand: false },
    // 822 obf: bootstrap.wt._rdz
    _if_setonmisctransmit: { opcode: 403, largeOperand: false },
    // 822 obf: bootstrap.wt._rea
    _if_setondialogabort: { opcode: 135, largeOperand: false },
    // 822 obf: bootstrap.wt._rec
    _if_setonsubchange: { opcode: 943, largeOperand: false },
    // 822 obf: bootstrap.wt._red
    _if_setonstocktransmit: { opcode: 510, largeOperand: false },
    // 822 obf: bootstrap.wt._reh
    _if_setoncamfinished: { opcode: 823, largeOperand: false },
    // 822 obf: bootstrap.wt._rej
    _if_setonresize: { opcode: 932, largeOperand: false },
    // 822 obf: bootstrap.wt._rek
    _if_setonvarctransmit: { opcode: 1073, largeOperand: false },
    // 822 obf: bootstrap.wt._rel
    _if_setonvarcstrtransmit: { opcode: 800, largeOperand: false },
    // 822 obf: bootstrap.wt._ren
    _if_setonopt: { opcode: 538, largeOperand: false },
    // 822 obf: bootstrap.wt._reo
    field_2604: { opcode: 954, largeOperand: false },
    // 822 obf: bootstrap.wt._rep
    field_2605: { opcode: 721, largeOperand: false },
    // 822 obf: bootstrap.wt._reu
    field_2606: { opcode: 229, largeOperand: false },
    // 822 obf: bootstrap.wt._rev
    field_2607: { opcode: 321, largeOperand: false },
    // 822 obf: bootstrap.wt._rex
    field_2608: { opcode: 432, largeOperand: false },
    // 822 obf: bootstrap.wt._rey
    _if_clearscripthooks: { opcode: 664, largeOperand: false },
    // 822 obf: bootstrap.wt._rez
    _if_callonresize: { opcode: 713, largeOperand: false },
    // 822 obf: bootstrap.wt._rfb
    _if_npc_setcustombodymodel: { opcode: 986, largeOperand: false },
    // 822 obf: bootstrap.wt._rfd
    _cc_npc_setcustombodymodel: { opcode: 626, largeOperand: false },
    // 822 obf: bootstrap.wt._rfe
    _if_npc_setcustomheadmodel: { opcode: 442, largeOperand: false },
    // 822 obf: bootstrap.wt._rff
    _cc_npc_setcustomheadmodel: { opcode: 53, largeOperand: false },
    // 822 obf: bootstrap.wt._rfi
    _if_npc_setcustomrecol: { opcode: 574, largeOperand: false },
    // 822 obf: bootstrap.wt._rfj
    _cc_npc_setcustomrecol: { opcode: 95, largeOperand: false },
    // 822 obf: bootstrap.wt._rfk
    _if_npc_setcustomretex: { opcode: 496, largeOperand: false },
    // 822 obf: bootstrap.wt._rfm
    _cc_npc_setcustomretex: { opcode: 885, largeOperand: false },
    // 822 obf: bootstrap.wt._rfn
    _mes: { opcode: 216, largeOperand: false },
    // 822 obf: bootstrap.wt._rfp
    field_2609: { opcode: 839, largeOperand: false },
    // 822 obf: bootstrap.wt._rfq
    _return: { opcode: 959, largeOperand: false },
    // 822 obf: bootstrap.wt._rfr
    _if_close: { opcode: 482, largeOperand: false },
    // 822 obf: bootstrap.wt._rft
    _resume_countdialog: { opcode: 1063, largeOperand: false },
    // 822 obf: bootstrap.wt._rfu
    _resume_namedialog: { opcode: 866, largeOperand: false },
    // 822 obf: bootstrap.wt._rfv
    _resume_stringdialog: { opcode: 385, largeOperand: false },
    // 822 obf: bootstrap.wt._rfw
    _abort_dialog: { opcode: 1154, largeOperand: false },
    // 822 obf: bootstrap.wt._rfx
    _opplayer: { opcode: 539, largeOperand: false },
    // 822 obf: bootstrap.wt._rfy
    _resume_objdialog: { opcode: 58, largeOperand: false },
    // 822 obf: bootstrap.wt._rga
    _if_dragpickup: { opcode: 285, largeOperand: false },
    // 822 obf: bootstrap.wt._rgc
    _cc_dragpickup: { opcode: 982, largeOperand: false },
    // 822 obf: bootstrap.wt._rgd
    _if_opensubclient: { opcode: 284, largeOperand: false },
    // 822 obf: bootstrap.wt._rgf
    _if_closesubclient: { opcode: 149, largeOperand: false },
    // 822 obf: bootstrap.wt._rgh
    _opplayert: { opcode: 623, largeOperand: false },
    // 822 obf: bootstrap.wt._rgi
    _mes_typed: { opcode: 446, largeOperand: false },
    // 822 obf: bootstrap.wt._rgj
    _setup_messagebox: { opcode: 844, largeOperand: false },
    // 822 obf: bootstrap.wt._rgk
    _resume_hsldialog: { opcode: 155, largeOperand: false },
    // 822 obf: bootstrap.wt._rgl
    _resume_clanforumqfcdialog: { opcode: 484, largeOperand: false },
    // 822 obf: bootstrap.wt._rgn
    _sound_synth: { opcode: 1011, largeOperand: false },
    // 822 obf: bootstrap.wt._rgo
    _sound_song: { opcode: 1080, largeOperand: false },
    // 822 obf: bootstrap.wt._rgq
    _sound_jingle: { opcode: 6, largeOperand: false },
    // 822 obf: bootstrap.wt._rgs
    _sound_synth_volume: { opcode: 1110, largeOperand: false },
    // 822 obf: bootstrap.wt._rgt
    _sound_song_volume: { opcode: 335, largeOperand: false },
    // 822 obf: bootstrap.wt._rgu
    _sound_jingle_volume: { opcode: 24, largeOperand: false },
    // 822 obf: bootstrap.wt._rgv
    field_2610: { opcode: 760, largeOperand: false },
    // 822 obf: bootstrap.wt._rgw
    _sound_speech_volume: { opcode: 1180, largeOperand: false },
    // 822 obf: bootstrap.wt._rgy
    _sound_synth_rate: { opcode: 965, largeOperand: false },
    // 822 obf: bootstrap.wt._rha
    field_2611: { opcode: 1013, largeOperand: false },
    // 822 obf: bootstrap.wt._rhc
    _email_validation_submit_code: { opcode: 781, largeOperand: false },
    // 822 obf: bootstrap.wt._rhd
    _email_validation_change_address: { opcode: 936, largeOperand: false },
    // 822 obf: bootstrap.wt._rhf
    _email_validation_add_new_address: { opcode: 554, largeOperand: false },
    // 822 obf: bootstrap.wt._rhh
    _friend_setrank: { opcode: 1142, largeOperand: false },
    // 822 obf: bootstrap.wt._rhi
    _friend_setnotes: { opcode: 428, largeOperand: false },
    // 822 obf: bootstrap.wt._rhj
    _friend_add: { opcode: 1029, largeOperand: false },
    // 822 obf: bootstrap.wt._rhk
    _friend_del: { opcode: 1003, largeOperand: false },
    // 822 obf: bootstrap.wt._rhl
    _ignore_add: { opcode: 915, largeOperand: false },
    // 822 obf: bootstrap.wt._rhn
    _ignore_del: { opcode: 933, largeOperand: false },
    // 822 obf: bootstrap.wt._rhp
    _ignore_setnotes: { opcode: 782, largeOperand: false },
    // 822 obf: bootstrap.wt._rhq
    _clan_kickuser: { opcode: 856, largeOperand: false },
    // 822 obf: bootstrap.wt._rhr
    _clan_joinchat: { opcode: 923, largeOperand: false },
    // 822 obf: bootstrap.wt._rhs
    _clan_leavechat: { opcode: 1126, largeOperand: false },
    // 822 obf: bootstrap.wt._rht
    _ignore_add_temp: { opcode: 878, largeOperand: false },
    // 822 obf: bootstrap.wt._rhv
    _affinedclansettings_addbanned_fromchannel: { opcode: 413, largeOperand: false },
    // 822 obf: bootstrap.wt._rhx
    _affinedclansettings_setmuted_fromchannel: { opcode: 196, largeOperand: false },
    // 822 obf: bootstrap.wt._rhz
    _activeclanchannel_kickuser: { opcode: 361, largeOperand: false },
    // 822 obf: bootstrap.wt._rib
    _oc_findrestart: { opcode: 402, largeOperand: false },
    // 822 obf: bootstrap.wt._rid
    _chat_setfilter: { opcode: 498, largeOperand: false },
    // 822 obf: bootstrap.wt._rif
    _chat_sendabusereport: { opcode: 1012, largeOperand: false },
    // 822 obf: bootstrap.wt._rig
    _chat_setmode: { opcode: 918, largeOperand: false },
    // 822 obf: bootstrap.wt._rii
    _chat_sendpublic: { opcode: 136, largeOperand: false },
    // 822 obf: bootstrap.wt._rik
    _chat_sendprivate: { opcode: 369, largeOperand: false },
    // 822 obf: bootstrap.wt._ril
    _activechatphrase_prepare: { opcode: 683, largeOperand: false },
    // 822 obf: bootstrap.wt._rim
    _activechatphrase_send: { opcode: 752, largeOperand: false },
    // 822 obf: bootstrap.wt._rio
    _activechatphrase_sendprivate: { opcode: 619, largeOperand: false },
    // 822 obf: bootstrap.wt._riq
    _activechatphrase_setdynamicint: { opcode: 41, largeOperand: false },
    // 822 obf: bootstrap.wt._rir
    _activechatphrase_setdynamicobj: { opcode: 376, largeOperand: false },
    // 822 obf: bootstrap.wt._ris
    _chatphrase_findrestart: { opcode: 187, largeOperand: false },
    // 822 obf: bootstrap.wt._rit
    _worldmap_3dview_enable: { opcode: 601, largeOperand: false },
    // 822 obf: bootstrap.wt._riu
    _worldmap_3dview_disable: { opcode: 940, largeOperand: false },
    // 822 obf: bootstrap.wt._riw
    _worldmap_3dview_setloddistance: { opcode: 983, largeOperand: false },
    // 822 obf: bootstrap.wt._rix
    _worldmap_setcategorypriority: { opcode: 938, largeOperand: false },
    // 822 obf: bootstrap.wt._riz
    _worldmap_3dview_settextfont: { opcode: 875, largeOperand: false },
    // 822 obf: bootstrap.wt._rja
    _worldmap_disabletextsize: { opcode: 396, largeOperand: false },
    // 822 obf: bootstrap.wt._rjb
    _worldmap_disabletype: { opcode: 306, largeOperand: false },
    // 822 obf: bootstrap.wt._rjd
    _worldmap_3dview_setlighting: { opcode: 497, largeOperand: false },
    // 822 obf: bootstrap.wt._rjf
    _worldmap_setzoom: { opcode: 858, largeOperand: false },
    // 822 obf: bootstrap.wt._rjh
    _worldmap_setmap: { opcode: 423, largeOperand: false },
    // 822 obf: bootstrap.wt._rjj
    _worldmap_jumptosourcecoord: { opcode: 346, largeOperand: false },
    // 822 obf: bootstrap.wt._rjl
    _worldmap_jumptodisplaycoord: { opcode: 946, largeOperand: false },
    // 822 obf: bootstrap.wt._rjn
    _worldmap_setmap_coord: { opcode: 134, largeOperand: false },
    // 822 obf: bootstrap.wt._rjo
    _worldmap_flashelement: { opcode: 632, largeOperand: false },
    // 822 obf: bootstrap.wt._rjp
    _worldmap_setmap_coord_override: { opcode: 1177, largeOperand: false },
    // 822 obf: bootstrap.wt._rjr
    _worldmap_disableelements: { opcode: 861, largeOperand: false },
    // 822 obf: bootstrap.wt._rjs
    _worldmap_flashelementcategory: { opcode: 1109, largeOperand: false },
    // 822 obf: bootstrap.wt._rju
    _worldmap_disableelementcategory: { opcode: 225, largeOperand: false },
    // 822 obf: bootstrap.wt._rjw
    _worldmap_disableelement: { opcode: 611, largeOperand: false },
    // 822 obf: bootstrap.wt._rjx
    _worldmap_closemap: { opcode: 556, largeOperand: false },
    // 822 obf: bootstrap.wt._rjy
    _fullscreen_exit: { opcode: 419, largeOperand: false },
    // 822 obf: bootstrap.wt._rjz
    _setwindowmode: { opcode: 1124, largeOperand: false },
    // 822 obf: bootstrap.wt._rkb
    _setdefaultwindowmode: { opcode: 964, largeOperand: false },
    // 822 obf: bootstrap.wt._rkc
    _openurl: { opcode: 243, largeOperand: false },
    // 822 obf: bootstrap.wt._rke
    _urlencode: { opcode: 685, largeOperand: false },
    // 822 obf: bootstrap.wt._rkf
    field_2612: { opcode: 1123, largeOperand: false },
    // 822 obf: bootstrap.wt._rkg
    _spline_new: { opcode: 116, largeOperand: false },
    // 822 obf: bootstrap.wt._rkh
    _spline_addpoint: { opcode: 799, largeOperand: false },
    // 822 obf: bootstrap.wt._rkj
    _quit: { opcode: 1148, largeOperand: false },
    // 822 obf: bootstrap.wt._rkl
    _openurl_nologin: { opcode: 1099, largeOperand: false },
    // 822 obf: bootstrap.wt._rkm
    _writeconsole: { opcode: 1000, largeOperand: false },
    // 822 obf: bootstrap.wt._rkn
    _formatminimenu: { opcode: 3, largeOperand: false },
    // 822 obf: bootstrap.wt._rkp
    _defaultminimenu: { opcode: 522, largeOperand: false },
    // 822 obf: bootstrap.wt._rkr
    _setdefaultcursors: { opcode: 689, largeOperand: false },
    // 822 obf: bootstrap.wt._rkt
    _sethardcodedopcursors: { opcode: 855, largeOperand: false },
    // 822 obf: bootstrap.wt._rkv
    _docheat: { opcode: 469, largeOperand: false },
    // 822 obf: bootstrap.wt._rkx
    _notify_accountcreated: { opcode: 1052, largeOperand: false },
    // 822 obf: bootstrap.wt._rkz
    _notify_accountcreatestarted: { opcode: 1178, largeOperand: false },
    // 822 obf: bootstrap.wt._rlb
    _setsubmenuminlength: { opcode: 220, largeOperand: false },
    // 822 obf: bootstrap.wt._rld
    _openurl_shim: { opcode: 697, largeOperand: false },
    // 822 obf: bootstrap.wt._rlf
    field_2613: { opcode: 914, largeOperand: false },
    // 822 obf: bootstrap.wt._rlg
    _cam_moveto: { opcode: 1141, largeOperand: false },
    // 822 obf: bootstrap.wt._rli
    _cam_lookat: { opcode: 242, largeOperand: false },
    // 822 obf: bootstrap.wt._rlj
    _cam_movealong: { opcode: 960, largeOperand: false },
    // 822 obf: bootstrap.wt._rll
    _cam_reset: { opcode: 665, largeOperand: false },
    // 822 obf: bootstrap.wt._rln
    _cam_forceangle: { opcode: 400, largeOperand: false },
    // 822 obf: bootstrap.wt._rlo
    _cam_inc_x: { opcode: 0, largeOperand: false },
    // 822 obf: bootstrap.wt._rlp
    _cam_dec_x: { opcode: 705, largeOperand: false },
    // 822 obf: bootstrap.wt._rlq
    _cam_inc_y: { opcode: 372, largeOperand: false },
    // 822 obf: bootstrap.wt._rls
    _cam_dec_y: { opcode: 342, largeOperand: false },
    // 822 obf: bootstrap.wt._rlu
    _cam_setfollowheight: { opcode: 1165, largeOperand: false },
    // 822 obf: bootstrap.wt._rlv
    _cam_followcoord: { opcode: 670, largeOperand: false },
    // 822 obf: bootstrap.wt._rlw
    _cam_smoothreset: { opcode: 853, largeOperand: false },
    // 822 obf: bootstrap.wt._rlx
    _cam_removeroof: { opcode: 854, largeOperand: false },
    // 822 obf: bootstrap.wt._rlz
    _cam2_setlookatmode: { opcode: 502, largeOperand: false },
    // 822 obf: bootstrap.wt._rmb
    _cam2_setpositionmode: { opcode: 110, largeOperand: false },
    // 822 obf: bootstrap.wt._rmc
    _cam2_setlookatacceleration: { opcode: 807, largeOperand: false },
    // 822 obf: bootstrap.wt._rme
    _cam2_setpositionacceleration: { opcode: 1049, largeOperand: false },
    // 822 obf: bootstrap.wt._rmf
    _cam2_setlookatmaxspeed: { opcode: 897, largeOperand: false },
    // 822 obf: bootstrap.wt._rmg
    _cam2_setpositionmaxspeed: { opcode: 54, largeOperand: false },
    // 822 obf: bootstrap.wt._rmi
    _cam2_setdepthplanes: { opcode: 655, largeOperand: false },
    // 822 obf: bootstrap.wt._rmj
    _cam2_setfieldofview: { opcode: 578, largeOperand: false },
    // 822 obf: bootstrap.wt._rml
    _cam2_setlookatpoint_point: { opcode: 450, largeOperand: false },
    // 822 obf: bootstrap.wt._rmm
    _cam2_setpositionpoint_point: { opcode: 540, largeOperand: false },
    // 822 obf: bootstrap.wt._rmo
    _cam2_setlookatentity_player: { opcode: 17, largeOperand: false },
    // 822 obf: bootstrap.wt._rmp
    _cam2_setlookatentity_npc: { opcode: 874, largeOperand: false },
    // 822 obf: bootstrap.wt._rmr
    _cam2_setpositionentity_player: { opcode: 881, largeOperand: false },
    // 822 obf: bootstrap.wt._rmt
    _cam2_setpositionentity_npc: { opcode: 862, largeOperand: false },
    // 822 obf: bootstrap.wt._rmv
    _cam2_setfieldofviewscreen: { opcode: 107, largeOperand: false },
    // 822 obf: bootstrap.wt._rmw
    _cam2_setpositionspline_spline: { opcode: 184, largeOperand: false },
    // 822 obf: bootstrap.wt._rmy
    _cam2_setlookatspline_spline: { opcode: 435, largeOperand: false },
    // 822 obf: bootstrap.wt._rmz
    _cam2_removeeffect: { opcode: 1193, largeOperand: false },
    // 822 obf: bootstrap.wt._rna
    _cam2_removealleffects: { opcode: 1116, largeOperand: false },
    // 822 obf: bootstrap.wt._rnc
    _cam2_setlookatacceleration_axis: { opcode: 186, largeOperand: false },
    // 822 obf: bootstrap.wt._rne
    _cam2_setpositionacceleration_axis: { opcode: 1087, largeOperand: false },
    // 822 obf: bootstrap.wt._rnf
    _cam2_setlookatmaxspeed_axis: { opcode: 730, largeOperand: false },
    // 822 obf: bootstrap.wt._rng
    _cam2_setpositionmaxspeed_axis: { opcode: 543, largeOperand: false },
    // 822 obf: bootstrap.wt._rni
    _cam2_setcollisionmode: { opcode: 97, largeOperand: false },
    // 822 obf: bootstrap.wt._rnj
    _cam2_updateeffect_ztilt: { opcode: 123, largeOperand: false },
    // 822 obf: bootstrap.wt._rnl
    _cam2_settraildistance: { opcode: 79, largeOperand: false },
    // 822 obf: bootstrap.wt._rnn
    _cam2_setlinearmovementmode: { opcode: 636, largeOperand: false },
    // 822 obf: bootstrap.wt._rno
    _cam2_setspringproperties: { opcode: 1019, largeOperand: false },
    // 822 obf: bootstrap.wt._rnq
    _cam2_setlookatangularinterpolation: { opcode: 445, largeOperand: false },
    // 822 obf: bootstrap.wt._rns
    _cam2_setpositionangularinterpolation: { opcode: 239, largeOperand: false },
    // 822 obf: bootstrap.wt._rnu
    _cam2_setlookatspringproperties: { opcode: 808, largeOperand: false },
    // 822 obf: bootstrap.wt._rnv
    _cam2_setpositionspringproperties: { opcode: 223, largeOperand: false },
    // 822 obf: bootstrap.wt._rnx
    _cam2_enable: { opcode: 98, largeOperand: false },
    // 822 obf: bootstrap.wt._rnz
    _cam2_setsnapdistances: { opcode: 263, largeOperand: false },
    // 822 obf: bootstrap.wt._rob
    _cam2_resetsnapdistances: { opcode: 607, largeOperand: false },
    // 822 obf: bootstrap.wt._rod
    _login_request: { opcode: 211, largeOperand: false },
    // 822 obf: bootstrap.wt._roe
    _cam2_setlookatorientation_vector: { opcode: 463, largeOperand: false },
    // 822 obf: bootstrap.wt._rof
    _cam2_setlookatorientation_xrotation: { opcode: 1050, largeOperand: false },
    // 822 obf: bootstrap.wt._rog
    _cam2_setlookatorientation_yrotation: { opcode: 379, largeOperand: false },
    // 822 obf: bootstrap.wt._roi
    _cam2_setlookatorientation_xmovement: { opcode: 887, largeOperand: false },
    // 822 obf: bootstrap.wt._roj
    _cam2_setlookatorientation_zmovement: { opcode: 1183, largeOperand: false },
    // 822 obf: bootstrap.wt._rok
    _login_continue: { opcode: 925, largeOperand: false },
    // 822 obf: bootstrap.wt._rol
    _login_resetreply: { opcode: 252, largeOperand: false },
    // 822 obf: bootstrap.wt._ron
    _resend_uid_passport_request: { opcode: 70, largeOperand: false },
    // 822 obf: bootstrap.wt._rop
    _create_availablerequest: { opcode: 869, largeOperand: false },
    // 822 obf: bootstrap.wt._ror
    _create_name_availablerequest: { opcode: 690, largeOperand: false },
    // 822 obf: bootstrap.wt._ros
    _create_suggest_name_request: { opcode: 336, largeOperand: false },
    // 822 obf: bootstrap.wt._rot
    _create_createrequest: { opcode: 499, largeOperand: false },
    // 822 obf: bootstrap.wt._rov
    _create_connectrequest: { opcode: 200, largeOperand: false },
    // 822 obf: bootstrap.wt._roy
    _create_step_reached: { opcode: 830, largeOperand: false },
    // 822 obf: bootstrap.wt._rpa
    _lobby_entergame: { opcode: 232, largeOperand: false },
    // 822 obf: bootstrap.wt._rpc
    _lobby_enterlobby: { opcode: 99, largeOperand: false },
    // 822 obf: bootstrap.wt._rpe
    _lobby_leavelobby: { opcode: 533, largeOperand: false },
    // 822 obf: bootstrap.wt._rpg
    _create_setunder13: { opcode: 1145, largeOperand: false },
    // 822 obf: bootstrap.wt._rph
    _login_cancel: { opcode: 487, largeOperand: false },
    // 822 obf: bootstrap.wt._rpi
    _login_request_social_network: { opcode: 329, largeOperand: false },
    // 822 obf: bootstrap.wt._rpk
    _lobby_enterlobby_social_network: { opcode: 804, largeOperand: false },
    // 822 obf: bootstrap.wt._rpm
    _detail_brightness: { opcode: 739, largeOperand: false },
    // 822 obf: bootstrap.wt._rpn
    field_2614: { opcode: 132, largeOperand: false },
    // 822 obf: bootstrap.wt._rpo
    _detail_grounddecor_on: { opcode: 581, largeOperand: false },
    // 822 obf: bootstrap.wt._rpp
    _detail_idleanims_many: { opcode: 322, largeOperand: false },
    // 822 obf: bootstrap.wt._rpr
    _detail_flickering_on: { opcode: 226, largeOperand: false },
    // 822 obf: bootstrap.wt._rps
    _detail_spotshadows_on: { opcode: 1132, largeOperand: false },
    // 822 obf: bootstrap.wt._rpu
    _detail_hardshadows: { opcode: 1190, largeOperand: false },
    // 822 obf: bootstrap.wt._rpv
    _detail_shadowquality: { opcode: 434, largeOperand: false },
    // 822 obf: bootstrap.wt._rpx
    _detail_lightdetail_high: { opcode: 1196, largeOperand: false },
    // 822 obf: bootstrap.wt._rpz
    _detail_waterdetail_high: { opcode: 827, largeOperand: false },
    // 822 obf: bootstrap.wt._rqa
    _detail_fog_on: { opcode: 992, largeOperand: false },
    // 822 obf: bootstrap.wt._rqb
    _detail_antialiasing: { opcode: 513, largeOperand: false },
    // 822 obf: bootstrap.wt._rqc
    _detail_antialiasing_quality: { opcode: 1039, largeOperand: false },
    // 822 obf: bootstrap.wt._rqd
    _detail_stereo: { opcode: 478, largeOperand: false },
    // 822 obf: bootstrap.wt._rqf
    _detail_soundvol: { opcode: 792, largeOperand: false },
    // 822 obf: bootstrap.wt._rqh
    _detail_musicvol: { opcode: 1007, largeOperand: false },
    // 822 obf: bootstrap.wt._rqj
    _detail_bgsoundvol: { opcode: 818, largeOperand: false },
    // 822 obf: bootstrap.wt._rqk
    _detail_removeroofs_option_override: { opcode: 129, largeOperand: false },
    // 822 obf: bootstrap.wt._rqm
    _detail_particles: { opcode: 75, largeOperand: false },
    // 822 obf: bootstrap.wt._rqn
    _detail_antialiasing_default: { opcode: 1046, largeOperand: false },
    // 822 obf: bootstrap.wt._rqo
    _detail_buildarea: { opcode: 929, largeOperand: false },
    // 822 obf: bootstrap.wt._rqp
    _detail_bloom: { opcode: 246, largeOperand: false },
    // 822 obf: bootstrap.wt._rqr
    _detail_customcursors: { opcode: 687, largeOperand: false },
    // 822 obf: bootstrap.wt._rqs
    _detail_idleanims: { opcode: 356, largeOperand: false },
    // 822 obf: bootstrap.wt._rqu
    _detail_groundblending: { opcode: 1047, largeOperand: false },
    // 822 obf: bootstrap.wt._rqw
    _detail_toolkit: { opcode: 311, largeOperand: false },
    // 822 obf: bootstrap.wt._rqy
    _detail_toolkit_default: { opcode: 343, largeOperand: false },
    // 822 obf: bootstrap.wt._rqz
    _detail_cpuusage: { opcode: 610, largeOperand: false },
    // 822 obf: bootstrap.wt._rra
    _detail_texturing: { opcode: 247, largeOperand: false },
    // 822 obf: bootstrap.wt._rrb
    _detail_maxscreensize: { opcode: 100, largeOperand: false },
    // 822 obf: bootstrap.wt._rrd
    _detail_speechvol: { opcode: 639, largeOperand: false },
    // 822 obf: bootstrap.wt._rre
    _detail_loginvol: { opcode: 696, largeOperand: false },
    // 822 obf: bootstrap.wt._rrg
    _detail_loadingscreentype: { opcode: 978, largeOperand: false },
    // 822 obf: bootstrap.wt._rri
    _detail_drawdistance: { opcode: 622, largeOperand: false },
    // 822 obf: bootstrap.wt._rrk
    _detail_skydetail: { opcode: 38, largeOperand: false },
    // 822 obf: bootstrap.wt._rrm
    _detail_animdetail: { opcode: 88, largeOperand: false },
    // 822 obf: bootstrap.wt._rrn
    _detail_diskcachesize: { opcode: 899, largeOperand: false },
    // 822 obf: bootstrap.wt._rro
    _viewport_setfov: { opcode: 424, largeOperand: false },
    // 822 obf: bootstrap.wt._rrq
    _viewport_setzoom: { opcode: 516, largeOperand: false },
    // 822 obf: bootstrap.wt._rrs
    _viewport_clampfov: { opcode: 504, largeOperand: false },
    // 822 obf: bootstrap.wt._rrt
    _worldlist_sort: { opcode: 891, largeOperand: false },
    // 822 obf: bootstrap.wt._rrv
    _worldlist_autoworld: { opcode: 679, largeOperand: false },
    // 822 obf: bootstrap.wt._rrw
    _worldlist_pingworlds: { opcode: 716, largeOperand: false },
    // 822 obf: bootstrap.wt._rry
    field_2615: { opcode: 141, largeOperand: false },
    // 822 obf: bootstrap.wt._rsa
    field_2616: { opcode: 648, largeOperand: false },
    // 822 obf: bootstrap.wt._rsc
    field_2617: { opcode: 743, largeOperand: false },
    // 822 obf: bootstrap.wt._rse
    field_2618: { opcode: 641, largeOperand: false },
    // 822 obf: bootstrap.wt._rsf
    field_2619: { opcode: 1112, largeOperand: false },
    // 822 obf: bootstrap.wt._rsh
    field_2620: { opcode: 1166, largeOperand: false },
    // 822 obf: bootstrap.wt._rsi
    field_2621: { opcode: 1037, largeOperand: false },
    // 822 obf: bootstrap.wt._rsj
    field_2622: { opcode: 883, largeOperand: false },
    // 822 obf: bootstrap.wt._rsk
    field_2623: { opcode: 69, largeOperand: false },
    // 822 obf: bootstrap.wt._rsm
    field_2624: { opcode: 292, largeOperand: false },
    // 822 obf: bootstrap.wt._rso
    field_2625: { opcode: 1187, largeOperand: false },
    // 822 obf: bootstrap.wt._rsq
    _if_debug_target: { opcode: 546, largeOperand: false },
    // 822 obf: bootstrap.wt._rss
    _force_interface_drag: { opcode: 570, largeOperand: false },
    // 822 obf: bootstrap.wt._rst
    _cancel_interface_drag: { opcode: 723, largeOperand: false },
    // 822 obf: bootstrap.wt._rsu
    _targetmode_active: { opcode: 31, largeOperand: false },
    // 822 obf: bootstrap.wt._rsv
    _targetmode_cancel: { opcode: 393, largeOperand: false },
    // 822 obf: bootstrap.wt._rsw
    _autosetup_sethigh: { opcode: 381, largeOperand: false },
    // 822 obf: bootstrap.wt._rsy
    _autosetup_setmedium: { opcode: 729, largeOperand: false },
    // 822 obf: bootstrap.wt._rta
    _autosetup_setlow: { opcode: 544, largeOperand: false },
    // 822 obf: bootstrap.wt._rtb
    _autosetup_setmin: { opcode: 109, largeOperand: false },
    // 822 obf: bootstrap.wt._rtc
    _autosetup_setcustom: { opcode: 268, largeOperand: false },
    // 822 obf: bootstrap.wt._rte
    _autosetup_blackflaglast: { opcode: 904, largeOperand: false },
    // 822 obf: bootstrap.wt._rtf
    _video_advert_force_remove: { opcode: 119, largeOperand: false },
    // 822 obf: bootstrap.wt._rth
    _video_advert_allow_skip: { opcode: 628, largeOperand: false },
    // 822 obf: bootstrap.wt._rtj
    field_2626: { opcode: 273, largeOperand: false },
    // 822 obf: bootstrap.wt._rtk
    field_2627: { opcode: 9, largeOperand: false },
    // 822 obf: bootstrap.wt._rtl
    field_2628: { opcode: 411, largeOperand: false },
    // 822 obf: bootstrap.wt._rtn
    _bug_report: { opcode: 345, largeOperand: false },
    // 822 obf: bootstrap.wt._rtp
    _array_sort: { opcode: 1026, largeOperand: false },
    // 822 obf: bootstrap.wt._rtr
    _cc_find: { opcode: 737, largeOperand: false },
    // 822 obf: bootstrap.wt._rtt
    _if_find: { opcode: 139, largeOperand: false },
    // 822 obf: bootstrap.wt._rtv
    _cc_getx: { opcode: 645, largeOperand: false },
    // 822 obf: bootstrap.wt._rtx
    _cc_gety: { opcode: 889, largeOperand: false },
    // 822 obf: bootstrap.wt._rtz
    _cc_getwidth: { opcode: 468, largeOperand: false },
    // 822 obf: bootstrap.wt._rub
    _cc_getheight: { opcode: 416, largeOperand: false },
    // 822 obf: bootstrap.wt._rud
    _cc_gethide: { opcode: 1118, largeOperand: false },
    // 822 obf: bootstrap.wt._ruf
    _cc_getlayer: { opcode: 803, largeOperand: false },
    // 822 obf: bootstrap.wt._rug
    _cc_getparentlayer: { opcode: 282, largeOperand: false },
    // 822 obf: bootstrap.wt._rui
    _cc_getcolour: { opcode: 257, largeOperand: false },
    // 822 obf: bootstrap.wt._ruk
    _cc_getscrollx: { opcode: 629, largeOperand: false },
    // 822 obf: bootstrap.wt._rul
    _cc_getscrolly: { opcode: 1020, largeOperand: false },
    // 822 obf: bootstrap.wt._rum
    _cc_gettext: { opcode: 745, largeOperand: false },
    // 822 obf: bootstrap.wt._ruo
    _cc_getscrollwidth: { opcode: 870, largeOperand: false },
    // 822 obf: bootstrap.wt._rup
    _cc_getscrollheight: { opcode: 769, largeOperand: false },
    // 822 obf: bootstrap.wt._rur
    _cc_getmodelzoom: { opcode: 1086, largeOperand: false },
    // 822 obf: bootstrap.wt._rus
    _cc_getmodelangle_x: { opcode: 824, largeOperand: false },
    // 822 obf: bootstrap.wt._rut
    _cc_getmodelangle_z: { opcode: 380, largeOperand: false },
    // 822 obf: bootstrap.wt._ruv
    _cc_getmodelangle_y: { opcode: 541, largeOperand: false },
    // 822 obf: bootstrap.wt._rux
    _cc_gettrans: { opcode: 460, largeOperand: false },
    // 822 obf: bootstrap.wt._ruy
    _cc_getmodelxof: { opcode: 1053, largeOperand: false },
    // 822 obf: bootstrap.wt._rva
    _cc_getmodelyof: { opcode: 815, largeOperand: false },
    // 822 obf: bootstrap.wt._rvc
    _cc_getgraphic: { opcode: 108, largeOperand: false },
    // 822 obf: bootstrap.wt._rvd
    _cc_param: { opcode: 950, largeOperand: false },
    // 822 obf: bootstrap.wt._rvf
    _cc_get2dangle: { opcode: 536, largeOperand: false },
    // 822 obf: bootstrap.wt._rvh
    _cc_getmodel: { opcode: 780, largeOperand: false },
    // 822 obf: bootstrap.wt._rvj
    _cc_getfontgraphic: { opcode: 931, largeOperand: false },
    // 822 obf: bootstrap.wt._rvk
    _cc_getgraphicdimensions: { opcode: 433, largeOperand: false },
    // 822 obf: bootstrap.wt._rvm
    _cc_getfontmetrics: { opcode: 759, largeOperand: false },
    // 822 obf: bootstrap.wt._rvn
    field_2629: { opcode: 806, largeOperand: false },
    // 822 obf: bootstrap.wt._rvp
    field_2630: { opcode: 784, largeOperand: false },
    // 822 obf: bootstrap.wt._rvq
    _cc_getid: { opcode: 331, largeOperand: false },
    // 822 obf: bootstrap.wt._rvr
    _cc_gettargetmask: { opcode: 147, largeOperand: false },
    // 822 obf: bootstrap.wt._rvt
    _cc_getop: { opcode: 254, largeOperand: false },
    // 822 obf: bootstrap.wt._rvv
    _cc_getopbase: { opcode: 977, largeOperand: false },
    // 822 obf: bootstrap.wt._rvx
    _cc_getcharindexatpos: { opcode: 408, largeOperand: false },
    // 822 obf: bootstrap.wt._rvy
    _cc_getcharposatindex: { opcode: 241, largeOperand: false },
    // 822 obf: bootstrap.wt._rvz
    _if_getx: { opcode: 339, largeOperand: false },
    // 822 obf: bootstrap.wt._rwb
    _if_gety: { opcode: 233, largeOperand: false },
    // 822 obf: bootstrap.wt._rwc
    _if_getwidth: { opcode: 64, largeOperand: false },
    // 822 obf: bootstrap.wt._rwd
    _if_getheight: { opcode: 67, largeOperand: false },
    // 822 obf: bootstrap.wt._rwe
    _if_gethide: { opcode: 324, largeOperand: false },
    // 822 obf: bootstrap.wt._rwg
    _if_getlayer: { opcode: 370, largeOperand: false },
    // 822 obf: bootstrap.wt._rwi
    _if_getparentlayer: { opcode: 235, largeOperand: false },
    // 822 obf: bootstrap.wt._rwj
    _if_getcolour: { opcode: 994, largeOperand: false },
    // 822 obf: bootstrap.wt._rwk
    _if_getscrollx: { opcode: 921, largeOperand: false },
    // 822 obf: bootstrap.wt._rwl
    _if_getscrolly: { opcode: 362, largeOperand: false },
    // 822 obf: bootstrap.wt._rwn
    _if_gettext: { opcode: 615, largeOperand: false },
    // 822 obf: bootstrap.wt._rwo
    _if_getscrollwidth: { opcode: 57, largeOperand: false },
    // 822 obf: bootstrap.wt._rwq
    _if_getscrollheight: { opcode: 896, largeOperand: false },
    // 822 obf: bootstrap.wt._rwr
    _if_getmodelzoom: { opcode: 1004, largeOperand: false },
    // 822 obf: bootstrap.wt._rwt
    _if_getmodelangle_x: { opcode: 1088, largeOperand: false },
    // 822 obf: bootstrap.wt._rwu
    _if_getmodelangle_z: { opcode: 371, largeOperand: false },
    // 822 obf: bootstrap.wt._rww
    _if_getmodelangle_y: { opcode: 169, largeOperand: false },
    // 822 obf: bootstrap.wt._rwx
    _if_gettrans: { opcode: 750, largeOperand: false },
    // 822 obf: bootstrap.wt._rwy
    _if_getmodelxof: { opcode: 1024, largeOperand: false },
    // 822 obf: bootstrap.wt._rwz
    _if_getmodelyof: { opcode: 115, largeOperand: false },
    // 822 obf: bootstrap.wt._rxa
    _if_getgraphic: { opcode: 320, largeOperand: false },
    // 822 obf: bootstrap.wt._rxc
    _if_get2dangle: { opcode: 677, largeOperand: false },
    // 822 obf: bootstrap.wt._rxe
    _if_getmodel: { opcode: 171, largeOperand: false },
    // 822 obf: bootstrap.wt._rxg
    _if_getfontgraphic: { opcode: 35, largeOperand: false },
    // 822 obf: bootstrap.wt._rxi
    _if_getgraphicdimensions: { opcode: 253, largeOperand: false },
    // 822 obf: bootstrap.wt._rxj
    _if_getfontmetrics: { opcode: 511, largeOperand: false },
    // 822 obf: bootstrap.wt._rxl
    field_2631: { opcode: 1074, largeOperand: false },
    // 822 obf: bootstrap.wt._rxm
    field_2632: { opcode: 453, largeOperand: false },
    // 822 obf: bootstrap.wt._rxo
    _if_hassub: { opcode: 144, largeOperand: false },
    // 822 obf: bootstrap.wt._rxp
    _if_getnextsubid: { opcode: 809, largeOperand: false },
    // 822 obf: bootstrap.wt._rxr
    _if_hassubmodal: { opcode: 1102, largeOperand: false },
    // 822 obf: bootstrap.wt._rxt
    _if_hassuboverlay: { opcode: 1192, largeOperand: false },
    // 822 obf: bootstrap.wt._rxu
    _if_gettargetmask: { opcode: 627, largeOperand: false },
    // 822 obf: bootstrap.wt._rxv
    _if_getop: { opcode: 427, largeOperand: false },
    // 822 obf: bootstrap.wt._rxx
    _if_getopbase: { opcode: 1041, largeOperand: false },
    // 822 obf: bootstrap.wt._rxz
    _if_getcharindexatpos: { opcode: 1129, largeOperand: false },
    // 822 obf: bootstrap.wt._rya
    _if_getcharposatindex: { opcode: 905, largeOperand: false },
    // 822 obf: bootstrap.wt._ryc
    _clientclock: { opcode: 613, largeOperand: false },
    // 822 obf: bootstrap.wt._rye
    _inv_getobj: { opcode: 310, largeOperand: false },
    // 822 obf: bootstrap.wt._ryf
    _inv_getnum: { opcode: 669, largeOperand: false },
    // 822 obf: bootstrap.wt._ryg
    _inv_total: { opcode: 1038, largeOperand: false },
    // 822 obf: bootstrap.wt._ryi
    _inv_totalcat: { opcode: 942, largeOperand: false },
    // 822 obf: bootstrap.wt._ryk
    _inv_size: { opcode: 121, largeOperand: false },
    // 822 obf: bootstrap.wt._ryl
    _inv_stockbase: { opcode: 597, largeOperand: false },
    // 822 obf: bootstrap.wt._ryn
    _stat: { opcode: 501, largeOperand: false },
    // 822 obf: bootstrap.wt._ryp
    _stat_base: { opcode: 37, largeOperand: false },
    // 822 obf: bootstrap.wt._ryq
    _stat_visible_xp: { opcode: 265, largeOperand: false },
    // 822 obf: bootstrap.wt._ryr
    _stat_base_actual: { opcode: 906, largeOperand: false },
    // 822 obf: bootstrap.wt._rys
    _stat_visible_xp_actual: { opcode: 1120, largeOperand: false },
    // 822 obf: bootstrap.wt._ryt
    _facing_fine: { opcode: 104, largeOperand: false },
    // 822 obf: bootstrap.wt._ryu
    _coord: { opcode: 271, largeOperand: false },
    // 822 obf: bootstrap.wt._ryv
    _coordx: { opcode: 1121, largeOperand: false },
    // 822 obf: bootstrap.wt._ryw
    _coordy: { opcode: 347, largeOperand: false },
    // 822 obf: bootstrap.wt._ryy
    _coordz: { opcode: 625, largeOperand: false },
    // 822 obf: bootstrap.wt._rza
    _coord_fine: { opcode: 240, largeOperand: false },
    // 822 obf: bootstrap.wt._rzb
    _coordx_fine: { opcode: 305, largeOperand: false },
    // 822 obf: bootstrap.wt._rzc
    _coordy_fine: { opcode: 605, largeOperand: false },
    // 822 obf: bootstrap.wt._rzd
    _coordz_fine: { opcode: 762, largeOperand: false },
    // 822 obf: bootstrap.wt._rze
    _coordlevel_fine: { opcode: 1179, largeOperand: false },
    // 822 obf: bootstrap.wt._rzf
    _movecoord_fine: { opcode: 567, largeOperand: false },
    // 822 obf: bootstrap.wt._rzg
    _coord_gridtofine: { opcode: 616, largeOperand: false },
    // 822 obf: bootstrap.wt._rzh
    _coord_finetogrid: { opcode: 410, largeOperand: false },
    // 822 obf: bootstrap.wt._rzj
    field_2633: { opcode: 210, largeOperand: false },
    // 822 obf: bootstrap.wt._rzl
    field_2634: { opcode: 279, largeOperand: false },
    // 822 obf: bootstrap.wt._rzn
    _map_members: { opcode: 486, largeOperand: false },
    // 822 obf: bootstrap.wt._rzo
    _map_preload: { opcode: 973, largeOperand: false },
    // 822 obf: bootstrap.wt._rzq
    _map_loadedpercent: { opcode: 1101, largeOperand: false },
    // 822 obf: bootstrap.wt._rzr
    _invother_getobj: { opcode: 328, largeOperand: false },
    // 822 obf: bootstrap.wt._rzt
    _invother_getnum: { opcode: 908, largeOperand: false },
    // 822 obf: bootstrap.wt._rzu
    _invother_total: { opcode: 178, largeOperand: false },
    // 822 obf: bootstrap.wt._rzv
    _staffmodlevel: { opcode: 703, largeOperand: false },
    // 822 obf: bootstrap.wt._rzx
    _reboottimer: { opcode: 27, largeOperand: false },
    // 822 obf: bootstrap.wt._rzy
    _map_world: { opcode: 1170, largeOperand: false },
    // 822 obf: bootstrap.wt._saa
    _runenergy_visible: { opcode: 1083, largeOperand: false },
    // 822 obf: bootstrap.wt._sab
    _runweight_visible: { opcode: 325, largeOperand: false },
    // 822 obf: bootstrap.wt._sad
    _playermod: { opcode: 710, largeOperand: false },
    // 822 obf: bootstrap.wt._saf
    _playermodlevel: { opcode: 1156, largeOperand: false },
    // 822 obf: bootstrap.wt._sag
    _playermember: { opcode: 459, largeOperand: false },
    // 822 obf: bootstrap.wt._sah
    _comlevel_active: { opcode: 767, largeOperand: false },
    // 822 obf: bootstrap.wt._sai
    _gender: { opcode: 787, largeOperand: false },
    // 822 obf: bootstrap.wt._sak
    _map_quickchat: { opcode: 895, largeOperand: false },
    // 822 obf: bootstrap.wt._sam
    _inv_freespace: { opcode: 532, largeOperand: false },
    // 822 obf: bootstrap.wt._sao
    _inv_totalparam: { opcode: 258, largeOperand: false },
    // 822 obf: bootstrap.wt._saq
    _inv_totalparam_stack: { opcode: 159, largeOperand: false },
    // 822 obf: bootstrap.wt._sas
    _map_lang: { opcode: 122, largeOperand: false },
    // 822 obf: bootstrap.wt._sat
    _movecoord: { opcode: 600, largeOperand: false },
    // 822 obf: bootstrap.wt._sau
    _affiliate: { opcode: 564, largeOperand: false },
    // 822 obf: bootstrap.wt._sav
    _profile_cpu: { opcode: 441, largeOperand: false },
    // 822 obf: bootstrap.wt._sax
    _playerdemo: { opcode: 873, largeOperand: false },
    // 822 obf: bootstrap.wt._saz
    _applet_hasfocus: { opcode: 330, largeOperand: false },
    // 822 obf: bootstrap.wt._sba
    _frombilling: { opcode: 722, largeOperand: false },
    // 822 obf: bootstrap.wt._sbb
    _get_mousex: { opcode: 772, largeOperand: false },
    // 822 obf: bootstrap.wt._sbd
    _get_mousey: { opcode: 1195, largeOperand: false },
    // 822 obf: bootstrap.wt._sbf
    _get_active_minimenu_entry: { opcode: 471, largeOperand: false },
    // 822 obf: bootstrap.wt._sbh
    _get_second_minimenu_entry: { opcode: 444, largeOperand: false },
    // 822 obf: bootstrap.wt._sbj
    _get_minimenu_length: { opcode: 608, largeOperand: false },
    // 822 obf: bootstrap.wt._sbl
    _npc_find_active_minimenu_entry: { opcode: 996, largeOperand: false },
    // 822 obf: bootstrap.wt._sbn
    _player_find_active_minimenu_entry: { opcode: 563, largeOperand: false },
    // 822 obf: bootstrap.wt._sbo
    _get_currentcursor: { opcode: 71, largeOperand: false },
    // 822 obf: bootstrap.wt._sbq
    _get_selfyangle: { opcode: 488, largeOperand: false },
    // 822 obf: bootstrap.wt._sbr
    _map_isowner: { opcode: 86, largeOperand: false },
    // 822 obf: bootstrap.wt._sbs
    _get_mousebuttons: { opcode: 573, largeOperand: false },
    // 822 obf: bootstrap.wt._sbt
    _self_player_uid: { opcode: 490, largeOperand: false },
    // 822 obf: bootstrap.wt._sbu
    _get_minimenu_target: { opcode: 307, largeOperand: false },
    // 822 obf: bootstrap.wt._sbv
    field_2635: { opcode: 770, largeOperand: false },
    // 822 obf: bootstrap.wt._sbx
    field_2636: { opcode: 62, largeOperand: false },
    // 822 obf: bootstrap.wt._sby
    field_2637: { opcode: 476, largeOperand: false },
    // 822 obf: bootstrap.wt._sbz
    field_2638: { opcode: 401, largeOperand: false },
    // 822 obf: bootstrap.wt._scb
    _enum_getoutputcount: { opcode: 418, largeOperand: false },
    // 822 obf: bootstrap.wt._scc
    field_2639: { opcode: 971, largeOperand: false },
    // 822 obf: bootstrap.wt._sce
    field_2640: { opcode: 426, largeOperand: false },
    // 822 obf: bootstrap.wt._scf
    field_2641: { opcode: 686, largeOperand: false },
    // 822 obf: bootstrap.wt._sch
    field_2642: { opcode: 571, largeOperand: false },
    // 822 obf: bootstrap.wt._scj
    _friend_count: { opcode: 47, largeOperand: false },
    // 822 obf: bootstrap.wt._sck
    _friend_getname: { opcode: 834, largeOperand: false },
    // 822 obf: bootstrap.wt._scm
    _friend_getworld: { opcode: 512, largeOperand: false },
    // 822 obf: bootstrap.wt._sco
    _friend_getrank: { opcode: 130, largeOperand: false },
    // 822 obf: bootstrap.wt._scp
    _friend_getnotes: { opcode: 832, largeOperand: false },
    // 822 obf: bootstrap.wt._scq
    _friend_getworldflags: { opcode: 698, largeOperand: false },
    // 822 obf: bootstrap.wt._scr
    _friend_test: { opcode: 727, largeOperand: false },
    // 822 obf: bootstrap.wt._sct
    _friend_getworldname: { opcode: 249, largeOperand: false },
    // 822 obf: bootstrap.wt._scv
    _clan_getchatdisplayname: { opcode: 868, largeOperand: false },
    // 822 obf: bootstrap.wt._scw
    _clan_getchatcount: { opcode: 440, largeOperand: false },
    // 822 obf: bootstrap.wt._scx
    _clan_getchatusername: { opcode: 828, largeOperand: false },
    // 822 obf: bootstrap.wt._scz
    _clan_getchatuserworld: { opcode: 550, largeOperand: false },
    // 822 obf: bootstrap.wt._sdb
    _clan_getchatuserrank: { opcode: 715, largeOperand: false },
    // 822 obf: bootstrap.wt._sdc
    _clan_getchatminkick: { opcode: 300, largeOperand: false },
    // 822 obf: bootstrap.wt._sdd
    _clan_getchatrank: { opcode: 813, largeOperand: false },
    // 822 obf: bootstrap.wt._sde
    _ignore_count: { opcode: 576, largeOperand: false },
    // 822 obf: bootstrap.wt._sdf
    _ignore_getname: { opcode: 735, largeOperand: false },
    // 822 obf: bootstrap.wt._sdg
    _ignore_getnotes: { opcode: 332, largeOperand: false },
    // 822 obf: bootstrap.wt._sdh
    _ignore_test: { opcode: 49, largeOperand: false },
    // 822 obf: bootstrap.wt._sdi
    _clan_isself: { opcode: 900, largeOperand: false },
    // 822 obf: bootstrap.wt._sdk
    _clan_getchatownername: { opcode: 264, largeOperand: false },
    // 822 obf: bootstrap.wt._sdm
    _clan_getchatuserworldname: { opcode: 316, largeOperand: false },
    // 822 obf: bootstrap.wt._sdn
    _friend_platform: { opcode: 1199, largeOperand: false },
    // 822 obf: bootstrap.wt._sdo
    _friend_getslotfromname: { opcode: 558, largeOperand: false },
    // 822 obf: bootstrap.wt._sdp
    _ignore_getslotfromname: { opcode: 706, largeOperand: false },
    // 822 obf: bootstrap.wt._sdr
    _playercountry: { opcode: 1002, largeOperand: false },
    // 822 obf: bootstrap.wt._sdt
    _ignore_is_temp: { opcode: 40, largeOperand: false },
    // 822 obf: bootstrap.wt._sdu
    _clan_getchatusername_unfiltered: { opcode: 884, largeOperand: false },
    // 822 obf: bootstrap.wt._sdv
    _ignore_getname_unfiltered: { opcode: 579, largeOperand: false },
    // 822 obf: bootstrap.wt._sdw
    _friend_is_referrer: { opcode: 63, largeOperand: false },
    // 822 obf: bootstrap.wt._sdy
    _friend_is_referred: { opcode: 101, largeOperand: false },
    // 822 obf: bootstrap.wt._sdz
    _activeclansettings_find_listened: { opcode: 151, largeOperand: false },
    // 822 obf: bootstrap.wt._sea
    _activeclansettings_find_affined: { opcode: 928, largeOperand: false },
    // 822 obf: bootstrap.wt._seb
    _activeclansettings_getclanname: { opcode: 742, largeOperand: false },
    // 822 obf: bootstrap.wt._sec
    _activeclansettings_getallowunaffined: { opcode: 489, largeOperand: false },
    // 822 obf: bootstrap.wt._see
    _activeclansettings_getranktalk: { opcode: 1025, largeOperand: false },
    // 822 obf: bootstrap.wt._seg
    _activeclansettings_getrankkick: { opcode: 1150, largeOperand: false },
    // 822 obf: bootstrap.wt._seh
    _activeclansettings_getranklootshare: { opcode: 2, largeOperand: false },
    // 822 obf: bootstrap.wt._sei
    _activeclansettings_getcoinshare: { opcode: 789, largeOperand: false },
    // 822 obf: bootstrap.wt._sej
    _activeclansettings_getaffinedcount: { opcode: 212, largeOperand: false },
    // 822 obf: bootstrap.wt._sel
    _activeclansettings_getaffineddisplayname: { opcode: 237, largeOperand: false },
    // 822 obf: bootstrap.wt._sen
    _activeclansettings_getaffinedrank: { opcode: 289, largeOperand: false },
    // 822 obf: bootstrap.wt._seo
    _activeclansettings_getaffinedmuted: { opcode: 984, largeOperand: false },
    // 822 obf: bootstrap.wt._sep
    _activeclansettings_getbannedcount: { opcode: 656, largeOperand: false },
    // 822 obf: bootstrap.wt._ser
    _activeclansettings_getbanneddisplayname: { opcode: 456, largeOperand: false },
    // 822 obf: bootstrap.wt._ses
    _activeclansettings_getaffinedextrainfo: { opcode: 590, largeOperand: false },
    // 822 obf: bootstrap.wt._seu
    _activeclansettings_getcurrentowner_slot: { opcode: 838, largeOperand: false },
    // 822 obf: bootstrap.wt._sew
    _activeclansettings_getreplacementowner_slot: { opcode: 901, largeOperand: false },
    // 822 obf: bootstrap.wt._sex
    _activeclansettings_getaffinedslot: { opcode: 835, largeOperand: false },
    // 822 obf: bootstrap.wt._sez
    _activeclansettings_getsortedaffinedslot: { opcode: 559, largeOperand: false },
    // 822 obf: bootstrap.wt._sfa
    _activeclansettings_getaffinedjoinruneday: { opcode: 437, largeOperand: false },
    // 822 obf: bootstrap.wt._sfb
    _activeclanchannel_find_listened: { opcode: 764, largeOperand: false },
    // 822 obf: bootstrap.wt._sfc
    _activeclanchannel_find_affined: { opcode: 283, largeOperand: false },
    // 822 obf: bootstrap.wt._sfe
    _activeclanchannel_getclanname: { opcode: 530, largeOperand: false },
    // 822 obf: bootstrap.wt._sff
    _activeclanchannel_getrankkick: { opcode: 399, largeOperand: false },
    // 822 obf: bootstrap.wt._sfh
    _activeclanchannel_getranktalk: { opcode: 1147, largeOperand: false },
    // 822 obf: bootstrap.wt._sfj
    _activeclanchannel_getusercount: { opcode: 1061, largeOperand: false },
    // 822 obf: bootstrap.wt._sfk
    _activeclanchannel_getuserdisplayname: { opcode: 1071, largeOperand: false },
    // 822 obf: bootstrap.wt._sfl
    _activeclanchannel_getuserrank: { opcode: 1010, largeOperand: false },
    // 822 obf: bootstrap.wt._sfm
    _activeclanchannel_getuserworld: { opcode: 112, largeOperand: false },
    // 822 obf: bootstrap.wt._sfo
    _activeclanchannel_getuserslot: { opcode: 13, largeOperand: false },
    // 822 obf: bootstrap.wt._sfp
    _activeclanchannel_getsorteduserslot: { opcode: 1040, largeOperand: false },
    // 822 obf: bootstrap.wt._sfr
    _clanprofile_find: { opcode: 733, largeOperand: false },
    // 822 obf: bootstrap.wt._sfs
    field_2643: { opcode: 1075, largeOperand: false },
    // 822 obf: bootstrap.wt._sfu
    field_2644: { opcode: 945, largeOperand: false },
    // 822 obf: bootstrap.wt._sfw
    field_2645: { opcode: 1030, largeOperand: false },
    // 822 obf: bootstrap.wt._sfx
    field_2646: { opcode: 245, largeOperand: false },
    // 822 obf: bootstrap.wt._sfy
    field_2647: { opcode: 65, largeOperand: false },
    // 822 obf: bootstrap.wt._sfz
    field_2648: { opcode: 746, largeOperand: false },
    // 822 obf: bootstrap.wt._sga
    field_2649: { opcode: 183, largeOperand: false },
    // 822 obf: bootstrap.wt._sgc
    field_2650: { opcode: 475, largeOperand: false },
    // 822 obf: bootstrap.wt._sgd
    field_2651: { opcode: 46, largeOperand: false },
    // 822 obf: bootstrap.wt._sgf
    field_2652: { opcode: 454, largeOperand: false },
    // 822 obf: bootstrap.wt._sgg
    _add: { opcode: 731, largeOperand: false },
    // 822 obf: bootstrap.wt._sgi
    _sub: { opcode: 114, largeOperand: false },
    // 822 obf: bootstrap.wt._sgk
    _multiply: { opcode: 633, largeOperand: false },
    // 822 obf: bootstrap.wt._sgm
    _divide: { opcode: 404, largeOperand: false },
    // 822 obf: bootstrap.wt._sgo
    _random: { opcode: 1043, largeOperand: false },
    // 822 obf: bootstrap.wt._sgq
    _randominc: { opcode: 218, largeOperand: false },
    // 822 obf: bootstrap.wt._sgs
    _interpolate: { opcode: 227, largeOperand: false },
    // 822 obf: bootstrap.wt._sgu
    _addpercent: { opcode: 16, largeOperand: false },
    // 822 obf: bootstrap.wt._sgv
    _setbit: { opcode: 748, largeOperand: false },
    // 822 obf: bootstrap.wt._sgx
    _clearbit: { opcode: 987, largeOperand: false },
    // 822 obf: bootstrap.wt._sgz
    _testbit: { opcode: 814, largeOperand: false },
    // 822 obf: bootstrap.wt._sha
    _modulo: { opcode: 557, largeOperand: false },
    // 822 obf: bootstrap.wt._shc
    _pow: { opcode: 612, largeOperand: false },
    // 822 obf: bootstrap.wt._she
    _invpow: { opcode: 719, largeOperand: false },
    // 822 obf: bootstrap.wt._shg
    _and: { opcode: 763, largeOperand: false },
    // 822 obf: bootstrap.wt._shi
    _or: { opcode: 871, largeOperand: false },
    // 822 obf: bootstrap.wt._shj
    _min: { opcode: 876, largeOperand: false },
    // 822 obf: bootstrap.wt._shl
    _max: { opcode: 644, largeOperand: false },
    // 822 obf: bootstrap.wt._shn
    _scale: { opcode: 1111, largeOperand: false },
    // 822 obf: bootstrap.wt._shp
    _random_sound_pitch: { opcode: 422, largeOperand: false },
    // 822 obf: bootstrap.wt._shq
    _hsvtorgb: { opcode: 461, largeOperand: false },
    // 822 obf: bootstrap.wt._shs
    _not: { opcode: 383, largeOperand: false },
    // 822 obf: bootstrap.wt._sht
    _append_num: { opcode: 609, largeOperand: false },
    // 822 obf: bootstrap.wt._shv
    _append: { opcode: 575, largeOperand: false },
    // 822 obf: bootstrap.wt._shx
    _append_signnum: { opcode: 22, largeOperand: false },
    // 822 obf: bootstrap.wt._shz
    _get_col_tag: { opcode: 624, largeOperand: false },
    // 822 obf: bootstrap.wt._sia
    _lowercase: { opcode: 865, largeOperand: false },
    // 822 obf: bootstrap.wt._sic
    _fromdate: { opcode: 545, largeOperand: false },
    // 822 obf: bootstrap.wt._sie
    _text_gender: { opcode: 777, largeOperand: false },
    // 822 obf: bootstrap.wt._sig
    _tostring: { opcode: 181, largeOperand: false },
    // 822 obf: bootstrap.wt._sii
    _compare: { opcode: 207, largeOperand: false },
    // 822 obf: bootstrap.wt._sij
    _paraheight: { opcode: 152, largeOperand: false },
    // 822 obf: bootstrap.wt._sik
    _parawidth: { opcode: 893, largeOperand: false },
    // 822 obf: bootstrap.wt._sil
    _text_switch: { opcode: 1122, largeOperand: false },
    // 822 obf: bootstrap.wt._sim
    _escape: { opcode: 738, largeOperand: false },
    // 822 obf: bootstrap.wt._sio
    _append_char: { opcode: 1105, largeOperand: false },
    // 822 obf: bootstrap.wt._sip
    _char_isprintable: { opcode: 708, largeOperand: false },
    // 822 obf: bootstrap.wt._sir
    _char_isalphanumeric: { opcode: 783, largeOperand: false },
    // 822 obf: bootstrap.wt._sis
    _char_isalpha: { opcode: 888, largeOperand: false },
    // 822 obf: bootstrap.wt._siu
    _char_isnumeric: { opcode: 1036, largeOperand: false },
    // 822 obf: bootstrap.wt._siv
    _string_length: { opcode: 82, largeOperand: false },
    // 822 obf: bootstrap.wt._siw
    _substring: { opcode: 395, largeOperand: false },
    // 822 obf: bootstrap.wt._siy
    _removetags: { opcode: 537, largeOperand: false },
    // 822 obf: bootstrap.wt._sja
    _string_indexof_char: { opcode: 191, largeOperand: false },
    // 822 obf: bootstrap.wt._sjb
    _string_indexof_string: { opcode: 1189, largeOperand: false },
    // 822 obf: bootstrap.wt._sjd
    _char_tolowercase: { opcode: 274, largeOperand: false },
    // 822 obf: bootstrap.wt._sjf
    _char_touppercase: { opcode: 657, largeOperand: false },
    // 822 obf: bootstrap.wt._sjg
    _tostring_localised: { opcode: 458, largeOperand: false },
    // 822 obf: bootstrap.wt._sjh
    _stringwidth: { opcode: 412, largeOperand: false },
    // 822 obf: bootstrap.wt._sjj
    _string_distance: { opcode: 1056, largeOperand: false },
    // 822 obf: bootstrap.wt._sjk
    _format_datetime_from_minutes: { opcode: 176, largeOperand: false },
    // 822 obf: bootstrap.wt._sjl
    _clanforumqfc_tostring: { opcode: 821, largeOperand: false },
    // 822 obf: bootstrap.wt._sjm
    _oc_name: { opcode: 1068, largeOperand: false },
    // 822 obf: bootstrap.wt._sjo
    _oc_op: { opcode: 415, largeOperand: false },
    // 822 obf: bootstrap.wt._sjp
    _oc_iop: { opcode: 56, largeOperand: false },
    // 822 obf: bootstrap.wt._sjr
    _oc_cost: { opcode: 1008, largeOperand: false },
    // 822 obf: bootstrap.wt._sjs
    _oc_stackable: { opcode: 1128, largeOperand: false },
    // 822 obf: bootstrap.wt._sjt
    _oc_category: { opcode: 261, largeOperand: false },
    // 822 obf: bootstrap.wt._sju
    _oc_hasvarobj: { opcode: 447, largeOperand: false },
    // 822 obf: bootstrap.wt._sjw
    _oc_cert: { opcode: 359, largeOperand: false },
    // 822 obf: bootstrap.wt._sjy
    _oc_uncert: { opcode: 479, largeOperand: false },
    // 822 obf: bootstrap.wt._ska
    _oc_shard: { opcode: 976, largeOperand: false },
    // 822 obf: bootstrap.wt._skb
    _oc_unshard: { opcode: 312, largeOperand: false },
    // 822 obf: bootstrap.wt._skc
    _oc_shardcount: { opcode: 680, largeOperand: false },
    // 822 obf: bootstrap.wt._ske
    _oc_wearpos: { opcode: 177, largeOperand: false },
    // 822 obf: bootstrap.wt._skg
    _oc_wearpos2: { opcode: 963, largeOperand: false },
    // 822 obf: bootstrap.wt._skh
    _oc_wearpos3: { opcode: 39, largeOperand: false },
    // 822 obf: bootstrap.wt._ski
    _oc_members: { opcode: 988, largeOperand: false },
    // 822 obf: bootstrap.wt._skj
    _oc_param: { opcode: 36, largeOperand: false },
    // 822 obf: bootstrap.wt._skl
    _oc_icursor: { opcode: 919, largeOperand: false },
    // 822 obf: bootstrap.wt._skn
    _oc_multistacksize: { opcode: 464, largeOperand: false },
    // 822 obf: bootstrap.wt._skp
    _oc_find: { opcode: 105, largeOperand: false },
    // 822 obf: bootstrap.wt._skr
    _oc_findnext: { opcode: 1135, largeOperand: false },
    // 822 obf: bootstrap.wt._skt
    _oc_minimenu_colour_overridden: { opcode: 77, largeOperand: false },
    // 822 obf: bootstrap.wt._skv
    _oc_minimenu_colour: { opcode: 714, largeOperand: false },
    // 822 obf: bootstrap.wt._skx
    _nc_param: { opcode: 7, largeOperand: false },
    // 822 obf: bootstrap.wt._skz
    _lc_param: { opcode: 1158, largeOperand: false },
    // 822 obf: bootstrap.wt._slb
    _struct_param: { opcode: 693, largeOperand: false },
    // 822 obf: bootstrap.wt._sld
    _seq_param: { opcode: 969, largeOperand: false },
    // 822 obf: bootstrap.wt._sle
    _seqlength: { opcode: 692, largeOperand: false },
    // 822 obf: bootstrap.wt._slg
    _bas_getanim_ready: { opcode: 276, largeOperand: false },
    // 822 obf: bootstrap.wt._sli
    _chat_getfilter_public: { opcode: 55, largeOperand: false },
    // 822 obf: bootstrap.wt._slj
    field_2653: { opcode: 688, largeOperand: false },
    // 822 obf: bootstrap.wt._sll
    field_2654: { opcode: 1201, largeOperand: false },
    // 822 obf: bootstrap.wt._slm
    _chat_getfilter_private: { opcode: 153, largeOperand: false },
    // 822 obf: bootstrap.wt._slo
    _chat_playername: { opcode: 1079, largeOperand: false },
    // 822 obf: bootstrap.wt._slq
    _chat_getfilter_trade: { opcode: 675, largeOperand: false },
    // 822 obf: bootstrap.wt._slr
    _chat_gethistorylength: { opcode: 493, largeOperand: false },
    // 822 obf: bootstrap.wt._sls
    _chat_getnextuid: { opcode: 375, largeOperand: false },
    // 822 obf: bootstrap.wt._slt
    _chat_getprevuid: { opcode: 392, largeOperand: false },
    // 822 obf: bootstrap.wt._slv
    _chat_playername_unfiltered: { opcode: 355, largeOperand: false },
    // 822 obf: bootstrap.wt._slw
    _chatcat_getdesc: { opcode: 709, largeOperand: false },
    // 822 obf: bootstrap.wt._slx
    _chatcat_getsubcatcount: { opcode: 650, largeOperand: false },
    // 822 obf: bootstrap.wt._sly
    _chatcat_getsubcat: { opcode: 214, largeOperand: false },
    // 822 obf: bootstrap.wt._slz
    _chatcat_getphrasecount: { opcode: 801, largeOperand: false },
    // 822 obf: bootstrap.wt._sma
    _chatcat_getphrase: { opcode: 661, largeOperand: false },
    // 822 obf: bootstrap.wt._smb
    _chatphrase_gettext: { opcode: 323, largeOperand: false },
    // 822 obf: bootstrap.wt._smd
    _chatphrase_getautoresponsecount: { opcode: 175, largeOperand: false },
    // 822 obf: bootstrap.wt._smf
    _chatphrase_getautoresponse: { opcode: 1194, largeOperand: false },
    // 822 obf: bootstrap.wt._smg
    _chatcat_getsubcatshortcut: { opcode: 142, largeOperand: false },
    // 822 obf: bootstrap.wt._smi
    _chatcat_getphraseshortcut: { opcode: 204, largeOperand: false },
    // 822 obf: bootstrap.wt._smk
    _chatcat_findsubcatbyshortcut: { opcode: 785, largeOperand: false },
    // 822 obf: bootstrap.wt._sml
    _chatcat_findphrasebyshortcut: { opcode: 500, largeOperand: false },
    // 822 obf: bootstrap.wt._smm
    _chatphrase_getdynamiccommandcount: { opcode: 72, largeOperand: false },
    // 822 obf: bootstrap.wt._smo
    _chatphrase_getdynamiccommand: { opcode: 776, largeOperand: false },
    // 822 obf: bootstrap.wt._smp
    _chatphrase_getdynamiccommandparam_enum: { opcode: 199, largeOperand: false },
    // 822 obf: bootstrap.wt._smq
    _chatphrase_find: { opcode: 816, largeOperand: false },
    // 822 obf: bootstrap.wt._sms
    _chatphrase_findnext: { opcode: 1078, largeOperand: false },
    // 822 obf: bootstrap.wt._smt
    _keyheld_alt: { opcode: 682, largeOperand: false },
    // 822 obf: bootstrap.wt._smu
    _keyheld_ctrl: { opcode: 898, largeOperand: false },
    // 822 obf: bootstrap.wt._smv
    _keyheld_shift: { opcode: 198, largeOperand: false },
    // 822 obf: bootstrap.wt._smx
    _worldmap_3dview_active: { opcode: 449, largeOperand: false },
    // 822 obf: bootstrap.wt._smy
    _worldmap_3dview_getcoordfine: { opcode: 350, largeOperand: false },
    // 822 obf: bootstrap.wt._smz
    _worldmap_3dview_getloddistance: { opcode: 340, largeOperand: false },
    // 822 obf: bootstrap.wt._sna
    _worldmap_getcategorypriority: { opcode: 720, largeOperand: false },
    // 822 obf: bootstrap.wt._snb
    _worldmap_3dview_gettextfont: { opcode: 127, largeOperand: false },
    // 822 obf: bootstrap.wt._snd
    _worldmap_3dview_getscreenposition: { opcode: 1182, largeOperand: false },
    // 822 obf: bootstrap.wt._sne
    _worldmap_getdisabletextsize: { opcode: 646, largeOperand: false },
    // 822 obf: bootstrap.wt._sng
    _worldmap_getdisabletype: { opcode: 505, largeOperand: false },
    // 822 obf: bootstrap.wt._snh
    _worldmap_getzoom: { opcode: 1022, largeOperand: false },
    // 822 obf: bootstrap.wt._snj
    _worldmap_getmap: { opcode: 506, largeOperand: false },
    // 822 obf: bootstrap.wt._snl
    _worldmap_getmapname: { opcode: 526, largeOperand: false },
    // 822 obf: bootstrap.wt._snm
    _worldmap_getsize: { opcode: 825, largeOperand: false },
    // 822 obf: bootstrap.wt._sno
    _worldmap_getdisplayposition: { opcode: 1133, largeOperand: false },
    // 822 obf: bootstrap.wt._snp
    _worldmap_getconfigorigin: { opcode: 1095, largeOperand: false },
    // 822 obf: bootstrap.wt._snr
    _worldmap_getconfigsize: { opcode: 892, largeOperand: false },
    // 822 obf: bootstrap.wt._snt
    _worldmap_getconfigbounds: { opcode: 882, largeOperand: false },
    // 822 obf: bootstrap.wt._snv
    _worldmap_listelement_start: { opcode: 106, largeOperand: false },
    // 822 obf: bootstrap.wt._snx
    _worldmap_listelement_next: { opcode: 1117, largeOperand: false },
    // 822 obf: bootstrap.wt._snz
    _worldmap_coordinmap: { opcode: 944, largeOperand: false },
    // 822 obf: bootstrap.wt._sob
    _worldmap_getconfigzoom: { opcode: 981, largeOperand: false },
    // 822 obf: bootstrap.wt._soc
    _worldmap_isloaded: { opcode: 829, largeOperand: false },
    // 822 obf: bootstrap.wt._sod
    _worldmap_getsourceposition: { opcode: 593, largeOperand: false },
    // 822 obf: bootstrap.wt._sof
    _worldmap_getdisplaycoord: { opcode: 880, largeOperand: false },
    // 822 obf: bootstrap.wt._sog
    _worldmap_getsourcecoord: { opcode: 684, largeOperand: false },
    // 822 obf: bootstrap.wt._soi
    _worldmap_getdisableelements: { opcode: 358, largeOperand: false },
    // 822 obf: bootstrap.wt._sok
    _worldmap_getdisableelementcategory: { opcode: 503, largeOperand: false },
    // 822 obf: bootstrap.wt._sol
    _worldmap_getdisableelement: { opcode: 1085, largeOperand: false },
    // 822 obf: bootstrap.wt._son
    _worldmap_getcurrentmap: { opcode: 594, largeOperand: false },
    // 822 obf: bootstrap.wt._sop
    _worldmap_findnearestelement: { opcode: 296, largeOperand: false },
    // 822 obf: bootstrap.wt._soq
    _fullscreen_enter: { opcode: 161, largeOperand: false },
    // 822 obf: bootstrap.wt._sor
    _fullscreen_modecount: { opcode: 194, largeOperand: false },
    // 822 obf: bootstrap.wt._sos
    _fullscreen_getmode: { opcode: 272, largeOperand: false },
    // 822 obf: bootstrap.wt._sot
    _fullscreen_lastmode: { opcode: 406, largeOperand: false },
    // 822 obf: bootstrap.wt._sov
    _getwindowmode: { opcode: 314, largeOperand: false },
    // 822 obf: bootstrap.wt._sox
    _getdefaultwindowmode: { opcode: 967, largeOperand: false },
    // 822 obf: bootstrap.wt._soz
    _spline_length: { opcode: 429, largeOperand: false },
    // 822 obf: bootstrap.wt._spb
    field_2655: { opcode: 951, largeOperand: false },
    // 822 obf: bootstrap.wt._spc
    _minimenuopen: { opcode: 126, largeOperand: false },
    // 822 obf: bootstrap.wt._spd
    _getclipboard: { opcode: 917, largeOperand: false },
    // 822 obf: bootstrap.wt._spf
    field_2656: { opcode: 952, largeOperand: false },
    // 822 obf: bootstrap.wt._spg
    field_2657: { opcode: 725, largeOperand: false },
    // 822 obf: bootstrap.wt._sph
    field_2658: { opcode: 588, largeOperand: false },
    // 822 obf: bootstrap.wt._spj
    _is_gamescreen_state: { opcode: 14, largeOperand: false },
    // 822 obf: bootstrap.wt._spl
    field_2659: { opcode: 826, largeOperand: false },
    // 822 obf: bootstrap.wt._spm
    field_2660: { opcode: 520, largeOperand: false },
    // 822 obf: bootstrap.wt._spo
    field_2661: { opcode: 1176, largeOperand: false },
    // 822 obf: bootstrap.wt._spp
    _cam_getangle_xa: { opcode: 920, largeOperand: false },
    // 822 obf: bootstrap.wt._spq
    _cam_getangle_ya: { opcode: 1136, largeOperand: false },
    // 822 obf: bootstrap.wt._sps
    _cam_getfollowheight: { opcode: 726, largeOperand: false },
    // 822 obf: bootstrap.wt._spt
    _cam2_getcontrolmode: { opcode: 215, largeOperand: false },
    // 822 obf: bootstrap.wt._spu
    _cam2_getlookatmode: { opcode: 701, largeOperand: false },
    // 822 obf: bootstrap.wt._spv
    _cam2_getpositionmode: { opcode: 443, largeOperand: false },
    // 822 obf: bootstrap.wt._spx
    _cam2_getpositionentity_angleoffsets: { opcode: 87, largeOperand: false },
    // 822 obf: bootstrap.wt._spy
    field_2662: { opcode: 631, largeOperand: false },
    // 822 obf: bootstrap.wt._spz
    _cam2_getpositionentity_lookatangleoffsets: { opcode: 911, largeOperand: false },
    // 822 obf: bootstrap.wt._sqa
    _cam2_getpositionentity_lookatangle: { opcode: 867, largeOperand: false },
    // 822 obf: bootstrap.wt._sqc
    _cam2_getpositionentity_lookatdistance: { opcode: 1094, largeOperand: false },
    // 822 obf: bootstrap.wt._sqd
    _cam2_addeffect_ztilt: { opcode: 1023, largeOperand: false },
    // 822 obf: bootstrap.wt._sqf
    _cam2_isenabled: { opcode: 337, largeOperand: false },
    // 822 obf: bootstrap.wt._sqg
    _cam2_legacycam_ready: { opcode: 1149, largeOperand: false },
    // 822 obf: bootstrap.wt._sqh
    _cam_modeisfollowplayer: { opcode: 740, largeOperand: false },
    // 822 obf: bootstrap.wt._sqi
    _login_reply: { opcode: 327, largeOperand: false },
    // 822 obf: bootstrap.wt._sqk
    _login_hoptime: { opcode: 1200, largeOperand: false },
    // 822 obf: bootstrap.wt._sqm
    _login_ban_duration: { opcode: 841, largeOperand: false },
    // 822 obf: bootstrap.wt._sqo
    _create_reply: { opcode: 202, largeOperand: false },
    // 822 obf: bootstrap.wt._sqq
    _create_email_validate_reply: { opcode: 592, largeOperand: false },
    // 822 obf: bootstrap.wt._sqs
    _create_name_validate_reply: { opcode: 485, largeOperand: false },
    // 822 obf: bootstrap.wt._sqt
    _create_suggest_name_reply: { opcode: 941, largeOperand: false },
    // 822 obf: bootstrap.wt._squ
    _create_connect_reply: { opcode: 280, largeOperand: false },
    // 822 obf: bootstrap.wt._sqv
    _login_disallowresult: { opcode: 528, largeOperand: false },
    // 822 obf: bootstrap.wt._sqw
    _lobby_entergamereply: { opcode: 262, largeOperand: false },
    // 822 obf: bootstrap.wt._sqy
    _lobby_enterlobbyreply: { opcode: 287, largeOperand: false },
    // 822 obf: bootstrap.wt._sra
    field_2663: { opcode: 676, largeOperand: false },
    // 822 obf: bootstrap.wt._sre
    field_2664: { opcode: 481, largeOperand: false },
    // 822 obf: bootstrap.wt._srg
    _create_under13: { opcode: 596, largeOperand: false },
    // 822 obf: bootstrap.wt._srh
    _login_last_transfer_reply: { opcode: 747, largeOperand: false },
    // 822 obf: bootstrap.wt._sri
    _login_inprogress: { opcode: 758, largeOperand: false },
    // 822 obf: bootstrap.wt._srk
    _login_queue_position: { opcode: 1098, largeOperand: false },
    // 822 obf: bootstrap.wt._srl
    _login_disallowtrigger: { opcode: 962, largeOperand: false },
    // 822 obf: bootstrap.wt._srm
    _create_get_email: { opcode: 667, largeOperand: false },
    // 822 obf: bootstrap.wt._sro
    _login_accountappeal: { opcode: 566, largeOperand: false },
    // 822 obf: bootstrap.wt._srp
    _detailget_brightness: { opcode: 786, largeOperand: false },
    // 822 obf: bootstrap.wt._srr
    field_2665: { opcode: 117, largeOperand: false },
    // 822 obf: bootstrap.wt._srs
    _detailget_grounddecor_on: { opcode: 1054, largeOperand: false },
    // 822 obf: bootstrap.wt._sru
    _detailget_idleanims_many: { opcode: 852, largeOperand: false },
    // 822 obf: bootstrap.wt._srv
    _detailget_flickering_on: { opcode: 961, largeOperand: false },
    // 822 obf: bootstrap.wt._srx
    _detailget_spotshadows_on: { opcode: 1185, largeOperand: false },
    // 822 obf: bootstrap.wt._sry
    _detailget_hardshadows: { opcode: 542, largeOperand: false },
    // 822 obf: bootstrap.wt._srz
    _detailget_shadowquality: { opcode: 765, largeOperand: false },
    // 822 obf: bootstrap.wt._ssa
    _detailget_lightdetail_high: { opcode: 997, largeOperand: false },
    // 822 obf: bootstrap.wt._ssb
    _detailget_waterdetail_high: { opcode: 521, largeOperand: false },
    // 822 obf: bootstrap.wt._ssc
    _detailget_fog_on: { opcode: 128, largeOperand: false },
    // 822 obf: bootstrap.wt._ssd
    _detailget_antialiasing: { opcode: 203, largeOperand: false },
    // 822 obf: bootstrap.wt._ssf
    _detailget_antialiasing_quality: { opcode: 1113, largeOperand: false },
    // 822 obf: bootstrap.wt._ssg
    _detailget_stereo: { opcode: 172, largeOperand: false },
    // 822 obf: bootstrap.wt._ssi
    _detailget_soundvol: { opcode: 364, largeOperand: false },
    // 822 obf: bootstrap.wt._ssj
    _detailget_musicvol: { opcode: 653, largeOperand: false },
    // 822 obf: bootstrap.wt._ssk
    _detailget_bgsoundvol: { opcode: 531, largeOperand: false },
    // 822 obf: bootstrap.wt._ssn
    _detailget_particles: { opcode: 1162, largeOperand: false },
    // 822 obf: bootstrap.wt._sso
    _detailget_antialiasing_default: { opcode: 999, largeOperand: false },
    // 822 obf: bootstrap.wt._ssp
    _detailget_buildarea: { opcode: 1027, largeOperand: false },
    // 822 obf: bootstrap.wt._ssq
    _detailget_bloom: { opcode: 5, largeOperand: false },
    // 822 obf: bootstrap.wt._ssr
    _detailget_customcursors: { opcode: 209, largeOperand: false },
    // 822 obf: bootstrap.wt._sst
    _detailget_idleanims: { opcode: 877, largeOperand: false },
    // 822 obf: bootstrap.wt._ssu
    _detailget_groundblending: { opcode: 23, largeOperand: false },
    // 822 obf: bootstrap.wt._ssw
    _detailget_toolkit: { opcode: 819, largeOperand: false },
    // 822 obf: bootstrap.wt._ssy
    _detailget_toolkit_default: { opcode: 341, largeOperand: false },
    // 822 obf: bootstrap.wt._ssz
    _detailget_cpuusage: { opcode: 560, largeOperand: false },
    // 822 obf: bootstrap.wt._sta
    _detailget_texturing: { opcode: 315, largeOperand: false },
    // 822 obf: bootstrap.wt._stc
    _detailget_performance_metric: { opcode: 348, largeOperand: false },
    // 822 obf: bootstrap.wt._ste
    _detailget_maxscreensize: { opcode: 673, largeOperand: false },
    // 822 obf: bootstrap.wt._stf
    _detailget_speechvol: { opcode: 4, largeOperand: false },
    // 822 obf: bootstrap.wt._sth
    _detailget_loginvol: { opcode: 634, largeOperand: false },
    // 822 obf: bootstrap.wt._sti
    _detailget_safemode: { opcode: 793, largeOperand: false },
    // 822 obf: bootstrap.wt._stj
    _detailget_loadingscreentype: { opcode: 1108, largeOperand: false },
    // 822 obf: bootstrap.wt._stl
    _detailget_orthographic: { opcode: 859, largeOperand: false },
    // 822 obf: bootstrap.wt._stm
    _detailget_canchoosesafemode: { opcode: 281, largeOperand: false },
    // 822 obf: bootstrap.wt._stn
    _detailget_chosesafemode: { opcode: 219, largeOperand: false },
    // 822 obf: bootstrap.wt._stp
    _detailget_skydetail: { opcode: 849, largeOperand: false },
    // 822 obf: bootstrap.wt._stq
    _detailget_drawdistance: { opcode: 492, largeOperand: false },
    // 822 obf: bootstrap.wt._sts
    _detailget_maxdiskcachesize: { opcode: 230, largeOperand: false },
    // 822 obf: bootstrap.wt._stu
    _detailget_mindiskcachesize: { opcode: 270, largeOperand: false },
    // 822 obf: bootstrap.wt._stv
    _detailget_recommendeddiskcachesize: { opcode: 483, largeOperand: false },
    // 822 obf: bootstrap.wt._stw
    _detailget_diskcachesize: { opcode: 837, largeOperand: false },
    // 822 obf: bootstrap.wt._sty
    _detailget_animdetail: { opcode: 968, largeOperand: false },
    // 822 obf: bootstrap.wt._sua
    _viewport_geteffectivesize: { opcode: 182, largeOperand: false },
    // 822 obf: bootstrap.wt._suc
    _viewport_getzoom: { opcode: 1198, largeOperand: false },
    // 822 obf: bootstrap.wt._sue
    _viewport_getfov: { opcode: 118, largeOperand: false },
    // 822 obf: bootstrap.wt._sug
    _date_minutes: { opcode: 711, largeOperand: false },
    // 822 obf: bootstrap.wt._suh
    _date_runeday: { opcode: 234, largeOperand: false },
    // 822 obf: bootstrap.wt._sui
    _date_runeday_fromdate: { opcode: 1202, largeOperand: false },
    // 822 obf: bootstrap.wt._suj
    _date_year: { opcode: 1057, largeOperand: false },
    // 822 obf: bootstrap.wt._sul
    _date_isleapyear: { opcode: 802, largeOperand: false },
    // 822 obf: bootstrap.wt._sun
    _date_runeday_todate: { opcode: 1104, largeOperand: false },
    // 822 obf: bootstrap.wt._sup
    _date_minutes_fromruneday: { opcode: 25, largeOperand: false },
    // 822 obf: bootstrap.wt._suq
    field_2666: { opcode: 583, largeOperand: false },
    // 822 obf: bootstrap.wt._sus
    _worldlist_start: { opcode: 810, largeOperand: false },
    // 822 obf: bootstrap.wt._sut
    _worldlist_next: { opcode: 886, largeOperand: false },
    // 822 obf: bootstrap.wt._suv
    field_2667: { opcode: 947, largeOperand: false },
    // 822 obf: bootstrap.wt._sux
    _worldlist_specific: { opcode: 668, largeOperand: false },
    // 822 obf: bootstrap.wt._suz
    _worldlist_specific_thisworld: { opcode: 333, largeOperand: false },
    // 822 obf: bootstrap.wt._svb
    _if_gettop: { opcode: 43, largeOperand: false },
    // 822 obf: bootstrap.wt._svd
    _if_debug_getopenifcount: { opcode: 295, largeOperand: false },
    // 822 obf: bootstrap.wt._sve
    _if_debug_getopenifid: { opcode: 894, largeOperand: false },
    // 822 obf: bootstrap.wt._svg
    _if_debug_getname: { opcode: 974, largeOperand: false },
    // 822 obf: bootstrap.wt._svh
    _if_debug_getcomcount: { opcode: 1033, largeOperand: false },
    // 822 obf: bootstrap.wt._svj
    _if_debug_getcomname: { opcode: 519, largeOperand: false },
    // 822 obf: bootstrap.wt._svl
    _if_debug_getservertriggers: { opcode: 1009, largeOperand: false },
    // 822 obf: bootstrap.wt._svn
    _opcount: { opcode: 744, largeOperand: false },
    // 822 obf: bootstrap.wt._svo
    _mec_text: { opcode: 517, largeOperand: false },
    // 822 obf: bootstrap.wt._svp
    _mec_sprite: { opcode: 165, largeOperand: false },
    // 822 obf: bootstrap.wt._svq
    _mec_textsize: { opcode: 700, largeOperand: false },
    // 822 obf: bootstrap.wt._svr
    _mec_category: { opcode: 260, largeOperand: false },
    // 822 obf: bootstrap.wt._svs
    _mec_param: { opcode: 948, largeOperand: false },
    // 822 obf: bootstrap.wt._svu
    _userdetail_quickchat: { opcode: 301, largeOperand: false },
    // 822 obf: bootstrap.wt._svw
    _userdetail_lobby_membership: { opcode: 467, largeOperand: false },
    // 822 obf: bootstrap.wt._svx
    _userdetail_lobby_recoveryday: { opcode: 42, largeOperand: false },
    // 822 obf: bootstrap.wt._svy
    _userdetail_lobby_unreadmessages: { opcode: 140, largeOperand: false },
    // 822 obf: bootstrap.wt._svz
    _userdetail_lobby_lastloginday: { opcode: 33, largeOperand: false },
    // 822 obf: bootstrap.wt._swb
    _userdetail_lobby_lastloginaddress: { opcode: 8, largeOperand: false },
    // 822 obf: bootstrap.wt._swc
    _userdetail_lobby_emailstatus: { opcode: 201, largeOperand: false },
    // 822 obf: bootstrap.wt._swe
    _userdetail_lobby_ccexpiry: { opcode: 158, largeOperand: false },
    // 822 obf: bootstrap.wt._swf
    _userdetail_lobby_graceexpiry: { opcode: 76, largeOperand: false },
    // 822 obf: bootstrap.wt._swh
    _userdetail_lobby_dobrequested: { opcode: 173, largeOperand: false },
    // 822 obf: bootstrap.wt._swj
    _userdetail_dob: { opcode: 805, largeOperand: false },
    // 822 obf: bootstrap.wt._swk
    _userdetail_lobby_membersstats: { opcode: 1152, largeOperand: false },
    // 822 obf: bootstrap.wt._swl
    _userdetail_lobby_playage: { opcode: 514, largeOperand: false },
    // 822 obf: bootstrap.wt._swm
    _userdetail_lobby_jcoins_balance: { opcode: 995, largeOperand: false },
    // 822 obf: bootstrap.wt._swn
    _userdetail_lobby_loyalty_balance: { opcode: 255, largeOperand: false },
    // 822 obf: bootstrap.wt._swo
    _autosetup_dosetup: { opcode: 143, largeOperand: false },
    // 822 obf: bootstrap.wt._swq
    _autosetup_getlevel: { opcode: 1171, largeOperand: false },
    // 822 obf: bootstrap.wt._sws
    _video_advert_play: { opcode: 662, largeOperand: false },
    // 822 obf: bootstrap.wt._swu
    _video_advert_has_finished: { opcode: 833, largeOperand: false },
    // 822 obf: bootstrap.wt._sww
    _detailcanmod_grounddecor: { opcode: 81, largeOperand: false },
    // 822 obf: bootstrap.wt._swx
    _detailcanmod_spotshadows: { opcode: 360, largeOperand: false },
    // 822 obf: bootstrap.wt._swy
    _detailcanmod_hardshadows: { opcode: 206, largeOperand: false },
    // 822 obf: bootstrap.wt._sxa
    _detailcanmod_shadowquality: { opcode: 766, largeOperand: false },
    // 822 obf: bootstrap.wt._sxc
    _detailcanmod_waterdetail: { opcode: 663, largeOperand: false },
    // 822 obf: bootstrap.wt._sxd
    _detailcanmod_antialiasing: { opcode: 405, largeOperand: false },
    // 822 obf: bootstrap.wt._sxe
    _detailcanmod_antialiasing_quality: { opcode: 251, largeOperand: false },
    // 822 obf: bootstrap.wt._sxf
    _detailcanmod_particles: { opcode: 674, largeOperand: false },
    // 822 obf: bootstrap.wt._sxh
    _detailcanmod_buildarea: { opcode: 587, largeOperand: false },
    // 822 obf: bootstrap.wt._sxj
    _detailcanmod_bloom: { opcode: 195, largeOperand: false },
    // 822 obf: bootstrap.wt._sxk
    _detailcanmod_groundblending: { opcode: 59, largeOperand: false },
    // 822 obf: bootstrap.wt._sxl
    _detailcanmod_texturing: { opcode: 349, largeOperand: false },
    // 822 obf: bootstrap.wt._sxm
    _detailcanmod_maxscreensize: { opcode: 1021, largeOperand: false },
    // 822 obf: bootstrap.wt._sxn
    _detailcanmod_fog: { opcode: 213, largeOperand: false },
    // 822 obf: bootstrap.wt._sxp
    _detailcanmod_orthographic: { opcode: 630, largeOperand: false },
    // 822 obf: bootstrap.wt._sxq
    _detailcanmod_toolkit_default: { opcode: 694, largeOperand: false },
    // 822 obf: bootstrap.wt._sxs
    _detailcanmod_skydetail: { opcode: 120, largeOperand: false },
    // 822 obf: bootstrap.wt._sxt
    _detailcanmod_animdetail: { opcode: 1051, largeOperand: false },
    // 822 obf: bootstrap.wt._sxu
    _detailcanset_grounddecor: { opcode: 351, largeOperand: false },
    // 822 obf: bootstrap.wt._sxw
    _detailcanset_spotshadows: { opcode: 603, largeOperand: false },
    // 822 obf: bootstrap.wt._sxy
    _detailcanset_hardshadows: { opcode: 309, largeOperand: false },
    // 822 obf: bootstrap.wt._sxz
    _detailcanset_shadowquality: { opcode: 1106, largeOperand: false },
    // 822 obf: bootstrap.wt._sya
    _detailcanset_waterdetail: { opcode: 1005, largeOperand: false },
    // 822 obf: bootstrap.wt._syc
    _detailcanset_antialiasing: { opcode: 913, largeOperand: false },
    // 822 obf: bootstrap.wt._sye
    _detailcanset_antialiasing_quality: { opcode: 1159, largeOperand: false },
    // 822 obf: bootstrap.wt._syg
    _detailcanset_particles: { opcode: 549, largeOperand: false },
    // 822 obf: bootstrap.wt._syi
    _detailcanset_buildarea: { opcode: 113, largeOperand: false },
    // 822 obf: bootstrap.wt._syk
    _detailcanset_bloom: { opcode: 1006, largeOperand: false },
    // 822 obf: bootstrap.wt._sym
    _detailcanset_groundblending: { opcode: 1032, largeOperand: false },
    // 822 obf: bootstrap.wt._syn
    _detailcanset_texturing: { opcode: 1163, largeOperand: false },
    // 822 obf: bootstrap.wt._syo
    _detailcanset_maxscreensize: { opcode: 303, largeOperand: false },
    // 822 obf: bootstrap.wt._syq
    _detailcanset_fog: { opcode: 1114, largeOperand: false },
    // 822 obf: bootstrap.wt._syr
    _detailcanset_orthographic: { opcode: 757, largeOperand: false },
    // 822 obf: bootstrap.wt._syt
    _detailcanset_toolkit_default: { opcode: 1138, largeOperand: false },
    // 822 obf: bootstrap.wt._syu
    _detailcanset_skydetail: { opcode: 1059, largeOperand: false },
    // 822 obf: bootstrap.wt._syv
    _detailcanset_animdetail: { opcode: 1107, largeOperand: false },
    // 822 obf: bootstrap.wt._syx
    field_2668: { opcode: 788, largeOperand: false },
    // 822 obf: bootstrap.wt._syz
    _get_entity_say: { opcode: 78, largeOperand: false },
    // 822 obf: bootstrap.wt._sza
    _get_displayname_withextras: { opcode: 755, largeOperand: false },
    // 822 obf: bootstrap.wt._szb
    field_2669: { opcode: 85, largeOperand: false },
    // 822 obf: bootstrap.wt._szc
    _get_npc_name: { opcode: 269, largeOperand: false },
    // 822 obf: bootstrap.wt._sze
    _get_npc_vislevel: { opcode: 60, largeOperand: false },
    // 822 obf: bootstrap.wt._szg
    field_2670: { opcode: 192, largeOperand: false },
    // 822 obf: bootstrap.wt._szi
    _get_entity_screen_position: { opcode: 599, largeOperand: false },
    // 822 obf: bootstrap.wt._szj
    _if_get_gamescreen: { opcode: 754, largeOperand: false },
    // 822 obf: bootstrap.wt._szk
    _if_set_gamescreen_enabled: { opcode: 73, largeOperand: false },
    // 822 obf: bootstrap.wt._szl
    _get_entity_overlay_height: { opcode: 124, largeOperand: false },
    // 822 obf: bootstrap.wt._szn
    _get_npc_stat: { opcode: 1146, largeOperand: false },
    // 822 obf: bootstrap.wt._szp
    _is_npc_active: { opcode: 736, largeOperand: false },
    // 822 obf: bootstrap.wt._szr
    _is_npc_visible: { opcode: 89, largeOperand: false },
    // 822 obf: bootstrap.wt._szs
    _is_targeted_entity: { opcode: 179, largeOperand: false },
    // 822 obf: bootstrap.wt._szu
    _npc_type: { opcode: 1164, largeOperand: false },
    // 822 obf: bootstrap.wt._szv
    _get_loc_screen_position: { opcode: 164, largeOperand: false },
    // 822 obf: bootstrap.wt._szw
    _get_obj_screen_position: { opcode: 208, largeOperand: false },
    // 822 obf: bootstrap.wt._szx
    _get_loc_overlay_height: { opcode: 319, largeOperand: false },
    // 822 obf: bootstrap.wt._szz
    _get_obj_overlay_height: { opcode: 836, largeOperand: false },
    // 822 obf: bootstrap.wt._taa
    _get_loc_bounding_box: { opcode: 388, largeOperand: false },
    // 822 obf: bootstrap.wt._tac
    _get_obj_bounding_box: { opcode: 935, largeOperand: false },
    // 822 obf: bootstrap.wt._tae
    _get_entity_bounding_box: { opcode: 1151, largeOperand: false },
    // 822 obf: bootstrap.wt._tah
    _quest_getname: { opcode: 366, largeOperand: false },
    // 822 obf: bootstrap.wt._taj
    _quest_getsortname: { opcode: 535, largeOperand: false },
    // 822 obf: bootstrap.wt._tak
    _quest_type: { opcode: 980, largeOperand: false },
    // 822 obf: bootstrap.wt._tam
    _quest_getdifficulty: { opcode: 907, largeOperand: false },
    // 822 obf: bootstrap.wt._tap
    _quest_getmembers: { opcode: 523, largeOperand: false },
    // 822 obf: bootstrap.wt._taq
    _quest_points: { opcode: 817, largeOperand: false },
    // 822 obf: bootstrap.wt._tar
    _quest_questreq_count: { opcode: 278, largeOperand: false },
    // 822 obf: bootstrap.wt._tat
    _quest_questreq: { opcode: 1058, largeOperand: false },
    // 822 obf: bootstrap.wt._tau
    _quest_questreq_met: { opcode: 21, largeOperand: false },
    // 822 obf: bootstrap.wt._tav
    _quest_pointsreq: { opcode: 451, largeOperand: false },
    // 822 obf: bootstrap.wt._tax
    _quest_pointsreq_met: { opcode: 863, largeOperand: false },
    // 822 obf: bootstrap.wt._taz
    _quest_statreq_count: { opcode: 1055, largeOperand: false },
    // 822 obf: bootstrap.wt._tba
    _quest_statreq_stat: { opcode: 1096, largeOperand: false },
    // 822 obf: bootstrap.wt._tbc
    _quest_statreq_level: { opcode: 45, largeOperand: false },
    // 822 obf: bootstrap.wt._tbd
    _quest_statreq_met: { opcode: 851, largeOperand: false },
    // 822 obf: bootstrap.wt._tbf
    _quest_varpreq_count: { opcode: 1131, largeOperand: false },
    // 822 obf: bootstrap.wt._tbh
    _quest_varpreq_desc: { opcode: 1069, largeOperand: false },
    // 822 obf: bootstrap.wt._tbi
    _quest_varpreq_met: { opcode: 524, largeOperand: false },
    // 822 obf: bootstrap.wt._tbk
    _quest_varbitreq_count: { opcode: 334, largeOperand: false },
    // 822 obf: bootstrap.wt._tbm
    _quest_varbitreq_desc: { opcode: 562, largeOperand: false },
    // 822 obf: bootstrap.wt._tbn
    _quest_varbitreq_met: { opcode: 438, largeOperand: false },
    // 822 obf: bootstrap.wt._tbp
    _quest_allreqmet: { opcode: 1167, largeOperand: false },
    // 822 obf: bootstrap.wt._tbq
    _quest_started: { opcode: 256, largeOperand: false },
    // 822 obf: bootstrap.wt._tbs
    _quest_finished: { opcode: 651, largeOperand: false },
    // 822 obf: bootstrap.wt._tbt
    _quest_param: { opcode: 620, largeOperand: false },
    // 822 obf: bootstrap.wt._tbu
    _map_build_complete: { opcode: 290, largeOperand: false },
    // 822 obf: bootstrap.wt._tbw
    _sound_song_stop: { opcode: 1034, largeOperand: false },
    // 822 obf: bootstrap.wt._tby
    _sound_group_start: { opcode: 621, largeOperand: false },
    // 822 obf: bootstrap.wt._tca
    _sound_group_stop: { opcode: 591, largeOperand: false },
    // 822 obf: bootstrap.wt._tcc
    _sound_vorbis_volume_rate_group: { opcode: 991, largeOperand: false },
    // 822 obf: bootstrap.wt._tcd
    _sound_mixbuss_add: { opcode: 553, largeOperand: false },
    // 822 obf: bootstrap.wt._tcf
    _sound_mixbuss_setlevel: { opcode: 61, largeOperand: false },
    // 822 obf: bootstrap.wt._tcg
    _sound_distancefocusfilter_setparams: { opcode: 840, largeOperand: false },
    // 822 obf: bootstrap.wt._tci
    _preload_percent: { opcode: 927, largeOperand: false },
    // 822 obf: bootstrap.wt._tcj
    field_2671: { opcode: 238, largeOperand: false },
    // 822 obf: bootstrap.wt._tck
    field_2672: { opcode: 277, largeOperand: false },
    // 822 obf: bootstrap.wt._tcl
    field_2673: { opcode: 990, largeOperand: false },
    // 822 obf: bootstrap.wt._tcm
    _can_run_java_client: { opcode: 1168, largeOperand: false },
    // 822 obf: bootstrap.wt._tco
    _fps_stats: { opcode: 681, largeOperand: false },
    // 822 obf: bootstrap.wt._tcq
    _runjavascript: { opcode: 1143, largeOperand: false },
    // 822 obf: bootstrap.wt._tcs
    _worldmap_jumptosourcecoord_instant: { opcode: 985, largeOperand: false },
    // 822 obf: bootstrap.wt._tcu
    _worldmap_jumptodisplaycoord_instant: { opcode: 586, largeOperand: false },
    // 822 obf: bootstrap.wt._tcw
    _worldmap_setflashloops: { opcode: 125, largeOperand: false },
    // 822 obf: bootstrap.wt._tcx
    _worldmap_setflashloops_default: { opcode: 647, largeOperand: false },
    // 822 obf: bootstrap.wt._tcz
    _worldmap_setflashtics: { opcode: 1090, largeOperand: false },
    // 822 obf: bootstrap.wt._tdb
    _worldmap_setflashtics_default: { opcode: 949, largeOperand: false },
    // 822 obf: bootstrap.wt._tdc
    _worldmap_perpetualflash: { opcode: 926, largeOperand: false },
    // 822 obf: bootstrap.wt._tdd
    _worldmap_stopcurrentflashes: { opcode: 1103, largeOperand: false },
    // 822 obf: bootstrap.wt._tde
    _player_group_find: { opcode: 302, largeOperand: false },
    // 822 obf: bootstrap.wt._tdg
    _player_group_member_count: { opcode: 890, largeOperand: false },
    // 822 obf: bootstrap.wt._tdi
    _player_group_member_get_same_world_var: { opcode: 1140, largeOperand: false },
    // 822 obf: bootstrap.wt._tdk
    _player_group_member_get_rank: { opcode: 90, largeOperand: false },
    // 822 obf: bootstrap.wt._tdl
    _player_group_member_get_team: { opcode: 678, largeOperand: false },
    // 822 obf: bootstrap.wt._tdm
    _player_group_member_get_last_seen_node_id: { opcode: 167, largeOperand: false },
    // 822 obf: bootstrap.wt._tdn
    _player_group_member_get_status: { opcode: 102, largeOperand: false },
    // 822 obf: bootstrap.wt._tdp
    _player_group_member_is_online: { opcode: 518, largeOperand: false },
    // 822 obf: bootstrap.wt._tdq
    _player_group_member_is_member: { opcode: 244, largeOperand: false },
    // 822 obf: bootstrap.wt._tdr
    _player_group_member_get_displayname: { opcode: 1045, largeOperand: false },
    // 822 obf: bootstrap.wt._tdt
    _player_group_member_get_join_xp: { opcode: 421, largeOperand: false },
    // 822 obf: bootstrap.wt._tdv
    _player_group_member_is_owner: { opcode: 939, largeOperand: false },
    // 822 obf: bootstrap.wt._tdx
    _player_group_banned_count: { opcode: 94, largeOperand: false },
    // 822 obf: bootstrap.wt._tdy
    _player_group_banned_get_displayname: { opcode: 259, largeOperand: false },
    // 822 obf: bootstrap.wt._tea
    _player_group_get_displayname: { opcode: 671, largeOperand: false },
    // 822 obf: bootstrap.wt._tec
    _player_group_get_max_size: { opcode: 1181, largeOperand: false },
    // 822 obf: bootstrap.wt._ted
    _player_group_get_create_mins_since_epoch: { opcode: 457, largeOperand: false },
    // 822 obf: bootstrap.wt._tee
    _player_group_get_create_seconds_to_now: { opcode: 1091, largeOperand: false },
    // 822 obf: bootstrap.wt._tef
    _player_group_is_members_only: { opcode: 1144, largeOperand: false },
    // 822 obf: bootstrap.wt._teh
    _player_group_get_overall_status: { opcode: 217, largeOperand: false },
    // 822 obf: bootstrap.wt._tej
    _player_group_get_owner_slot: { opcode: 398, largeOperand: false },
    // 822 obf: bootstrap.wt._tel
    _ttv_login: { opcode: 1137, largeOperand: false },
    // 822 obf: bootstrap.wt._tem
    _ttv_login_getstate: { opcode: 44, largeOperand: false },
    // 822 obf: bootstrap.wt._ten
    _ttv_logout: { opcode: 795, largeOperand: false },
    // 822 obf: bootstrap.wt._tep
    _ttv_library_getstate: { opcode: 796, largeOperand: false },
    // 822 obf: bootstrap.wt._teq
    _ttv_library_request: { opcode: 1066, largeOperand: false },
    // 822 obf: bootstrap.wt._ter
    _ttv_stream_getstate: { opcode: 614, largeOperand: false },
    // 822 obf: bootstrap.wt._tes
    _ttv_stream_start: { opcode: 847, largeOperand: false },
    // 822 obf: bootstrap.wt._tet
    _ttv_stream_stop: { opcode: 864, largeOperand: false },
    // 822 obf: bootstrap.wt._tev
    _ttv_stream_settitle: { opcode: 1119, largeOperand: false },
    // 822 obf: bootstrap.wt._tew
    _ttv_stream_getviewers: { opcode: 414, largeOperand: false },
    // 822 obf: bootstrap.wt._tex
    _ttv_stream_getquality: { opcode: 1093, largeOperand: false },
    // 822 obf: bootstrap.wt._tey
    _ttv_stream_setsmoothresize: { opcode: 842, largeOperand: false },
    // 822 obf: bootstrap.wt._tez
    _ttv_chat_getstate: { opcode: 658, largeOperand: false },
    // 822 obf: bootstrap.wt._tfa
    _ttv_chat_sendmessage: { opcode: 930, largeOperand: false },
    // 822 obf: bootstrap.wt._tfb
    _ttv_webcam_getstate: { opcode: 377, largeOperand: false },
    // 822 obf: bootstrap.wt._tfd
    _ttv_webcam_supported: { opcode: 660, largeOperand: false },
    // 822 obf: bootstrap.wt._tfe
    _ttv_webcam_getdevice_count: { opcode: 831, largeOperand: false },
    // 822 obf: bootstrap.wt._tfg
    _ttv_webcam_getdevice_byindex: { opcode: 326, largeOperand: false },
    // 822 obf: bootstrap.wt._tfh
    _ttv_webcam_getdevice_byuniquename: { opcode: 909, largeOperand: false },
    // 822 obf: bootstrap.wt._tfj
    _ttv_webcam_getcap_count: { opcode: 299, largeOperand: false },
    // 822 obf: bootstrap.wt._tfk
    _ttv_webcam_getcap_byindex: { opcode: 778, largeOperand: false },
    // 822 obf: bootstrap.wt._tfl
    _ttv_webcam_getcap_byuniqueid: { opcode: 74, largeOperand: false },
    // 822 obf: bootstrap.wt._tfm
    _ttv_webcam_start: { opcode: 293, largeOperand: false },
    // 822 obf: bootstrap.wt._tfo
    _ttv_webcam_stop: { opcode: 525, largeOperand: false },
    // 822 obf: bootstrap.wt._tfq
    _ttv_webcam_flip: { opcode: 565, largeOperand: false },
    // 822 obf: bootstrap.wt._tfr
    _ttv_livestreams_update: { opcode: 317, largeOperand: false },
    // 822 obf: bootstrap.wt._tfs
    _ttv_livestreams_getstream_start: { opcode: 1017, largeOperand: false },
    // 822 obf: bootstrap.wt._tft
    _ttv_livestreams_getstream_next: { opcode: 751, largeOperand: false },
    // 822 obf: bootstrap.wt._tfu
    _ttv_setdebugoutput: { opcode: 779, largeOperand: false },
    // 822 obf: bootstrap.wt._tfv
    _ttv_hasprerequisites: { opcode: 1186, largeOperand: false },
    // 822 obf: bootstrap.wt._tfw
    field_2674: { opcode: 338, largeOperand: false },
    // 822 obf: bootstrap.wt._tfy
    field_2675: { opcode: 291, largeOperand: false },
    // 822 obf: bootstrap.wt._tga
    field_2676: { opcode: 1082, largeOperand: false },
    // 822 obf: bootstrap.wt._tgb
    field_2677: { opcode: 728, largeOperand: false }
};
// 822 mapped synthetic binding
const entries: Record<string, ClientScriptOpCode> = commands;
// 822 mapped synthetic binding
let maxId = -1;
for (const key in entries) {
    const command = entries[key];
    if (command.opcode > maxId) {
        maxId = command.opcode;
    }
}

// 822 mapped synthetic binding
const byId = new Array<ClientScriptOpCode>(maxId);
// 822 mapped synthetic binding
const namesById = new Array<string>(maxId);
for (const key in entries) {
    const command = entries[key];
    byId[command.opcode] = command;
    namesById[command.opcode] = key;
}

// 822 mapped synthetic binding
// 822 obf: bootstrap.wt
export const ClientScriptOpCode = commands as Record<keyof typeof commands, ClientScriptOpCode> & {
    field_2678: number;
    field_2023: ClientScriptOpCode[];
    field_2354: string[];
};
// 822 obf: bootstrap.wt._tgd
ClientScriptOpCode.field_2678 = maxId;
// 822 obf: bootstrap.wt._eaj
ClientScriptOpCode.field_2023 = byId;
// 822 obf: bootstrap.wt._eal
ClientScriptOpCode.field_2354 = namesById;

export type ClientScriptState<
    ObjectValue = string,
    LongValue = {
        // 822 obf: bootstrap._hri
        high: number;
        // 822 obf: bootstrap._hrk
        low: number;
    }
> = {
    // 822 mapped synthetic member
    readonly arraySize: Int32Array;
    // 822 mapped synthetic member
    readonly arrayData: Int32Array[];
    // 822 obf: bootstrap._vue
    readonly field_2679: Int32Array;
    // 822 obf: bootstrap._ti
    field_2680: number;
    // 822 obf: bootstrap._vuf
    readonly field_2681: ObjectValue[];
    // 822 obf: bootstrap._tj
    field_2682: number;
    // 822 obf: bootstrap._vuh
    readonly longStack: LongValue[];
    // 822 obf: bootstrap._vui
    longStackPointer: number;
};
