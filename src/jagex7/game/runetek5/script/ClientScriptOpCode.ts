// 831 obf: bootstrap.re
export interface ClientScriptOpCode {
    // 831 obf: bootstrap.re._qwb
    readonly opcode: number;
    // 831 obf: bootstrap.re._qwc
    readonly largeOperand: boolean;

    // 831 obf: bootstrap._bcq
    execute?(state: ClientScriptState): boolean | void;

    // 831 obf: bootstrap._iuf
    method_140?(index: number, intOperands: Int32Array): void;
}

// 831 mapped synthetic binding
const commands = {
    // 831 obf: bootstrap.re._xb
    _push_constant_int: { opcode: 1174, largeOperand: true },
    // 831 obf: bootstrap.re._qwe
    _push_var: { opcode: 127, largeOperand: true },
    // 831 obf: bootstrap.re._qwf
    _pop_var: { opcode: 885, largeOperand: true },
    // 831 obf: bootstrap.re._qwg
    _push_varbit: { opcode: 744, largeOperand: true },
    // 831 obf: bootstrap.re._qwi
    _pop_varbit: { opcode: 855, largeOperand: true },
    // 831 obf: bootstrap.re._qwk
    _push_constant_string: { opcode: 1093, largeOperand: true },
    // 831 obf: bootstrap.re._qwl
    _branch: { opcode: 259, largeOperand: true },
    // 831 obf: bootstrap.re._qwn
    _branch_not: { opcode: 488, largeOperand: true },
    // 831 obf: bootstrap.re._qwo
    _branch_equals: { opcode: 122, largeOperand: true },
    // 831 obf: bootstrap.re._qwp
    _branch_less_than: { opcode: 1213, largeOperand: true },
    // 831 obf: bootstrap.re._qwq
    _branch_greater_than: { opcode: 246, largeOperand: true },
    // 831 obf: bootstrap.re._qws
    _branch_less_than_or_equals: { opcode: 72, largeOperand: true },
    // 831 obf: bootstrap.re._qwu
    _branch_greater_than_or_equals: { opcode: 292, largeOperand: true },
    // 831 obf: bootstrap.re._qww
    _push_int_local: { opcode: 1167, largeOperand: true },
    // 831 obf: bootstrap.re._qwy
    _pop_int_local: { opcode: 69, largeOperand: true },
    // 831 obf: bootstrap.re._qxa
    _push_string_local: { opcode: 260, largeOperand: true },
    // 831 obf: bootstrap.re._qxb
    _pop_string_local: { opcode: 506, largeOperand: true },
    // 831 obf: bootstrap.re._qxc
    _join_string: { opcode: 248, largeOperand: true },
    // 831 obf: bootstrap.re._qxe
    _pop_int_discard: { opcode: 1197, largeOperand: false },
    // 831 obf: bootstrap.re._qxf
    _pop_string_discard: { opcode: 678, largeOperand: false },
    // 831 obf: bootstrap.re._qxg
    _gosub_with_params: { opcode: 427, largeOperand: true },
    // 831 obf: bootstrap.re._qxh
    _define_array: { opcode: 402, largeOperand: true },
    // 831 obf: bootstrap.re._qxj
    _push_array_int: { opcode: 840, largeOperand: true },
    // 831 obf: bootstrap.re._qxl
    _pop_array_int: { opcode: 564, largeOperand: true },
    // 831 obf: bootstrap.re._qxm
    _switch: { opcode: 1211, largeOperand: true },
    // 831 obf: bootstrap.re._xf
    _push_long_constant: { opcode: 814, largeOperand: true },
    // 831 obf: bootstrap.re._qxo
    _pop_long_discard: { opcode: 382, largeOperand: true },
    // 831 obf: bootstrap.re._qxp
    _push_long_local: { opcode: 404, largeOperand: true },
    // 831 obf: bootstrap.re._qxq
    _pop_long_local: { opcode: 942, largeOperand: true },
    // 831 obf: bootstrap.re._qxs
    _long_branch_not: { opcode: 67, largeOperand: true },
    // 831 obf: bootstrap.re._qxu
    _long_branch_equals: { opcode: 621, largeOperand: true },
    // 831 obf: bootstrap.re._qxw
    _long_branch_less_than: { opcode: 933, largeOperand: true },
    // 831 obf: bootstrap.re._qxy
    _long_branch_greater_than: { opcode: 1120, largeOperand: true },
    // 831 obf: bootstrap.re._qxz
    _long_branch_less_than_or_equals: { opcode: 913, largeOperand: true },
    // 831 obf: bootstrap.re._qyb
    _long_branch_greater_than_or_equals: { opcode: 511, largeOperand: true },
    // 831 obf: bootstrap.re._qyd
    _branch_if_true: { opcode: 61, largeOperand: true },
    // 831 obf: bootstrap.re._qye
    _branch_if_false: { opcode: 48, largeOperand: true },
    // 831 obf: bootstrap.re._qyg
    _cc_create: { opcode: 41, largeOperand: false },
    // 831 obf: bootstrap.re._qyh
    _cc_delete: { opcode: 178, largeOperand: false },
    // 831 obf: bootstrap.re._qyj
    _cc_deleteall: { opcode: 594, largeOperand: false },
    // 831 obf: bootstrap.re._qyk
    field_561: { opcode: 975, largeOperand: false },
    // 831 obf: bootstrap.re._qyl
    _if_sendtofront: { opcode: 750, largeOperand: false },
    // 831 obf: bootstrap.re._qym
    _if_sendtoback: { opcode: 115, largeOperand: false },
    // 831 obf: bootstrap.re._qyn
    _cc_sendtofront: { opcode: 329, largeOperand: false },
    // 831 obf: bootstrap.re._qyp
    _cc_sendtoback: { opcode: 526, largeOperand: false },
    // 831 obf: bootstrap.re._qyq
    _if_resume_pausebutton: { opcode: 615, largeOperand: false },
    // 831 obf: bootstrap.re._qys
    _cc_resume_pausebutton: { opcode: 892, largeOperand: false },
    // 831 obf: bootstrap.re._qyu
    field_562: { opcode: 287, largeOperand: false },
    // 831 obf: bootstrap.re._qyv
    field_563: { opcode: 426, largeOperand: false },
    // 831 obf: bootstrap.re._qyx
    _setgender: { opcode: 543, largeOperand: false },
    // 831 obf: bootstrap.re._qyy
    _setobj: { opcode: 1099, largeOperand: false },
    // 831 obf: bootstrap.re._qyz
    _cc_setposition: { opcode: 267, largeOperand: false },
    // 831 obf: bootstrap.re._qzb
    _cc_setsize: { opcode: 47, largeOperand: false },
    // 831 obf: bootstrap.re._qzd
    _cc_sethide: { opcode: 487, largeOperand: false },
    // 831 obf: bootstrap.re._qzf
    _cc_setaspect: { opcode: 633, largeOperand: false },
    // 831 obf: bootstrap.re._qzg
    _cc_setnoclickthrough: { opcode: 238, largeOperand: false },
    // 831 obf: bootstrap.re._qzi
    _cc_setscrollpos: { opcode: 256, largeOperand: false },
    // 831 obf: bootstrap.re._qzk
    _cc_setcolour: { opcode: 910, largeOperand: false },
    // 831 obf: bootstrap.re._qzl
    _cc_setfill: { opcode: 539, largeOperand: false },
    // 831 obf: bootstrap.re._qzm
    _cc_settrans: { opcode: 232, largeOperand: false },
    // 831 obf: bootstrap.re._qzo
    _cc_setlinewid: { opcode: 133, largeOperand: false },
    // 831 obf: bootstrap.re._qzq
    _cc_setgraphic: { opcode: 585, largeOperand: false },
    // 831 obf: bootstrap.re._qzs
    _cc_set2dangle: { opcode: 351, largeOperand: false },
    // 831 obf: bootstrap.re._qzu
    _cc_settiling: { opcode: 119, largeOperand: false },
    // 831 obf: bootstrap.re._qzv
    _cc_setmodel: { opcode: 784, largeOperand: false },
    // 831 obf: bootstrap.re._qzx
    _cc_setmodelangle: { opcode: 827, largeOperand: false },
    // 831 obf: bootstrap.re._qzz
    _cc_setmodelanim: { opcode: 706, largeOperand: false },
    // 831 obf: bootstrap.re._raa
    _cc_setmodelorthog: { opcode: 634, largeOperand: false },
    // 831 obf: bootstrap.re._rac
    _cc_setmodeltint: { opcode: 321, largeOperand: false },
    // 831 obf: bootstrap.re._rae
    _cc_setmodellighting: { opcode: 1045, largeOperand: false },
    // 831 obf: bootstrap.re._rag
    _cc_resetmodellighting: { opcode: 602, largeOperand: false },
    // 831 obf: bootstrap.re._rai
    _cc_settext: { opcode: 489, largeOperand: false },
    // 831 obf: bootstrap.re._raj
    _cc_settextfont: { opcode: 895, largeOperand: false },
    // 831 obf: bootstrap.re._rak
    _cc_settextalign: { opcode: 1192, largeOperand: false },
    // 831 obf: bootstrap.re._ram
    _cc_settextshadow: { opcode: 374, largeOperand: false },
    // 831 obf: bootstrap.re._rao
    _cc_settextantimacro: { opcode: 746, largeOperand: false },
    // 831 obf: bootstrap.re._raq
    _cc_setoutline: { opcode: 384, largeOperand: false },
    // 831 obf: bootstrap.re._rar
    _cc_setgraphicshadow: { opcode: 1023, largeOperand: false },
    // 831 obf: bootstrap.re._ras
    _cc_setvflip: { opcode: 159, largeOperand: false },
    // 831 obf: bootstrap.re._rau
    _cc_sethflip: { opcode: 251, largeOperand: false },
    // 831 obf: bootstrap.re._raw
    _cc_setscrollsize: { opcode: 483, largeOperand: false },
    // 831 obf: bootstrap.re._ray
    _cc_setalpha: { opcode: 854, largeOperand: false },
    // 831 obf: bootstrap.re._rba
    _cc_setmodelzoom: { opcode: 176, largeOperand: false },
    // 831 obf: bootstrap.re._rbb
    _cc_setlinedirection: { opcode: 768, largeOperand: false },
    // 831 obf: bootstrap.re._rbd
    _cc_setmodelorigin: { opcode: 462, largeOperand: false },
    // 831 obf: bootstrap.re._rbe
    _cc_setmaxlines: { opcode: 342, largeOperand: false },
    // 831 obf: bootstrap.re._rbg
    _cc_setparam_int: { opcode: 333, largeOperand: false },
    // 831 obf: bootstrap.re._rbh
    _cc_setparam_string: { opcode: 832, largeOperand: false },
    // 831 obf: bootstrap.re._rbj
    _cc_setrecol: { opcode: 757, largeOperand: false },
    // 831 obf: bootstrap.re._rbk
    _cc_setretex: { opcode: 87, largeOperand: false },
    // 831 obf: bootstrap.re._rbl
    _cc_setfontmono: { opcode: 323, largeOperand: false },
    // 831 obf: bootstrap.re._rbm
    _cc_setparam: { opcode: 36, largeOperand: false },
    // 831 obf: bootstrap.re._rbo
    _cc_setclickmask: { opcode: 240, largeOperand: false },
    // 831 obf: bootstrap.re._rbp
    _cc_setobject: { opcode: 1159, largeOperand: false },
    // 831 obf: bootstrap.re._rbr
    _cc_setnpchead: { opcode: 327, largeOperand: false },
    // 831 obf: bootstrap.re._rbt
    _cc_setplayerhead_self: { opcode: 117, largeOperand: false },
    // 831 obf: bootstrap.re._rbu
    _cc_setnpcmodel: { opcode: 551, largeOperand: false },
    // 831 obf: bootstrap.re._rbw
    _cc_setplayermodel: { opcode: 440, largeOperand: false },
    // 831 obf: bootstrap.re._rby
    _cc_setobject_nonum: { opcode: 274, largeOperand: false },
    // 831 obf: bootstrap.re._rbz
    field_564: { opcode: 748, largeOperand: false },
    // 831 obf: bootstrap.re._rca
    field_565: { opcode: 549, largeOperand: false },
    // 831 obf: bootstrap.re._rcc
    _cc_setlinkfriend: { opcode: 195, largeOperand: false },
    // 831 obf: bootstrap.re._rce
    _cc_setlinkfriendchat: { opcode: 1059, largeOperand: false },
    // 831 obf: bootstrap.re._rcg
    _cc_setlinkplayergroup: { opcode: 420, largeOperand: false },
    // 831 obf: bootstrap.re._rch
    _cc_setlinkactiveclanchannel: { opcode: 1015, largeOperand: false },
    // 831 obf: bootstrap.re._rci
    _cc_resetlinkplayer: { opcode: 11, largeOperand: false },
    // 831 obf: bootstrap.re._rcj
    _cc_setobject_wearcol: { opcode: 1194, largeOperand: false },
    // 831 obf: bootstrap.re._rcl
    _cc_setobject_wearcol_nonum: { opcode: 1039, largeOperand: false },
    // 831 obf: bootstrap.re._rcn
    field_566: { opcode: 1185, largeOperand: false },
    // 831 obf: bootstrap.re._rco
    _cc_setplayermodel_self: { opcode: 273, largeOperand: false },
    // 831 obf: bootstrap.re._rcp
    _cc_setobject_alwaysnum: { opcode: 1100, largeOperand: false },
    // 831 obf: bootstrap.re._rcr
    _cc_setobject_wearcol_alwaysnum: { opcode: 837, largeOperand: false },
    // 831 obf: bootstrap.re._rcs
    _cc_setop: { opcode: 328, largeOperand: false },
    // 831 obf: bootstrap.re._rcu
    _cc_setdraggable: { opcode: 1009, largeOperand: false },
    // 831 obf: bootstrap.re._rcw
    _cc_setdragrenderbehaviour: { opcode: 493, largeOperand: false },
    // 831 obf: bootstrap.re._rcx
    _cc_setdragdeadzone: { opcode: 567, largeOperand: false },
    // 831 obf: bootstrap.re._rcy
    _cc_setdragdeadtime: { opcode: 494, largeOperand: false },
    // 831 obf: bootstrap.re._rda
    _cc_setopbase: { opcode: 1010, largeOperand: false },
    // 831 obf: bootstrap.re._rdb
    _cc_settargetverb: { opcode: 694, largeOperand: false },
    // 831 obf: bootstrap.re._rdd
    _cc_clearops: { opcode: 781, largeOperand: false },
    // 831 obf: bootstrap.re._rdf
    _cc_settargetcursors: { opcode: 1155, largeOperand: false },
    // 831 obf: bootstrap.re._rdh
    _cc_setopcursor: { opcode: 893, largeOperand: false },
    // 831 obf: bootstrap.re._rdi
    _cc_setpausetext: { opcode: 897, largeOperand: false },
    // 831 obf: bootstrap.re._rdk
    _cc_settargetopcursor: { opcode: 704, largeOperand: false },
    // 831 obf: bootstrap.re._rdl
    field_567: { opcode: 989, largeOperand: false },
    // 831 obf: bootstrap.re._rdm
    _cc_setoptchar: { opcode: 1106, largeOperand: false },
    // 831 obf: bootstrap.re._rdn
    _cc_setopkey: { opcode: 653, largeOperand: false },
    // 831 obf: bootstrap.re._rdo
    _cc_setoptkey: { opcode: 783, largeOperand: false },
    // 831 obf: bootstrap.re._rdq
    field_568: { opcode: 45, largeOperand: false },
    // 831 obf: bootstrap.re._rds
    _cc_setoptkeyrate: { opcode: 1217, largeOperand: false },
    // 831 obf: bootstrap.re._rdu
    field_569: { opcode: 613, largeOperand: false },
    // 831 obf: bootstrap.re._rdv
    _cc_setoptkeyignoreheld: { opcode: 839, largeOperand: false },
    // 831 obf: bootstrap.re._rdw
    _cc_setmouseovercursor: { opcode: 1179, largeOperand: false },
    // 831 obf: bootstrap.re._rdx
    _cc_setonclick: { opcode: 90, largeOperand: false },
    // 831 obf: bootstrap.re._rdz
    _cc_setonhold: { opcode: 724, largeOperand: false },
    // 831 obf: bootstrap.re._reb
    _cc_setonrelease: { opcode: 228, largeOperand: false },
    // 831 obf: bootstrap.re._red
    _cc_setonmouseover: { opcode: 584, largeOperand: false },
    // 831 obf: bootstrap.re._reh
    _cc_setonmouseleave: { opcode: 187, largeOperand: false },
    // 831 obf: bootstrap.re._rei
    _cc_setondrag: { opcode: 717, largeOperand: false },
    // 831 obf: bootstrap.re._rej
    _cc_setontargetleave: { opcode: 889, largeOperand: false },
    // 831 obf: bootstrap.re._rel
    _cc_setonvartransmit: { opcode: 469, largeOperand: false },
    // 831 obf: bootstrap.re._ren
    _cc_setontimer: { opcode: 118, largeOperand: false },
    // 831 obf: bootstrap.re._reo
    _cc_setonop: { opcode: 330, largeOperand: false },
    // 831 obf: bootstrap.re._rer
    _cc_setondragcomplete: { opcode: 19, largeOperand: false },
    // 831 obf: bootstrap.re._rev
    _cc_setonclickrepeat: { opcode: 1157, largeOperand: false },
    // 831 obf: bootstrap.re._rew
    _cc_setonmouserepeat: { opcode: 12, largeOperand: false },
    // 831 obf: bootstrap.re._rey
    _cc_setoninvtransmit: { opcode: 235, largeOperand: false },
    // 831 obf: bootstrap.re._rez
    _cc_setonstattransmit: { opcode: 1058, largeOperand: false },
    // 831 obf: bootstrap.re._rfb
    _cc_setontargetenter: { opcode: 787, largeOperand: false },
    // 831 obf: bootstrap.re._rfd
    _cc_setonscrollwheel: { opcode: 830, largeOperand: false },
    // 831 obf: bootstrap.re._rfe
    _cc_setonchattransmit: { opcode: 1188, largeOperand: false },
    // 831 obf: bootstrap.re._rff
    _cc_setonkey: { opcode: 946, largeOperand: false },
    // 831 obf: bootstrap.re._rfh
    _cc_setongamepadbutton: { opcode: 410, largeOperand: false },
    // 831 obf: bootstrap.re._rfj
    _cc_setongamepadbuttonheld: { opcode: 181, largeOperand: false },
    // 831 obf: bootstrap.re._rfl
    _cc_setongamepadaxis: { opcode: 180, largeOperand: false },
    // 831 obf: bootstrap.re._rfm
    _cc_setongamepadtrigger: { opcode: 241, largeOperand: false },
    // 831 obf: bootstrap.re._rfo
    _cc_setonfriendtransmit: { opcode: 64, largeOperand: false },
    // 831 obf: bootstrap.re._rfp
    _cc_setonclantransmit: { opcode: 470, largeOperand: false },
    // 831 obf: bootstrap.re._rfq
    _cc_setonmisctransmit: { opcode: 908, largeOperand: false },
    // 831 obf: bootstrap.re._rfs
    _cc_setondialogabort: { opcode: 728, largeOperand: false },
    // 831 obf: bootstrap.re._rft
    _cc_setonsubchange: { opcode: 755, largeOperand: false },
    // 831 obf: bootstrap.re._rfv
    _cc_setonstocktransmit: { opcode: 1144, largeOperand: false },
    // 831 obf: bootstrap.re._rfw
    _cc_setoncamfinished: { opcode: 660, largeOperand: false },
    // 831 obf: bootstrap.re._rfy
    _cc_setonresize: { opcode: 345, largeOperand: false },
    // 831 obf: bootstrap.re._rga
    _cc_setonvarctransmit: { opcode: 530, largeOperand: false },
    // 831 obf: bootstrap.re._rgd
    _cc_setonvarcstrtransmit: { opcode: 1107, largeOperand: false },
    // 831 obf: bootstrap.re._rge
    _cc_setonopt: { opcode: 722, largeOperand: false },
    // 831 obf: bootstrap.re._rgg
    _cc_setonclansettingstransmit: { opcode: 290, largeOperand: false },
    // 831 obf: bootstrap.re._rgh
    _cc_setonclanchanneltransmit: { opcode: 261, largeOperand: false },
    // 831 obf: bootstrap.re._rgj
    _cc_setonvarclantransmit: { opcode: 188, largeOperand: false },
    // 831 obf: bootstrap.re._rgk
    _cc_setonplayergrouptransmit: { opcode: 874, largeOperand: false },
    // 831 obf: bootstrap.re._rgl
    _cc_setonplayergroupvarptransmit: { opcode: 988, largeOperand: false },
    // 831 obf: bootstrap.re._rgn
    _cc_setoncameraupdatetransmit: { opcode: 817, largeOperand: false },
    // 831 obf: bootstrap.re._rgp
    _cc_clearscripthooks: { opcode: 270, largeOperand: false },
    // 831 obf: bootstrap.re._rgr
    _cc_callonresize: { opcode: 158, largeOperand: false },
    // 831 obf: bootstrap.re._rgs
    _if_setposition: { opcode: 285, largeOperand: false },
    // 831 obf: bootstrap.re._rgt
    _if_setsize: { opcode: 766, largeOperand: false },
    // 831 obf: bootstrap.re._rgv
    _if_sethide: { opcode: 1032, largeOperand: false },
    // 831 obf: bootstrap.re._rgw
    _if_setaspect: { opcode: 918, largeOperand: false },
    // 831 obf: bootstrap.re._rgy
    _if_setnoclickthrough: { opcode: 196, largeOperand: false },
    // 831 obf: bootstrap.re._rha
    _if_setscrollpos: { opcode: 1148, largeOperand: false },
    // 831 obf: bootstrap.re._rhb
    _if_setcolour: { opcode: 443, largeOperand: false },
    // 831 obf: bootstrap.re._rhc
    _if_setfill: { opcode: 978, largeOperand: false },
    // 831 obf: bootstrap.re._rhe
    _if_settrans: { opcode: 719, largeOperand: false },
    // 831 obf: bootstrap.re._rhg
    _if_setlinewid: { opcode: 616, largeOperand: false },
    // 831 obf: bootstrap.re._rhi
    _if_setgraphic: { opcode: 325, largeOperand: false },
    // 831 obf: bootstrap.re._rhj
    _if_set2dangle: { opcode: 703, largeOperand: false },
    // 831 obf: bootstrap.re._rhl
    _if_settiling: { opcode: 54, largeOperand: false },
    // 831 obf: bootstrap.re._rhm
    _if_setmodel: { opcode: 992, largeOperand: false },
    // 831 obf: bootstrap.re._rho
    _if_setmodelangle: { opcode: 718, largeOperand: false },
    // 831 obf: bootstrap.re._rhq
    _if_setmodelanim: { opcode: 1097, largeOperand: false },
    // 831 obf: bootstrap.re._rhr
    _if_setmodelorthog: { opcode: 463, largeOperand: false },
    // 831 obf: bootstrap.re._rht
    _if_setmodeltint: { opcode: 136, largeOperand: false },
    // 831 obf: bootstrap.re._rhv
    _if_setmodellighting: { opcode: 894, largeOperand: false },
    // 831 obf: bootstrap.re._rhx
    _if_resetmodellighting: { opcode: 900, largeOperand: false },
    // 831 obf: bootstrap.re._rhz
    _if_settext: { opcode: 825, largeOperand: false },
    // 831 obf: bootstrap.re._ria
    _if_settextfont: { opcode: 378, largeOperand: false },
    // 831 obf: bootstrap.re._ric
    _if_settextalign: { opcode: 129, largeOperand: false },
    // 831 obf: bootstrap.re._rid
    _if_settextshadow: { opcode: 70, largeOperand: false },
    // 831 obf: bootstrap.re._rie
    _if_settextantimacro: { opcode: 392, largeOperand: false },
    // 831 obf: bootstrap.re._rig
    _if_setoutline: { opcode: 74, largeOperand: false },
    // 831 obf: bootstrap.re._rii
    _if_setgraphicshadow: { opcode: 681, largeOperand: false },
    // 831 obf: bootstrap.re._rij
    _if_setvflip: { opcode: 991, largeOperand: false },
    // 831 obf: bootstrap.re._ril
    _if_sethflip: { opcode: 397, largeOperand: false },
    // 831 obf: bootstrap.re._rim
    _if_setscrollsize: { opcode: 1051, largeOperand: false },
    // 831 obf: bootstrap.re._rin
    _if_setalpha: { opcode: 667, largeOperand: false },
    // 831 obf: bootstrap.re._rio
    _if_setmodelzoom: { opcode: 797, largeOperand: false },
    // 831 obf: bootstrap.re._rip
    _if_setlinedirection: { opcode: 629, largeOperand: false },
    // 831 obf: bootstrap.re._riq
    _if_setmodelorigin: { opcode: 1008, largeOperand: false },
    // 831 obf: bootstrap.re._ris
    _if_setmaxlines: { opcode: 968, largeOperand: false },
    // 831 obf: bootstrap.re._riu
    _if_setparam_int: { opcode: 134, largeOperand: false },
    // 831 obf: bootstrap.re._riw
    _if_setparam_string: { opcode: 675, largeOperand: false },
    // 831 obf: bootstrap.re._riy
    _if_setrecol: { opcode: 322, largeOperand: false },
    // 831 obf: bootstrap.re._rja
    _if_setretex: { opcode: 780, largeOperand: false },
    // 831 obf: bootstrap.re._rjc
    _if_setfontmono: { opcode: 97, largeOperand: false },
    // 831 obf: bootstrap.re._rjd
    _if_setclickmask: { opcode: 799, largeOperand: false },
    // 831 obf: bootstrap.re._rjf
    _if_setobject: { opcode: 1111, largeOperand: false },
    // 831 obf: bootstrap.re._rjg
    _if_setnpchead: { opcode: 688, largeOperand: false },
    // 831 obf: bootstrap.re._rji
    _if_setplayerhead_self: { opcode: 124, largeOperand: false },
    // 831 obf: bootstrap.re._rjj
    _if_setnpcmodel: { opcode: 949, largeOperand: false },
    // 831 obf: bootstrap.re._rjk
    _if_setplayermodel: { opcode: 210, largeOperand: false },
    // 831 obf: bootstrap.re._rjm
    _if_setobject_nonum: { opcode: 288, largeOperand: false },
    // 831 obf: bootstrap.re._rjn
    field_570: { opcode: 5, largeOperand: false },
    // 831 obf: bootstrap.re._rjo
    field_571: { opcode: 132, largeOperand: false },
    // 831 obf: bootstrap.re._rjp
    _if_setlinkfriend: { opcode: 1187, largeOperand: false },
    // 831 obf: bootstrap.re._rjr
    _if_setlinkfriendchat: { opcode: 358, largeOperand: false },
    // 831 obf: bootstrap.re._rjs
    _if_setlinkplayergroup: { opcode: 442, largeOperand: false },
    // 831 obf: bootstrap.re._rju
    _if_setlinkactiveclanchannel: { opcode: 550, largeOperand: false },
    // 831 obf: bootstrap.re._rjw
    _if_resetlinkplayer: { opcode: 682, largeOperand: false },
    // 831 obf: bootstrap.re._rjy
    _if_setobject_wearcol: { opcode: 829, largeOperand: false },
    // 831 obf: bootstrap.re._rka
    _if_setobject_wearcol_nonum: { opcode: 38, largeOperand: false },
    // 831 obf: bootstrap.re._rkb
    field_572: { opcode: 386, largeOperand: false },
    // 831 obf: bootstrap.re._rkc
    _if_setplayermodel_self: { opcode: 461, largeOperand: false },
    // 831 obf: bootstrap.re._rke
    _if_setobject_alwaysnum: { opcode: 448, largeOperand: false },
    // 831 obf: bootstrap.re._rkf
    _if_setobject_wearcol_alwaysnum: { opcode: 535, largeOperand: false },
    // 831 obf: bootstrap.re._rkg
    _if_setop: { opcode: 343, largeOperand: false },
    // 831 obf: bootstrap.re._rkh
    _if_setdraggable: { opcode: 279, largeOperand: false },
    // 831 obf: bootstrap.re._rkj
    _if_setdragrenderbehaviour: { opcode: 831, largeOperand: false },
    // 831 obf: bootstrap.re._rkk
    _if_setdragdeadzone: { opcode: 820, largeOperand: false },
    // 831 obf: bootstrap.re._rkl
    _if_setdragdeadtime: { opcode: 559, largeOperand: false },
    // 831 obf: bootstrap.re._rkm
    _if_setopbase: { opcode: 496, largeOperand: false },
    // 831 obf: bootstrap.re._rkn
    _if_settargetverb: { opcode: 538, largeOperand: false },
    // 831 obf: bootstrap.re._rko
    _if_clearops: { opcode: 309, largeOperand: false },
    // 831 obf: bootstrap.re._rkq
    _if_settargetcursors: { opcode: 491, largeOperand: false },
    // 831 obf: bootstrap.re._rkr
    _if_setopcursor: { opcode: 1031, largeOperand: false },
    // 831 obf: bootstrap.re._rkt
    _if_setpausetext: { opcode: 965, largeOperand: false },
    // 831 obf: bootstrap.re._rkv
    _if_settargetopcursor: { opcode: 701, largeOperand: false },
    // 831 obf: bootstrap.re._rkw
    field_573: { opcode: 686, largeOperand: false },
    // 831 obf: bootstrap.re._rkx
    _if_setoptchar: { opcode: 96, largeOperand: false },
    // 831 obf: bootstrap.re._rkz
    _if_setopkey: { opcode: 929, largeOperand: false },
    // 831 obf: bootstrap.re._rlb
    _if_setoptkey: { opcode: 340, largeOperand: false },
    // 831 obf: bootstrap.re._rld
    field_574: { opcode: 484, largeOperand: false },
    // 831 obf: bootstrap.re._rle
    _if_setoptkeyrate: { opcode: 901, largeOperand: false },
    // 831 obf: bootstrap.re._rlf
    field_575: { opcode: 156, largeOperand: false },
    // 831 obf: bootstrap.re._rlg
    _if_setoptkeyignoreheld: { opcode: 836, largeOperand: false },
    // 831 obf: bootstrap.re._rlh
    _if_setmouseovercursor: { opcode: 702, largeOperand: false },
    // 831 obf: bootstrap.re._rlj
    _if_setonclick: { opcode: 1048, largeOperand: false },
    // 831 obf: bootstrap.re._rlk
    _if_setonhold: { opcode: 403, largeOperand: false },
    // 831 obf: bootstrap.re._rll
    _if_setonrelease: { opcode: 289, largeOperand: false },
    // 831 obf: bootstrap.re._rlm
    _if_setonmouseover: { opcode: 128, largeOperand: false },
    // 831 obf: bootstrap.re._rlo
    _if_setonmouseleave: { opcode: 73, largeOperand: false },
    // 831 obf: bootstrap.re._rlq
    _if_setondrag: { opcode: 630, largeOperand: false },
    // 831 obf: bootstrap.re._rls
    _if_setontargetleave: { opcode: 1208, largeOperand: false },
    // 831 obf: bootstrap.re._rlt
    _if_setonvartransmit: { opcode: 961, largeOperand: false },
    // 831 obf: bootstrap.re._rlu
    _if_setontimer: { opcode: 517, largeOperand: false },
    // 831 obf: bootstrap.re._rlw
    _if_setonop: { opcode: 417, largeOperand: false },
    // 831 obf: bootstrap.re._rlx
    _if_setondragcomplete: { opcode: 821, largeOperand: false },
    // 831 obf: bootstrap.re._rlz
    _if_setonclickrepeat: { opcode: 898, largeOperand: false },
    // 831 obf: bootstrap.re._rmb
    _if_setonmouserepeat: { opcode: 1038, largeOperand: false },
    // 831 obf: bootstrap.re._rmd
    _if_setoninvtransmit: { opcode: 1212, largeOperand: false },
    // 831 obf: bootstrap.re._rme
    _if_setonstattransmit: { opcode: 387, largeOperand: false },
    // 831 obf: bootstrap.re._rmf
    _if_setontargetenter: { opcode: 78, largeOperand: false },
    // 831 obf: bootstrap.re._rmh
    _if_setonscrollwheel: { opcode: 546, largeOperand: false },
    // 831 obf: bootstrap.re._rmj
    _if_setonchattransmit: { opcode: 826, largeOperand: false },
    // 831 obf: bootstrap.re._rml
    _if_setonkey: { opcode: 1199, largeOperand: false },
    // 831 obf: bootstrap.re._rmn
    _if_setongamepadbutton: { opcode: 276, largeOperand: false },
    // 831 obf: bootstrap.re._rmo
    _if_setongamepadbuttonheld: { opcode: 798, largeOperand: false },
    // 831 obf: bootstrap.re._rmq
    _if_setongamepadaxis: { opcode: 437, largeOperand: false },
    // 831 obf: bootstrap.re._rmr
    _if_setongamepadtrigger: { opcode: 1210, largeOperand: false },
    // 831 obf: bootstrap.re._rms
    _if_setonfriendtransmit: { opcode: 20, largeOperand: false },
    // 831 obf: bootstrap.re._rmu
    _if_setonclantransmit: { opcode: 1043, largeOperand: false },
    // 831 obf: bootstrap.re._rmw
    _if_setonmisctransmit: { opcode: 51, largeOperand: false },
    // 831 obf: bootstrap.re._rmx
    _if_setondialogabort: { opcode: 305, largeOperand: false },
    // 831 obf: bootstrap.re._rmz
    _if_setonsubchange: { opcode: 503, largeOperand: false },
    // 831 obf: bootstrap.re._rna
    _if_setonstocktransmit: { opcode: 318, largeOperand: false },
    // 831 obf: bootstrap.re._rnc
    _if_setoncamfinished: { opcode: 801, largeOperand: false },
    // 831 obf: bootstrap.re._rnd
    _if_setonresize: { opcode: 871, largeOperand: false },
    // 831 obf: bootstrap.re._rne
    _if_setonvarctransmit: { opcode: 460, largeOperand: false },
    // 831 obf: bootstrap.re._rnf
    _if_setonvarcstrtransmit: { opcode: 664, largeOperand: false },
    // 831 obf: bootstrap.re._rng
    _if_setonopt: { opcode: 912, largeOperand: false },
    // 831 obf: bootstrap.re._rnh
    _if_setonclansettingstransmit: { opcode: 160, largeOperand: false },
    // 831 obf: bootstrap.re._rnj
    _if_setonclanchanneltransmit: { opcode: 623, largeOperand: false },
    // 831 obf: bootstrap.re._rnl
    _if_setonvarclantransmit: { opcode: 802, largeOperand: false },
    // 831 obf: bootstrap.re._rnm
    _if_setonplayergrouptransmit: { opcode: 359, largeOperand: false },
    // 831 obf: bootstrap.re._rno
    _if_setonplayergroupvarptransmit: { opcode: 455, largeOperand: false },
    // 831 obf: bootstrap.re._rnp
    _if_setoncameraupdatetransmit: { opcode: 331, largeOperand: false },
    // 831 obf: bootstrap.re._rnr
    _if_clearscripthooks: { opcode: 1137, largeOperand: false },
    // 831 obf: bootstrap.re._rns
    _if_callonresize: { opcode: 1076, largeOperand: false },
    // 831 obf: bootstrap.re._rnt
    _if_npc_setcustombodymodel: { opcode: 679, largeOperand: false },
    // 831 obf: bootstrap.re._rnu
    _cc_npc_setcustombodymodel: { opcode: 880, largeOperand: false },
    // 831 obf: bootstrap.re._rnw
    _if_npc_setcustomheadmodel: { opcode: 212, largeOperand: false },
    // 831 obf: bootstrap.re._rnx
    _cc_npc_setcustomheadmodel: { opcode: 242, largeOperand: false },
    // 831 obf: bootstrap.re._rnz
    _if_npc_setcustomrecol: { opcode: 1153, largeOperand: false },
    // 831 obf: bootstrap.re._rob
    _cc_npc_setcustomrecol: { opcode: 175, largeOperand: false },
    // 831 obf: bootstrap.re._roc
    _if_npc_setcustomretex: { opcode: 208, largeOperand: false },
    // 831 obf: bootstrap.re._rod
    _cc_npc_setcustomretex: { opcode: 572, largeOperand: false },
    // 831 obf: bootstrap.re._roe
    _mes: { opcode: 1166, largeOperand: false },
    // 831 obf: bootstrap.re._rog
    field_576: { opcode: 1206, largeOperand: false },
    // 831 obf: bootstrap.re._roi
    _return: { opcode: 319, largeOperand: false },
    // 831 obf: bootstrap.re._rok
    _if_close: { opcode: 68, largeOperand: false },
    // 831 obf: bootstrap.re._rol
    _resume_countdialog: { opcode: 620, largeOperand: false },
    // 831 obf: bootstrap.re._rom
    _resume_namedialog: { opcode: 416, largeOperand: false },
    // 831 obf: bootstrap.re._roo
    _resume_stringdialog: { opcode: 574, largeOperand: false },
    // 831 obf: bootstrap.re._rop
    _abort_dialog: { opcode: 151, largeOperand: false },
    // 831 obf: bootstrap.re._ror
    _opplayer: { opcode: 77, largeOperand: false },
    // 831 obf: bootstrap.re._ros
    _resume_objdialog: { opcode: 264, largeOperand: false },
    // 831 obf: bootstrap.re._rou
    _if_dragpickup: { opcode: 519, largeOperand: false },
    // 831 obf: bootstrap.re._rox
    _cc_dragpickup: { opcode: 367, largeOperand: false },
    // 831 obf: bootstrap.re._roy
    _if_opensubclient: { opcode: 174, largeOperand: false },
    // 831 obf: bootstrap.re._roz
    _if_closesubclient: { opcode: 1117, largeOperand: false },
    // 831 obf: bootstrap.re._rpb
    _opplayert: { opcode: 185, largeOperand: false },
    // 831 obf: bootstrap.re._rpc
    _mes_typed: { opcode: 552, largeOperand: false },
    // 831 obf: bootstrap.re._rpd
    _setup_messagebox: { opcode: 691, largeOperand: false },
    // 831 obf: bootstrap.re._rpe
    _resume_hsldialog: { opcode: 215, largeOperand: false },
    // 831 obf: bootstrap.re._rpf
    _resume_clanforumqfcdialog: { opcode: 222, largeOperand: false },
    // 831 obf: bootstrap.re._rpg
    _sound_synth: { opcode: 422, largeOperand: false },
    // 831 obf: bootstrap.re._rpi
    _sound_song: { opcode: 1220, largeOperand: false },
    // 831 obf: bootstrap.re._rpk
    _sound_jingle: { opcode: 670, largeOperand: false },
    // 831 obf: bootstrap.re._rpm
    _sound_synth_volume: { opcode: 1056, largeOperand: false },
    // 831 obf: bootstrap.re._rpo
    _sound_song_volume: { opcode: 777, largeOperand: false },
    // 831 obf: bootstrap.re._rpq
    _sound_jingle_volume: { opcode: 941, largeOperand: false },
    // 831 obf: bootstrap.re._rpr
    field_577: { opcode: 537, largeOperand: false },
    // 831 obf: bootstrap.re._rps
    _sound_speech_volume: { opcode: 514, largeOperand: false },
    // 831 obf: bootstrap.re._rpt
    _sound_synth_rate: { opcode: 324, largeOperand: false },
    // 831 obf: bootstrap.re._rpu
    field_578: { opcode: 525, largeOperand: false },
    // 831 obf: bootstrap.re._rpw
    _email_validation_submit_code: { opcode: 370, largeOperand: false },
    // 831 obf: bootstrap.re._rpx
    _email_validation_change_address: { opcode: 824, largeOperand: false },
    // 831 obf: bootstrap.re._rpz
    _email_validation_add_new_address: { opcode: 85, largeOperand: false },
    // 831 obf: bootstrap.re._rqa
    _friend_setrank: { opcode: 1172, largeOperand: false },
    // 831 obf: bootstrap.re._rqb
    _friend_setnotes: { opcode: 850, largeOperand: false },
    // 831 obf: bootstrap.re._rqd
    _friend_add: { opcode: 1069, largeOperand: false },
    // 831 obf: bootstrap.re._rqf
    _friend_del: { opcode: 95, largeOperand: false },
    // 831 obf: bootstrap.re._rqg
    _ignore_add: { opcode: 499, largeOperand: false },
    // 831 obf: bootstrap.re._rqh
    _ignore_del: { opcode: 1092, largeOperand: false },
    // 831 obf: bootstrap.re._rqj
    _ignore_setnotes: { opcode: 189, largeOperand: false },
    // 831 obf: bootstrap.re._rqk
    _clan_kickuser: { opcode: 1189, largeOperand: false },
    // 831 obf: bootstrap.re._rqm
    _clan_joinchat: { opcode: 553, largeOperand: false },
    // 831 obf: bootstrap.re._rqo
    _clan_leavechat: { opcode: 896, largeOperand: false },
    // 831 obf: bootstrap.re._rqp
    _ignore_add_temp: { opcode: 1201, largeOperand: false },
    // 831 obf: bootstrap.re._rqq
    _affinedclansettings_addbanned_fromchannel: { opcode: 401, largeOperand: false },
    // 831 obf: bootstrap.re._rqr
    _affinedclansettings_setmuted_fromchannel: { opcode: 24, largeOperand: false },
    // 831 obf: bootstrap.re._rqt
    _activeclanchannel_kickuser: { opcode: 1057, largeOperand: false },
    // 831 obf: bootstrap.re._rqu
    _oc_findrestart: { opcode: 731, largeOperand: false },
    // 831 obf: bootstrap.re._rqw
    _chat_setfilter: { opcode: 609, largeOperand: false },
    // 831 obf: bootstrap.re._rqy
    _chat_sendabusereport: { opcode: 604, largeOperand: false },
    // 831 obf: bootstrap.re._rra
    _chat_setmode: { opcode: 956, largeOperand: false },
    // 831 obf: bootstrap.re._rrc
    _chat_sendpublic: { opcode: 608, largeOperand: false },
    // 831 obf: bootstrap.re._rre
    _chat_sendprivate: { opcode: 645, largeOperand: false },
    // 831 obf: bootstrap.re._rrg
    _activechatphrase_prepare: { opcode: 911, largeOperand: false },
    // 831 obf: bootstrap.re._rrh
    _activechatphrase_send: { opcode: 1005, largeOperand: false },
    // 831 obf: bootstrap.re._rri
    _activechatphrase_sendprivate: { opcode: 819, largeOperand: false },
    // 831 obf: bootstrap.re._rrj
    _activechatphrase_setdynamicint: { opcode: 1004, largeOperand: false },
    // 831 obf: bootstrap.re._rrk
    _activechatphrase_setdynamicobj: { opcode: 495, largeOperand: false },
    // 831 obf: bootstrap.re._rrm
    _chatphrase_findrestart: { opcode: 103, largeOperand: false },
    // 831 obf: bootstrap.re._rro
    _worldmap_3dview_enable: { opcode: 672, largeOperand: false },
    // 831 obf: bootstrap.re._rrq
    _worldmap_3dview_disable: { opcode: 296, largeOperand: false },
    // 831 obf: bootstrap.re._rrs
    _worldmap_3dview_setloddistance: { opcode: 542, largeOperand: false },
    // 831 obf: bootstrap.re._rru
    _worldmap_setcategorypriority: { opcode: 414, largeOperand: false },
    // 831 obf: bootstrap.re._rrv
    _worldmap_3dview_settextfont: { opcode: 294, largeOperand: false },
    // 831 obf: bootstrap.re._rrw
    _worldmap_disabletextsize: { opcode: 764, largeOperand: false },
    // 831 obf: bootstrap.re._rry
    _worldmap_disabletype: { opcode: 1195, largeOperand: false },
    // 831 obf: bootstrap.re._rsa
    _worldmap_3dview_setlighting: { opcode: 385, largeOperand: false },
    // 831 obf: bootstrap.re._rsc
    _worldmap_setzoom: { opcode: 204, largeOperand: false },
    // 831 obf: bootstrap.re._rse
    _worldmap_setmap: { opcode: 1067, largeOperand: false },
    // 831 obf: bootstrap.re._rsf
    _worldmap_jumptosourcecoord: { opcode: 1019, largeOperand: false },
    // 831 obf: bootstrap.re._rsh
    _worldmap_jumptodisplaycoord: { opcode: 360, largeOperand: false },
    // 831 obf: bootstrap.re._rsi
    _worldmap_setmap_coord: { opcode: 312, largeOperand: false },
    // 831 obf: bootstrap.re._rsk
    _worldmap_flashelement: { opcode: 512, largeOperand: false },
    // 831 obf: bootstrap.re._rsm
    _worldmap_setmap_coord_override: { opcode: 146, largeOperand: false },
    // 831 obf: bootstrap.re._rso
    _worldmap_disableelements: { opcode: 751, largeOperand: false },
    // 831 obf: bootstrap.re._rsq
    _worldmap_flashelementcategory: { opcode: 926, largeOperand: false },
    // 831 obf: bootstrap.re._rsr
    _worldmap_disableelementcategory: { opcode: 513, largeOperand: false },
    // 831 obf: bootstrap.re._rst
    _worldmap_disableelement: { opcode: 109, largeOperand: false },
    // 831 obf: bootstrap.re._rsv
    _worldmap_closemap: { opcode: 80, largeOperand: false },
    // 831 obf: bootstrap.re._rsx
    _fullscreen_exit: { opcode: 58, largeOperand: false },
    // 831 obf: bootstrap.re._rsz
    _setwindowmode: { opcode: 29, largeOperand: false },
    // 831 obf: bootstrap.re._rta
    _setdefaultwindowmode: { opcode: 1, largeOperand: false },
    // 831 obf: bootstrap.re._rtc
    _openurl: { opcode: 736, largeOperand: false },
    // 831 obf: bootstrap.re._rte
    _urlencode: { opcode: 1102, largeOperand: false },
    // 831 obf: bootstrap.re._rtg
    field_579: { opcode: 774, largeOperand: false },
    // 831 obf: bootstrap.re._rti
    _spline_new: { opcode: 335, largeOperand: false },
    // 831 obf: bootstrap.re._rtj
    _spline_addpoint: { opcode: 522, largeOperand: false },
    // 831 obf: bootstrap.re._rtk
    _quit: { opcode: 1042, largeOperand: false },
    // 831 obf: bootstrap.re._rtm
    _openurl_nologin: { opcode: 266, largeOperand: false },
    // 831 obf: bootstrap.re._rto
    _writeconsole: { opcode: 656, largeOperand: false },
    // 831 obf: bootstrap.re._rtq
    _formatminimenu: { opcode: 1202, largeOperand: false },
    // 831 obf: bootstrap.re._rts
    _defaultminimenu: { opcode: 481, largeOperand: false },
    // 831 obf: bootstrap.re._rtt
    _setdefaultcursors: { opcode: 1085, largeOperand: false },
    // 831 obf: bootstrap.re._rtv
    _sethardcodedopcursors: { opcode: 578, largeOperand: false },
    // 831 obf: bootstrap.re._rtx
    _docheat: { opcode: 563, largeOperand: false },
    // 831 obf: bootstrap.re._rty
    _notify_accountcreated: { opcode: 657, largeOperand: false },
    // 831 obf: bootstrap.re._rua
    _notify_accountcreatestarted: { opcode: 1027, largeOperand: false },
    // 831 obf: bootstrap.re._ruc
    _setsubmenuminlength: { opcode: 905, largeOperand: false },
    // 831 obf: bootstrap.re._rue
    _openurl_shim: { opcode: 168, largeOperand: false },
    // 831 obf: bootstrap.re._ruf
    field_580: { opcode: 1221, largeOperand: false },
    // 831 obf: bootstrap.re._ruh
    _cam_moveto: { opcode: 531, largeOperand: false },
    // 831 obf: bootstrap.re._ruj
    _cam_lookat: { opcode: 194, largeOperand: false },
    // 831 obf: bootstrap.re._rul
    _cam_movealong: { opcode: 776, largeOperand: false },
    // 831 obf: bootstrap.re._run
    _cam_reset: { opcode: 796, largeOperand: false },
    // 831 obf: bootstrap.re._rup
    _cam_forceangle: { opcode: 192, largeOperand: false },
    // 831 obf: bootstrap.re._ruq
    _cam_inc_x: { opcode: 373, largeOperand: false },
    // 831 obf: bootstrap.re._rur
    _cam_dec_x: { opcode: 157, largeOperand: false },
    // 831 obf: bootstrap.re._rus
    _cam_inc_y: { opcode: 775, largeOperand: false },
    // 831 obf: bootstrap.re._rut
    _cam_dec_y: { opcode: 1180, largeOperand: false },
    // 831 obf: bootstrap.re._ruu
    _cam_setfollowheight: { opcode: 937, largeOperand: false },
    // 831 obf: bootstrap.re._ruw
    _cam_followcoord: { opcode: 446, largeOperand: false },
    // 831 obf: bootstrap.re._ruy
    _cam_smoothreset: { opcode: 1152, largeOperand: false },
    // 831 obf: bootstrap.re._rva
    _cam_removeroof: { opcode: 994, largeOperand: false },
    // 831 obf: bootstrap.re._rvc
    _cam2_setlookatmode: { opcode: 490, largeOperand: false },
    // 831 obf: bootstrap.re._rvd
    _cam2_setpositionmode: { opcode: 983, largeOperand: false },
    // 831 obf: bootstrap.re._rvf
    _cam2_setlookatacceleration: { opcode: 730, largeOperand: false },
    // 831 obf: bootstrap.re._rvg
    _cam2_setpositionacceleration: { opcode: 113, largeOperand: false },
    // 831 obf: bootstrap.re._rvi
    _cam2_setlookatmaxspeed: { opcode: 269, largeOperand: false },
    // 831 obf: bootstrap.re._rvk
    _cam2_setpositionmaxspeed: { opcode: 62, largeOperand: false },
    // 831 obf: bootstrap.re._rvl
    _cam2_setdepthplanes: { opcode: 809, largeOperand: false },
    // 831 obf: bootstrap.re._rvm
    _cam2_setfieldofview: { opcode: 733, largeOperand: false },
    // 831 obf: bootstrap.re._rvo
    _cam2_setlookatpoint_point: { opcode: 18, largeOperand: false },
    // 831 obf: bootstrap.re._rvq
    _cam2_setpositionpoint_point: { opcode: 152, largeOperand: false },
    // 831 obf: bootstrap.re._rvr
    _cam2_getpositionpoint_point: { opcode: 353, largeOperand: false },
    // 831 obf: bootstrap.re._rvt
    _cam2_setlookatentity_player: { opcode: 919, largeOperand: false },
    // 831 obf: bootstrap.re._rvv
    _cam2_setlookatentity_npc: { opcode: 1171, largeOperand: false },
    // 831 obf: bootstrap.re._rvw
    _cam2_setpositionentity_player: { opcode: 1077, largeOperand: false },
    // 831 obf: bootstrap.re._rvx
    _cam2_setpositionentity_npc: { opcode: 456, largeOperand: false },
    // 831 obf: bootstrap.re._rvy
    _cam2_setfieldofviewscreen: { opcode: 1049, largeOperand: false },
    // 831 obf: bootstrap.re._rwa
    _cam2_setpositionspline_spline: { opcode: 143, largeOperand: false },
    // 831 obf: bootstrap.re._rwc
    _cam2_setlookatspline_spline: { opcode: 588, largeOperand: false },
    // 831 obf: bootstrap.re._rwe
    _cam2_removeeffect: { opcode: 999, largeOperand: false },
    // 831 obf: bootstrap.re._rwf
    _cam2_removealleffects: { opcode: 576, largeOperand: false },
    // 831 obf: bootstrap.re._rwh
    _cam2_setlookatacceleration_axis: { opcode: 1012, largeOperand: false },
    // 831 obf: bootstrap.re._rwi
    _cam2_setpositionacceleration_axis: { opcode: 582, largeOperand: false },
    // 831 obf: bootstrap.re._rwj
    _cam2_setlookatmaxspeed_axis: { opcode: 963, largeOperand: false },
    // 831 obf: bootstrap.re._rwk
    _cam2_setpositionmaxspeed_axis: { opcode: 354, largeOperand: false },
    // 831 obf: bootstrap.re._rwl
    _cam2_setcollisionmode: { opcode: 705, largeOperand: false },
    // 831 obf: bootstrap.re._rwm
    _cam2_setpositionpointcollision: { opcode: 589, largeOperand: false },
    // 831 obf: bootstrap.re._rwn
    _cam2_updateeffect_ztilt: { opcode: 529, largeOperand: false },
    // 831 obf: bootstrap.re._rwo
    _cam2_settraildistance: { opcode: 361, largeOperand: false },
    // 831 obf: bootstrap.re._rwq
    _cam2_setlinearmovementmode: { opcode: 466, largeOperand: false },
    // 831 obf: bootstrap.re._rwr
    _cam2_setspringproperties: { opcode: 1096, largeOperand: false },
    // 831 obf: bootstrap.re._rwt
    _cam2_setlookatangularinterpolation: { opcode: 471, largeOperand: false },
    // 831 obf: bootstrap.re._rwu
    _cam2_setpositionangularinterpolation: { opcode: 50, largeOperand: false },
    // 831 obf: bootstrap.re._rwv
    _cam2_setlookatspringproperties: { opcode: 182, largeOperand: false },
    // 831 obf: bootstrap.re._rwx
    _cam2_setpositionspringproperties: { opcode: 987, largeOperand: false },
    // 831 obf: bootstrap.re._rwz
    _cam2_enable: { opcode: 763, largeOperand: false },
    // 831 obf: bootstrap.re._rxb
    _cam2_setsnapdistances: { opcode: 741, largeOperand: false },
    // 831 obf: bootstrap.re._rxd
    _cam2_resetsnapdistances: { opcode: 603, largeOperand: false },
    // 831 obf: bootstrap.re._rxe
    _login_request: { opcode: 823, largeOperand: false },
    // 831 obf: bootstrap.re._rxg
    _cam2_setlookatorientation_vector: { opcode: 1024, largeOperand: false },
    // 831 obf: bootstrap.re._rxh
    _cam2_setlookatorientation_xrotation: { opcode: 89, largeOperand: false },
    // 831 obf: bootstrap.re._rxi
    _cam2_setlookatorientation_yrotation: { opcode: 1070, largeOperand: false },
    // 831 obf: bootstrap.re._rxj
    _cam2_setlookatorientation_xmovement: { opcode: 213, largeOperand: false },
    // 831 obf: bootstrap.re._rxk
    _cam2_setlookatorientation_zmovement: { opcode: 818, largeOperand: false },
    // 831 obf: bootstrap.re._rxl
    _cam2_setlookatorientation_maxdistanceclamping: { opcode: 863, largeOperand: false },
    // 831 obf: bootstrap.re._rxn
    _login_continue: { opcode: 389, largeOperand: false },
    // 831 obf: bootstrap.re._rxp
    _login_resetreply: { opcode: 891, largeOperand: false },
    // 831 obf: bootstrap.re._rxr
    _resend_uid_passport_request: { opcode: 449, largeOperand: false },
    // 831 obf: bootstrap.re._rxs
    _create_availablerequest: { opcode: 453, largeOperand: false },
    // 831 obf: bootstrap.re._rxu
    _create_name_availablerequest: { opcode: 607, largeOperand: false },
    // 831 obf: bootstrap.re._rxv
    _create_suggest_name_request: { opcode: 554, largeOperand: false },
    // 831 obf: bootstrap.re._rxw
    _create_createrequest: { opcode: 1000, largeOperand: false },
    // 831 obf: bootstrap.re._rxx
    _create_connectrequest: { opcode: 317, largeOperand: false },
    // 831 obf: bootstrap.re._rxy
    _create_step_reached: { opcode: 1036, largeOperand: false },
    // 831 obf: bootstrap.re._rxz
    _lobby_entergame: { opcode: 873, largeOperand: false },
    // 831 obf: bootstrap.re._ryb
    _lobby_enterlobby: { opcode: 1165, largeOperand: false },
    // 831 obf: bootstrap.re._ryc
    _lobby_leavelobby: { opcode: 362, largeOperand: false },
    // 831 obf: bootstrap.re._ryd
    _create_setunder13: { opcode: 199, largeOperand: false },
    // 831 obf: bootstrap.re._ryf
    _login_cancel: { opcode: 677, largeOperand: false },
    // 831 obf: bootstrap.re._ryh
    _login_request_social_network: { opcode: 291, largeOperand: false },
    // 831 obf: bootstrap.re._ryj
    _lobby_enterlobby_social_network: { opcode: 1196, largeOperand: false },
    // 831 obf: bootstrap.re._ryk
    _detail_brightness: { opcode: 480, largeOperand: false },
    // 831 obf: bootstrap.re._rym
    field_581: { opcode: 696, largeOperand: false },
    // 831 obf: bootstrap.re._ryn
    _detail_grounddecor_on: { opcode: 1128, largeOperand: false },
    // 831 obf: bootstrap.re._ryp
    _detail_idleanims_many: { opcode: 591, largeOperand: false },
    // 831 obf: bootstrap.re._ryq
    _detail_flickering_on: { opcode: 822, largeOperand: false },
    // 831 obf: bootstrap.re._rys
    _detail_spotshadows_on: { opcode: 920, largeOperand: false },
    // 831 obf: bootstrap.re._ryu
    _detail_hardshadows: { opcode: 606, largeOperand: false },
    // 831 obf: bootstrap.re._ryv
    _detail_shadowquality: { opcode: 641, largeOperand: false },
    // 831 obf: bootstrap.re._ryx
    _detail_lightdetail_high: { opcode: 86, largeOperand: false },
    // 831 obf: bootstrap.re._ryz
    _detail_waterdetail_high: { opcode: 114, largeOperand: false },
    // 831 obf: bootstrap.re._rzb
    _detail_fog_on: { opcode: 1047, largeOperand: false },
    // 831 obf: bootstrap.re._rzd
    _detail_antialiasing: { opcode: 17, largeOperand: false },
    // 831 obf: bootstrap.re._rzf
    _detail_antialiasing_quality: { opcode: 532, largeOperand: false },
    // 831 obf: bootstrap.re._rzh
    _detail_stereo: { opcode: 593, largeOperand: false },
    // 831 obf: bootstrap.re._rzi
    _detail_soundvol: { opcode: 399, largeOperand: false },
    // 831 obf: bootstrap.re._rzk
    _detail_musicvol: { opcode: 990, largeOperand: false },
    // 831 obf: bootstrap.re._rzl
    _detail_bgsoundvol: { opcode: 838, largeOperand: false },
    // 831 obf: bootstrap.re._rzm
    _detail_removeroofs_option_override: { opcode: 1139, largeOperand: false },
    // 831 obf: bootstrap.re._rzn
    _detail_particles: { opcode: 639, largeOperand: false },
    // 831 obf: bootstrap.re._rzo
    _detail_antialiasing_default: { opcode: 713, largeOperand: false },
    // 831 obf: bootstrap.re._rzq
    _detail_buildarea: { opcode: 536, largeOperand: false },
    // 831 obf: bootstrap.re._rzr
    _detail_bloom: { opcode: 735, largeOperand: false },
    // 831 obf: bootstrap.re._rzt
    _detail_customcursors: { opcode: 349, largeOperand: false },
    // 831 obf: bootstrap.re._rzv
    _detail_idleanims: { opcode: 282, largeOperand: false },
    // 831 obf: bootstrap.re._rzx
    _detail_groundblending: { opcode: 1173, largeOperand: false },
    // 831 obf: bootstrap.re._rzy
    _detail_toolkit: { opcode: 173, largeOperand: false },
    // 831 obf: bootstrap.re._saa
    _detail_toolkit_default: { opcode: 1115, largeOperand: false },
    // 831 obf: bootstrap.re._sab
    _detail_cpuusage: { opcode: 597, largeOperand: false },
    // 831 obf: bootstrap.re._sad
    _detail_texturing: { opcode: 890, largeOperand: false },
    // 831 obf: bootstrap.re._sae
    _detail_maxscreensize: { opcode: 464, largeOperand: false },
    // 831 obf: bootstrap.re._sag
    _detail_speechvol: { opcode: 638, largeOperand: false },
    // 831 obf: bootstrap.re._sai
    _detail_loginvol: { opcode: 243, largeOperand: false },
    // 831 obf: bootstrap.re._sak
    _detail_loadingscreentype: { opcode: 843, largeOperand: false },
    // 831 obf: bootstrap.re._sal
    _detail_drawdistance: { opcode: 669, largeOperand: false },
    // 831 obf: bootstrap.re._sam
    _detail_skydetail: { opcode: 752, largeOperand: false },
    // 831 obf: bootstrap.re._sao
    _detail_animdetail: { opcode: 548, largeOperand: false },
    // 831 obf: bootstrap.re._saq
    _detail_diskcachesize: { opcode: 1176, largeOperand: false },
    // 831 obf: bootstrap.re._sar
    _viewport_setfov: { opcode: 75, largeOperand: false },
    // 831 obf: bootstrap.re._sat
    _viewport_setzoom: { opcode: 974, largeOperand: false },
    // 831 obf: bootstrap.re._sau
    _viewport_clampfov: { opcode: 1175, largeOperand: false },
    // 831 obf: bootstrap.re._sav
    _worldlist_sort: { opcode: 497, largeOperand: false },
    // 831 obf: bootstrap.re._sax
    _worldlist_autoworld: { opcode: 34, largeOperand: false },
    // 831 obf: bootstrap.re._saz
    _worldlist_pingworlds: { opcode: 914, largeOperand: false },
    // 831 obf: bootstrap.re._sbb
    field_582: { opcode: 1162, largeOperand: false },
    // 831 obf: bootstrap.re._sbc
    field_583: { opcode: 1181, largeOperand: false },
    // 831 obf: bootstrap.re._sbe
    field_584: { opcode: 887, largeOperand: false },
    // 831 obf: bootstrap.re._sbg
    field_585: { opcode: 421, largeOperand: false },
    // 831 obf: bootstrap.re._sbi
    field_586: { opcode: 142, largeOperand: false },
    // 831 obf: bootstrap.re._sbk
    field_587: { opcode: 424, largeOperand: false },
    // 831 obf: bootstrap.re._sbm
    field_588: { opcode: 1219, largeOperand: false },
    // 831 obf: bootstrap.re._sbo
    field_589: { opcode: 846, largeOperand: false },
    // 831 obf: bootstrap.re._sbp
    field_590: { opcode: 1094, largeOperand: false },
    // 831 obf: bootstrap.re._sbq
    field_591: { opcode: 671, largeOperand: false },
    // 831 obf: bootstrap.re._sbs
    field_592: { opcode: 1021, largeOperand: false },
    // 831 obf: bootstrap.re._sbu
    _if_debug_target: { opcode: 100, largeOperand: false },
    // 831 obf: bootstrap.re._sbw
    _force_interface_drag: { opcode: 734, largeOperand: false },
    // 831 obf: bootstrap.re._sby
    _cancel_interface_drag: { opcode: 858, largeOperand: false },
    // 831 obf: bootstrap.re._sbz
    _targetmode_active: { opcode: 847, largeOperand: false },
    // 831 obf: bootstrap.re._sca
    _targetmode_cancel: { opcode: 315, largeOperand: false },
    // 831 obf: bootstrap.re._scc
    _autosetup_sethigh: { opcode: 139, largeOperand: false },
    // 831 obf: bootstrap.re._sce
    _autosetup_setmedium: { opcode: 954, largeOperand: false },
    // 831 obf: bootstrap.re._scg
    _autosetup_setlow: { opcode: 833, largeOperand: false },
    // 831 obf: bootstrap.re._sch
    _autosetup_setmin: { opcode: 1183, largeOperand: false },
    // 831 obf: bootstrap.re._sci
    _autosetup_setcustom: { opcode: 32, largeOperand: false },
    // 831 obf: bootstrap.re._sck
    _autosetup_blackflaglast: { opcode: 406, largeOperand: false },
    // 831 obf: bootstrap.re._scl
    _video_advert_force_remove: { opcode: 1130, largeOperand: false },
    // 831 obf: bootstrap.re._scm
    _video_advert_allow_skip: { opcode: 52, largeOperand: false },
    // 831 obf: bootstrap.re._scn
    field_593: { opcode: 879, largeOperand: false },
    // 831 obf: bootstrap.re._sco
    field_594: { opcode: 569, largeOperand: false },
    // 831 obf: bootstrap.re._scq
    field_595: { opcode: 39, largeOperand: false },
    // 831 obf: bootstrap.re._scs
    _bug_report: { opcode: 747, largeOperand: false },
    // 831 obf: bootstrap.re._sct
    _array_sort: { opcode: 743, largeOperand: false },
    // 831 obf: bootstrap.re._scv
    _cc_find: { opcode: 932, largeOperand: false },
    // 831 obf: bootstrap.re._scx
    _if_find: { opcode: 565, largeOperand: false },
    // 831 obf: bootstrap.re._scy
    _cc_getx: { opcode: 165, largeOperand: false },
    // 831 obf: bootstrap.re._sda
    _cc_gety: { opcode: 971, largeOperand: false },
    // 831 obf: bootstrap.re._sdc
    _cc_getwidth: { opcode: 482, largeOperand: false },
    // 831 obf: bootstrap.re._sdd
    _cc_getheight: { opcode: 411, largeOperand: false },
    // 831 obf: bootstrap.re._sdf
    _cc_gethide: { opcode: 523, largeOperand: false },
    // 831 obf: bootstrap.re._sdg
    _cc_getlayer: { opcode: 436, largeOperand: false },
    // 831 obf: bootstrap.re._sdh
    _cc_getparentlayer: { opcode: 590, largeOperand: false },
    // 831 obf: bootstrap.re._sdj
    _cc_getcolour: { opcode: 555, largeOperand: false },
    // 831 obf: bootstrap.re._sdk
    _cc_getscrollx: { opcode: 803, largeOperand: false },
    // 831 obf: bootstrap.re._sdl
    _cc_getscrolly: { opcode: 0, largeOperand: false },
    // 831 obf: bootstrap.re._sdm
    _cc_gettext: { opcode: 596, largeOperand: false },
    // 831 obf: bootstrap.re._sdn
    _cc_getscrollwidth: { opcode: 350, largeOperand: false },
    // 831 obf: bootstrap.re._sdo
    _cc_getscrollheight: { opcode: 943, largeOperand: false },
    // 831 obf: bootstrap.re._sdq
    _cc_getmodelzoom: { opcode: 395, largeOperand: false },
    // 831 obf: bootstrap.re._sdr
    _cc_getmodelangle_x: { opcode: 875, largeOperand: false },
    // 831 obf: bootstrap.re._sdt
    _cc_getmodelangle_z: { opcode: 1209, largeOperand: false },
    // 831 obf: bootstrap.re._sdv
    _cc_getmodelangle_y: { opcode: 283, largeOperand: false },
    // 831 obf: bootstrap.re._sdw
    _cc_gettrans: { opcode: 105, largeOperand: false },
    // 831 obf: bootstrap.re._sdy
    _cc_getmodelxof: { opcode: 221, largeOperand: false },
    // 831 obf: bootstrap.re._sdz
    _cc_getmodelyof: { opcode: 853, largeOperand: false },
    // 831 obf: bootstrap.re._seb
    _cc_getgraphic: { opcode: 1026, largeOperand: false },
    // 831 obf: bootstrap.re._sed
    _cc_param: { opcode: 698, largeOperand: false },
    // 831 obf: bootstrap.re._sef
    _cc_get2dangle: { opcode: 624, largeOperand: false },
    // 831 obf: bootstrap.re._seh
    _cc_getmodel: { opcode: 298, largeOperand: false },
    // 831 obf: bootstrap.re._sej
    _cc_getfontgraphic: { opcode: 44, largeOperand: false },
    // 831 obf: bootstrap.re._sek
    _cc_getgraphicdimensions: { opcode: 650, largeOperand: false },
    // 831 obf: bootstrap.re._sem
    _cc_getfontmetrics: { opcode: 275, largeOperand: false },
    // 831 obf: bootstrap.re._sen
    field_596: { opcode: 170, largeOperand: false },
    // 831 obf: bootstrap.re._sep
    field_597: { opcode: 1218, largeOperand: false },
    // 831 obf: bootstrap.re._ser
    _cc_getid: { opcode: 347, largeOperand: false },
    // 831 obf: bootstrap.re._seu
    _cc_gettargetmask: { opcode: 916, largeOperand: false },
    // 831 obf: bootstrap.re._sev
    _cc_getop: { opcode: 155, largeOperand: false },
    // 831 obf: bootstrap.re._sew
    _cc_getopbase: { opcode: 740, largeOperand: false },
    // 831 obf: bootstrap.re._sey
    _cc_getcharindexatpos: { opcode: 810, largeOperand: false },
    // 831 obf: bootstrap.re._sez
    _cc_getcharposatindex: { opcode: 709, largeOperand: false },
    // 831 obf: bootstrap.re._sfb
    _if_getx: { opcode: 254, largeOperand: false },
    // 831 obf: bootstrap.re._sfc
    _if_gety: { opcode: 338, largeOperand: false },
    // 831 obf: bootstrap.re._sfd
    _if_getwidth: { opcode: 375, largeOperand: false },
    // 831 obf: bootstrap.re._sff
    _if_getheight: { opcode: 219, largeOperand: false },
    // 831 obf: bootstrap.re._sfh
    _if_gethide: { opcode: 439, largeOperand: false },
    // 831 obf: bootstrap.re._sfi
    _if_getlayer: { opcode: 311, largeOperand: false },
    // 831 obf: bootstrap.re._sfj
    _if_getparentlayer: { opcode: 500, largeOperand: false },
    // 831 obf: bootstrap.re._sfk
    _if_getcolour: { opcode: 383, largeOperand: false },
    // 831 obf: bootstrap.re._sfm
    _if_getscrollx: { opcode: 272, largeOperand: false },
    // 831 obf: bootstrap.re._sfn
    _if_getscrolly: { opcode: 611, largeOperand: false },
    // 831 obf: bootstrap.re._sfo
    _if_gettext: { opcode: 614, largeOperand: false },
    // 831 obf: bootstrap.re._sfp
    _if_getscrollwidth: { opcode: 685, largeOperand: false },
    // 831 obf: bootstrap.re._sfr
    _if_getscrollheight: { opcode: 198, largeOperand: false },
    // 831 obf: bootstrap.re._sfs
    _if_getmodelzoom: { opcode: 300, largeOperand: false },
    // 831 obf: bootstrap.re._sft
    _if_getmodelangle_x: { opcode: 21, largeOperand: false },
    // 831 obf: bootstrap.re._sfv
    _if_getmodelangle_z: { opcode: 646, largeOperand: false },
    // 831 obf: bootstrap.re._sfw
    _if_getmodelangle_y: { opcode: 813, largeOperand: false },
    // 831 obf: bootstrap.re._sfx
    _if_gettrans: { opcode: 479, largeOperand: false },
    // 831 obf: bootstrap.re._sfy
    _if_getmodelxof: { opcode: 4, largeOperand: false },
    // 831 obf: bootstrap.re._sfz
    _if_getmodelyof: { opcode: 167, largeOperand: false },
    // 831 obf: bootstrap.re._sgb
    _if_getgraphic: { opcode: 33, largeOperand: false },
    // 831 obf: bootstrap.re._sgd
    _if_get2dangle: { opcode: 959, largeOperand: false },
    // 831 obf: bootstrap.re._sge
    _if_getmodel: { opcode: 140, largeOperand: false },
    // 831 obf: bootstrap.re._sgg
    _if_getfontgraphic: { opcode: 379, largeOperand: false },
    // 831 obf: bootstrap.re._sgh
    _if_getgraphicdimensions: { opcode: 245, largeOperand: false },
    // 831 obf: bootstrap.re._sgi
    _if_getfontmetrics: { opcode: 625, largeOperand: false },
    // 831 obf: bootstrap.re._sgj
    field_598: { opcode: 527, largeOperand: false },
    // 831 obf: bootstrap.re._sgk
    field_599: { opcode: 969, largeOperand: false },
    // 831 obf: bootstrap.re._sgl
    _if_hassub: { opcode: 303, largeOperand: false },
    // 831 obf: bootstrap.re._sgm
    _if_getnextsubid: { opcode: 1075, largeOperand: false },
    // 831 obf: bootstrap.re._sgn
    _if_hassubmodal: { opcode: 472, largeOperand: false },
    // 831 obf: bootstrap.re._sgp
    _if_hassuboverlay: { opcode: 31, largeOperand: false },
    // 831 obf: bootstrap.re._sgr
    _if_gettargetmask: { opcode: 1114, largeOperand: false },
    // 831 obf: bootstrap.re._sgt
    _if_getop: { opcode: 1147, largeOperand: false },
    // 831 obf: bootstrap.re._sgu
    _if_getopbase: { opcode: 587, largeOperand: false },
    // 831 obf: bootstrap.re._sgw
    _if_getcharindexatpos: { opcode: 1214, largeOperand: false },
    // 831 obf: bootstrap.re._sgx
    _if_getcharposatindex: { opcode: 1035, largeOperand: false },
    // 831 obf: bootstrap.re._sgy
    _clientclock: { opcode: 960, largeOperand: false },
    // 831 obf: bootstrap.re._sha
    _inv_getobj: { opcode: 149, largeOperand: false },
    // 831 obf: bootstrap.re._shc
    _inv_getnum: { opcode: 154, largeOperand: false },
    // 831 obf: bootstrap.re._shd
    _inv_total: { opcode: 1203, largeOperand: false },
    // 831 obf: bootstrap.re._shf
    _inv_totalcat: { opcode: 447, largeOperand: false },
    // 831 obf: bootstrap.re._shh
    _inv_size: { opcode: 886, largeOperand: false },
    // 831 obf: bootstrap.re._shj
    _inv_stockbase: { opcode: 935, largeOperand: false },
    // 831 obf: bootstrap.re._shl
    _stat: { opcode: 191, largeOperand: false },
    // 831 obf: bootstrap.re._shm
    _stat_base: { opcode: 209, largeOperand: false },
    // 831 obf: bootstrap.re._shn
    _stat_visible_xp: { opcode: 334, largeOperand: false },
    // 831 obf: bootstrap.re._shp
    _stat_base_actual: { opcode: 649, largeOperand: false },
    // 831 obf: bootstrap.re._shr
    _stat_visible_xp_actual: { opcode: 405, largeOperand: false },
    // 831 obf: bootstrap.re._sht
    _facing_fine: { opcode: 60, largeOperand: false },
    // 831 obf: bootstrap.re._shu
    _coord: { opcode: 295, largeOperand: false },
    // 831 obf: bootstrap.re._shv
    _coordx: { opcode: 1041, largeOperand: false },
    // 831 obf: bootstrap.re._shx
    _coordy: { opcode: 605, largeOperand: false },
    // 831 obf: bootstrap.re._shy
    _coordz: { opcode: 977, largeOperand: false },
    // 831 obf: bootstrap.re._sia
    _coord_fine: { opcode: 957, largeOperand: false },
    // 831 obf: bootstrap.re._sib
    _coordx_fine: { opcode: 1001, largeOperand: false },
    // 831 obf: bootstrap.re._sid
    _coordy_fine: { opcode: 509, largeOperand: false },
    // 831 obf: bootstrap.re._sie
    _coordz_fine: { opcode: 1080, largeOperand: false },
    // 831 obf: bootstrap.re._sig
    _coordlevel_fine: { opcode: 1011, largeOperand: false },
    // 831 obf: bootstrap.re._sih
    _movecoord_fine: { opcode: 711, largeOperand: false },
    // 831 obf: bootstrap.re._sii
    _coord_gridtofine: { opcode: 56, largeOperand: false },
    // 831 obf: bootstrap.re._sik
    _coord_finetogrid: { opcode: 130, largeOperand: false },
    // 831 obf: bootstrap.re._sil
    field_600: { opcode: 902, largeOperand: false },
    // 831 obf: bootstrap.re._sio
    field_601: { opcode: 92, largeOperand: false },
    // 831 obf: bootstrap.re._siq
    _map_members: { opcode: 666, largeOperand: false },
    // 831 obf: bootstrap.re._sis
    _map_preload: { opcode: 864, largeOperand: false },
    // 831 obf: bootstrap.re._sit
    _map_loadedpercent: { opcode: 355, largeOperand: false },
    // 831 obf: bootstrap.re._siu
    _invother_getobj: { opcode: 391, largeOperand: false },
    // 831 obf: bootstrap.re._siv
    _invother_getnum: { opcode: 407, largeOperand: false },
    // 831 obf: bootstrap.re._six
    _invother_total: { opcode: 376, largeOperand: false },
    // 831 obf: bootstrap.re._siy
    _staffmodlevel: { opcode: 467, largeOperand: false },
    // 831 obf: bootstrap.re._siz
    _reboottimer: { opcode: 581, largeOperand: false },
    // 831 obf: bootstrap.re._sja
    _map_world: { opcode: 970, largeOperand: false },
    // 831 obf: bootstrap.re._sjc
    _runenergy_visible: { opcode: 533, largeOperand: false },
    // 831 obf: bootstrap.re._sjd
    _runweight_visible: { opcode: 1168, largeOperand: false },
    // 831 obf: bootstrap.re._sje
    _playermod: { opcode: 1156, largeOperand: false },
    // 831 obf: bootstrap.re._sjg
    _playermodlevel: { opcode: 214, largeOperand: false },
    // 831 obf: bootstrap.re._sjh
    _playermember: { opcode: 247, largeOperand: false },
    // 831 obf: bootstrap.re._sji
    _comlevel_active: { opcode: 1135, largeOperand: false },
    // 831 obf: bootstrap.re._sjj
    _gender: { opcode: 1164, largeOperand: false },
    // 831 obf: bootstrap.re._sjk
    _map_quickchat: { opcode: 883, largeOperand: false },
    // 831 obf: bootstrap.re._sjm
    _inv_freespace: { opcode: 1129, largeOperand: false },
    // 831 obf: bootstrap.re._sjo
    _inv_totalparam: { opcode: 772, largeOperand: false },
    // 831 obf: bootstrap.re._sjp
    _inv_totalparam_stack: { opcode: 35, largeOperand: false },
    // 831 obf: bootstrap.re._sjq
    _map_lang: { opcode: 884, largeOperand: false },
    // 831 obf: bootstrap.re._sjr
    _movecoord: { opcode: 250, largeOperand: false },
    // 831 obf: bootstrap.re._sjs
    _affiliate: { opcode: 435, largeOperand: false },
    // 831 obf: bootstrap.re._sjt
    _profile_cpu: { opcode: 1095, largeOperand: false },
    // 831 obf: bootstrap.re._sjv
    _playerdemo: { opcode: 364, largeOperand: false },
    // 831 obf: bootstrap.re._sjw
    _applet_hasfocus: { opcode: 1052, largeOperand: false },
    // 831 obf: bootstrap.re._sjx
    _frombilling: { opcode: 1142, largeOperand: false },
    // 831 obf: bootstrap.re._sjy
    _get_mousex: { opcode: 925, largeOperand: false },
    // 831 obf: bootstrap.re._sjz
    _get_mousey: { opcode: 1177, largeOperand: false },
    // 831 obf: bootstrap.re._skb
    _get_active_minimenu_entry: { opcode: 369, largeOperand: false },
    // 831 obf: bootstrap.re._skc
    _get_second_minimenu_entry: { opcode: 692, largeOperand: false },
    // 831 obf: bootstrap.re._skd
    _get_minimenu_length: { opcode: 626, largeOperand: false },
    // 831 obf: bootstrap.re._skf
    _npc_find_active_minimenu_entry: { opcode: 881, largeOperand: false },
    // 831 obf: bootstrap.re._skh
    _player_find_active_minimenu_entry: { opcode: 985, largeOperand: false },
    // 831 obf: bootstrap.re._skj
    _get_currentcursor: { opcode: 16, largeOperand: false },
    // 831 obf: bootstrap.re._skk
    _get_selfyangle: { opcode: 940, largeOperand: false },
    // 831 obf: bootstrap.re._skm
    _map_isowner: { opcode: 207, largeOperand: false },
    // 831 obf: bootstrap.re._sko
    _get_mousebuttons: { opcode: 1169, largeOperand: false },
    // 831 obf: bootstrap.re._skp
    _self_player_uid: { opcode: 1198, largeOperand: false },
    // 831 obf: bootstrap.re._skr
    _get_minimenu_target: { opcode: 3, largeOperand: false },
    // 831 obf: bootstrap.re._skt
    _enum_string: { opcode: 452, largeOperand: false },
    // 831 obf: bootstrap.re._sku
    _enum: { opcode: 849, largeOperand: false },
    // 831 obf: bootstrap.re._skw
    _enum_hasoutput: { opcode: 1037, largeOperand: false },
    // 831 obf: bootstrap.re._sky
    _enum_hasoutput_string: { opcode: 1123, largeOperand: false },
    // 831 obf: bootstrap.re._skz
    _enum_getoutputcount: { opcode: 1124, largeOperand: false },
    // 831 obf: bootstrap.re._slb
    _enum_getreversecount: { opcode: 1040, largeOperand: false },
    // 831 obf: bootstrap.re._sld
    _enum_getreversecount_string: { opcode: 573, largeOperand: false },
    // 831 obf: bootstrap.re._slf
    _enum_getreverseindex: { opcode: 534, largeOperand: false },
    // 831 obf: bootstrap.re._slh
    _enum_getreverseindex_string: { opcode: 1064, largeOperand: false },
    // 831 obf: bootstrap.re._sli
    _friend_count: { opcode: 878, largeOperand: false },
    // 831 obf: bootstrap.re._slj
    _friend_getname: { opcode: 418, largeOperand: false },
    // 831 obf: bootstrap.re._sll
    _friend_getworld: { opcode: 30, largeOperand: false },
    // 831 obf: bootstrap.re._sln
    _friend_getrank: { opcode: 284, largeOperand: false },
    // 831 obf: bootstrap.re._slo
    _friend_getnotes: { opcode: 663, largeOperand: false },
    // 831 obf: bootstrap.re._slq
    _friend_getworldflags: { opcode: 1125, largeOperand: false },
    // 831 obf: bootstrap.re._slr
    _friend_test: { opcode: 474, largeOperand: false },
    // 831 obf: bootstrap.re._slt
    _friend_getworldname: { opcode: 906, largeOperand: false },
    // 831 obf: bootstrap.re._slv
    _clan_getchatdisplayname: { opcode: 224, largeOperand: false },
    // 831 obf: bootstrap.re._slx
    _clan_getchatcount: { opcode: 1071, largeOperand: false },
    // 831 obf: bootstrap.re._slz
    _clan_getchatusername: { opcode: 138, largeOperand: false },
    // 831 obf: bootstrap.re._smb
    _clan_getchatuserworld: { opcode: 904, largeOperand: false },
    // 831 obf: bootstrap.re._smd
    _clan_getchatuserrank: { opcode: 286, largeOperand: false },
    // 831 obf: bootstrap.re._sme
    _clan_getchatminkick: { opcode: 162, largeOperand: false },
    // 831 obf: bootstrap.re._smg
    _clan_getchatrank: { opcode: 13, largeOperand: false },
    // 831 obf: bootstrap.re._smh
    _ignore_count: { opcode: 428, largeOperand: false },
    // 831 obf: bootstrap.re._smi
    _ignore_getname: { opcode: 598, largeOperand: false },
    // 831 obf: bootstrap.re._smk
    _ignore_getnotes: { opcode: 225, largeOperand: false },
    // 831 obf: bootstrap.re._smm
    _ignore_test: { opcode: 648, largeOperand: false },
    // 831 obf: bootstrap.re._smo
    _clan_isself: { opcode: 631, largeOperand: false },
    // 831 obf: bootstrap.re._smq
    _clan_getchatownername: { opcode: 986, largeOperand: false },
    // 831 obf: bootstrap.re._smr
    _clan_getchatuserworldname: { opcode: 793, largeOperand: false },
    // 831 obf: bootstrap.re._smt
    _friend_platform: { opcode: 834, largeOperand: false },
    // 831 obf: bootstrap.re._smv
    _friend_getslotfromname: { opcode: 1184, largeOperand: false },
    // 831 obf: bootstrap.re._smx
    _ignore_getslotfromname: { opcode: 1160, largeOperand: false },
    // 831 obf: bootstrap.re._smy
    _playercountry: { opcode: 59, largeOperand: false },
    // 831 obf: bootstrap.re._smz
    _ignore_is_temp: { opcode: 1158, largeOperand: false },
    // 831 obf: bootstrap.re._snb
    _clan_getchatusername_unfiltered: { opcode: 619, largeOperand: false },
    // 831 obf: bootstrap.re._snc
    _ignore_getname_unfiltered: { opcode: 707, largeOperand: false },
    // 831 obf: bootstrap.re._snd
    _friend_is_referrer: { opcode: 1087, largeOperand: false },
    // 831 obf: bootstrap.re._snf
    _friend_is_referred: { opcode: 1098, largeOperand: false },
    // 831 obf: bootstrap.re._snh
    _activeclansettings_find_listened: { opcode: 812, largeOperand: false },
    // 831 obf: bootstrap.re._snj
    _activeclansettings_find_affined: { opcode: 972, largeOperand: false },
    // 831 obf: bootstrap.re._snk
    _activeclansettings_getclanname: { opcode: 313, largeOperand: false },
    // 831 obf: bootstrap.re._snm
    _activeclansettings_getallowunaffined: { opcode: 268, largeOperand: false },
    // 831 obf: bootstrap.re._snn
    _activeclansettings_getranktalk: { opcode: 1065, largeOperand: false },
    // 831 obf: bootstrap.re._sno
    _activeclansettings_getrankkick: { opcode: 423, largeOperand: false },
    // 831 obf: bootstrap.re._snq
    _activeclansettings_getranklootshare: { opcode: 1013, largeOperand: false },
    // 831 obf: bootstrap.re._sns
    _activeclansettings_getcoinshare: { opcode: 153, largeOperand: false },
    // 831 obf: bootstrap.re._snu
    _activeclansettings_getaffinedcount: { opcode: 1105, largeOperand: false },
    // 831 obf: bootstrap.re._snw
    _activeclansettings_getaffineddisplayname: { opcode: 785, largeOperand: false },
    // 831 obf: bootstrap.re._sny
    _activeclansettings_getaffinedrank: { opcode: 951, largeOperand: false },
    // 831 obf: bootstrap.re._snz
    _activeclansettings_getaffinedmuted: { opcode: 612, largeOperand: false },
    // 831 obf: bootstrap.re._soa
    _activeclansettings_getbannedcount: { opcode: 816, largeOperand: false },
    // 831 obf: bootstrap.re._soc
    _activeclansettings_getbanneddisplayname: { opcode: 944, largeOperand: false },
    // 831 obf: bootstrap.re._soe
    _activeclansettings_getaffinedextrainfo: { opcode: 71, largeOperand: false },
    // 831 obf: bootstrap.re._sog
    _activeclansettings_getcurrentowner_slot: { opcode: 936, largeOperand: false },
    // 831 obf: bootstrap.re._soh
    _activeclansettings_getreplacementowner_slot: { opcode: 237, largeOperand: false },
    // 831 obf: bootstrap.re._soj
    _activeclansettings_getaffinedslot: { opcode: 765, largeOperand: false },
    // 831 obf: bootstrap.re._sol
    _activeclansettings_getsortedaffinedslot: { opcode: 815, largeOperand: false },
    // 831 obf: bootstrap.re._som
    _activeclansettings_getaffinedjoinruneday: { opcode: 1161, largeOperand: false },
    // 831 obf: bootstrap.re._soo
    _activeclanchannel_find_listened: { opcode: 515, largeOperand: false },
    // 831 obf: bootstrap.re._sop
    _activeclanchannel_find_affined: { opcode: 107, largeOperand: false },
    // 831 obf: bootstrap.re._soq
    _activeclanchannel_getclanname: { opcode: 200, largeOperand: false },
    // 831 obf: bootstrap.re._sos
    _activeclanchannel_getrankkick: { opcode: 203, largeOperand: false },
    // 831 obf: bootstrap.re._sot
    _activeclanchannel_getranktalk: { opcode: 907, largeOperand: false },
    // 831 obf: bootstrap.re._sou
    _activeclanchannel_getusercount: { opcode: 1131, largeOperand: false },
    // 831 obf: bootstrap.re._sow
    _activeclanchannel_getuserdisplayname: { opcode: 202, largeOperand: false },
    // 831 obf: bootstrap.re._sox
    _activeclanchannel_getuserrank: { opcode: 326, largeOperand: false },
    // 831 obf: bootstrap.re._soz
    _activeclanchannel_getuserworld: { opcode: 40, largeOperand: false },
    // 831 obf: bootstrap.re._spa
    _activeclanchannel_getuserslot: { opcode: 220, largeOperand: false },
    // 831 obf: bootstrap.re._spb
    _activeclanchannel_getsorteduserslot: { opcode: 756, largeOperand: false },
    // 831 obf: bootstrap.re._spd
    _clanprofile_find: { opcode: 962, largeOperand: false },
    // 831 obf: bootstrap.re._spe
    field_602: { opcode: 738, largeOperand: false },
    // 831 obf: bootstrap.re._spf
    field_603: { opcode: 835, largeOperand: false },
    // 831 obf: bootstrap.re._sph
    field_604: { opcode: 308, largeOperand: false },
    // 831 obf: bootstrap.re._spj
    field_605: { opcode: 655, largeOperand: false },
    // 831 obf: bootstrap.re._spl
    field_606: { opcode: 804, largeOperand: false },
    // 831 obf: bootstrap.re._spn
    field_607: { opcode: 786, largeOperand: false },
    // 831 obf: bootstrap.re._spo
    field_608: { opcode: 7, largeOperand: false },
    // 831 obf: bootstrap.re._spp
    field_609: { opcode: 28, largeOperand: false },
    // 831 obf: bootstrap.re._sps
    field_610: { opcode: 206, largeOperand: false },
    // 831 obf: bootstrap.re._spt
    field_611: { opcode: 568, largeOperand: false },
    // 831 obf: bootstrap.re._spu
    _add: { opcode: 478, largeOperand: false },
    // 831 obf: bootstrap.re._spw
    _sub: { opcode: 166, largeOperand: false },
    // 831 obf: bootstrap.re._spy
    _multiply: { opcode: 14, largeOperand: false },
    // 831 obf: bootstrap.re._spz
    _divide: { opcode: 928, largeOperand: false },
    // 831 obf: bootstrap.re._sqa
    _random: { opcode: 571, largeOperand: false },
    // 831 obf: bootstrap.re._sqc
    _randominc: { opcode: 579, largeOperand: false },
    // 831 obf: bootstrap.re._sqe
    _interpolate: { opcode: 226, largeOperand: false },
    // 831 obf: bootstrap.re._sqf
    _addpercent: { opcode: 592, largeOperand: false },
    // 831 obf: bootstrap.re._sqh
    _setbit: { opcode: 690, largeOperand: false },
    // 831 obf: bootstrap.re._sqj
    _clearbit: { opcode: 1082, largeOperand: false },
    // 831 obf: bootstrap.re._sqk
    _testbit: { opcode: 216, largeOperand: false },
    // 831 obf: bootstrap.re._sqm
    _modulo: { opcode: 498, largeOperand: false },
    // 831 obf: bootstrap.re._sqo
    _pow: { opcode: 1133, largeOperand: false },
    // 831 obf: bootstrap.re._sqp
    _invpow: { opcode: 618, largeOperand: false },
    // 831 obf: bootstrap.re._sqq
    _and: { opcode: 83, largeOperand: false },
    // 831 obf: bootstrap.re._sqr
    _or: { opcode: 135, largeOperand: false },
    // 831 obf: bootstrap.re._sqt
    _min: { opcode: 758, largeOperand: false },
    // 831 obf: bootstrap.re._sqv
    _max: { opcode: 1103, largeOperand: false },
    // 831 obf: bootstrap.re._sqw
    _scale: { opcode: 779, largeOperand: false },
    // 831 obf: bootstrap.re._sqy
    _random_sound_pitch: { opcode: 1150, largeOperand: false },
    // 831 obf: bootstrap.re._sra
    _hsvtorgb: { opcode: 868, largeOperand: false },
    // 831 obf: bootstrap.re._srb
    _not: { opcode: 1186, largeOperand: false },
    // 831 obf: bootstrap.re._srd
    _append_num: { opcode: 760, largeOperand: false },
    // 831 obf: bootstrap.re._sre
    _append: { opcode: 332, largeOperand: false },
    // 831 obf: bootstrap.re._srg
    _append_signnum: { opcode: 27, largeOperand: false },
    // 831 obf: bootstrap.re._srh
    _get_col_tag: { opcode: 1104, largeOperand: false },
    // 831 obf: bootstrap.re._sri
    _lowercase: { opcode: 1061, largeOperand: false },
    // 831 obf: bootstrap.re._srj
    _fromdate: { opcode: 773, largeOperand: false },
    // 831 obf: bootstrap.re._srl
    _text_gender: { opcode: 433, largeOperand: false },
    // 831 obf: bootstrap.re._srm
    _tostring: { opcode: 1002, largeOperand: false },
    // 831 obf: bootstrap.re._sro
    _compare: { opcode: 193, largeOperand: false },
    // 831 obf: bootstrap.re._srq
    _paraheight: { opcode: 445, largeOperand: false },
    // 831 obf: bootstrap.re._srr
    _parawidth: { opcode: 320, largeOperand: false },
    // 831 obf: bootstrap.re._srs
    _paraline: { opcode: 899, largeOperand: false },
    // 831 obf: bootstrap.re._srt
    _text_switch: { opcode: 981, largeOperand: false },
    // 831 obf: bootstrap.re._srv
    _escape: { opcode: 665, largeOperand: false },
    // 831 obf: bootstrap.re._srx
    _append_char: { opcode: 253, largeOperand: false },
    // 831 obf: bootstrap.re._sry
    _char_isprintable: { opcode: 788, largeOperand: false },
    // 831 obf: bootstrap.re._ssa
    _char_isalphanumeric: { opcode: 451, largeOperand: false },
    // 831 obf: bootstrap.re._ssb
    _char_isalpha: { opcode: 171, largeOperand: false },
    // 831 obf: bootstrap.re._ssd
    _char_isnumeric: { opcode: 577, largeOperand: false },
    // 831 obf: bootstrap.re._sse
    _string_length: { opcode: 302, largeOperand: false },
    // 831 obf: bootstrap.re._ssg
    _substring: { opcode: 601, largeOperand: false },
    // 831 obf: bootstrap.re._ssh
    _removetags: { opcode: 693, largeOperand: false },
    // 831 obf: bootstrap.re._ssj
    _string_indexof_char: { opcode: 314, largeOperand: false },
    // 831 obf: bootstrap.re._ssk
    _string_indexof_string: { opcode: 790, largeOperand: false },
    // 831 obf: bootstrap.re._ssm
    _char_tolowercase: { opcode: 580, largeOperand: false },
    // 831 obf: bootstrap.re._ssn
    _char_touppercase: { opcode: 381, largeOperand: false },
    // 831 obf: bootstrap.re._sso
    _tostring_localised: { opcode: 431, largeOperand: false },
    // 831 obf: bootstrap.re._ssp
    _stringwidth: { opcode: 25, largeOperand: false },
    // 831 obf: bootstrap.re._ssq
    _string_distance: { opcode: 1088, largeOperand: false },
    // 831 obf: bootstrap.re._sss
    _format_datetime_from_minutes: { opcode: 997, largeOperand: false },
    // 831 obf: bootstrap.re._sst
    _clanforumqfc_tostring: { opcode: 518, largeOperand: false },
    // 831 obf: bootstrap.re._ssu
    _oc_name: { opcode: 106, largeOperand: false },
    // 831 obf: bootstrap.re._ssv
    _oc_op: { opcode: 697, largeOperand: false },
    // 831 obf: bootstrap.re._ssw
    _oc_iop: { opcode: 307, largeOperand: false },
    // 831 obf: bootstrap.re._ssy
    _oc_cost: { opcode: 1006, largeOperand: false },
    // 831 obf: bootstrap.re._sta
    _oc_stackable: { opcode: 628, largeOperand: false },
    // 831 obf: bootstrap.re._stb
    _oc_category: { opcode: 112, largeOperand: false },
    // 831 obf: bootstrap.re._std
    _oc_hasvarobj: { opcode: 643, largeOperand: false },
    // 831 obf: bootstrap.re._ste
    _oc_cert: { opcode: 1053, largeOperand: false },
    // 831 obf: bootstrap.re._stg
    _oc_uncert: { opcode: 336, largeOperand: false },
    // 831 obf: bootstrap.re._sth
    _oc_shard: { opcode: 344, largeOperand: false },
    // 831 obf: bootstrap.re._sti
    _oc_unshard: { opcode: 6, largeOperand: false },
    // 831 obf: bootstrap.re._stk
    _oc_shardcount: { opcode: 865, largeOperand: false },
    // 831 obf: bootstrap.re._stl
    _oc_wearpos: { opcode: 921, largeOperand: false },
    // 831 obf: bootstrap.re._stn
    _oc_wearpos2: { opcode: 1109, largeOperand: false },
    // 831 obf: bootstrap.re._stp
    _oc_wearpos3: { opcode: 642, largeOperand: false },
    // 831 obf: bootstrap.re._sts
    _oc_members: { opcode: 201, largeOperand: false },
    // 831 obf: bootstrap.re._stu
    _oc_param: { opcode: 857, largeOperand: false },
    // 831 obf: bootstrap.re._stv
    _oc_icursor: { opcode: 647, largeOperand: false },
    // 831 obf: bootstrap.re._stx
    _oc_multistacksize: { opcode: 505, largeOperand: false },
    // 831 obf: bootstrap.re._stz
    _oc_find: { opcode: 673, largeOperand: false },
    // 831 obf: bootstrap.re._sua
    _oc_findnext: { opcode: 684, largeOperand: false },
    // 831 obf: bootstrap.re._suc
    _oc_minimenu_colour_overridden: { opcode: 1113, largeOperand: false },
    // 831 obf: bootstrap.re._sud
    _oc_minimenu_colour: { opcode: 441, largeOperand: false },
    // 831 obf: bootstrap.re._sue
    _nc_param: { opcode: 1118, largeOperand: false },
    // 831 obf: bootstrap.re._sug
    _lc_param: { opcode: 79, largeOperand: false },
    // 831 obf: bootstrap.re._sui
    _struct_param: { opcode: 721, largeOperand: false },
    // 831 obf: bootstrap.re._suk
    _seq_param: { opcode: 811, largeOperand: false },
    // 831 obf: bootstrap.re._suo
    _seqlength: { opcode: 1017, largeOperand: false },
    // 831 obf: bootstrap.re._sup
    _bas_getanim_ready: { opcode: 94, largeOperand: false },
    // 831 obf: bootstrap.re._sur
    _chat_getfilter_public: { opcode: 148, largeOperand: false },
    // 831 obf: bootstrap.re._sus
    field_612: { opcode: 486, largeOperand: false },
    // 831 obf: bootstrap.re._suu
    field_613: { opcode: 1068, largeOperand: false },
    // 831 obf: bootstrap.re._suw
    _chat_getfilter_private: { opcode: 1062, largeOperand: false },
    // 831 obf: bootstrap.re._suy
    _chat_playername: { opcode: 1122, largeOperand: false },
    // 831 obf: bootstrap.re._suz
    _chat_getfilter_trade: { opcode: 695, largeOperand: false },
    // 831 obf: bootstrap.re._svb
    _chat_gethistorylength: { opcode: 1126, largeOperand: false },
    // 831 obf: bootstrap.re._svd
    _chat_getnextuid: { opcode: 257, largeOperand: false },
    // 831 obf: bootstrap.re._svf
    _chat_getprevuid: { opcode: 55, largeOperand: false },
    // 831 obf: bootstrap.re._svh
    _chat_playername_unfiltered: { opcode: 438, largeOperand: false },
    // 831 obf: bootstrap.re._svi
    _chatcat_getdesc: { opcode: 239, largeOperand: false },
    // 831 obf: bootstrap.re._svk
    _chatcat_getsubcatcount: { opcode: 792, largeOperand: false },
    // 831 obf: bootstrap.re._svl
    _chatcat_getsubcat: { opcode: 767, largeOperand: false },
    // 831 obf: bootstrap.re._svm
    _chatcat_getphrasecount: { opcode: 304, largeOperand: false },
    // 831 obf: bootstrap.re._svn
    _chatcat_getphrase: { opcode: 183, largeOperand: false },
    // 831 obf: bootstrap.re._svp
    _chatphrase_gettext: { opcode: 927, largeOperand: false },
    // 831 obf: bootstrap.re._svr
    _chatphrase_getautoresponsecount: { opcode: 1029, largeOperand: false },
    // 831 obf: bootstrap.re._svs
    _chatphrase_getautoresponse: { opcode: 1007, largeOperand: false },
    // 831 obf: bootstrap.re._svt
    _chatcat_getsubcatshortcut: { opcode: 524, largeOperand: false },
    // 831 obf: bootstrap.re._svu
    _chatcat_getphraseshortcut: { opcode: 415, largeOperand: false },
    // 831 obf: bootstrap.re._svw
    _chatcat_findsubcatbyshortcut: { opcode: 1154, largeOperand: false },
    // 831 obf: bootstrap.re._svy
    _chatcat_findphrasebyshortcut: { opcode: 687, largeOperand: false },
    // 831 obf: bootstrap.re._swa
    _chatphrase_getdynamiccommandcount: { opcode: 1054, largeOperand: false },
    // 831 obf: bootstrap.re._swc
    _chatphrase_getdynamiccommand: { opcode: 179, largeOperand: false },
    // 831 obf: bootstrap.re._swe
    _chatphrase_getdynamiccommandparam_enum: { opcode: 659, largeOperand: false },
    // 831 obf: bootstrap.re._swg
    _chatphrase_find: { opcode: 945, largeOperand: false },
    // 831 obf: bootstrap.re._swi
    _chatphrase_findnext: { opcode: 177, largeOperand: false },
    // 831 obf: bootstrap.re._swj
    _keyheld_alt: { opcode: 540, largeOperand: false },
    // 831 obf: bootstrap.re._swk
    _keyheld_ctrl: { opcode: 93, largeOperand: false },
    // 831 obf: bootstrap.re._swl
    _keyheld_shift: { opcode: 903, largeOperand: false },
    // 831 obf: bootstrap.re._swn
    _worldmap_3dview_active: { opcode: 622, largeOperand: false },
    // 831 obf: bootstrap.re._swo
    _worldmap_3dview_getcoordfine: { opcode: 632, largeOperand: false },
    // 831 obf: bootstrap.re._swq
    _worldmap_3dview_getloddistance: { opcode: 800, largeOperand: false },
    // 831 obf: bootstrap.re._sws
    _worldmap_getcategorypriority: { opcode: 244, largeOperand: false },
    // 831 obf: bootstrap.re._swu
    _worldmap_3dview_gettextfont: { opcode: 1028, largeOperand: false },
    // 831 obf: bootstrap.re._sww
    _worldmap_3dview_getscreenposition: { opcode: 510, largeOperand: false },
    // 831 obf: bootstrap.re._swy
    _worldmap_getdisabletextsize: { opcode: 996, largeOperand: false },
    // 831 obf: bootstrap.re._swz
    _worldmap_getdisabletype: { opcode: 131, largeOperand: false },
    // 831 obf: bootstrap.re._sxb
    _worldmap_getzoom: { opcode: 1216, largeOperand: false },
    // 831 obf: bootstrap.re._sxd
    _worldmap_getmap: { opcode: 120, largeOperand: false },
    // 831 obf: bootstrap.re._sxf
    _worldmap_getmapname: { opcode: 1151, largeOperand: false },
    // 831 obf: bootstrap.re._sxg
    _worldmap_getsize: { opcode: 934, largeOperand: false },
    // 831 obf: bootstrap.re._sxh
    _worldmap_getdisplayposition: { opcode: 356, largeOperand: false },
    // 831 obf: bootstrap.re._sxj
    _worldmap_getconfigorigin: { opcode: 848, largeOperand: false },
    // 831 obf: bootstrap.re._sxl
    _worldmap_getconfigsize: { opcode: 348, largeOperand: false },
    // 831 obf: bootstrap.re._sxm
    _worldmap_getconfigbounds: { opcode: 252, largeOperand: false },
    // 831 obf: bootstrap.re._sxn
    _worldmap_listelement_start: { opcode: 699, largeOperand: false },
    // 831 obf: bootstrap.re._sxo
    _worldmap_listelement_next: { opcode: 459, largeOperand: false },
    // 831 obf: bootstrap.re._sxp
    _worldmap_coordinmap: { opcode: 1083, largeOperand: false },
    // 831 obf: bootstrap.re._sxr
    _worldmap_getconfigzoom: { opcode: 808, largeOperand: false },
    // 831 obf: bootstrap.re._sxt
    _worldmap_isloaded: { opcode: 501, largeOperand: false },
    // 831 obf: bootstrap.re._sxu
    _worldmap_getsourceposition: { opcode: 262, largeOperand: false },
    // 831 obf: bootstrap.re._sxv
    _worldmap_getdisplaycoord: { opcode: 528, largeOperand: false },
    // 831 obf: bootstrap.re._sxw
    _worldmap_getsourcecoord: { opcode: 1079, largeOperand: false },
    // 831 obf: bootstrap.re._sxx
    _worldmap_getdisableelements: { opcode: 998, largeOperand: false },
    // 831 obf: bootstrap.re._sxz
    _worldmap_getdisableelementcategory: { opcode: 42, largeOperand: false },
    // 831 obf: bootstrap.re._sya
    _worldmap_getdisableelement: { opcode: 23, largeOperand: false },
    // 831 obf: bootstrap.re._syc
    _worldmap_getcurrentmap: { opcode: 561, largeOperand: false },
    // 831 obf: bootstrap.re._sye
    _worldmap_findnearestelement: { opcode: 778, largeOperand: false },
    // 831 obf: bootstrap.re._syg
    _fullscreen_enter: { opcode: 457, largeOperand: false },
    // 831 obf: bootstrap.re._syi
    _fullscreen_modecount: { opcode: 636, largeOperand: false },
    // 831 obf: bootstrap.re._syk
    _fullscreen_getmode: { opcode: 841, largeOperand: false },
    // 831 obf: bootstrap.re._syl
    _fullscreen_lastmode: { opcode: 964, largeOperand: false },
    // 831 obf: bootstrap.re._syn
    _getwindowmode: { opcode: 729, largeOperand: false },
    // 831 obf: bootstrap.re._syp
    _getdefaultwindowmode: { opcode: 982, largeOperand: false },
    // 831 obf: bootstrap.re._syq
    _spline_length: { opcode: 363, largeOperand: false },
    // 831 obf: bootstrap.re._syr
    field_614: { opcode: 492, largeOperand: false },
    // 831 obf: bootstrap.re._sys
    _minimenuopen: { opcode: 845, largeOperand: false },
    // 831 obf: bootstrap.re._syu
    _getclipboard: { opcode: 111, largeOperand: false },
    // 831 obf: bootstrap.re._syv
    field_615: { opcode: 753, largeOperand: false },
    // 831 obf: bootstrap.re._syw
    field_616: { opcode: 205, largeOperand: false },
    // 831 obf: bootstrap.re._syx
    field_617: { opcode: 211, largeOperand: false },
    // 831 obf: bootstrap.re._syz
    _is_gamescreen_state: { opcode: 81, largeOperand: false },
    // 831 obf: bootstrap.re._sza
    field_618: { opcode: 882, largeOperand: false },
    // 831 obf: bootstrap.re._szb
    field_619: { opcode: 759, largeOperand: false },
    // 831 obf: bootstrap.re._szd
    field_620: { opcode: 715, largeOperand: false },
    // 831 obf: bootstrap.re._szf
    _cam_getangle_xa: { opcode: 1101, largeOperand: false },
    // 831 obf: bootstrap.re._szg
    _cam_getangle_ya: { opcode: 689, largeOperand: false },
    // 831 obf: bootstrap.re._szh
    _cam_getfollowheight: { opcode: 393, largeOperand: false },
    // 831 obf: bootstrap.re._szi
    _cam2_getcontrolmode: { opcode: 520, largeOperand: false },
    // 831 obf: bootstrap.re._szj
    _cam2_getlookatmode: { opcode: 566, largeOperand: false },
    // 831 obf: bootstrap.re._szk
    _cam2_getpositionmode: { opcode: 108, largeOperand: false },
    // 831 obf: bootstrap.re._szl
    _cam2_getpositionentity_angleoffsets: { opcode: 121, largeOperand: false },
    // 831 obf: bootstrap.re._szm
    field_621: { opcode: 398, largeOperand: false },
    // 831 obf: bootstrap.re._szn
    _cam2_getpositionentity_lookatangleoffsets: { opcode: 1141, largeOperand: false },
    // 831 obf: bootstrap.re._szo
    _cam2_getpositionentity_lookatangle: { opcode: 450, largeOperand: false },
    // 831 obf: bootstrap.re._szq
    _cam2_getpositionentity_lookatdistance: { opcode: 710, largeOperand: false },
    // 831 obf: bootstrap.re._szr
    _cam2_addeffect_ztilt: { opcode: 1089, largeOperand: false },
    // 831 obf: bootstrap.re._szs
    _cam2_isenabled: { opcode: 218, largeOperand: false },
    // 831 obf: bootstrap.re._szt
    _cam2_legacycam_ready: { opcode: 599, largeOperand: false },
    // 831 obf: bootstrap.re._szu
    _cam_modeisfollowplayer: { opcode: 91, largeOperand: false },
    // 831 obf: bootstrap.re._szv
    _login_reply: { opcode: 745, largeOperand: false },
    // 831 obf: bootstrap.re._szx
    _login_hoptime: { opcode: 341, largeOperand: false },
    // 831 obf: bootstrap.re._szz
    _login_ban_duration: { opcode: 337, largeOperand: false },
    // 831 obf: bootstrap.re._taa
    _create_reply: { opcode: 277, largeOperand: false },
    // 831 obf: bootstrap.re._tad
    _create_email_validate_reply: { opcode: 683, largeOperand: false },
    // 831 obf: bootstrap.re._tae
    _create_name_validate_reply: { opcode: 828, largeOperand: false },
    // 831 obf: bootstrap.re._taf
    _create_suggest_name_reply: { opcode: 1110, largeOperand: false },
    // 831 obf: bootstrap.re._tah
    _create_connect_reply: { opcode: 255, largeOperand: false },
    // 831 obf: bootstrap.re._tai
    _login_disallowresult: { opcode: 859, largeOperand: false },
    // 831 obf: bootstrap.re._taj
    _lobby_entergamereply: { opcode: 280, largeOperand: false },
    // 831 obf: bootstrap.re._tak
    _lobby_enterlobbyreply: { opcode: 1191, largeOperand: false },
    // 831 obf: bootstrap.re._tam
    field_622: { opcode: 1091, largeOperand: false },
    // 831 obf: bootstrap.re._tap
    field_623: { opcode: 76, largeOperand: false },
    // 831 obf: bootstrap.re._taq
    _create_under13: { opcode: 973, largeOperand: false },
    // 831 obf: bootstrap.re._tas
    _login_last_transfer_reply: { opcode: 229, largeOperand: false },
    // 831 obf: bootstrap.re._tau
    _login_inprogress: { opcode: 521, largeOperand: false },
    // 831 obf: bootstrap.re._taw
    _login_queue_position: { opcode: 556, largeOperand: false },
    // 831 obf: bootstrap.re._tax
    _login_disallowtrigger: { opcode: 1020, largeOperand: false },
    // 831 obf: bootstrap.re._taz
    _create_get_email: { opcode: 263, largeOperand: false },
    // 831 obf: bootstrap.re._tba
    _login_accountappeal: { opcode: 583, largeOperand: false },
    // 831 obf: bootstrap.re._tbc
    _detailget_brightness: { opcode: 1084, largeOperand: false },
    // 831 obf: bootstrap.re._tbe
    field_624: { opcode: 644, largeOperand: false },
    // 831 obf: bootstrap.re._tbf
    _detailget_grounddecor_on: { opcode: 872, largeOperand: false },
    // 831 obf: bootstrap.re._tbh
    _detailget_idleanims_many: { opcode: 791, largeOperand: false },
    // 831 obf: bootstrap.re._tbj
    _detailget_flickering_on: { opcode: 507, largeOperand: false },
    // 831 obf: bootstrap.re._tbk
    _detailget_spotshadows_on: { opcode: 1138, largeOperand: false },
    // 831 obf: bootstrap.re._tbm
    _detailget_hardshadows: { opcode: 939, largeOperand: false },
    // 831 obf: bootstrap.re._tbo
    _detailget_shadowquality: { opcode: 454, largeOperand: false },
    // 831 obf: bootstrap.re._tbq
    _detailget_lightdetail_high: { opcode: 516, largeOperand: false },
    // 831 obf: bootstrap.re._tbs
    _detailget_waterdetail_high: { opcode: 805, largeOperand: false },
    // 831 obf: bootstrap.re._tbu
    _detailget_fog_on: { opcode: 953, largeOperand: false },
    // 831 obf: bootstrap.re._tbw
    _detailget_antialiasing: { opcode: 57, largeOperand: false },
    // 831 obf: bootstrap.re._tbx
    _detailget_antialiasing_quality: { opcode: 65, largeOperand: false },
    // 831 obf: bootstrap.re._tby
    _detailget_stereo: { opcode: 465, largeOperand: false },
    // 831 obf: bootstrap.re._tca
    _detailget_soundvol: { opcode: 184, largeOperand: false },
    // 831 obf: bootstrap.re._tcc
    _detailget_musicvol: { opcode: 306, largeOperand: false },
    // 831 obf: bootstrap.re._tce
    _detailget_bgsoundvol: { opcode: 8, largeOperand: false },
    // 831 obf: bootstrap.re._tcf
    _detailget_particles: { opcode: 557, largeOperand: false },
    // 831 obf: bootstrap.re._tch
    _detailget_antialiasing_default: { opcode: 430, largeOperand: false },
    // 831 obf: bootstrap.re._tci
    _detailget_buildarea: { opcode: 444, largeOperand: false },
    // 831 obf: bootstrap.re._tcj
    _detailget_bloom: { opcode: 541, largeOperand: false },
    // 831 obf: bootstrap.re._tck
    _detailget_customcursors: { opcode: 15, largeOperand: false },
    // 831 obf: bootstrap.re._tcm
    _detailget_idleanims: { opcode: 169, largeOperand: false },
    // 831 obf: bootstrap.re._tcn
    _detailget_groundblending: { opcode: 1178, largeOperand: false },
    // 831 obf: bootstrap.re._tco
    _detailget_toolkit: { opcode: 1119, largeOperand: false },
    // 831 obf: bootstrap.re._tcp
    _detailget_toolkit_default: { opcode: 1018, largeOperand: false },
    // 831 obf: bootstrap.re._tcq
    _detailget_cpuusage: { opcode: 265, largeOperand: false },
    // 831 obf: bootstrap.re._tcs
    _detailget_texturing: { opcode: 761, largeOperand: false },
    // 831 obf: bootstrap.re._tcu
    _detailget_performance_metric: { opcode: 1086, largeOperand: false },
    // 831 obf: bootstrap.re._tcw
    _detailget_maxscreensize: { opcode: 281, largeOperand: false },
    // 831 obf: bootstrap.re._tcy
    _detailget_speechvol: { opcode: 852, largeOperand: false },
    // 831 obf: bootstrap.re._tda
    _detailget_loginvol: { opcode: 723, largeOperand: false },
    // 831 obf: bootstrap.re._tdb
    _detailget_safemode: { opcode: 754, largeOperand: false },
    // 831 obf: bootstrap.re._tdc
    _detailget_loadingscreentype: { opcode: 53, largeOperand: false },
    // 831 obf: bootstrap.re._tde
    _detailget_orthographic: { opcode: 700, largeOperand: false },
    // 831 obf: bootstrap.re._tdf
    _detailget_canchoosesafemode: { opcode: 37, largeOperand: false },
    // 831 obf: bootstrap.re._tdh
    _detailget_chosesafemode: { opcode: 10, largeOperand: false },
    // 831 obf: bootstrap.re._tdi
    _detailget_skydetail: { opcode: 862, largeOperand: false },
    // 831 obf: bootstrap.re._tdj
    _detailget_drawdistance: { opcode: 278, largeOperand: false },
    // 831 obf: bootstrap.re._tdl
    _detailget_maxdiskcachesize: { opcode: 661, largeOperand: false },
    // 831 obf: bootstrap.re._tdn
    _detailget_mindiskcachesize: { opcode: 617, largeOperand: false },
    // 831 obf: bootstrap.re._tdo
    _detailget_recommendeddiskcachesize: { opcode: 575, largeOperand: false },
    // 831 obf: bootstrap.re._tdp
    _detailget_diskcachesize: { opcode: 1116, largeOperand: false },
    // 831 obf: bootstrap.re._tdq
    _detailget_animdetail: { opcode: 1044, largeOperand: false },
    // 831 obf: bootstrap.re._tdr
    _viewport_geteffectivesize: { opcode: 1081, largeOperand: false },
    // 831 obf: bootstrap.re._tds
    _viewport_getzoom: { opcode: 544, largeOperand: false },
    // 831 obf: bootstrap.re._tdu
    _viewport_getfov: { opcode: 400, largeOperand: false },
    // 831 obf: bootstrap.re._tdv
    _date_minutes: { opcode: 870, largeOperand: false },
    // 831 obf: bootstrap.re._tdw
    _date_runeday: { opcode: 49, largeOperand: false },
    // 831 obf: bootstrap.re._tdy
    _date_runeday_fromdate: { opcode: 1003, largeOperand: false },
    // 831 obf: bootstrap.re._tea
    _date_year: { opcode: 1134, largeOperand: false },
    // 831 obf: bootstrap.re._teb
    _date_isleapyear: { opcode: 652, largeOperand: false },
    // 831 obf: bootstrap.re._ted
    _date_runeday_todate: { opcode: 485, largeOperand: false },
    // 831 obf: bootstrap.re._tef
    _date_minutes_fromruneday: { opcode: 867, largeOperand: false },
    // 831 obf: bootstrap.re._teg
    field_625: { opcode: 1066, largeOperand: false },
    // 831 obf: bootstrap.re._tei
    _worldlist_start: { opcode: 372, largeOperand: false },
    // 831 obf: bootstrap.re._tek
    _worldlist_next: { opcode: 749, largeOperand: false },
    // 831 obf: bootstrap.re._tel
    field_626: { opcode: 966, largeOperand: false },
    // 831 obf: bootstrap.re._ten
    _worldlist_specific: { opcode: 413, largeOperand: false },
    // 831 obf: bootstrap.re._teo
    _worldlist_specific_thisworld: { opcode: 924, largeOperand: false },
    // 831 obf: bootstrap.re._teq
    _if_gettop: { opcode: 43, largeOperand: false },
    // 831 obf: bootstrap.re._tes
    _if_debug_getopenifcount: { opcode: 545, largeOperand: false },
    // 831 obf: bootstrap.re._tet
    _if_debug_getopenifid: { opcode: 297, largeOperand: false },
    // 831 obf: bootstrap.re._teu
    _if_debug_getname: { opcode: 227, largeOperand: false },
    // 831 obf: bootstrap.re._tev
    _if_debug_getcomcount: { opcode: 637, largeOperand: false },
    // 831 obf: bootstrap.re._tex
    _if_debug_getcomname: { opcode: 888, largeOperand: false },
    // 831 obf: bootstrap.re._tey
    _if_debug_getservertriggers: { opcode: 357, largeOperand: false },
    // 831 obf: bootstrap.re._tez
    _opcount: { opcode: 1200, largeOperand: false },
    // 831 obf: bootstrap.re._tfa
    _mec_text: { opcode: 1170, largeOperand: false },
    // 831 obf: bootstrap.re._tfc
    _mec_sprite: { opcode: 388, largeOperand: false },
    // 831 obf: bootstrap.re._tfd
    _mec_textsize: { opcode: 600, largeOperand: false },
    // 831 obf: bootstrap.re._tfe
    _mec_category: { opcode: 795, largeOperand: false },
    // 831 obf: bootstrap.re._tff
    _mec_param: { opcode: 1136, largeOperand: false },
    // 831 obf: bootstrap.re._tfg
    _userdetail_quickchat: { opcode: 716, largeOperand: false },
    // 831 obf: bootstrap.re._tfi
    _userdetail_lobby_membership: { opcode: 429, largeOperand: false },
    // 831 obf: bootstrap.re._tfk
    _userdetail_lobby_recoveryday: { opcode: 432, largeOperand: false },
    // 831 obf: bootstrap.re._tfm
    _userdetail_lobby_unreadmessages: { opcode: 125, largeOperand: false },
    // 831 obf: bootstrap.re._tfn
    _userdetail_lobby_lastloginday: { opcode: 1182, largeOperand: false },
    // 831 obf: bootstrap.re._tfo
    _userdetail_lobby_lastloginaddress: { opcode: 627, largeOperand: false },
    // 831 obf: bootstrap.re._tfp
    _userdetail_lobby_emailstatus: { opcode: 1030, largeOperand: false },
    // 831 obf: bootstrap.re._tfq
    _userdetail_lobby_ccexpiry: { opcode: 876, largeOperand: false },
    // 831 obf: bootstrap.re._tfs
    _userdetail_lobby_graceexpiry: { opcode: 236, largeOperand: false },
    // 831 obf: bootstrap.re._tfu
    _userdetail_lobby_dobrequested: { opcode: 979, largeOperand: false },
    // 831 obf: bootstrap.re._tfw
    _userdetail_dob: { opcode: 725, largeOperand: false },
    // 831 obf: bootstrap.re._tfx
    _userdetail_lobby_membersstats: { opcode: 789, largeOperand: false },
    // 831 obf: bootstrap.re._tfy
    _userdetail_lobby_playage: { opcode: 1074, largeOperand: false },
    // 831 obf: bootstrap.re._tfz
    _userdetail_lobby_jcoins_balance: { opcode: 339, largeOperand: false },
    // 831 obf: bootstrap.re._tgb
    _userdetail_lobby_loyalty_balance: { opcode: 293, largeOperand: false },
    // 831 obf: bootstrap.re._tgd
    _autosetup_dosetup: { opcode: 1149, largeOperand: false },
    // 831 obf: bootstrap.re._tge
    _autosetup_getlevel: { opcode: 980, largeOperand: false },
    // 831 obf: bootstrap.re._tgf
    _video_advert_play: { opcode: 762, largeOperand: false },
    // 831 obf: bootstrap.re._tgg
    _video_advert_has_finished: { opcode: 368, largeOperand: false },
    // 831 obf: bootstrap.re._tgh
    _detailcanmod_grounddecor: { opcode: 473, largeOperand: false },
    // 831 obf: bootstrap.re._tgj
    _detailcanmod_spotshadows: { opcode: 727, largeOperand: false },
    // 831 obf: bootstrap.re._tgl
    _detailcanmod_hardshadows: { opcode: 98, largeOperand: false },
    // 831 obf: bootstrap.re._tgn
    _detailcanmod_shadowquality: { opcode: 258, largeOperand: false },
    // 831 obf: bootstrap.re._tgo
    _detailcanmod_waterdetail: { opcode: 922, largeOperand: false },
    // 831 obf: bootstrap.re._tgq
    _detailcanmod_antialiasing: { opcode: 377, largeOperand: false },
    // 831 obf: bootstrap.re._tgr
    _detailcanmod_antialiasing_quality: { opcode: 141, largeOperand: false },
    // 831 obf: bootstrap.re._tgs
    _detailcanmod_particles: { opcode: 676, largeOperand: false },
    // 831 obf: bootstrap.re._tgt
    _detailcanmod_buildarea: { opcode: 869, largeOperand: false },
    // 831 obf: bootstrap.re._tgu
    _detailcanmod_bloom: { opcode: 680, largeOperand: false },
    // 831 obf: bootstrap.re._tgv
    _detailcanmod_groundblending: { opcode: 742, largeOperand: false },
    // 831 obf: bootstrap.re._tgx
    _detailcanmod_texturing: { opcode: 984, largeOperand: false },
    // 831 obf: bootstrap.re._tgz
    _detailcanmod_maxscreensize: { opcode: 230, largeOperand: false },
    // 831 obf: bootstrap.re._tha
    _detailcanmod_fog: { opcode: 223, largeOperand: false },
    // 831 obf: bootstrap.re._thc
    _detailcanmod_orthographic: { opcode: 458, largeOperand: false },
    // 831 obf: bootstrap.re._the
    _detailcanmod_toolkit_default: { opcode: 26, largeOperand: false },
    // 831 obf: bootstrap.re._thf
    _detailcanmod_skydetail: { opcode: 502, largeOperand: false },
    // 831 obf: bootstrap.re._thg
    _detailcanmod_animdetail: { opcode: 794, largeOperand: false },
    // 831 obf: bootstrap.re._thi
    _detailcanset_grounddecor: { opcode: 123, largeOperand: false },
    // 831 obf: bootstrap.re._thk
    _detailcanset_spotshadows: { opcode: 947, largeOperand: false },
    // 831 obf: bootstrap.re._thm
    _detailcanset_hardshadows: { opcode: 172, largeOperand: false },
    // 831 obf: bootstrap.re._thn
    _detailcanset_shadowquality: { opcode: 99, largeOperand: false },
    // 831 obf: bootstrap.re._thp
    _detailcanset_waterdetail: { opcode: 22, largeOperand: false },
    // 831 obf: bootstrap.re._thr
    _detailcanset_antialiasing: { opcode: 651, largeOperand: false },
    // 831 obf: bootstrap.re._ths
    _detailcanset_antialiasing_quality: { opcode: 950, largeOperand: false },
    // 831 obf: bootstrap.re._thu
    _detailcanset_particles: { opcode: 923, largeOperand: false },
    // 831 obf: bootstrap.re._thw
    _detailcanset_buildarea: { opcode: 366, largeOperand: false },
    // 831 obf: bootstrap.re._thx
    _detailcanset_bloom: { opcode: 586, largeOperand: false },
    // 831 obf: bootstrap.re._thy
    _detailcanset_groundblending: { opcode: 1090, largeOperand: false },
    // 831 obf: bootstrap.re._thz
    _detailcanset_texturing: { opcode: 231, largeOperand: false },
    // 831 obf: bootstrap.re._tib
    _detailcanset_maxscreensize: { opcode: 976, largeOperand: false },
    // 831 obf: bootstrap.re._tie
    _detailcanset_fog: { opcode: 662, largeOperand: false },
    // 831 obf: bootstrap.re._tig
    _detailcanset_orthographic: { opcode: 1025, largeOperand: false },
    // 831 obf: bootstrap.re._tih
    _detailcanset_toolkit_default: { opcode: 562, largeOperand: false },
    // 831 obf: bootstrap.re._tij
    _detailcanset_skydetail: { opcode: 1050, largeOperand: false },
    // 831 obf: bootstrap.re._tik
    _detailcanset_animdetail: { opcode: 271, largeOperand: false },
    // 831 obf: bootstrap.re._tim
    field_627: { opcode: 1016, largeOperand: false },
    // 831 obf: bootstrap.re._tin
    _get_entity_say: { opcode: 674, largeOperand: false },
    // 831 obf: bootstrap.re._tip
    _get_displayname_withextras: { opcode: 409, largeOperand: false },
    // 831 obf: bootstrap.re._tir
    field_628: { opcode: 186, largeOperand: false },
    // 831 obf: bootstrap.re._tis
    _get_npc_name: { opcode: 955, largeOperand: false },
    // 831 obf: bootstrap.re._tiu
    _get_npc_vislevel: { opcode: 1078, largeOperand: false },
    // 831 obf: bootstrap.re._tiv
    field_629: { opcode: 782, largeOperand: false },
    // 831 obf: bootstrap.re._tix
    _get_entity_screen_position: { opcode: 144, largeOperand: false },
    // 831 obf: bootstrap.re._tiy
    _if_get_gamescreen: { opcode: 190, largeOperand: false },
    // 831 obf: bootstrap.re._tja
    _if_set_gamescreen_enabled: { opcode: 1207, largeOperand: false },
    // 831 obf: bootstrap.re._tjb
    _get_entity_overlay_height: { opcode: 88, largeOperand: false },
    // 831 obf: bootstrap.re._tjd
    _get_npc_stat: { opcode: 958, largeOperand: false },
    // 831 obf: bootstrap.re._tjf
    _is_npc_active: { opcode: 1140, largeOperand: false },
    // 831 obf: bootstrap.re._tjh
    _is_npc_visible: { opcode: 116, largeOperand: false },
    // 831 obf: bootstrap.re._tjj
    _is_targeted_entity: { opcode: 310, largeOperand: false },
    // 831 obf: bootstrap.re._tjk
    _npc_type: { opcode: 1127, largeOperand: false },
    // 831 obf: bootstrap.re._tjl
    _get_loc_screen_position: { opcode: 161, largeOperand: false },
    // 831 obf: bootstrap.re._tjm
    _get_obj_screen_position: { opcode: 126, largeOperand: false },
    // 831 obf: bootstrap.re._tjo
    _get_loc_overlay_height: { opcode: 102, largeOperand: false },
    // 831 obf: bootstrap.re._tjp
    _get_obj_overlay_height: { opcode: 163, largeOperand: false },
    // 831 obf: bootstrap.re._tjq
    _get_loc_bounding_box: { opcode: 938, largeOperand: false },
    // 831 obf: bootstrap.re._tjr
    _get_obj_bounding_box: { opcode: 476, largeOperand: false },
    // 831 obf: bootstrap.re._tjs
    _get_entity_bounding_box: { opcode: 995, largeOperand: false },
    // 831 obf: bootstrap.re._tjt
    _quest_getname: { opcode: 668, largeOperand: false },
    // 831 obf: bootstrap.re._tju
    _quest_getsortname: { opcode: 477, largeOperand: false },
    // 831 obf: bootstrap.re._tjv
    _quest_type: { opcode: 708, largeOperand: false },
    // 831 obf: bootstrap.re._tjw
    _quest_getdifficulty: { opcode: 301, largeOperand: false },
    // 831 obf: bootstrap.re._tjy
    _quest_getmembers: { opcode: 46, largeOperand: false },
    // 831 obf: bootstrap.re._tjz
    _quest_points: { opcode: 770, largeOperand: false },
    // 831 obf: bootstrap.re._tkb
    _quest_questreq_count: { opcode: 560, largeOperand: false },
    // 831 obf: bootstrap.re._tkd
    _quest_questreq: { opcode: 1063, largeOperand: false },
    // 831 obf: bootstrap.re._tke
    _quest_questreq_met: { opcode: 63, largeOperand: false },
    // 831 obf: bootstrap.re._tkf
    _quest_pointsreq: { opcode: 1145, largeOperand: false },
    // 831 obf: bootstrap.re._tkg
    _quest_pointsreq_met: { opcode: 1033, largeOperand: false },
    // 831 obf: bootstrap.re._tki
    _quest_statreq_count: { opcode: 299, largeOperand: false },
    // 831 obf: bootstrap.re._tkj
    _quest_statreq_stat: { opcode: 1072, largeOperand: false },
    // 831 obf: bootstrap.re._tkk
    _quest_statreq_level: { opcode: 1193, largeOperand: false },
    // 831 obf: bootstrap.re._tkl
    _quest_statreq_met: { opcode: 877, largeOperand: false },
    // 831 obf: bootstrap.re._tkn
    _quest_varpreq_count: { opcode: 390, largeOperand: false },
    // 831 obf: bootstrap.re._tko
    _quest_varpreq_desc: { opcode: 558, largeOperand: false },
    // 831 obf: bootstrap.re._tkp
    _quest_varpreq_met: { opcode: 967, largeOperand: false },
    // 831 obf: bootstrap.re._tkr
    _quest_varbitreq_count: { opcode: 2, largeOperand: false },
    // 831 obf: bootstrap.re._tkt
    _quest_varbitreq_desc: { opcode: 408, largeOperand: false },
    // 831 obf: bootstrap.re._tku
    _quest_varbitreq_met: { opcode: 137, largeOperand: false },
    // 831 obf: bootstrap.re._tkw
    _quest_allreqmet: { opcode: 1014, largeOperand: false },
    // 831 obf: bootstrap.re._tky
    _quest_started: { opcode: 82, largeOperand: false },
    // 831 obf: bootstrap.re._tkz
    _quest_finished: { opcode: 1121, largeOperand: false },
    // 831 obf: bootstrap.re._tlb
    _quest_param: { opcode: 714, largeOperand: false },
    // 831 obf: bootstrap.re._tld
    _map_build_complete: { opcode: 1190, largeOperand: false },
    // 831 obf: bootstrap.re._tlf
    _sound_song_stop: { opcode: 915, largeOperand: false },
    // 831 obf: bootstrap.re._tlg
    _sound_group_start: { opcode: 726, largeOperand: false },
    // 831 obf: bootstrap.re._tlh
    _sound_group_stop: { opcode: 654, largeOperand: false },
    // 831 obf: bootstrap.re._tlj
    _sound_vorbis_volume_rate_group: { opcode: 394, largeOperand: false },
    // 831 obf: bootstrap.re._tll
    _sound_mixbuss_add: { opcode: 412, largeOperand: false },
    // 831 obf: bootstrap.re._tlm
    _sound_mixbuss_setlevel: { opcode: 110, largeOperand: false },
    // 831 obf: bootstrap.re._tln
    _sound_distancefocusfilter_setparams: { opcode: 1055, largeOperand: false },
    // 831 obf: bootstrap.re._tlo
    _preload_percent: { opcode: 425, largeOperand: false },
    // 831 obf: bootstrap.re._tlq
    field_630: { opcode: 720, largeOperand: false },
    // 831 obf: bootstrap.re._tls
    field_631: { opcode: 917, largeOperand: false },
    // 831 obf: bootstrap.re._tlu
    field_632: { opcode: 233, largeOperand: false },
    // 831 obf: bootstrap.re._tlv
    _can_run_java_client: { opcode: 658, largeOperand: false },
    // 831 obf: bootstrap.re._tlx
    _fps_stats: { opcode: 249, largeOperand: false },
    // 831 obf: bootstrap.re._tlz
    _runjavascript: { opcode: 595, largeOperand: false },
    // 831 obf: bootstrap.re._tma
    _worldmap_jumptosourcecoord_instant: { opcode: 150, largeOperand: false },
    // 831 obf: bootstrap.re._tmb
    _worldmap_jumptodisplaycoord_instant: { opcode: 197, largeOperand: false },
    // 831 obf: bootstrap.re._tmd
    _worldmap_setflashloops: { opcode: 547, largeOperand: false },
    // 831 obf: bootstrap.re._tmf
    _worldmap_setflashloops_default: { opcode: 635, largeOperand: false },
    // 831 obf: bootstrap.re._tmh
    _worldmap_setflashtics: { opcode: 316, largeOperand: false },
    // 831 obf: bootstrap.re._tmj
    _worldmap_setflashtics_default: { opcode: 771, largeOperand: false },
    // 831 obf: bootstrap.re._tmk
    _worldmap_perpetualflash: { opcode: 866, largeOperand: false },
    // 831 obf: bootstrap.re._tml
    _worldmap_stopcurrentflashes: { opcode: 570, largeOperand: false },
    // 831 obf: bootstrap.re._tmm
    _player_group_find: { opcode: 419, largeOperand: false },
    // 831 obf: bootstrap.re._tmo
    _player_group_member_count: { opcode: 931, largeOperand: false },
    // 831 obf: bootstrap.re._tmq
    _player_group_member_get_same_world_var: { opcode: 1060, largeOperand: false },
    // 831 obf: bootstrap.re._tms
    _player_group_member_get_rank: { opcode: 164, largeOperand: false },
    // 831 obf: bootstrap.re._tmt
    _player_group_member_get_team: { opcode: 380, largeOperand: false },
    // 831 obf: bootstrap.re._tmu
    _player_group_member_get_last_seen_node_id: { opcode: 84, largeOperand: false },
    // 831 obf: bootstrap.re._tmw
    _player_group_member_get_status: { opcode: 842, largeOperand: false },
    // 831 obf: bootstrap.re._tmx
    _player_group_member_is_online: { opcode: 769, largeOperand: false },
    // 831 obf: bootstrap.re._tmz
    _player_group_member_is_member: { opcode: 508, largeOperand: false },
    // 831 obf: bootstrap.re._tnb
    _player_group_member_get_displayname: { opcode: 737, largeOperand: false },
    // 831 obf: bootstrap.re._tnc
    _player_group_member_get_join_xp: { opcode: 844, largeOperand: false },
    // 831 obf: bootstrap.re._tne
    _player_group_member_is_owner: { opcode: 1073, largeOperand: false },
    // 831 obf: bootstrap.re._tng
    _player_group_banned_count: { opcode: 856, largeOperand: false },
    // 831 obf: bootstrap.re._tnh
    _player_group_banned_get_displayname: { opcode: 860, largeOperand: false },
    // 831 obf: bootstrap.re._tni
    _player_group_get_displayname: { opcode: 1034, largeOperand: false },
    // 831 obf: bootstrap.re._tnj
    _player_group_get_max_size: { opcode: 468, largeOperand: false },
    // 831 obf: bootstrap.re._tnk
    _player_group_get_create_mins_since_epoch: { opcode: 365, largeOperand: false },
    // 831 obf: bootstrap.re._tnm
    _player_group_get_create_seconds_to_now: { opcode: 1112, largeOperand: false },
    // 831 obf: bootstrap.re._tno
    _player_group_is_members_only: { opcode: 371, largeOperand: false },
    // 831 obf: bootstrap.re._tnq
    _player_group_get_overall_status: { opcode: 1163, largeOperand: false },
    // 831 obf: bootstrap.re._tns
    _player_group_get_owner_slot: { opcode: 851, largeOperand: false },
    // 831 obf: bootstrap.re._tnt
    _ttv_login: { opcode: 1215, largeOperand: false },
    // 831 obf: bootstrap.re._tnv
    _ttv_login_getstate: { opcode: 806, largeOperand: false },
    // 831 obf: bootstrap.re._tnx
    _ttv_logout: { opcode: 807, largeOperand: false },
    // 831 obf: bootstrap.re._tnz
    _ttv_library_getstate: { opcode: 732, largeOperand: false },
    // 831 obf: bootstrap.re._toa
    _ttv_library_request: { opcode: 739, largeOperand: false },
    // 831 obf: bootstrap.re._toc
    _ttv_stream_getstate: { opcode: 1132, largeOperand: false },
    // 831 obf: bootstrap.re._toe
    _ttv_stream_start: { opcode: 475, largeOperand: false },
    // 831 obf: bootstrap.re._tof
    _ttv_stream_stop: { opcode: 861, largeOperand: false },
    // 831 obf: bootstrap.re._toh
    _ttv_stream_settitle: { opcode: 909, largeOperand: false },
    // 831 obf: bootstrap.re._toj
    _ttv_stream_getviewers: { opcode: 952, largeOperand: false },
    // 831 obf: bootstrap.re._tok
    _ttv_stream_getquality: { opcode: 346, largeOperand: false },
    // 831 obf: bootstrap.re._tol
    _ttv_stream_setsmoothresize: { opcode: 234, largeOperand: false },
    // 831 obf: bootstrap.re._tom
    _ttv_chat_getstate: { opcode: 948, largeOperand: false },
    // 831 obf: bootstrap.re._too
    _ttv_chat_sendmessage: { opcode: 434, largeOperand: false },
    // 831 obf: bootstrap.re._tor
    _ttv_webcam_getstate: { opcode: 930, largeOperand: false },
    // 831 obf: bootstrap.re._tot
    _ttv_webcam_supported: { opcode: 9, largeOperand: false },
    // 831 obf: bootstrap.re._tov
    _ttv_webcam_getdevice_count: { opcode: 1108, largeOperand: false },
    // 831 obf: bootstrap.re._tow
    _ttv_webcam_getdevice_byindex: { opcode: 66, largeOperand: false },
    // 831 obf: bootstrap.re._tox
    _ttv_webcam_getdevice_byuniquename: { opcode: 1046, largeOperand: false },
    // 831 obf: bootstrap.re._toz
    _ttv_webcam_getcap_count: { opcode: 1143, largeOperand: false },
    // 831 obf: bootstrap.re._tpb
    _ttv_webcam_getcap_byindex: { opcode: 993, largeOperand: false },
    // 831 obf: bootstrap.re._tpc
    _ttv_webcam_getcap_byuniqueid: { opcode: 640, largeOperand: false },
    // 831 obf: bootstrap.re._tpd
    _ttv_webcam_start: { opcode: 1205, largeOperand: false },
    // 831 obf: bootstrap.re._tpf
    _ttv_webcam_stop: { opcode: 101, largeOperand: false },
    // 831 obf: bootstrap.re._tpg
    _ttv_webcam_flip: { opcode: 145, largeOperand: false },
    // 831 obf: bootstrap.re._tpi
    _ttv_livestreams_update: { opcode: 217, largeOperand: false },
    // 831 obf: bootstrap.re._tpj
    _ttv_livestreams_getstream_start: { opcode: 104, largeOperand: false },
    // 831 obf: bootstrap.re._tpk
    _ttv_livestreams_getstream_next: { opcode: 396, largeOperand: false },
    // 831 obf: bootstrap.re._tpl
    _ttv_setdebugoutput: { opcode: 1022, largeOperand: false },
    // 831 obf: bootstrap.re._tpm
    _ttv_hasprerequisites: { opcode: 1204, largeOperand: false },
    // 831 obf: bootstrap.re._tpo
    field_633: { opcode: 504, largeOperand: false },
    // 831 obf: bootstrap.re._tpp
    field_634: { opcode: 352, largeOperand: false },
    // 831 obf: bootstrap.re._tpq
    field_635: { opcode: 712, largeOperand: false },
    // 831 obf: bootstrap.re._tpr
    field_636: { opcode: 147, largeOperand: false },
    // 831 obf: bootstrap.re._tpt
    _getgridcoordrelativetocamera: { opcode: 1146, largeOperand: false },
    // 831 obf: bootstrap.re._tpu
    field_637: { opcode: 610, largeOperand: false }
};
// 831 mapped synthetic binding
const entries: Record<string, ClientScriptOpCode> = commands;
// 831 mapped synthetic binding
let maxId = -1;
for (const key in entries) {
    const command = entries[key];
    if (command.opcode > maxId) {
        maxId = command.opcode;
    }
}

// 831 mapped synthetic binding
const byId = new Array<ClientScriptOpCode>(maxId);
// 831 mapped synthetic binding
const namesById = new Array<string>(maxId);
for (const key in entries) {
    const command = entries[key];
    byId[command.opcode] = command;
    namesById[command.opcode] = key;
}

// 831 mapped synthetic binding
// 831 obf: bootstrap.re
export const ClientScriptOpCode = commands as Record<keyof typeof commands, ClientScriptOpCode> & {
    field_638: number;
    field_285: ClientScriptOpCode[];
    field_286: string[];
};
// 831 obf: bootstrap.re._tpw
ClientScriptOpCode.field_638 = maxId;
// 831 obf: bootstrap.re._eas
ClientScriptOpCode.field_285 = byId;
// 831 obf: bootstrap.re._eat
ClientScriptOpCode.field_286 = namesById;

export type ClientScriptState<
    ObjectValue = string,
    LongValue = {
        // 831 obf: bootstrap._hut
        high: number;
        // 831 obf: bootstrap._huv
        low: number;
    }
> = {
    // 831 mapped synthetic member
    readonly arraySize: Int32Array;
    // 831 mapped synthetic member
    readonly arrayData: Int32Array[];
    // 831 obf: bootstrap._weg
    readonly field_639: Int32Array;
    // 831 obf: bootstrap._uf
    field_640: number;
    // 831 obf: bootstrap._wei
    readonly field_641: ObjectValue[];
    // 831 obf: bootstrap._uh
    field_642: number;
    // 831 obf: bootstrap._wek
    readonly longStack: LongValue[];
    // 831 obf: bootstrap._wem
    longStackPointer: number;
};
