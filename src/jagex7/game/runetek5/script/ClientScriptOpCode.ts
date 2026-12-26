// 854 obf: bootstrap.zv
export interface ClientScriptOpCode {
    // 854 obf: bootstrap.zv._qxg
    readonly opcode: number;
    // 854 obf: bootstrap.zv._qxh
    readonly largeOperand: boolean;

    // 854 obf: bootstrap._bcb
    execute?(state: ClientScriptState): boolean | void;

    // 854 obf: bootstrap._ise
    method_2164?(index: number, intOperands: Int32Array): void;
}

// 854 mapped synthetic binding
const commands = {
    // 854 obf: bootstrap.zv._wo
    _push_constant_int: { opcode: 854, largeOperand: true },
    // 854 obf: bootstrap.zv._qxi
    _push_var: { opcode: 599, largeOperand: true },
    // 854 obf: bootstrap.zv._qxk
    _pop_var: { opcode: 1061, largeOperand: true },
    // 854 obf: bootstrap.zv._qxm
    _push_varbit: { opcode: 1043, largeOperand: true },
    // 854 obf: bootstrap.zv._qxo
    _pop_varbit: { opcode: 231, largeOperand: true },
    // 854 obf: bootstrap.zv._qxq
    _push_constant_string: { opcode: 122, largeOperand: true },
    // 854 obf: bootstrap.zv._qxs
    _branch: { opcode: 745, largeOperand: true },
    // 854 obf: bootstrap.zv._qxu
    _branch_not: { opcode: 1156, largeOperand: true },
    // 854 obf: bootstrap.zv._qxw
    _branch_equals: { opcode: 286, largeOperand: true },
    // 854 obf: bootstrap.zv._qxx
    _branch_less_than: { opcode: 116, largeOperand: true },
    // 854 obf: bootstrap.zv._qxz
    _branch_greater_than: { opcode: 383, largeOperand: true },
    // 854 obf: bootstrap.zv._qyb
    _branch_less_than_or_equals: { opcode: 497, largeOperand: true },
    // 854 obf: bootstrap.zv._qyd
    _branch_greater_than_or_equals: { opcode: 1031, largeOperand: true },
    // 854 obf: bootstrap.zv._qyf
    _push_int_local: { opcode: 365, largeOperand: true },
    // 854 obf: bootstrap.zv._qyg
    _pop_int_local: { opcode: 327, largeOperand: true },
    // 854 obf: bootstrap.zv._qyh
    _push_string_local: { opcode: 54, largeOperand: true },
    // 854 obf: bootstrap.zv._qyj
    _pop_string_local: { opcode: 570, largeOperand: true },
    // 854 obf: bootstrap.zv._qyl
    _join_string: { opcode: 724, largeOperand: true },
    // 854 obf: bootstrap.zv._qym
    _pop_int_discard: { opcode: 1153, largeOperand: false },
    // 854 obf: bootstrap.zv._qyo
    _pop_string_discard: { opcode: 1105, largeOperand: false },
    // 854 obf: bootstrap.zv._qyq
    _gosub_with_params: { opcode: 992, largeOperand: true },
    // 854 obf: bootstrap.zv._qyr
    _define_array: { opcode: 847, largeOperand: true },
    // 854 obf: bootstrap.zv._qyt
    _push_array_int: { opcode: 875, largeOperand: true },
    // 854 obf: bootstrap.zv._qyu
    _pop_array_int: { opcode: 973, largeOperand: true },
    // 854 obf: bootstrap.zv._qyw
    _switch: { opcode: 92, largeOperand: true },
    // 854 obf: bootstrap.zv._wq
    _push_long_constant: { opcode: 1021, largeOperand: true },
    // 854 obf: bootstrap.zv._qyx
    _pop_long_discard: { opcode: 547, largeOperand: true },
    // 854 obf: bootstrap.zv._qyz
    _push_long_local: { opcode: 1172, largeOperand: true },
    // 854 obf: bootstrap.zv._qzb
    _pop_long_local: { opcode: 684, largeOperand: true },
    // 854 obf: bootstrap.zv._qzd
    _long_branch_not: { opcode: 563, largeOperand: true },
    // 854 obf: bootstrap.zv._qzf
    _long_branch_equals: { opcode: 366, largeOperand: true },
    // 854 obf: bootstrap.zv._qzh
    _long_branch_less_than: { opcode: 1176, largeOperand: true },
    // 854 obf: bootstrap.zv._qzj
    _long_branch_greater_than: { opcode: 404, largeOperand: true },
    // 854 obf: bootstrap.zv._qzl
    _long_branch_less_than_or_equals: { opcode: 438, largeOperand: true },
    // 854 obf: bootstrap.zv._qzm
    _long_branch_greater_than_or_equals: { opcode: 96, largeOperand: true },
    // 854 obf: bootstrap.zv._qzo
    _push_array_int_leave_index_on_stack: { opcode: 1111, largeOperand: true },
    // 854 obf: bootstrap.zv._qzq
    _push_array_int_and_index: { opcode: 787, largeOperand: true },
    // 854 obf: bootstrap.zv._qzs
    _pop_array_int_leave_value_on_stack: { opcode: 897, largeOperand: true },
    // 854 obf: bootstrap.zv._qzt
    _branch_if_true: { opcode: 485, largeOperand: true },
    // 854 obf: bootstrap.zv._qzv
    _branch_if_false: { opcode: 325, largeOperand: true },
    // 854 obf: bootstrap.zv._qzw
    _cc_create: { opcode: 78, largeOperand: false },
    // 854 obf: bootstrap.zv._qzy
    _cc_delete: { opcode: 994, largeOperand: false },
    // 854 obf: bootstrap.zv._raa
    _cc_deleteall: { opcode: 210, largeOperand: false },
    // 854 obf: bootstrap.zv._rab
    _cc_invalidate: { opcode: 121, largeOperand: false },
    // 854 obf: bootstrap.zv._raf
    _if_sendtofront: { opcode: 167, largeOperand: false },
    // 854 obf: bootstrap.zv._rag
    _if_sendtoback: { opcode: 184, largeOperand: false },
    // 854 obf: bootstrap.zv._rah
    _cc_sendtofront: { opcode: 723, largeOperand: false },
    // 854 obf: bootstrap.zv._raj
    _cc_sendtoback: { opcode: 43, largeOperand: false },
    // 854 obf: bootstrap.zv._ral
    _if_resume_pausebutton: { opcode: 323, largeOperand: false },
    // 854 obf: bootstrap.zv._ran
    _cc_resume_pausebutton: { opcode: 387, largeOperand: false },
    // 854 obf: bootstrap.zv._rao
    _baseidkit: { opcode: 560, largeOperand: false },
    // 854 obf: bootstrap.zv._rap
    _basecolour: { opcode: 1103, largeOperand: false },
    // 854 obf: bootstrap.zv._rar
    _basematerial: { opcode: 921, largeOperand: false },
    // 854 obf: bootstrap.zv._rat
    _setgender: { opcode: 125, largeOperand: false },
    // 854 obf: bootstrap.zv._rau
    _setobj: { opcode: 1024, largeOperand: false },
    // 854 obf: bootstrap.zv._raw
    _cc_setposition: { opcode: 1048, largeOperand: false },
    // 854 obf: bootstrap.zv._ray
    _cc_setsize: { opcode: 1127, largeOperand: false },
    // 854 obf: bootstrap.zv._raz
    _cc_sethide: { opcode: 682, largeOperand: false },
    // 854 obf: bootstrap.zv._rbb
    _cc_setaspect: { opcode: 398, largeOperand: false },
    // 854 obf: bootstrap.zv._rbc
    _cc_setnoclickthrough: { opcode: 17, largeOperand: false },
    // 854 obf: bootstrap.zv._rbe
    _cc_setscrollpos: { opcode: 373, largeOperand: false },
    // 854 obf: bootstrap.zv._rbg
    _cc_setcolour: { opcode: 648, largeOperand: false },
    // 854 obf: bootstrap.zv._rbh
    _cc_setfill: { opcode: 873, largeOperand: false },
    // 854 obf: bootstrap.zv._rbj
    _cc_settrans: { opcode: 53, largeOperand: false },
    // 854 obf: bootstrap.zv._rbl
    _cc_setlinewid: { opcode: 295, largeOperand: false },
    // 854 obf: bootstrap.zv._rbn
    _cc_setgraphic: { opcode: 432, largeOperand: false },
    // 854 obf: bootstrap.zv._rbp
    _cc_set2dangle: { opcode: 1053, largeOperand: false },
    // 854 obf: bootstrap.zv._rbq
    _cc_settiling: { opcode: 929, largeOperand: false },
    // 854 obf: bootstrap.zv._rbs
    _cc_setmodel: { opcode: 12, largeOperand: false },
    // 854 obf: bootstrap.zv._rbu
    _cc_setmodelangle: { opcode: 778, largeOperand: false },
    // 854 obf: bootstrap.zv._rbw
    _cc_setmodelanim: { opcode: 877, largeOperand: false },
    // 854 obf: bootstrap.zv._rbx
    _cc_setmodelorthog: { opcode: 186, largeOperand: false },
    // 854 obf: bootstrap.zv._rby
    _cc_setmodeltint: { opcode: 687, largeOperand: false },
    // 854 obf: bootstrap.zv._rca
    _cc_setmodellighting: { opcode: 524, largeOperand: false },
    // 854 obf: bootstrap.zv._rcc
    _cc_resetmodellighting: { opcode: 654, largeOperand: false },
    // 854 obf: bootstrap.zv._rce
    _cc_settext: { opcode: 591, largeOperand: false },
    // 854 obf: bootstrap.zv._rcf
    _cc_settextfont: { opcode: 368, largeOperand: false },
    // 854 obf: bootstrap.zv._rch
    _cc_settextalign: { opcode: 939, largeOperand: false },
    // 854 obf: bootstrap.zv._rci
    _cc_settextshadow: { opcode: 768, largeOperand: false },
    // 854 obf: bootstrap.zv._rck
    _cc_settextantimacro: { opcode: 532, largeOperand: false },
    // 854 obf: bootstrap.zv._rcl
    _cc_setoutline: { opcode: 341, largeOperand: false },
    // 854 obf: bootstrap.zv._rcm
    _cc_setgraphicshadow: { opcode: 895, largeOperand: false },
    // 854 obf: bootstrap.zv._rco
    _cc_setvflip: { opcode: 907, largeOperand: false },
    // 854 obf: bootstrap.zv._rcq
    _cc_sethflip: { opcode: 612, largeOperand: false },
    // 854 obf: bootstrap.zv._rcr
    _cc_setscrollsize: { opcode: 938, largeOperand: false },
    // 854 obf: bootstrap.zv._rcs
    _cc_setalpha: { opcode: 767, largeOperand: false },
    // 854 obf: bootstrap.zv._rcu
    _cc_setmodelzoom: { opcode: 370, largeOperand: false },
    // 854 obf: bootstrap.zv._rcw
    _cc_setlinedirection: { opcode: 610, largeOperand: false },
    // 854 obf: bootstrap.zv._rcx
    _cc_setmodelorigin: { opcode: 242, largeOperand: false },
    // 854 obf: bootstrap.zv._rcz
    _cc_setmaxlines: { opcode: 596, largeOperand: false },
    // 854 obf: bootstrap.zv._rdb
    _cc_setparam_int: { opcode: 1140, largeOperand: false },
    // 854 obf: bootstrap.zv._rdc
    _cc_setparam_string: { opcode: 135, largeOperand: false },
    // 854 obf: bootstrap.zv._rdd
    _cc_setrecol: { opcode: 488, largeOperand: false },
    // 854 obf: bootstrap.zv._rdf
    _cc_setretex: { opcode: 68, largeOperand: false },
    // 854 obf: bootstrap.zv._rdh
    _cc_setfontmono: { opcode: 101, largeOperand: false },
    // 854 obf: bootstrap.zv._rdi
    _cc_setparam: { opcode: 658, largeOperand: false },
    // 854 obf: bootstrap.zv._rdk
    _cc_setclickmask: { opcode: 180, largeOperand: false },
    // 854 obf: bootstrap.zv._rdm
    _cc_setobject: { opcode: 859, largeOperand: false },
    // 854 obf: bootstrap.zv._rdn
    _cc_setnpchead: { opcode: 381, largeOperand: false },
    // 854 obf: bootstrap.zv._rdo
    _cc_setplayerhead_self: { opcode: 605, largeOperand: false },
    // 854 obf: bootstrap.zv._rdp
    _cc_setnpcmodel: { opcode: 1046, largeOperand: false },
    // 854 obf: bootstrap.zv._rdr
    _cc_setplayermodel: { opcode: 185, largeOperand: false },
    // 854 obf: bootstrap.zv._rds
    _cc_setobject_nonum: { opcode: 704, largeOperand: false },
    // 854 obf: bootstrap.zv._rdt
    _cc_setlinkfriend: { opcode: 525, largeOperand: false },
    // 854 obf: bootstrap.zv._rdv
    _cc_setlinkfriendchat: { opcode: 668, largeOperand: false },
    // 854 obf: bootstrap.zv._rdw
    _cc_setlinkplayergroup: { opcode: 1211, largeOperand: false },
    // 854 obf: bootstrap.zv._rdx
    _cc_setlinkactiveclanchannel: { opcode: 1054, largeOperand: false },
    // 854 obf: bootstrap.zv._rdz
    _cc_resetlinkplayer: { opcode: 899, largeOperand: false },
    // 854 obf: bootstrap.zv._rea
    _cc_setobject_wearcol: { opcode: 903, largeOperand: false },
    // 854 obf: bootstrap.zv._reb
    _cc_setobject_wearcol_nonum: { opcode: 344, largeOperand: false },
    // 854 obf: bootstrap.zv._rec
    _cc_setplayermodel_self: { opcode: 1106, largeOperand: false },
    // 854 obf: bootstrap.zv._red
    _cc_setobject_alwaysnum: { opcode: 955, largeOperand: false },
    // 854 obf: bootstrap.zv._ree
    _cc_setobject_wearcol_alwaysnum: { opcode: 634, largeOperand: false },
    // 854 obf: bootstrap.zv._reg
    _cc_setop: { opcode: 718, largeOperand: false },
    // 854 obf: bootstrap.zv._reh
    _cc_setdraggable: { opcode: 11, largeOperand: false },
    // 854 obf: bootstrap.zv._rei
    _cc_setdragrenderbehaviour: { opcode: 201, largeOperand: false },
    // 854 obf: bootstrap.zv._rek
    _cc_setdragdeadzone: { opcode: 435, largeOperand: false },
    // 854 obf: bootstrap.zv._rel
    _cc_setdragdeadtime: { opcode: 962, largeOperand: false },
    // 854 obf: bootstrap.zv._ren
    _cc_setopbase: { opcode: 754, largeOperand: false },
    // 854 obf: bootstrap.zv._reo
    _cc_settargetverb: { opcode: 557, largeOperand: false },
    // 854 obf: bootstrap.zv._rep
    _cc_clearops: { opcode: 90, largeOperand: false },
    // 854 obf: bootstrap.zv._reu
    _cc_settargetcursors: { opcode: 330, largeOperand: false },
    // 854 obf: bootstrap.zv._rew
    _cc_setopcursor: { opcode: 299, largeOperand: false },
    // 854 obf: bootstrap.zv._rex
    _cc_setpausetext: { opcode: 964, largeOperand: false },
    // 854 obf: bootstrap.zv._rey
    _cc_settargetopcursor: { opcode: 641, largeOperand: false },
    // 854 obf: bootstrap.zv._rfa
    _cc_setopchar: { opcode: 350, largeOperand: false },
    // 854 obf: bootstrap.zv._rfc
    _cc_setoptchar: { opcode: 392, largeOperand: false },
    // 854 obf: bootstrap.zv._rfd
    _cc_setopkey: { opcode: 1198, largeOperand: false },
    // 854 obf: bootstrap.zv._rff
    _cc_setoptkey: { opcode: 382, largeOperand: false },
    // 854 obf: bootstrap.zv._rfh
    _cc_setopkeyrate: { opcode: 817, largeOperand: false },
    // 854 obf: bootstrap.zv._rfj
    _cc_setoptkeyrate: { opcode: 132, largeOperand: false },
    // 854 obf: bootstrap.zv._rfl
    _cc_setopkeyignoreheld: { opcode: 1154, largeOperand: false },
    // 854 obf: bootstrap.zv._rfm
    _cc_setoptkeyignoreheld: { opcode: 665, largeOperand: false },
    // 854 obf: bootstrap.zv._rfn
    _cc_setmouseovercursor: { opcode: 33, largeOperand: false },
    // 854 obf: bootstrap.zv._rfp
    _cc_setonclick: { opcode: 136, largeOperand: false },
    // 854 obf: bootstrap.zv._rfq
    _cc_setonhold: { opcode: 420, largeOperand: false },
    // 854 obf: bootstrap.zv._rfr
    _cc_setonrelease: { opcode: 119, largeOperand: false },
    // 854 obf: bootstrap.zv._rft
    _cc_setonmouseover: { opcode: 262, largeOperand: false },
    // 854 obf: bootstrap.zv._rfv
    _cc_setonmouseleave: { opcode: 909, largeOperand: false },
    // 854 obf: bootstrap.zv._rfx
    _cc_setondrag: { opcode: 594, largeOperand: false },
    // 854 obf: bootstrap.zv._rfz
    _cc_setontargetleave: { opcode: 174, largeOperand: false },
    // 854 obf: bootstrap.zv._rgd
    _cc_setonvartransmit: { opcode: 82, largeOperand: false },
    // 854 obf: bootstrap.zv._rge
    _cc_setontimer: { opcode: 692, largeOperand: false },
    // 854 obf: bootstrap.zv._rgf
    _cc_setonop: { opcode: 6, largeOperand: false },
    // 854 obf: bootstrap.zv._rgg
    _cc_setondragcomplete: { opcode: 1194, largeOperand: false },
    // 854 obf: bootstrap.zv._rgi
    _cc_setonclickrepeat: { opcode: 331, largeOperand: false },
    // 854 obf: bootstrap.zv._rgj
    _cc_setonmouserepeat: { opcode: 810, largeOperand: false },
    // 854 obf: bootstrap.zv._rgl
    _cc_setoninvtransmit: { opcode: 529, largeOperand: false },
    // 854 obf: bootstrap.zv._rgm
    _cc_setonstattransmit: { opcode: 7, largeOperand: false },
    // 854 obf: bootstrap.zv._rgn
    _cc_setontargetenter: { opcode: 415, largeOperand: false },
    // 854 obf: bootstrap.zv._rgp
    _cc_setonscrollwheel: { opcode: 550, largeOperand: false },
    // 854 obf: bootstrap.zv._rgq
    _cc_setonchattransmit: { opcode: 285, largeOperand: false },
    // 854 obf: bootstrap.zv._rgs
    _cc_setonkey: { opcode: 1040, largeOperand: false },
    // 854 obf: bootstrap.zv._rgt
    _cc_setongamepadbutton: { opcode: 207, largeOperand: false },
    // 854 obf: bootstrap.zv._rgv
    _cc_setongamepadbuttonheld: { opcode: 1004, largeOperand: false },
    // 854 obf: bootstrap.zv._rgx
    _cc_setongamepadaxis: { opcode: 162, largeOperand: false },
    // 854 obf: bootstrap.zv._rgy
    _cc_setongamepadtrigger: { opcode: 102, largeOperand: false },
    // 854 obf: bootstrap.zv._rgz
    _cc_setonfriendtransmit: { opcode: 1179, largeOperand: false },
    // 854 obf: bootstrap.zv._rhb
    _cc_setonclantransmit: { opcode: 588, largeOperand: false },
    // 854 obf: bootstrap.zv._rhd
    _cc_setonmisctransmit: { opcode: 578, largeOperand: false },
    // 854 obf: bootstrap.zv._rhe
    _cc_setondialogabort: { opcode: 409, largeOperand: false },
    // 854 obf: bootstrap.zv._rhg
    _cc_setonsubchange: { opcode: 827, largeOperand: false },
    // 854 obf: bootstrap.zv._rhi
    _cc_setonstocktransmit: { opcode: 446, largeOperand: false },
    // 854 obf: bootstrap.zv._rhj
    _cc_setoncamfinished: { opcode: 139, largeOperand: false },
    // 854 obf: bootstrap.zv._rhl
    _cc_setonresize: { opcode: 977, largeOperand: false },
    // 854 obf: bootstrap.zv._rhm
    _cc_setonvarctransmit: { opcode: 77, largeOperand: false },
    // 854 obf: bootstrap.zv._rhn
    _cc_setonvarcstrtransmit: { opcode: 503, largeOperand: false },
    // 854 obf: bootstrap.zv._rho
    _cc_setonopt: { opcode: 146, largeOperand: false },
    // 854 obf: bootstrap.zv._rhp
    _cc_setonclansettingstransmit: { opcode: 452, largeOperand: false },
    // 854 obf: bootstrap.zv._rhq
    _cc_setonclanchanneltransmit: { opcode: 220, largeOperand: false },
    // 854 obf: bootstrap.zv._rhs
    _cc_setonvarclantransmit: { opcode: 209, largeOperand: false },
    // 854 obf: bootstrap.zv._rhu
    _cc_setonplayergrouptransmit: { opcode: 541, largeOperand: false },
    // 854 obf: bootstrap.zv._rhw
    _cc_setonplayergroupvarptransmit: { opcode: 1115, largeOperand: false },
    // 854 obf: bootstrap.zv._rhx
    _cc_setoncameraupdatetransmit: { opcode: 355, largeOperand: false },
    // 854 obf: bootstrap.zv._rhy
    _cc_clearscripthooks: { opcode: 753, largeOperand: false },
    // 854 obf: bootstrap.zv._ria
    _cc_callonresize: { opcode: 565, largeOperand: false },
    // 854 obf: bootstrap.zv._ric
    _if_setposition: { opcode: 673, largeOperand: false },
    // 854 obf: bootstrap.zv._rid
    _if_setsize: { opcode: 301, largeOperand: false },
    // 854 obf: bootstrap.zv._rif
    _if_sethide: { opcode: 537, largeOperand: false },
    // 854 obf: bootstrap.zv._rig
    _if_setaspect: { opcode: 1036, largeOperand: false },
    // 854 obf: bootstrap.zv._rih
    _if_setnoclickthrough: { opcode: 51, largeOperand: false },
    // 854 obf: bootstrap.zv._rij
    _if_setscrollpos: { opcode: 1112, largeOperand: false },
    // 854 obf: bootstrap.zv._ril
    _if_setcolour: { opcode: 1072, largeOperand: false },
    // 854 obf: bootstrap.zv._rin
    _if_setfill: { opcode: 158, largeOperand: false },
    // 854 obf: bootstrap.zv._rip
    _if_settrans: { opcode: 0, largeOperand: false },
    // 854 obf: bootstrap.zv._rir
    _if_setlinewid: { opcode: 649, largeOperand: false },
    // 854 obf: bootstrap.zv._rit
    _if_setgraphic: { opcode: 823, largeOperand: false },
    // 854 obf: bootstrap.zv._riu
    _if_set2dangle: { opcode: 1126, largeOperand: false },
    // 854 obf: bootstrap.zv._riw
    _if_settiling: { opcode: 481, largeOperand: false },
    // 854 obf: bootstrap.zv._rix
    _if_setmodel: { opcode: 1205, largeOperand: false },
    // 854 obf: bootstrap.zv._riy
    _if_setmodelangle: { opcode: 514, largeOperand: false },
    // 854 obf: bootstrap.zv._riz
    _if_setmodelanim: { opcode: 66, largeOperand: false },
    // 854 obf: bootstrap.zv._rjb
    _if_setmodelorthog: { opcode: 442, largeOperand: false },
    // 854 obf: bootstrap.zv._rjd
    _if_setmodeltint: { opcode: 731, largeOperand: false },
    // 854 obf: bootstrap.zv._rjf
    _if_setmodellighting: { opcode: 328, largeOperand: false },
    // 854 obf: bootstrap.zv._rjh
    _if_resetmodellighting: { opcode: 573, largeOperand: false },
    // 854 obf: bootstrap.zv._rji
    _if_settext: { opcode: 473, largeOperand: false },
    // 854 obf: bootstrap.zv._rjj
    _if_settextfont: { opcode: 192, largeOperand: false },
    // 854 obf: bootstrap.zv._rjl
    _if_settextalign: { opcode: 546, largeOperand: false },
    // 854 obf: bootstrap.zv._rjm
    _if_settextshadow: { opcode: 593, largeOperand: false },
    // 854 obf: bootstrap.zv._rjo
    _if_settextantimacro: { opcode: 397, largeOperand: false },
    // 854 obf: bootstrap.zv._rjp
    _if_setoutline: { opcode: 618, largeOperand: false },
    // 854 obf: bootstrap.zv._rjq
    _if_setgraphicshadow: { opcode: 67, largeOperand: false },
    // 854 obf: bootstrap.zv._rjs
    _if_setvflip: { opcode: 884, largeOperand: false },
    // 854 obf: bootstrap.zv._rju
    _if_sethflip: { opcode: 507, largeOperand: false },
    // 854 obf: bootstrap.zv._rjw
    _if_setscrollsize: { opcode: 888, largeOperand: false },
    // 854 obf: bootstrap.zv._rjy
    _if_setalpha: { opcode: 1125, largeOperand: false },
    // 854 obf: bootstrap.zv._rka
    _if_setmodelzoom: { opcode: 882, largeOperand: false },
    // 854 obf: bootstrap.zv._rkc
    _if_setlinedirection: { opcode: 478, largeOperand: false },
    // 854 obf: bootstrap.zv._rkd
    _if_setmodelorigin: { opcode: 124, largeOperand: false },
    // 854 obf: bootstrap.zv._rkf
    _if_setmaxlines: { opcode: 264, largeOperand: false },
    // 854 obf: bootstrap.zv._rkg
    _if_setparam_int: { opcode: 1124, largeOperand: false },
    // 854 obf: bootstrap.zv._rkh
    _if_setparam_string: { opcode: 237, largeOperand: false },
    // 854 obf: bootstrap.zv._rkj
    _if_setrecol: { opcode: 225, largeOperand: false },
    // 854 obf: bootstrap.zv._rkk
    _if_setretex: { opcode: 728, largeOperand: false },
    // 854 obf: bootstrap.zv._rkl
    _if_setfontmono: { opcode: 513, largeOperand: false },
    // 854 obf: bootstrap.zv._rkn
    _if_setclickmask: { opcode: 566, largeOperand: false },
    // 854 obf: bootstrap.zv._rkp
    _if_setobject: { opcode: 535, largeOperand: false },
    // 854 obf: bootstrap.zv._rkr
    _if_setnpchead: { opcode: 831, largeOperand: false },
    // 854 obf: bootstrap.zv._rkt
    _if_setplayerhead_self: { opcode: 115, largeOperand: false },
    // 854 obf: bootstrap.zv._rku
    _if_setnpcmodel: { opcode: 828, largeOperand: false },
    // 854 obf: bootstrap.zv._rkv
    _if_setplayermodel: { opcode: 843, largeOperand: false },
    // 854 obf: bootstrap.zv._rkx
    _if_setobject_nonum: { opcode: 822, largeOperand: false },
    // 854 obf: bootstrap.zv._rkz
    _if_setlinkfriend: { opcode: 623, largeOperand: false },
    // 854 obf: bootstrap.zv._rlb
    _if_setlinkfriendchat: { opcode: 425, largeOperand: false },
    // 854 obf: bootstrap.zv._rld
    _if_setlinkplayergroup: { opcode: 1215, largeOperand: false },
    // 854 obf: bootstrap.zv._rle
    _if_setlinkactiveclanchannel: { opcode: 622, largeOperand: false },
    // 854 obf: bootstrap.zv._rlg
    _if_resetlinkplayer: { opcode: 334, largeOperand: false },
    // 854 obf: bootstrap.zv._rlh
    _if_setobject_wearcol: { opcode: 461, largeOperand: false },
    // 854 obf: bootstrap.zv._rli
    _if_setobject_wearcol_nonum: { opcode: 688, largeOperand: false },
    // 854 obf: bootstrap.zv._rlk
    _if_setplayermodel_self: { opcode: 844, largeOperand: false },
    // 854 obf: bootstrap.zv._rll
    _if_setobject_alwaysnum: { opcode: 1222, largeOperand: false },
    // 854 obf: bootstrap.zv._rlm
    _if_setobject_wearcol_alwaysnum: { opcode: 129, largeOperand: false },
    // 854 obf: bootstrap.zv._rlo
    _if_setop: { opcode: 411, largeOperand: false },
    // 854 obf: bootstrap.zv._rlq
    _if_setdraggable: { opcode: 508, largeOperand: false },
    // 854 obf: bootstrap.zv._rls
    _if_setdragrenderbehaviour: { opcode: 177, largeOperand: false },
    // 854 obf: bootstrap.zv._rlu
    _if_setdragdeadzone: { opcode: 752, largeOperand: false },
    // 854 obf: bootstrap.zv._rlv
    _if_setdragdeadtime: { opcode: 730, largeOperand: false },
    // 854 obf: bootstrap.zv._rlw
    _if_setopbase: { opcode: 861, largeOperand: false },
    // 854 obf: bootstrap.zv._rlx
    _if_settargetverb: { opcode: 484, largeOperand: false },
    // 854 obf: bootstrap.zv._rly
    _if_clearops: { opcode: 676, largeOperand: false },
    // 854 obf: bootstrap.zv._rlz
    _if_settargetcursors: { opcode: 633, largeOperand: false },
    // 854 obf: bootstrap.zv._rma
    _if_setopcursor: { opcode: 159, largeOperand: false },
    // 854 obf: bootstrap.zv._rmb
    _if_setpausetext: { opcode: 1193, largeOperand: false },
    // 854 obf: bootstrap.zv._rmc
    _if_settargetopcursor: { opcode: 278, largeOperand: false },
    // 854 obf: bootstrap.zv._rme
    _if_setopchar: { opcode: 762, largeOperand: false },
    // 854 obf: bootstrap.zv._rmf
    _if_setoptchar: { opcode: 10, largeOperand: false },
    // 854 obf: bootstrap.zv._rmh
    _if_setopkey: { opcode: 567, largeOperand: false },
    // 854 obf: bootstrap.zv._rmj
    _if_setoptkey: { opcode: 773, largeOperand: false },
    // 854 obf: bootstrap.zv._rmk
    _if_setopkeyrate: { opcode: 617, largeOperand: false },
    // 854 obf: bootstrap.zv._rml
    _if_setoptkeyrate: { opcode: 444, largeOperand: false },
    // 854 obf: bootstrap.zv._rmn
    _if_setopkeyignoreheld: { opcode: 145, largeOperand: false },
    // 854 obf: bootstrap.zv._rmp
    _if_setoptkeyignoreheld: { opcode: 258, largeOperand: false },
    // 854 obf: bootstrap.zv._rmq
    _if_setmouseovercursor: { opcode: 275, largeOperand: false },
    // 854 obf: bootstrap.zv._rmr
    _if_setonclick: { opcode: 472, largeOperand: false },
    // 854 obf: bootstrap.zv._rmt
    _if_setonhold: { opcode: 705, largeOperand: false },
    // 854 obf: bootstrap.zv._rmv
    _if_setonrelease: { opcode: 825, largeOperand: false },
    // 854 obf: bootstrap.zv._rmx
    _if_setonmouseover: { opcode: 1041, largeOperand: false },
    // 854 obf: bootstrap.zv._rmz
    _if_setonmouseleave: { opcode: 576, largeOperand: false },
    // 854 obf: bootstrap.zv._rnb
    _if_setondrag: { opcode: 16, largeOperand: false },
    // 854 obf: bootstrap.zv._rnd
    _if_setontargetleave: { opcode: 883, largeOperand: false },
    // 854 obf: bootstrap.zv._rne
    _if_setonvartransmit: { opcode: 980, largeOperand: false },
    // 854 obf: bootstrap.zv._rng
    _if_setontimer: { opcode: 399, largeOperand: false },
    // 854 obf: bootstrap.zv._rnh
    _if_setonop: { opcode: 47, largeOperand: false },
    // 854 obf: bootstrap.zv._rni
    _if_setondragcomplete: { opcode: 276, largeOperand: false },
    // 854 obf: bootstrap.zv._rnk
    _if_setonclickrepeat: { opcode: 489, largeOperand: false },
    // 854 obf: bootstrap.zv._rnm
    _if_setonmouserepeat: { opcode: 651, largeOperand: false },
    // 854 obf: bootstrap.zv._rnn
    _if_setoninvtransmit: { opcode: 580, largeOperand: false },
    // 854 obf: bootstrap.zv._rnp
    _if_setonstattransmit: { opcode: 441, largeOperand: false },
    // 854 obf: bootstrap.zv._rnr
    _if_setontargetenter: { opcode: 953, largeOperand: false },
    // 854 obf: bootstrap.zv._rnt
    _if_setonscrollwheel: { opcode: 765, largeOperand: false },
    // 854 obf: bootstrap.zv._rnu
    _if_setonchattransmit: { opcode: 553, largeOperand: false },
    // 854 obf: bootstrap.zv._rnv
    _if_setonkey: { opcode: 492, largeOperand: false },
    // 854 obf: bootstrap.zv._rnw
    _if_setongamepadbutton: { opcode: 978, largeOperand: false },
    // 854 obf: bootstrap.zv._rnx
    _if_setongamepadbuttonheld: { opcode: 195, largeOperand: false },
    // 854 obf: bootstrap.zv._rny
    _if_setongamepadaxis: { opcode: 348, largeOperand: false },
    // 854 obf: bootstrap.zv._roa
    _if_setongamepadtrigger: { opcode: 990, largeOperand: false },
    // 854 obf: bootstrap.zv._roc
    _if_setonfriendtransmit: { opcode: 1200, largeOperand: false },
    // 854 obf: bootstrap.zv._roe
    _if_setonclantransmit: { opcode: 222, largeOperand: false },
    // 854 obf: bootstrap.zv._rog
    _if_setonmisctransmit: { opcode: 144, largeOperand: false },
    // 854 obf: bootstrap.zv._roi
    _if_setondialogabort: { opcode: 975, largeOperand: false },
    // 854 obf: bootstrap.zv._rok
    _if_setonsubchange: { opcode: 564, largeOperand: false },
    // 854 obf: bootstrap.zv._rom
    _if_setonstocktransmit: { opcode: 1075, largeOperand: false },
    // 854 obf: bootstrap.zv._roo
    _if_setoncamfinished: { opcode: 390, largeOperand: false },
    // 854 obf: bootstrap.zv._roq
    _if_setonresize: { opcode: 913, largeOperand: false },
    // 854 obf: bootstrap.zv._ror
    _if_setonvarctransmit: { opcode: 522, largeOperand: false },
    // 854 obf: bootstrap.zv._rot
    _if_setonvarcstrtransmit: { opcode: 65, largeOperand: false },
    // 854 obf: bootstrap.zv._rou
    _if_setonopt: { opcode: 1110, largeOperand: false },
    // 854 obf: bootstrap.zv._roy
    _if_setonclansettingstransmit: { opcode: 120, largeOperand: false },
    // 854 obf: bootstrap.zv._roz
    _if_setonclanchanneltransmit: { opcode: 876, largeOperand: false },
    // 854 obf: bootstrap.zv._rpa
    _if_setonvarclantransmit: { opcode: 881, largeOperand: false },
    // 854 obf: bootstrap.zv._rpc
    _if_setonplayergrouptransmit: { opcode: 523, largeOperand: false },
    // 854 obf: bootstrap.zv._rpe
    _if_setonplayergroupvarptransmit: { opcode: 530, largeOperand: false },
    // 854 obf: bootstrap.zv._rpg
    _if_setoncameraupdatetransmit: { opcode: 216, largeOperand: false },
    // 854 obf: bootstrap.zv._rpi
    _if_clearscripthooks: { opcode: 30, largeOperand: false },
    // 854 obf: bootstrap.zv._rpk
    _if_callonresize: { opcode: 516, largeOperand: false },
    // 854 obf: bootstrap.zv._rpm
    _if_npc_setcustombodymodel: { opcode: 250, largeOperand: false },
    // 854 obf: bootstrap.zv._rpn
    _cc_npc_setcustombodymodel: { opcode: 969, largeOperand: false },
    // 854 obf: bootstrap.zv._rpp
    _if_npc_setcustomheadmodel: { opcode: 586, largeOperand: false },
    // 854 obf: bootstrap.zv._rpq
    _cc_npc_setcustomheadmodel: { opcode: 1011, largeOperand: false },
    // 854 obf: bootstrap.zv._rps
    _if_npc_setcustomrecol: { opcode: 291, largeOperand: false },
    // 854 obf: bootstrap.zv._rpu
    _cc_npc_setcustomrecol: { opcode: 1122, largeOperand: false },
    // 854 obf: bootstrap.zv._rpw
    _if_npc_setcustomretex: { opcode: 710, largeOperand: false },
    // 854 obf: bootstrap.zv._rpy
    _cc_npc_setcustomretex: { opcode: 646, largeOperand: false },
    // 854 obf: bootstrap.zv._rpz
    _mes: { opcode: 802, largeOperand: false },
    // 854 obf: bootstrap.zv._rqb
    _return: { opcode: 226, largeOperand: false },
    // 854 obf: bootstrap.zv._rqc
    _if_close: { opcode: 320, largeOperand: false },
    // 854 obf: bootstrap.zv._rqe
    _resume_countdialog: { opcode: 421, largeOperand: false },
    // 854 obf: bootstrap.zv._rqf
    _resume_namedialog: { opcode: 1212, largeOperand: false },
    // 854 obf: bootstrap.zv._rqg
    _resume_stringdialog: { opcode: 670, largeOperand: false },
    // 854 obf: bootstrap.zv._rqh
    _abort_dialog: { opcode: 40, largeOperand: false },
    // 854 obf: bootstrap.zv._rqi
    _opplayer: { opcode: 137, largeOperand: false },
    // 854 obf: bootstrap.zv._rqj
    _resume_objdialog: { opcode: 1151, largeOperand: false },
    // 854 obf: bootstrap.zv._rqk
    _if_dragpickup: { opcode: 60, largeOperand: false },
    // 854 obf: bootstrap.zv._rqm
    _cc_dragpickup: { opcode: 976, largeOperand: false },
    // 854 obf: bootstrap.zv._rqo
    _if_opensubclient: { opcode: 490, largeOperand: false },
    // 854 obf: bootstrap.zv._rqp
    _if_closesubclient: { opcode: 1091, largeOperand: false },
    // 854 obf: bootstrap.zv._rqq
    _opplayert: { opcode: 940, largeOperand: false },
    // 854 obf: bootstrap.zv._rqr
    _mes_typed: { opcode: 312, largeOperand: false },
    // 854 obf: bootstrap.zv._rqs
    _setup_messagebox: { opcode: 803, largeOperand: false },
    // 854 obf: bootstrap.zv._rqu
    _resume_hsldialog: { opcode: 798, largeOperand: false },
    // 854 obf: bootstrap.zv._rqv
    _resume_clanforumqfcdialog: { opcode: 351, largeOperand: false },
    // 854 obf: bootstrap.zv._rqw
    _sound_synth: { opcode: 672, largeOperand: false },
    // 854 obf: bootstrap.zv._rqx
    _sound_song: { opcode: 482, largeOperand: false },
    // 854 obf: bootstrap.zv._rqz
    _sound_jingle: { opcode: 722, largeOperand: false },
    // 854 obf: bootstrap.zv._rra
    _sound_synth_volume: { opcode: 694, largeOperand: false },
    // 854 obf: bootstrap.zv._rrc
    _sound_song_volume: { opcode: 624, largeOperand: false },
    // 854 obf: bootstrap.zv._rrd
    _sound_jingle_volume: { opcode: 153, largeOperand: false },
    // 854 obf: bootstrap.zv._rre
    field_2640: { opcode: 315, largeOperand: false },
    // 854 obf: bootstrap.zv._rrg
    _sound_speech_volume: { opcode: 886, largeOperand: false },
    // 854 obf: bootstrap.zv._rrh
    _sound_synth_rate: { opcode: 118, largeOperand: false },
    // 854 obf: bootstrap.zv._rri
    field_2641: { opcode: 1028, largeOperand: false },
    // 854 obf: bootstrap.zv._rrk
    _email_validation_submit_code: { opcode: 647, largeOperand: false },
    // 854 obf: bootstrap.zv._rrm
    _email_validation_change_address: { opcode: 1158, largeOperand: false },
    // 854 obf: bootstrap.zv._rro
    _email_validation_add_new_address: { opcode: 691, largeOperand: false },
    // 854 obf: bootstrap.zv._rrp
    _friend_setrank: { opcode: 1034, largeOperand: false },
    // 854 obf: bootstrap.zv._rrr
    _friend_setnotes: { opcode: 296, largeOperand: false },
    // 854 obf: bootstrap.zv._rrt
    _friend_add: { opcode: 257, largeOperand: false },
    // 854 obf: bootstrap.zv._rrv
    _friend_del: { opcode: 630, largeOperand: false },
    // 854 obf: bootstrap.zv._rrw
    _ignore_add: { opcode: 1131, largeOperand: false },
    // 854 obf: bootstrap.zv._rry
    _ignore_del: { opcode: 164, largeOperand: false },
    // 854 obf: bootstrap.zv._rsa
    _ignore_setnotes: { opcode: 24, largeOperand: false },
    // 854 obf: bootstrap.zv._rsb
    _clan_kickuser: { opcode: 156, largeOperand: false },
    // 854 obf: bootstrap.zv._rsd
    _clan_joinchat: { opcode: 380, largeOperand: false },
    // 854 obf: bootstrap.zv._rse
    _clan_leavechat: { opcode: 106, largeOperand: false },
    // 854 obf: bootstrap.zv._rsg
    _ignore_add_temp: { opcode: 721, largeOperand: false },
    // 854 obf: bootstrap.zv._rsh
    _affinedclansettings_addbanned_fromchannel: { opcode: 247, largeOperand: false },
    // 854 obf: bootstrap.zv._rsi
    _affinedclansettings_setmuted_fromchannel: { opcode: 99, largeOperand: false },
    // 854 obf: bootstrap.zv._rsj
    _activeclanchannel_kickuser: { opcode: 270, largeOperand: false },
    // 854 obf: bootstrap.zv._rsn
    _oc_findrestart: { opcode: 790, largeOperand: false },
    // 854 obf: bootstrap.zv._rso
    _chat_setfilter: { opcode: 1055, largeOperand: false },
    // 854 obf: bootstrap.zv._rsq
    _chat_sendabusereport: { opcode: 97, largeOperand: false },
    // 854 obf: bootstrap.zv._rss
    _chat_setmode: { opcode: 1098, largeOperand: false },
    // 854 obf: bootstrap.zv._rsu
    _chat_sendpublic: { opcode: 342, largeOperand: false },
    // 854 obf: bootstrap.zv._rsv
    _chat_sendprivate: { opcode: 792, largeOperand: false },
    // 854 obf: bootstrap.zv._rsx
    _activechatphrase_prepare: { opcode: 902, largeOperand: false },
    // 854 obf: bootstrap.zv._rsz
    _activechatphrase_send: { opcode: 114, largeOperand: false },
    // 854 obf: bootstrap.zv._rta
    _activechatphrase_sendprivate: { opcode: 424, largeOperand: false },
    // 854 obf: bootstrap.zv._rtc
    _activechatphrase_setdynamicint: { opcode: 690, largeOperand: false },
    // 854 obf: bootstrap.zv._rte
    _activechatphrase_setdynamicobj: { opcode: 50, largeOperand: false },
    // 854 obf: bootstrap.zv._rtf
    _chatphrase_findrestart: { opcode: 526, largeOperand: false },
    // 854 obf: bootstrap.zv._rtg
    _worldmap_3dview_enable: { opcode: 155, largeOperand: false },
    // 854 obf: bootstrap.zv._rti
    _worldmap_3dview_disable: { opcode: 1032, largeOperand: false },
    // 854 obf: bootstrap.zv._rtj
    _worldmap_3dview_setloddistance: { opcode: 785, largeOperand: false },
    // 854 obf: bootstrap.zv._rtl
    _worldmap_setcategorypriority: { opcode: 385, largeOperand: false },
    // 854 obf: bootstrap.zv._rtm
    _worldmap_3dview_settextfont: { opcode: 1170, largeOperand: false },
    // 854 obf: bootstrap.zv._rtn
    _worldmap_disabletextsize: { opcode: 1027, largeOperand: false },
    // 854 obf: bootstrap.zv._rtp
    _worldmap_disabletype: { opcode: 999, largeOperand: false },
    // 854 obf: bootstrap.zv._rtr
    _worldmap_3dview_setlighting: { opcode: 528, largeOperand: false },
    // 854 obf: bootstrap.zv._rts
    _worldmap_setzoom: { opcode: 659, largeOperand: false },
    // 854 obf: bootstrap.zv._rtt
    _worldmap_setmap: { opcode: 396, largeOperand: false },
    // 854 obf: bootstrap.zv._rtv
    _worldmap_jumptosourcecoord: { opcode: 80, largeOperand: false },
    // 854 obf: bootstrap.zv._rtx
    _worldmap_jumptodisplaycoord: { opcode: 55, largeOperand: false },
    // 854 obf: bootstrap.zv._rtz
    _worldmap_setmap_coord: { opcode: 600, largeOperand: false },
    // 854 obf: bootstrap.zv._rua
    _worldmap_flashelement: { opcode: 946, largeOperand: false },
    // 854 obf: bootstrap.zv._rub
    _worldmap_setmap_coord_override: { opcode: 951, largeOperand: false },
    // 854 obf: bootstrap.zv._rud
    _worldmap_disableelements: { opcode: 520, largeOperand: false },
    // 854 obf: bootstrap.zv._rue
    _worldmap_flashelementcategory: { opcode: 15, largeOperand: false },
    // 854 obf: bootstrap.zv._ruf
    _worldmap_disableelementcategory: { opcode: 235, largeOperand: false },
    // 854 obf: bootstrap.zv._ruh
    _worldmap_disableelement: { opcode: 307, largeOperand: false },
    // 854 obf: bootstrap.zv._ruj
    _worldmap_closemap: { opcode: 949, largeOperand: false },
    // 854 obf: bootstrap.zv._rul
    _fullscreen_exit: { opcode: 1155, largeOperand: false },
    // 854 obf: bootstrap.zv._rum
    _setwindowmode: { opcode: 475, largeOperand: false },
    // 854 obf: bootstrap.zv._run
    _setdefaultwindowmode: { opcode: 1007, largeOperand: false },
    // 854 obf: bootstrap.zv._rup
    _openurl: { opcode: 422, largeOperand: false },
    // 854 obf: bootstrap.zv._ruq
    _urlencode: { opcode: 1183, largeOperand: false },
    // 854 obf: bootstrap.zv._rus
    _spline_new: { opcode: 996, largeOperand: false },
    // 854 obf: bootstrap.zv._rut
    _spline_addpoint: { opcode: 655, largeOperand: false },
    // 854 obf: bootstrap.zv._ruv
    _quit: { opcode: 585, largeOperand: false },
    // 854 obf: bootstrap.zv._ruw
    _openurl_nologin: { opcode: 253, largeOperand: false },
    // 854 obf: bootstrap.zv._ruy
    _writeconsole: { opcode: 1190, largeOperand: false },
    // 854 obf: bootstrap.zv._rva
    _formatminimenu: { opcode: 388, largeOperand: false },
    // 854 obf: bootstrap.zv._rvc
    _defaultminimenu: { opcode: 898, largeOperand: false },
    // 854 obf: bootstrap.zv._rvd
    _setdefaultcursors: { opcode: 83, largeOperand: false },
    // 854 obf: bootstrap.zv._rve
    _sethardcodedopcursors: { opcode: 1010, largeOperand: false },
    // 854 obf: bootstrap.zv._rvf
    _docheat: { opcode: 480, largeOperand: false },
    // 854 obf: bootstrap.zv._rvh
    _notify_accountcreated: { opcode: 456, largeOperand: false },
    // 854 obf: bootstrap.zv._rvi
    _notify_accountcreatestarted: { opcode: 501, largeOperand: false },
    // 854 obf: bootstrap.zv._rvj
    _setsubmenuminlength: { opcode: 901, largeOperand: false },
    // 854 obf: bootstrap.zv._rvk
    _openurl_shim: { opcode: 21, largeOperand: false },
    // 854 obf: bootstrap.zv._rvm
    _cam_moveto: { opcode: 794, largeOperand: false },
    // 854 obf: bootstrap.zv._rvo
    _cam_lookat: { opcode: 1175, largeOperand: false },
    // 854 obf: bootstrap.zv._rvp
    _cam_movealong: { opcode: 85, largeOperand: false },
    // 854 obf: bootstrap.zv._rvq
    _cam_reset: { opcode: 746, largeOperand: false },
    // 854 obf: bootstrap.zv._rvs
    _cam_forceangle: { opcode: 706, largeOperand: false },
    // 854 obf: bootstrap.zv._rvu
    _cam_inc_x: { opcode: 1038, largeOperand: false },
    // 854 obf: bootstrap.zv._rvw
    _cam_dec_x: { opcode: 26, largeOperand: false },
    // 854 obf: bootstrap.zv._rvy
    _cam_inc_y: { opcode: 160, largeOperand: false },
    // 854 obf: bootstrap.zv._rvz
    _cam_dec_y: { opcode: 171, largeOperand: false },
    // 854 obf: bootstrap.zv._rwa
    _cam_setfollowheight: { opcode: 69, largeOperand: false },
    // 854 obf: bootstrap.zv._rwb
    _cam_followcoord: { opcode: 833, largeOperand: false },
    // 854 obf: bootstrap.zv._rwc
    _cam_smoothreset: { opcode: 755, largeOperand: false },
    // 854 obf: bootstrap.zv._rwe
    _cam_removeroof: { opcode: 1102, largeOperand: false },
    // 854 obf: bootstrap.zv._rwg
    _cam2_setlookatmode: { opcode: 290, largeOperand: false },
    // 854 obf: bootstrap.zv._rwi
    _cam2_setpositionmode: { opcode: 841, largeOperand: false },
    // 854 obf: bootstrap.zv._rwk
    _cam2_setlookatacceleration: { opcode: 1070, largeOperand: false },
    // 854 obf: bootstrap.zv._rwl
    _cam2_setpositionacceleration: { opcode: 395, largeOperand: false },
    // 854 obf: bootstrap.zv._rwn
    _cam2_setlookatmaxspeed: { opcode: 1015, largeOperand: false },
    // 854 obf: bootstrap.zv._rwo
    _cam2_setpositionmaxspeed: { opcode: 1076, largeOperand: false },
    // 854 obf: bootstrap.zv._rwq
    _cam2_setdepthplanes: { opcode: 1065, largeOperand: false },
    // 854 obf: bootstrap.zv._rws
    _cam2_setfieldofview: { opcode: 879, largeOperand: false },
    // 854 obf: bootstrap.zv._rwt
    _cam2_setlookatpoint_point: { opcode: 200, largeOperand: false },
    // 854 obf: bootstrap.zv._rwv
    _cam2_setpositionpoint_point: { opcode: 926, largeOperand: false },
    // 854 obf: bootstrap.zv._rwx
    _cam2_getpositionpoint_point: { opcode: 592, largeOperand: false },
    // 854 obf: bootstrap.zv._rwy
    _cam2_setlookatentity_player: { opcode: 871, largeOperand: false },
    // 854 obf: bootstrap.zv._rxa
    _cam2_setlookatentity_npc: { opcode: 930, largeOperand: false },
    // 854 obf: bootstrap.zv._rxb
    _cam2_setpositionentity_player: { opcode: 31, largeOperand: false },
    // 854 obf: bootstrap.zv._rxd
    _cam2_setpositionentity_npc: { opcode: 675, largeOperand: false },
    // 854 obf: bootstrap.zv._rxe
    _cam2_setfieldofviewscreen: { opcode: 974, largeOperand: false },
    // 854 obf: bootstrap.zv._rxf
    _cam2_setpositionspline_spline: { opcode: 667, largeOperand: false },
    // 854 obf: bootstrap.zv._rxh
    _cam2_setlookatspline_spline: { opcode: 329, largeOperand: false },
    // 854 obf: bootstrap.zv._rxi
    _cam2_removeeffect: { opcode: 979, largeOperand: false },
    // 854 obf: bootstrap.zv._rxk
    _cam2_removealleffects: { opcode: 850, largeOperand: false },
    // 854 obf: bootstrap.zv._rxm
    _cam2_setlookatacceleration_axis: { opcode: 1025, largeOperand: false },
    // 854 obf: bootstrap.zv._rxn
    _cam2_setpositionacceleration_axis: { opcode: 891, largeOperand: false },
    // 854 obf: bootstrap.zv._rxo
    _cam2_setlookatmaxspeed_axis: { opcode: 1117, largeOperand: false },
    // 854 obf: bootstrap.zv._rxq
    _cam2_setpositionmaxspeed_axis: { opcode: 218, largeOperand: false },
    // 854 obf: bootstrap.zv._rxs
    _cam2_setcollisionmode: { opcode: 431, largeOperand: false },
    // 854 obf: bootstrap.zv._rxt
    _cam2_setpositionpointcollision: { opcode: 1213, largeOperand: false },
    // 854 obf: bootstrap.zv._rxu
    _cam2_updateeffect_ztilt: { opcode: 1145, largeOperand: false },
    // 854 obf: bootstrap.zv._rxw
    _cam2_settraildistance: { opcode: 259, largeOperand: false },
    // 854 obf: bootstrap.zv._rxx
    _cam2_setlinearmovementmode: { opcode: 1030, largeOperand: false },
    // 854 obf: bootstrap.zv._rxy
    _cam2_setspringproperties: { opcode: 761, largeOperand: false },
    // 854 obf: bootstrap.zv._rya
    _cam2_setlookatangularinterpolation: { opcode: 19, largeOperand: false },
    // 854 obf: bootstrap.zv._ryb
    _cam2_setpositionangularinterpolation: { opcode: 701, largeOperand: false },
    // 854 obf: bootstrap.zv._ryc
    _cam2_setlookatspringproperties: { opcode: 653, largeOperand: false },
    // 854 obf: bootstrap.zv._rye
    _cam2_setpositionspringproperties: { opcode: 538, largeOperand: false },
    // 854 obf: bootstrap.zv._ryg
    _cam2_enable: { opcode: 715, largeOperand: false },
    // 854 obf: bootstrap.zv._ryh
    _cam2_setsnapdistances: { opcode: 214, largeOperand: false },
    // 854 obf: bootstrap.zv._ryj
    _cam2_resetsnapdistances: { opcode: 238, largeOperand: false },
    // 854 obf: bootstrap.zv._ryl
    _login_request: { opcode: 671, largeOperand: false },
    // 854 obf: bootstrap.zv._ryn
    _cam2_setlookatorientation_vector: { opcode: 217, largeOperand: false },
    // 854 obf: bootstrap.zv._ryo
    _cam2_setlookatorientation_xrotation: { opcode: 614, largeOperand: false },
    // 854 obf: bootstrap.zv._ryq
    _cam2_setlookatorientation_yrotation: { opcode: 1220, largeOperand: false },
    // 854 obf: bootstrap.zv._rys
    _cam2_setlookatorientation_xmovement: { opcode: 419, largeOperand: false },
    // 854 obf: bootstrap.zv._ryu
    _cam2_setlookatorientation_zmovement: { opcode: 1208, largeOperand: false },
    // 854 obf: bootstrap.zv._ryw
    _cam2_setlookatorientation_maxdistanceclamping: { opcode: 1123, largeOperand: false },
    // 854 obf: bootstrap.zv._ryy
    _login_continue: { opcode: 305, largeOperand: false },
    // 854 obf: bootstrap.zv._rza
    _login_resetreply: { opcode: 406, largeOperand: false },
    // 854 obf: bootstrap.zv._rzc
    _resend_uid_passport_request: { opcode: 230, largeOperand: false },
    // 854 obf: bootstrap.zv._rze
    _create_availablerequest: { opcode: 35, largeOperand: false },
    // 854 obf: bootstrap.zv._rzf
    _create_name_availablerequest: { opcode: 919, largeOperand: false },
    // 854 obf: bootstrap.zv._rzh
    _create_suggest_name_request: { opcode: 1189, largeOperand: false },
    // 854 obf: bootstrap.zv._rzi
    _create_createrequest: { opcode: 842, largeOperand: false },
    // 854 obf: bootstrap.zv._rzj
    _create_connectrequest: { opcode: 496, largeOperand: false },
    // 854 obf: bootstrap.zv._rzl
    _create_step_reached: { opcode: 138, largeOperand: false },
    // 854 obf: bootstrap.zv._rzn
    _lobby_entergame: { opcode: 552, largeOperand: false },
    // 854 obf: bootstrap.zv._rzo
    _lobby_enterlobby: { opcode: 760, largeOperand: false },
    // 854 obf: bootstrap.zv._rzp
    _lobby_leavelobby: { opcode: 198, largeOperand: false },
    // 854 obf: bootstrap.zv._rzr
    _create_setunder13: { opcode: 984, largeOperand: false },
    // 854 obf: bootstrap.zv._rzt
    _login_cancel: { opcode: 70, largeOperand: false },
    // 854 obf: bootstrap.zv._rzu
    _login_request_social_network: { opcode: 4, largeOperand: false },
    // 854 obf: bootstrap.zv._rzv
    _lobby_enterlobby_social_network: { opcode: 603, largeOperand: false },
    // 854 obf: bootstrap.zv._rzw
    _detail_brightness: { opcode: 1094, largeOperand: false },
    // 854 obf: bootstrap.zv._rzy
    _detail_removeroofs_option: { opcode: 464, largeOperand: false },
    // 854 obf: bootstrap.zv._saa
    _detail_grounddecor_on: { opcode: 59, largeOperand: false },
    // 854 obf: bootstrap.zv._sab
    _detail_idleanims_many: { opcode: 269, largeOperand: false },
    // 854 obf: bootstrap.zv._sad
    _detail_flickering_on: { opcode: 1182, largeOperand: false },
    // 854 obf: bootstrap.zv._saf
    _detail_spotshadows_on: { opcode: 284, largeOperand: false },
    // 854 obf: bootstrap.zv._sah
    _detail_hardshadows: { opcode: 436, largeOperand: false },
    // 854 obf: bootstrap.zv._sai
    _detail_shadowquality: { opcode: 915, largeOperand: false },
    // 854 obf: bootstrap.zv._saj
    _detail_lightdetail_high: { opcode: 934, largeOperand: false },
    // 854 obf: bootstrap.zv._sal
    _detail_waterdetail_high: { opcode: 193, largeOperand: false },
    // 854 obf: bootstrap.zv._san
    _detail_fog_on: { opcode: 36, largeOperand: false },
    // 854 obf: bootstrap.zv._sap
    _detail_antialiasing: { opcode: 725, largeOperand: false },
    // 854 obf: bootstrap.zv._saq
    _detail_antialiasing_quality: { opcode: 450, largeOperand: false },
    // 854 obf: bootstrap.zv._sar
    _detail_stereo: { opcode: 1009, largeOperand: false },
    // 854 obf: bootstrap.zv._sas
    _detail_soundvol: { opcode: 786, largeOperand: false },
    // 854 obf: bootstrap.zv._sau
    _detail_musicvol: { opcode: 23, largeOperand: false },
    // 854 obf: bootstrap.zv._saw
    _detail_bgsoundvol: { opcode: 666, largeOperand: false },
    // 854 obf: bootstrap.zv._say
    _detail_removeroofs_option_override: { opcode: 914, largeOperand: false },
    // 854 obf: bootstrap.zv._saz
    _detail_particles: { opcode: 1164, largeOperand: false },
    // 854 obf: bootstrap.zv._sba
    _detail_antialiasing_default: { opcode: 426, largeOperand: false },
    // 854 obf: bootstrap.zv._sbc
    _detail_buildarea: { opcode: 544, largeOperand: false },
    // 854 obf: bootstrap.zv._sbd
    _detail_bloom: { opcode: 335, largeOperand: false },
    // 854 obf: bootstrap.zv._sbe
    _detail_customcursors: { opcode: 1133, largeOperand: false },
    // 854 obf: bootstrap.zv._sbg
    _detail_idleanims: { opcode: 504, largeOperand: false },
    // 854 obf: bootstrap.zv._sbi
    _detail_groundblending: { opcode: 394, largeOperand: false },
    // 854 obf: bootstrap.zv._sbj
    _detail_toolkit: { opcode: 766, largeOperand: false },
    // 854 obf: bootstrap.zv._sbk
    _detail_toolkit_default: { opcode: 451, largeOperand: false },
    // 854 obf: bootstrap.zv._sbl
    _detail_cpuusage: { opcode: 236, largeOperand: false },
    // 854 obf: bootstrap.zv._sbn
    _detail_texturing: { opcode: 142, largeOperand: false },
    // 854 obf: bootstrap.zv._sbo
    _detail_maxscreensize: { opcode: 163, largeOperand: false },
    // 854 obf: bootstrap.zv._sbp
    _detail_speechvol: { opcode: 517, largeOperand: false },
    // 854 obf: bootstrap.zv._sbq
    _detail_loginvol: { opcode: 947, largeOperand: false },
    // 854 obf: bootstrap.zv._sbr
    _detail_loadingscreentype: { opcode: 788, largeOperand: false },
    // 854 obf: bootstrap.zv._sbs
    _detail_drawdistance: { opcode: 1042, largeOperand: false },
    // 854 obf: bootstrap.zv._sbu
    _detail_skydetail: { opcode: 993, largeOperand: false },
    // 854 obf: bootstrap.zv._sbv
    _detail_animdetail: { opcode: 782, largeOperand: false },
    // 854 obf: bootstrap.zv._sbw
    _detail_diskcachesize: { opcode: 375, largeOperand: false },
    // 854 obf: bootstrap.zv._sbx
    _viewport_setfov: { opcode: 204, largeOperand: false },
    // 854 obf: bootstrap.zv._sby
    _viewport_setzoom: { opcode: 1012, largeOperand: false },
    // 854 obf: bootstrap.zv._sbz
    _viewport_clampfov: { opcode: 9, largeOperand: false },
    // 854 obf: bootstrap.zv._sca
    _worldlist_sort: { opcode: 1037, largeOperand: false },
    // 854 obf: bootstrap.zv._scc
    _worldlist_autoworld: { opcode: 1216, largeOperand: false },
    // 854 obf: bootstrap.zv._sce
    _worldlist_pingworlds: { opcode: 995, largeOperand: false },
    // 854 obf: bootstrap.zv._scf
    _if_debug_button1: { opcode: 1029, largeOperand: false },
    // 854 obf: bootstrap.zv._scg
    _if_debug_button2: { opcode: 865, largeOperand: false },
    // 854 obf: bootstrap.zv._sch
    _if_debug_button3: { opcode: 795, largeOperand: false },
    // 854 obf: bootstrap.zv._sci
    _if_debug_button4: { opcode: 1100, largeOperand: false },
    // 854 obf: bootstrap.zv._sck
    _if_debug_button5: { opcode: 777, largeOperand: false },
    // 854 obf: bootstrap.zv._scm
    _if_debug_button6: { opcode: 506, largeOperand: false },
    // 854 obf: bootstrap.zv._scn
    _if_debug_button7: { opcode: 453, largeOperand: false },
    // 854 obf: bootstrap.zv._scp
    _if_debug_button8: { opcode: 353, largeOperand: false },
    // 854 obf: bootstrap.zv._scr
    _if_debug_button9: { opcode: 636, largeOperand: false },
    // 854 obf: bootstrap.zv._sct
    _if_debug_button10: { opcode: 3, largeOperand: false },
    // 854 obf: bootstrap.zv._scu
    _if_debug_target: { opcode: 251, largeOperand: false },
    // 854 obf: bootstrap.zv._scv
    _if_triggerop: { opcode: 1149, largeOperand: false },
    // 854 obf: bootstrap.zv._scx
    _cc_triggerop: { opcode: 683, largeOperand: false },
    // 854 obf: bootstrap.zv._scz
    _force_interface_drag: { opcode: 836, largeOperand: false },
    // 854 obf: bootstrap.zv._sdb
    _cancel_interface_drag: { opcode: 961, largeOperand: false },
    // 854 obf: bootstrap.zv._sdd
    _targetmode_active: { opcode: 117, largeOperand: false },
    // 854 obf: bootstrap.zv._sde
    _targetmode_cancel: { opcode: 632, largeOperand: false },
    // 854 obf: bootstrap.zv._sdf
    _autosetup_sethigh: { opcode: 308, largeOperand: false },
    // 854 obf: bootstrap.zv._sdg
    _autosetup_setmedium: { opcode: 629, largeOperand: false },
    // 854 obf: bootstrap.zv._sdi
    _autosetup_setlow: { opcode: 749, largeOperand: false },
    // 854 obf: bootstrap.zv._sdk
    _autosetup_setmin: { opcode: 739, largeOperand: false },
    // 854 obf: bootstrap.zv._sdl
    _autosetup_setcustom: { opcode: 661, largeOperand: false },
    // 854 obf: bootstrap.zv._sdn
    _autosetup_blackflaglast: { opcode: 272, largeOperand: false },
    // 854 obf: bootstrap.zv._sdp
    _video_advert_force_remove: { opcode: 968, largeOperand: false },
    // 854 obf: bootstrap.zv._sdr
    _video_advert_allow_skip: { opcode: 376, largeOperand: false },
    // 854 obf: bootstrap.zv._sdt
    _bug_report: { opcode: 359, largeOperand: false },
    // 854 obf: bootstrap.zv._sdu
    _array_sort: { opcode: 1005, largeOperand: false },
    // 854 obf: bootstrap.zv._sdw
    _cc_find: { opcode: 1077, largeOperand: false },
    // 854 obf: bootstrap.zv._sdx
    _if_find: { opcode: 318, largeOperand: false },
    // 854 obf: bootstrap.zv._sdy
    _cc_getx: { opcode: 64, largeOperand: false },
    // 854 obf: bootstrap.zv._sea
    _cc_gety: { opcode: 935, largeOperand: false },
    // 854 obf: bootstrap.zv._seb
    _cc_getwidth: { opcode: 1218, largeOperand: false },
    // 854 obf: bootstrap.zv._sed
    _cc_getheight: { opcode: 1093, largeOperand: false },
    // 854 obf: bootstrap.zv._sef
    _cc_gethide: { opcode: 479, largeOperand: false },
    // 854 obf: bootstrap.zv._seg
    _cc_getlayer: { opcode: 1142, largeOperand: false },
    // 854 obf: bootstrap.zv._sei
    _cc_getparentlayer: { opcode: 72, largeOperand: false },
    // 854 obf: bootstrap.zv._sej
    _cc_getcolour: { opcode: 923, largeOperand: false },
    // 854 obf: bootstrap.zv._sel
    _cc_getscrollx: { opcode: 263, largeOperand: false },
    // 854 obf: bootstrap.zv._sen
    _cc_getscrolly: { opcode: 727, largeOperand: false },
    // 854 obf: bootstrap.zv._seo
    _cc_gettext: { opcode: 332, largeOperand: false },
    // 854 obf: bootstrap.zv._ses
    _cc_getscrollwidth: { opcode: 76, largeOperand: false },
    // 854 obf: bootstrap.zv._seu
    _cc_getscrollheight: { opcode: 161, largeOperand: false },
    // 854 obf: bootstrap.zv._sev
    _cc_getmodelzoom: { opcode: 872, largeOperand: false },
    // 854 obf: bootstrap.zv._sex
    _cc_getmodelangle_x: { opcode: 740, largeOperand: false },
    // 854 obf: bootstrap.zv._sez
    _cc_getmodelangle_z: { opcode: 1097, largeOperand: false },
    // 854 obf: bootstrap.zv._sfa
    _cc_getmodelangle_y: { opcode: 543, largeOperand: false },
    // 854 obf: bootstrap.zv._sfb
    _cc_gettrans: { opcode: 358, largeOperand: false },
    // 854 obf: bootstrap.zv._sfc
    _cc_getmodelxof: { opcode: 611, largeOperand: false },
    // 854 obf: bootstrap.zv._sfd
    _cc_getmodelyof: { opcode: 93, largeOperand: false },
    // 854 obf: bootstrap.zv._sfe
    _cc_getgraphic: { opcode: 1104, largeOperand: false },
    // 854 obf: bootstrap.zv._sff
    _cc_param: { opcode: 1219, largeOperand: false },
    // 854 obf: bootstrap.zv._sfh
    _cc_get2dangle: { opcode: 597, largeOperand: false },
    // 854 obf: bootstrap.zv._sfi
    _cc_getmodel: { opcode: 952, largeOperand: false },
    // 854 obf: bootstrap.zv._sfk
    _cc_getfontgraphic: { opcode: 555, largeOperand: false },
    // 854 obf: bootstrap.zv._sfl
    _cc_getgraphicdimensions: { opcode: 109, largeOperand: false },
    // 854 obf: bootstrap.zv._sfm
    _cc_getfontmetrics: { opcode: 1191, largeOperand: false },
    // 854 obf: bootstrap.zv._sfo
    _cc_getinvobject: { opcode: 1195, largeOperand: false },
    // 854 obf: bootstrap.zv._sfq
    _cc_getinvcount: { opcode: 313, largeOperand: false },
    // 854 obf: bootstrap.zv._sfr
    _cc_getid: { opcode: 1057, largeOperand: false },
    // 854 obf: bootstrap.zv._sfs
    _cc_gettargetmask: { opcode: 751, largeOperand: false },
    // 854 obf: bootstrap.zv._sfu
    _cc_getop: { opcode: 1221, largeOperand: false },
    // 854 obf: bootstrap.zv._sfv
    _cc_getopbase: { opcode: 708, largeOperand: false },
    // 854 obf: bootstrap.zv._sfw
    _cc_getcharindexatpos: { opcode: 834, largeOperand: false },
    // 854 obf: bootstrap.zv._sfx
    _cc_getcharposatindex: { opcode: 227, largeOperand: false },
    // 854 obf: bootstrap.zv._sfy
    _if_getx: { opcode: 211, largeOperand: false },
    // 854 obf: bootstrap.zv._sfz
    _if_gety: { opcode: 663, largeOperand: false },
    // 854 obf: bootstrap.zv._sgb
    _if_getwidth: { opcode: 811, largeOperand: false },
    // 854 obf: bootstrap.zv._sgc
    _if_getheight: { opcode: 449, largeOperand: false },
    // 854 obf: bootstrap.zv._sge
    _if_gethide: { opcode: 726, largeOperand: false },
    // 854 obf: bootstrap.zv._sgg
    _if_getlayer: { opcode: 620, largeOperand: false },
    // 854 obf: bootstrap.zv._sgi
    _if_getparentlayer: { opcode: 340, largeOperand: false },
    // 854 obf: bootstrap.zv._sgk
    _if_getcolour: { opcode: 1168, largeOperand: false },
    // 854 obf: bootstrap.zv._sgm
    _if_getscrollx: { opcode: 982, largeOperand: false },
    // 854 obf: bootstrap.zv._sgn
    _if_getscrolly: { opcode: 869, largeOperand: false },
    // 854 obf: bootstrap.zv._sgo
    _if_gettext: { opcode: 796, largeOperand: false },
    // 854 obf: bootstrap.zv._sgq
    _if_getscrollwidth: { opcode: 604, largeOperand: false },
    // 854 obf: bootstrap.zv._sgs
    _if_getscrollheight: { opcode: 1203, largeOperand: false },
    // 854 obf: bootstrap.zv._sgu
    _if_getmodelzoom: { opcode: 374, largeOperand: false },
    // 854 obf: bootstrap.zv._sgw
    _if_getmodelangle_x: { opcode: 662, largeOperand: false },
    // 854 obf: bootstrap.zv._sgy
    _if_getmodelangle_z: { opcode: 1087, largeOperand: false },
    // 854 obf: bootstrap.zv._sha
    _if_getmodelangle_y: { opcode: 1000, largeOperand: false },
    // 854 obf: bootstrap.zv._shb
    _if_gettrans: { opcode: 463, largeOperand: false },
    // 854 obf: bootstrap.zv._shc
    _if_getmodelxof: { opcode: 846, largeOperand: false },
    // 854 obf: bootstrap.zv._she
    _if_getmodelyof: { opcode: 989, largeOperand: false },
    // 854 obf: bootstrap.zv._shf
    _if_getgraphic: { opcode: 837, largeOperand: false },
    // 854 obf: bootstrap.zv._shh
    _if_get2dangle: { opcode: 601, largeOperand: false },
    // 854 obf: bootstrap.zv._shi
    _if_getmodel: { opcode: 806, largeOperand: false },
    // 854 obf: bootstrap.zv._shk
    _if_getfontgraphic: { opcode: 983, largeOperand: false },
    // 854 obf: bootstrap.zv._shl
    _if_getgraphicdimensions: { opcode: 509, largeOperand: false },
    // 854 obf: bootstrap.zv._shn
    _if_getfontmetrics: { opcode: 1150, largeOperand: false },
    // 854 obf: bootstrap.zv._sho
    _if_getinvobject: { opcode: 223, largeOperand: false },
    // 854 obf: bootstrap.zv._shp
    _if_getinvcount: { opcode: 183, largeOperand: false },
    // 854 obf: bootstrap.zv._shq
    _if_hassub: { opcode: 748, largeOperand: false },
    // 854 obf: bootstrap.zv._shr
    _if_getnextsubid: { opcode: 950, largeOperand: false },
    // 854 obf: bootstrap.zv._sht
    _if_hassubmodal: { opcode: 18, largeOperand: false },
    // 854 obf: bootstrap.zv._shv
    _if_hassuboverlay: { opcode: 391, largeOperand: false },
    // 854 obf: bootstrap.zv._shw
    _if_gettargetmask: { opcode: 245, largeOperand: false },
    // 854 obf: bootstrap.zv._shx
    _if_getop: { opcode: 143, largeOperand: false },
    // 854 obf: bootstrap.zv._shy
    _if_getopbase: { opcode: 141, largeOperand: false },
    // 854 obf: bootstrap.zv._sia
    _if_getcharindexatpos: { opcode: 1018, largeOperand: false },
    // 854 obf: bootstrap.zv._sic
    _if_getcharposatindex: { opcode: 1081, largeOperand: false },
    // 854 obf: bootstrap.zv._sie
    _clientclock: { opcode: 807, largeOperand: false },
    // 854 obf: bootstrap.zv._sif
    _inv_getobj: { opcode: 853, largeOperand: false },
    // 854 obf: bootstrap.zv._sig
    _inv_getnum: { opcode: 771, largeOperand: false },
    // 854 obf: bootstrap.zv._sii
    _inv_total: { opcode: 924, largeOperand: false },
    // 854 obf: bootstrap.zv._sij
    _inv_totalcat: { opcode: 455, largeOperand: false },
    // 854 obf: bootstrap.zv._sil
    _inv_size: { opcode: 173, largeOperand: false },
    // 854 obf: bootstrap.zv._sio
    _inv_stockbase: { opcode: 197, largeOperand: false },
    // 854 obf: bootstrap.zv._sip
    _stat: { opcode: 627, largeOperand: false },
    // 854 obf: bootstrap.zv._sir
    _stat_base: { opcode: 656, largeOperand: false },
    // 854 obf: bootstrap.zv._sis
    _stat_visible_xp: { opcode: 134, largeOperand: false },
    // 854 obf: bootstrap.zv._siu
    _stat_base_actual: { opcode: 1143, largeOperand: false },
    // 854 obf: bootstrap.zv._siw
    _stat_visible_xp_actual: { opcode: 737, largeOperand: false },
    // 854 obf: bootstrap.zv._siy
    _facing_fine: { opcode: 1056, largeOperand: false },
    // 854 obf: bootstrap.zv._siz
    _coord: { opcode: 1045, largeOperand: false },
    // 854 obf: bootstrap.zv._sja
    _coordx: { opcode: 674, largeOperand: false },
    // 854 obf: bootstrap.zv._sjc
    _coordy: { opcode: 635, largeOperand: false },
    // 854 obf: bootstrap.zv._sjd
    _coordz: { opcode: 686, largeOperand: false },
    // 854 obf: bootstrap.zv._sjf
    _coord_fine: { opcode: 696, largeOperand: false },
    // 854 obf: bootstrap.zv._sjh
    _coordx_fine: { opcode: 551, largeOperand: false },
    // 854 obf: bootstrap.zv._sji
    _coordy_fine: { opcode: 1146, largeOperand: false },
    // 854 obf: bootstrap.zv._sjk
    _coordz_fine: { opcode: 581, largeOperand: false },
    // 854 obf: bootstrap.zv._sjm
    _coordlevel_fine: { opcode: 681, largeOperand: false },
    // 854 obf: bootstrap.zv._sjo
    _movecoord_fine: { opcode: 131, largeOperand: false },
    // 854 obf: bootstrap.zv._sjq
    _coord_gridtofine: { opcode: 943, largeOperand: false },
    // 854 obf: bootstrap.zv._sjr
    _coord_finetogrid: { opcode: 261, largeOperand: false },
    // 854 obf: bootstrap.zv._sjt
    _map_members: { opcode: 468, largeOperand: false },
    // 854 obf: bootstrap.zv._sjv
    _map_preload: { opcode: 510, largeOperand: false },
    // 854 obf: bootstrap.zv._sjx
    _map_loadedpercent: { opcode: 466, largeOperand: false },
    // 854 obf: bootstrap.zv._sjy
    _invother_getobj: { opcode: 664, largeOperand: false },
    // 854 obf: bootstrap.zv._sjz
    _invother_getnum: { opcode: 860, largeOperand: false },
    // 854 obf: bootstrap.zv._ska
    _invother_total: { opcode: 539, largeOperand: false },
    // 854 obf: bootstrap.zv._skc
    _staffmodlevel: { opcode: 988, largeOperand: false },
    // 854 obf: bootstrap.zv._skd
    _reboottimer: { opcode: 336, largeOperand: false },
    // 854 obf: bootstrap.zv._skf
    _map_world: { opcode: 650, largeOperand: false },
    // 854 obf: bootstrap.zv._skh
    _runenergy_visible: { opcode: 5, largeOperand: false },
    // 854 obf: bootstrap.zv._ski
    _runweight_visible: { opcode: 188, largeOperand: false },
    // 854 obf: bootstrap.zv._skj
    _playermod: { opcode: 343, largeOperand: false },
    // 854 obf: bootstrap.zv._skk
    _playermodlevel: { opcode: 937, largeOperand: false },
    // 854 obf: bootstrap.zv._skm
    _playermember: { opcode: 98, largeOperand: false },
    // 854 obf: bootstrap.zv._sko
    _comlevel_active: { opcode: 89, largeOperand: false },
    // 854 obf: bootstrap.zv._skq
    _gender: { opcode: 965, largeOperand: false },
    // 854 obf: bootstrap.zv._sks
    _map_quickchat: { opcode: 1107, largeOperand: false },
    // 854 obf: bootstrap.zv._skt
    _inv_freespace: { opcode: 805, largeOperand: false },
    // 854 obf: bootstrap.zv._skv
    _inv_totalparam: { opcode: 281, largeOperand: false },
    // 854 obf: bootstrap.zv._skw
    _inv_totalparam_stack: { opcode: 1026, largeOperand: false },
    // 854 obf: bootstrap.zv._skx
    _map_lang: { opcode: 364, largeOperand: false },
    // 854 obf: bootstrap.zv._sky
    _movecoord: { opcode: 1171, largeOperand: false },
    // 854 obf: bootstrap.zv._skz
    _affiliate: { opcode: 809, largeOperand: false },
    // 854 obf: bootstrap.zv._sla
    _profile_cpu: { opcode: 29, largeOperand: false },
    // 854 obf: bootstrap.zv._slb
    _playerdemo: { opcode: 437, largeOperand: false },
    // 854 obf: bootstrap.zv._sld
    _applet_hasfocus: { opcode: 477, largeOperand: false },
    // 854 obf: bootstrap.zv._slf
    _frombilling: { opcode: 639, largeOperand: false },
    // 854 obf: bootstrap.zv._slg
    _get_mousex: { opcode: 784, largeOperand: false },
    // 854 obf: bootstrap.zv._slh
    _get_mousey: { opcode: 575, largeOperand: false },
    // 854 obf: bootstrap.zv._sli
    _get_active_minimenu_entry: { opcode: 1083, largeOperand: false },
    // 854 obf: bootstrap.zv._slj
    _get_second_minimenu_entry: { opcode: 48, largeOperand: false },
    // 854 obf: bootstrap.zv._sll
    _get_minimenu_length: { opcode: 202, largeOperand: false },
    // 854 obf: bootstrap.zv._sln
    _npc_find_active_minimenu_entry: { opcode: 79, largeOperand: false },
    // 854 obf: bootstrap.zv._slp
    _player_find_active_minimenu_entry: { opcode: 680, largeOperand: false },
    // 854 obf: bootstrap.zv._slr
    _get_currentcursor: { opcode: 199, largeOperand: false },
    // 854 obf: bootstrap.zv._sls
    _get_selfyangle: { opcode: 1130, largeOperand: false },
    // 854 obf: bootstrap.zv._slu
    _map_isowner: { opcode: 1092, largeOperand: false },
    // 854 obf: bootstrap.zv._slw
    _get_mousebuttons: { opcode: 127, largeOperand: false },
    // 854 obf: bootstrap.zv._slx
    _self_player_uid: { opcode: 103, largeOperand: false },
    // 854 obf: bootstrap.zv._sly
    _get_minimenu_target: { opcode: 519, largeOperand: false },
    // 854 obf: bootstrap.zv._slz
    _enum_string: { opcode: 644, largeOperand: false },
    // 854 obf: bootstrap.zv._sma
    _enum: { opcode: 113, largeOperand: false },
    // 854 obf: bootstrap.zv._smc
    _enum_hasoutput: { opcode: 111, largeOperand: false },
    // 854 obf: bootstrap.zv._sme
    _enum_hasoutput_string: { opcode: 241, largeOperand: false },
    // 854 obf: bootstrap.zv._smg
    _enum_getoutputcount: { opcode: 410, largeOperand: false },
    // 854 obf: bootstrap.zv._smi
    _enum_getreversecount: { opcode: 1187, largeOperand: false },
    // 854 obf: bootstrap.zv._smk
    _enum_getreversecount_string: { opcode: 110, largeOperand: false },
    // 854 obf: bootstrap.zv._sml
    _enum_getreverseindex: { opcode: 194, largeOperand: false },
    // 854 obf: bootstrap.zv._smn
    _enum_getreverseindex_string: { opcode: 830, largeOperand: false },
    // 854 obf: bootstrap.zv._smp
    _friend_count: { opcode: 470, largeOperand: false },
    // 854 obf: bootstrap.zv._smq
    _friend_getname: { opcode: 606, largeOperand: false },
    // 854 obf: bootstrap.zv._smr
    _friend_getworld: { opcode: 148, largeOperand: false },
    // 854 obf: bootstrap.zv._sms
    _friend_getrank: { opcode: 1058, largeOperand: false },
    // 854 obf: bootstrap.zv._smt
    _friend_getnotes: { opcode: 345, largeOperand: false },
    // 854 obf: bootstrap.zv._smu
    _friend_getworldflags: { opcode: 408, largeOperand: false },
    // 854 obf: bootstrap.zv._smv
    _friend_test: { opcode: 28, largeOperand: false },
    // 854 obf: bootstrap.zv._smx
    _friend_getworldname: { opcode: 932, largeOperand: false },
    // 854 obf: bootstrap.zv._smz
    _clan_getchatdisplayname: { opcode: 427, largeOperand: false },
    // 854 obf: bootstrap.zv._snb
    _clan_getchatcount: { opcode: 572, largeOperand: false },
    // 854 obf: bootstrap.zv._snd
    _clan_getchatusername: { opcode: 700, largeOperand: false },
    // 854 obf: bootstrap.zv._snf
    _clan_getchatuserworld: { opcode: 1138, largeOperand: false },
    // 854 obf: bootstrap.zv._snh
    _clan_getchatuserrank: { opcode: 428, largeOperand: false },
    // 854 obf: bootstrap.zv._sni
    _clan_getchatminkick: { opcode: 252, largeOperand: false },
    // 854 obf: bootstrap.zv._snj
    _clan_getchatrank: { opcode: 414, largeOperand: false },
    // 854 obf: bootstrap.zv._snl
    _ignore_count: { opcode: 289, largeOperand: false },
    // 854 obf: bootstrap.zv._snn
    _ignore_getname: { opcode: 283, largeOperand: false },
    // 854 obf: bootstrap.zv._sno
    _ignore_getnotes: { opcode: 1014, largeOperand: false },
    // 854 obf: bootstrap.zv._snq
    _ignore_test: { opcode: 832, largeOperand: false },
    // 854 obf: bootstrap.zv._sns
    _clan_isself: { opcode: 1059, largeOperand: false },
    // 854 obf: bootstrap.zv._snt
    _clan_getchatownername: { opcode: 1188, largeOperand: false },
    // 854 obf: bootstrap.zv._snu
    _clan_getchatuserworldname: { opcode: 448, largeOperand: false },
    // 854 obf: bootstrap.zv._snv
    _friend_platform: { opcode: 34, largeOperand: false },
    // 854 obf: bootstrap.zv._snx
    _friend_getslotfromname: { opcode: 361, largeOperand: false },
    // 854 obf: bootstrap.zv._sny
    _ignore_getslotfromname: { opcode: 742, largeOperand: false },
    // 854 obf: bootstrap.zv._snz
    _playercountry: { opcode: 756, largeOperand: false },
    // 854 obf: bootstrap.zv._sob
    _ignore_is_temp: { opcode: 916, largeOperand: false },
    // 854 obf: bootstrap.zv._soc
    _clan_getchatusername_unfiltered: { opcode: 743, largeOperand: false },
    // 854 obf: bootstrap.zv._soe
    _ignore_getname_unfiltered: { opcode: 678, largeOperand: false },
    // 854 obf: bootstrap.zv._sof
    _friend_is_referrer: { opcode: 744, largeOperand: false },
    // 854 obf: bootstrap.zv._soh
    _friend_is_referred: { opcode: 274, largeOperand: false },
    // 854 obf: bootstrap.zv._soi
    _activeclansettings_find_listened: { opcode: 868, largeOperand: false },
    // 854 obf: bootstrap.zv._sok
    _activeclansettings_find_affined: { opcode: 86, largeOperand: false },
    // 854 obf: bootstrap.zv._som
    _activeclansettings_getclanname: { opcode: 829, largeOperand: false },
    // 854 obf: bootstrap.zv._soo
    _activeclansettings_getallowunaffined: { opcode: 39, largeOperand: false },
    // 854 obf: bootstrap.zv._sop
    _activeclansettings_getranktalk: { opcode: 549, largeOperand: false },
    // 854 obf: bootstrap.zv._soq
    _activeclansettings_getrankkick: { opcode: 42, largeOperand: false },
    // 854 obf: bootstrap.zv._sor
    _activeclansettings_getranklootshare: { opcode: 41, largeOperand: false },
    // 854 obf: bootstrap.zv._sos
    _activeclansettings_getcoinshare: { opcode: 1148, largeOperand: false },
    // 854 obf: bootstrap.zv._sot
    _activeclansettings_getaffinedcount: { opcode: 693, largeOperand: false },
    // 854 obf: bootstrap.zv._sov
    _activeclansettings_getaffineddisplayname: { opcode: 709, largeOperand: false },
    // 854 obf: bootstrap.zv._sow
    _activeclansettings_getaffinedrank: { opcode: 536, largeOperand: false },
    // 854 obf: bootstrap.zv._sox
    _activeclansettings_getaffinedmuted: { opcode: 851, largeOperand: false },
    // 854 obf: bootstrap.zv._soz
    _activeclansettings_getbannedcount: { opcode: 863, largeOperand: false },
    // 854 obf: bootstrap.zv._spa
    _activeclansettings_getbanneddisplayname: { opcode: 590, largeOperand: false },
    // 854 obf: bootstrap.zv._spb
    _activeclansettings_getaffinedextrainfo: { opcode: 56, largeOperand: false },
    // 854 obf: bootstrap.zv._spc
    _activeclansettings_getcurrentowner_slot: { opcode: 735, largeOperand: false },
    // 854 obf: bootstrap.zv._spe
    _activeclansettings_getreplacementowner_slot: { opcode: 607, largeOperand: false },
    // 854 obf: bootstrap.zv._spg
    _activeclansettings_getaffinedslot: { opcode: 699, largeOperand: false },
    // 854 obf: bootstrap.zv._sph
    _activeclansettings_getsortedaffinedslot: { opcode: 910, largeOperand: false },
    // 854 obf: bootstrap.zv._spi
    _activeclansettings_getaffinedjoinruneday: { opcode: 534, largeOperand: false },
    // 854 obf: bootstrap.zv._spj
    _activeclanchannel_find_listened: { opcode: 1003, largeOperand: false },
    // 854 obf: bootstrap.zv._spl
    _activeclanchannel_find_affined: { opcode: 172, largeOperand: false },
    // 854 obf: bootstrap.zv._spn
    _activeclanchannel_getclanname: { opcode: 52, largeOperand: false },
    // 854 obf: bootstrap.zv._spp
    _activeclanchannel_getrankkick: { opcode: 402, largeOperand: false },
    // 854 obf: bootstrap.zv._spq
    _activeclanchannel_getranktalk: { opcode: 1174, largeOperand: false },
    // 854 obf: bootstrap.zv._sps
    _activeclanchannel_getusercount: { opcode: 346, largeOperand: false },
    // 854 obf: bootstrap.zv._spt
    _activeclanchannel_getuserdisplayname: { opcode: 657, largeOperand: false },
    // 854 obf: bootstrap.zv._spu
    _activeclanchannel_getuserrank: { opcode: 1136, largeOperand: false },
    // 854 obf: bootstrap.zv._spw
    _activeclanchannel_getuserworld: { opcode: 689, largeOperand: false },
    // 854 obf: bootstrap.zv._spy
    _activeclanchannel_getuserslot: { opcode: 927, largeOperand: false },
    // 854 obf: bootstrap.zv._spz
    _activeclanchannel_getsorteduserslot: { opcode: 1181, largeOperand: false },
    // 854 obf: bootstrap.zv._sqb
    _clanprofile_find: { opcode: 1173, largeOperand: false },
    // 854 obf: bootstrap.zv._sqc
    _stockmarket_getoffertype: { opcode: 527, largeOperand: false },
    // 854 obf: bootstrap.zv._sqd
    _stockmarket_getofferitem: { opcode: 711, largeOperand: false },
    // 854 obf: bootstrap.zv._sqf
    _stockmarket_getofferprice: { opcode: 660, largeOperand: false },
    // 854 obf: bootstrap.zv._sqh
    _stockmarket_getoffercount: { opcode: 1169, largeOperand: false },
    // 854 obf: bootstrap.zv._sqj
    _stockmarket_getoffercompletedcount: { opcode: 213, largeOperand: false },
    // 854 obf: bootstrap.zv._sql
    _stockmarket_getoffercompletedgold: { opcode: 769, largeOperand: false },
    // 854 obf: bootstrap.zv._sqm
    _stockmarket_isofferempty: { opcode: 791, largeOperand: false },
    // 854 obf: bootstrap.zv._sqo
    _stockmarket_isofferstable: { opcode: 349, largeOperand: false },
    // 854 obf: bootstrap.zv._sqp
    _stockmarket_isofferfinished: { opcode: 206, largeOperand: false },
    // 854 obf: bootstrap.zv._sqr
    _stockmarket_isofferadding: { opcode: 954, largeOperand: false },
    // 854 obf: bootstrap.zv._sqt
    _add: { opcode: 133, largeOperand: false },
    // 854 obf: bootstrap.zv._squ
    _sub: { opcode: 246, largeOperand: false },
    // 854 obf: bootstrap.zv._sqv
    _multiply: { opcode: 486, largeOperand: false },
    // 854 obf: bootstrap.zv._sqw
    _divide: { opcode: 1166, largeOperand: false },
    // 854 obf: bootstrap.zv._sqx
    _random: { opcode: 763, largeOperand: false },
    // 854 obf: bootstrap.zv._sqz
    _randominc: { opcode: 494, largeOperand: false },
    // 854 obf: bootstrap.zv._srb
    _interpolate: { opcode: 512, largeOperand: false },
    // 854 obf: bootstrap.zv._srd
    _addpercent: { opcode: 849, largeOperand: false },
    // 854 obf: bootstrap.zv._srf
    _setbit: { opcode: 574, largeOperand: false },
    // 854 obf: bootstrap.zv._srg
    _clearbit: { opcode: 628, largeOperand: false },
    // 854 obf: bootstrap.zv._srh
    _testbit: { opcode: 1090, largeOperand: false },
    // 854 obf: bootstrap.zv._sri
    _modulo: { opcode: 32, largeOperand: false },
    // 854 obf: bootstrap.zv._srj
    _pow: { opcode: 1217, largeOperand: false },
    // 854 obf: bootstrap.zv._srk
    _invpow: { opcode: 81, largeOperand: false },
    // 854 obf: bootstrap.zv._srl
    _and: { opcode: 266, largeOperand: false },
    // 854 obf: bootstrap.zv._srm
    _or: { opcode: 1035, largeOperand: false },
    // 854 obf: bootstrap.zv._srn
    _min: { opcode: 8, largeOperand: false },
    // 854 obf: bootstrap.zv._srp
    _max: { opcode: 772, largeOperand: false },
    // 854 obf: bootstrap.zv._srr
    _scale: { opcode: 1082, largeOperand: false },
    // 854 obf: bootstrap.zv._srt
    _random_sound_pitch: { opcode: 1068, largeOperand: false },
    // 854 obf: bootstrap.zv._srv
    _hsvtorgb: { opcode: 900, largeOperand: false },
    // 854 obf: bootstrap.zv._srx
    _not: { opcode: 1135, largeOperand: false },
    // 854 obf: bootstrap.zv._srz
    _append_num: { opcode: 1152, largeOperand: false },
    // 854 obf: bootstrap.zv._ssb
    _append: { opcode: 467, largeOperand: false },
    // 854 obf: bootstrap.zv._ssd
    _append_signnum: { opcode: 545, largeOperand: false },
    // 854 obf: bootstrap.zv._ssf
    _get_col_tag: { opcode: 642, largeOperand: false },
    // 854 obf: bootstrap.zv._ssh
    _lowercase: { opcode: 1062, largeOperand: false },
    // 854 obf: bootstrap.zv._ssj
    _fromdate: { opcode: 1071, largeOperand: false },
    // 854 obf: bootstrap.zv._ssn
    _text_gender: { opcode: 1163, largeOperand: false },
    // 854 obf: bootstrap.zv._sso
    _tostring: { opcode: 991, largeOperand: false },
    // 854 obf: bootstrap.zv._ssp
    _compare: { opcode: 776, largeOperand: false },
    // 854 obf: bootstrap.zv._ssr
    _paraheight: { opcode: 911, largeOperand: false },
    // 854 obf: bootstrap.zv._sss
    _parawidth: { opcode: 386, largeOperand: false },
    // 854 obf: bootstrap.zv._ssu
    _paraline: { opcode: 130, largeOperand: false },
    // 854 obf: bootstrap.zv._ssw
    _text_switch: { opcode: 1067, largeOperand: false },
    // 854 obf: bootstrap.zv._ssx
    _escape: { opcode: 637, largeOperand: false },
    // 854 obf: bootstrap.zv._ssy
    _append_char: { opcode: 892, largeOperand: false },
    // 854 obf: bootstrap.zv._ssz
    _char_isprintable: { opcode: 1017, largeOperand: false },
    // 854 obf: bootstrap.zv._sta
    _char_isalphanumeric: { opcode: 356, largeOperand: false },
    // 854 obf: bootstrap.zv._stc
    _char_isalpha: { opcode: 326, largeOperand: false },
    // 854 obf: bootstrap.zv._ste
    _char_isnumeric: { opcode: 1204, largeOperand: false },
    // 854 obf: bootstrap.zv._stf
    _string_length: { opcode: 864, largeOperand: false },
    // 854 obf: bootstrap.zv._stg
    _substring: { opcode: 818, largeOperand: false },
    // 854 obf: bootstrap.zv._sti
    _removetags: { opcode: 558, largeOperand: false },
    // 854 obf: bootstrap.zv._stk
    _string_indexof_char: { opcode: 1129, largeOperand: false },
    // 854 obf: bootstrap.zv._stm
    _string_indexof_string: { opcode: 893, largeOperand: false },
    // 854 obf: bootstrap.zv._stn
    _char_tolowercase: { opcode: 814, largeOperand: false },
    // 854 obf: bootstrap.zv._sto
    _char_touppercase: { opcode: 249, largeOperand: false },
    // 854 obf: bootstrap.zv._stq
    _tostring_localised: { opcode: 1210, largeOperand: false },
    // 854 obf: bootstrap.zv._stt
    _stringwidth: { opcode: 870, largeOperand: false },
    // 854 obf: bootstrap.zv._stu
    _string_distance: { opcode: 1214, largeOperand: false },
    // 854 obf: bootstrap.zv._stw
    _format_datetime_from_minutes: { opcode: 821, largeOperand: false },
    // 854 obf: bootstrap.zv._sty
    _clanforumqfc_tostring: { opcode: 271, largeOperand: false },
    // 854 obf: bootstrap.zv._sua
    _oc_name: { opcode: 858, largeOperand: false },
    // 854 obf: bootstrap.zv._sud
    _oc_op: { opcode: 454, largeOperand: false },
    // 854 obf: bootstrap.zv._sue
    _oc_iop: { opcode: 294, largeOperand: false },
    // 854 obf: bootstrap.zv._suf
    _oc_cost: { opcode: 190, largeOperand: false },
    // 854 obf: bootstrap.zv._suh
    _oc_stackable: { opcode: 1114, largeOperand: false },
    // 854 obf: bootstrap.zv._suj
    _oc_category: { opcode: 1063, largeOperand: false },
    // 854 obf: bootstrap.zv._suk
    _oc_hasvarobj: { opcode: 208, largeOperand: false },
    // 854 obf: bootstrap.zv._sul
    _oc_cert: { opcode: 685, largeOperand: false },
    // 854 obf: bootstrap.zv._sun
    _oc_uncert: { opcode: 587, largeOperand: false },
    // 854 obf: bootstrap.zv._suo
    _oc_shard: { opcode: 229, largeOperand: false },
    // 854 obf: bootstrap.zv._suq
    _oc_unshard: { opcode: 800, largeOperand: false },
    // 854 obf: bootstrap.zv._sur
    _oc_shardcount: { opcode: 61, largeOperand: false },
    // 854 obf: bootstrap.zv._sus
    _oc_wearpos: { opcode: 1144, largeOperand: false },
    // 854 obf: bootstrap.zv._sut
    _oc_wearpos2: { opcode: 311, largeOperand: false },
    // 854 obf: bootstrap.zv._suu
    _oc_wearpos3: { opcode: 157, largeOperand: false },
    // 854 obf: bootstrap.zv._suw
    _oc_members: { opcode: 170, largeOperand: false },
    // 854 obf: bootstrap.zv._sux
    _oc_param: { opcode: 839, largeOperand: false },
    // 854 obf: bootstrap.zv._suy
    _oc_icursor: { opcode: 972, largeOperand: false },
    // 854 obf: bootstrap.zv._sva
    _oc_multistacksize: { opcode: 205, largeOperand: false },
    // 854 obf: bootstrap.zv._svc
    _oc_find: { opcode: 389, largeOperand: false },
    // 854 obf: bootstrap.zv._sve
    _oc_findnext: { opcode: 933, largeOperand: false },
    // 854 obf: bootstrap.zv._svg
    _oc_minimenu_colour_overridden: { opcode: 960, largeOperand: false },
    // 854 obf: bootstrap.zv._svh
    _oc_minimenu_colour: { opcode: 1050, largeOperand: false },
    // 854 obf: bootstrap.zv._svi
    _nc_param: { opcode: 554, largeOperand: false },
    // 854 obf: bootstrap.zv._svk
    _lc_param: { opcode: 906, largeOperand: false },
    // 854 obf: bootstrap.zv._svm
    _struct_param: { opcode: 73, largeOperand: false },
    // 854 obf: bootstrap.zv._svo
    _seq_param: { opcode: 770, largeOperand: false },
    // 854 obf: bootstrap.zv._svp
    _seqlength: { opcode: 707, largeOperand: false },
    // 854 obf: bootstrap.zv._svr
    _bas_getanim_ready: { opcode: 719, largeOperand: false },
    // 854 obf: bootstrap.zv._svt
    _chat_getfilter_public: { opcode: 14, largeOperand: false },
    // 854 obf: bootstrap.zv._svv
    _chat_gethistory_bytypeandline: { opcode: 556, largeOperand: false },
    // 854 obf: bootstrap.zv._svw
    _chat_gethistory_byuid: { opcode: 95, largeOperand: false },
    // 854 obf: bootstrap.zv._svx
    _chat_getfilter_private: { opcode: 166, largeOperand: false },
    // 854 obf: bootstrap.zv._svz
    _chat_playername: { opcode: 813, largeOperand: false },
    // 854 obf: bootstrap.zv._swa
    _chat_getfilter_trade: { opcode: 1116, largeOperand: false },
    // 854 obf: bootstrap.zv._swc
    _chat_gethistorylength: { opcode: 1139, largeOperand: false },
    // 854 obf: bootstrap.zv._swe
    _chat_getnextuid: { opcode: 74, largeOperand: false },
    // 854 obf: bootstrap.zv._swf
    _chat_getprevuid: { opcode: 499, largeOperand: false },
    // 854 obf: bootstrap.zv._swh
    _chat_playername_unfiltered: { opcode: 948, largeOperand: false },
    // 854 obf: bootstrap.zv._swi
    _chatcat_getdesc: { opcode: 317, largeOperand: false },
    // 854 obf: bootstrap.zv._swk
    _chatcat_getsubcatcount: { opcode: 1079, largeOperand: false },
    // 854 obf: bootstrap.zv._swl
    _chatcat_getsubcat: { opcode: 918, largeOperand: false },
    // 854 obf: bootstrap.zv._swn
    _chatcat_getphrasecount: { opcode: 775, largeOperand: false },
    // 854 obf: bootstrap.zv._swo
    _chatcat_getphrase: { opcode: 595, largeOperand: false },
    // 854 obf: bootstrap.zv._swp
    _chatphrase_gettext: { opcode: 941, largeOperand: false },
    // 854 obf: bootstrap.zv._swq
    _chatphrase_getautoresponsecount: { opcode: 240, largeOperand: false },
    // 854 obf: bootstrap.zv._swr
    _chatphrase_getautoresponse: { opcode: 774, largeOperand: false },
    // 854 obf: bootstrap.zv._swt
    _chatcat_getsubcatshortcut: { opcode: 621, largeOperand: false },
    // 854 obf: bootstrap.zv._swv
    _chatcat_getphraseshortcut: { opcode: 49, largeOperand: false },
    // 854 obf: bootstrap.zv._sww
    _chatcat_findsubcatbyshortcut: { opcode: 625, largeOperand: false },
    // 854 obf: bootstrap.zv._swy
    _chatcat_findphrasebyshortcut: { opcode: 793, largeOperand: false },
    // 854 obf: bootstrap.zv._swz
    _chatphrase_getdynamiccommandcount: { opcode: 966, largeOperand: false },
    // 854 obf: bootstrap.zv._sxb
    _chatphrase_getdynamiccommand: { opcode: 22, largeOperand: false },
    // 854 obf: bootstrap.zv._sxd
    _chatphrase_getdynamiccommandparam_enum: { opcode: 288, largeOperand: false },
    // 854 obf: bootstrap.zv._sxf
    _chatphrase_find: { opcode: 493, largeOperand: false },
    // 854 obf: bootstrap.zv._sxg
    _chatphrase_findnext: { opcode: 191, largeOperand: false },
    // 854 obf: bootstrap.zv._sxi
    _keyheld_alt: { opcode: 405, largeOperand: false },
    // 854 obf: bootstrap.zv._sxk
    _keyheld_ctrl: { opcode: 1080, largeOperand: false },
    // 854 obf: bootstrap.zv._sxm
    _keyheld_shift: { opcode: 1039, largeOperand: false },
    // 854 obf: bootstrap.zv._sxo
    _worldmap_3dview_active: { opcode: 37, largeOperand: false },
    // 854 obf: bootstrap.zv._sxp
    _worldmap_3dview_getcoordfine: { opcode: 500, largeOperand: false },
    // 854 obf: bootstrap.zv._sxq
    _worldmap_3dview_getloddistance: { opcode: 165, largeOperand: false },
    // 854 obf: bootstrap.zv._sxr
    _worldmap_getcategorypriority: { opcode: 150, largeOperand: false },
    // 854 obf: bootstrap.zv._sxt
    _worldmap_3dview_gettextfont: { opcode: 268, largeOperand: false },
    // 854 obf: bootstrap.zv._sxu
    _worldmap_3dview_getscreenposition: { opcode: 224, largeOperand: false },
    // 854 obf: bootstrap.zv._sxw
    _worldmap_getdisabletextsize: { opcode: 440, largeOperand: false },
    // 854 obf: bootstrap.zv._sxx
    _worldmap_getdisabletype: { opcode: 1109, largeOperand: false },
    // 854 obf: bootstrap.zv._sxz
    _worldmap_getzoom: { opcode: 280, largeOperand: false },
    // 854 obf: bootstrap.zv._sya
    _worldmap_getmap: { opcode: 542, largeOperand: false },
    // 854 obf: bootstrap.zv._syc
    _worldmap_getmapname: { opcode: 84, largeOperand: false },
    // 854 obf: bootstrap.zv._sye
    _worldmap_getsize: { opcode: 867, largeOperand: false },
    // 854 obf: bootstrap.zv._syf
    _worldmap_getdisplayposition: { opcode: 912, largeOperand: false },
    // 854 obf: bootstrap.zv._syh
    _worldmap_getconfigorigin: { opcode: 615, largeOperand: false },
    // 854 obf: bootstrap.zv._syj
    _worldmap_getconfigsize: { opcode: 126, largeOperand: false },
    // 854 obf: bootstrap.zv._syk
    _worldmap_getconfigbounds: { opcode: 321, largeOperand: false },
    // 854 obf: bootstrap.zv._syl
    _worldmap_listelement_start: { opcode: 1197, largeOperand: false },
    // 854 obf: bootstrap.zv._syn
    _worldmap_listelement_next: { opcode: 741, largeOperand: false },
    // 854 obf: bootstrap.zv._syo
    _worldmap_coordinmap: { opcode: 273, largeOperand: false },
    // 854 obf: bootstrap.zv._syq
    _worldmap_getconfigzoom: { opcode: 631, largeOperand: false },
    // 854 obf: bootstrap.zv._sys
    _worldmap_isloaded: { opcode: 944, largeOperand: false },
    // 854 obf: bootstrap.zv._syu
    _worldmap_getsourceposition: { opcode: 100, largeOperand: false },
    // 854 obf: bootstrap.zv._syw
    _worldmap_getdisplaycoord: { opcode: 801, largeOperand: false },
    // 854 obf: bootstrap.zv._syy
    _worldmap_getsourcecoord: { opcode: 797, largeOperand: false },
    // 854 obf: bootstrap.zv._sza
    _worldmap_getdisableelements: { opcode: 1177, largeOperand: false },
    // 854 obf: bootstrap.zv._szc
    _worldmap_getdisableelementcategory: { opcode: 569, largeOperand: false },
    // 854 obf: bootstrap.zv._sze
    _worldmap_getdisableelement: { opcode: 643, largeOperand: false },
    // 854 obf: bootstrap.zv._szg
    _worldmap_getcurrentmap: { opcode: 589, largeOperand: false },
    // 854 obf: bootstrap.zv._szi
    _worldmap_findnearestelement: { opcode: 1074, largeOperand: false },
    // 854 obf: bootstrap.zv._szj
    _fullscreen_enter: { opcode: 1086, largeOperand: false },
    // 854 obf: bootstrap.zv._szl
    _fullscreen_modecount: { opcode: 314, largeOperand: false },
    // 854 obf: bootstrap.zv._szm
    _fullscreen_getmode: { opcode: 1157, largeOperand: false },
    // 854 obf: bootstrap.zv._szo
    _fullscreen_lastmode: { opcode: 1047, largeOperand: false },
    // 854 obf: bootstrap.zv._szp
    _getwindowmode: { opcode: 88, largeOperand: false },
    // 854 obf: bootstrap.zv._szq
    _getdefaultwindowmode: { opcode: 309, largeOperand: false },
    // 854 obf: bootstrap.zv._szs
    _spline_length: { opcode: 58, largeOperand: false },
    // 854 obf: bootstrap.zv._szu
    _lastlogin: { opcode: 874, largeOperand: false },
    // 854 obf: bootstrap.zv._szv
    _minimenuopen: { opcode: 626, largeOperand: false },
    // 854 obf: bootstrap.zv._szx
    _getclipboard: { opcode: 931, largeOperand: false },
    // 854 obf: bootstrap.zv._szz
    _has_html5: { opcode: 239, largeOperand: false },
    // 854 obf: bootstrap.zv._tad
    _has_nxt: { opcode: 757, largeOperand: false },
    // 854 obf: bootstrap.zv._taf
    _clienttype: { opcode: 104, largeOperand: false },
    // 854 obf: bootstrap.zv._tai
    _is_gamescreen_state: { opcode: 533, largeOperand: false },
    // 854 obf: bootstrap.zv._taj
    _cam_getangle_xa: { opcode: 824, largeOperand: false },
    // 854 obf: bootstrap.zv._tal
    _cam_getangle_ya: { opcode: 324, largeOperand: false },
    // 854 obf: bootstrap.zv._tap
    _cam_getfollowheight: { opcode: 20, largeOperand: false },
    // 854 obf: bootstrap.zv._tar
    _cam2_getcontrolmode: { opcode: 540, largeOperand: false },
    // 854 obf: bootstrap.zv._tat
    _cam2_getlookatmode: { opcode: 430, largeOperand: false },
    // 854 obf: bootstrap.zv._tau
    _cam2_getpositionmode: { opcode: 559, largeOperand: false },
    // 854 obf: bootstrap.zv._tav
    _cam2_getpositionentity_angleoffsets: { opcode: 1101, largeOperand: false },
    // 854 obf: bootstrap.zv._tax
    _cam2_addeffect_shake: { opcode: 310, largeOperand: false },
    // 854 obf: bootstrap.zv._taz
    _cam2_getpositionentity_lookatangleoffsets: { opcode: 1016, largeOperand: false },
    // 854 obf: bootstrap.zv._tba
    _cam2_getpositionentity_lookatangle: { opcode: 474, largeOperand: false },
    // 854 obf: bootstrap.zv._tbb
    _cam2_getpositionentity_lookatdistance: { opcode: 407, largeOperand: false },
    // 854 obf: bootstrap.zv._tbd
    _cam2_addeffect_ztilt: { opcode: 140, largeOperand: false },
    // 854 obf: bootstrap.zv._tbf
    _cam2_isenabled: { opcode: 75, largeOperand: false },
    // 854 obf: bootstrap.zv._tbh
    _cam2_legacycam_ready: { opcode: 243, largeOperand: false },
    // 854 obf: bootstrap.zv._tbj
    _cam_modeisfollowplayer: { opcode: 169, largeOperand: false },
    // 854 obf: bootstrap.zv._tbl
    _login_reply: { opcode: 277, largeOperand: false },
    // 854 obf: bootstrap.zv._tbn
    _login_hoptime: { opcode: 154, largeOperand: false },
    // 854 obf: bootstrap.zv._tbp
    _login_ban_duration: { opcode: 108, largeOperand: false },
    // 854 obf: bootstrap.zv._tbr
    _create_reply: { opcode: 297, largeOperand: false },
    // 854 obf: bootstrap.zv._tbt
    _create_email_validate_reply: { opcode: 986, largeOperand: false },
    // 854 obf: bootstrap.zv._tbu
    _create_name_validate_reply: { opcode: 716, largeOperand: false },
    // 854 obf: bootstrap.zv._tbv
    _create_suggest_name_reply: { opcode: 400, largeOperand: false },
    // 854 obf: bootstrap.zv._tbw
    _create_connect_reply: { opcode: 1207, largeOperand: false },
    // 854 obf: bootstrap.zv._tbx
    _login_disallowresult: { opcode: 38, largeOperand: false },
    // 854 obf: bootstrap.zv._tby
    _lobby_entergamereply: { opcode: 619, largeOperand: false },
    // 854 obf: bootstrap.zv._tca
    _lobby_enterlobbyreply: { opcode: 905, largeOperand: false },
    // 854 obf: bootstrap.zv._tcb
    _userflowflags: { opcode: 840, largeOperand: false },
    // 854 obf: bootstrap.zv._tcc
    _automatedtestflags: { opcode: 712, largeOperand: false },
    // 854 obf: bootstrap.zv._tcd
    _create_under13: { opcode: 826, largeOperand: false },
    // 854 obf: bootstrap.zv._tce
    _login_last_transfer_reply: { opcode: 416, largeOperand: false },
    // 854 obf: bootstrap.zv._tcf
    _login_inprogress: { opcode: 483, largeOperand: false },
    // 854 obf: bootstrap.zv._tch
    _login_queue_position: { opcode: 293, largeOperand: false },
    // 854 obf: bootstrap.zv._tcj
    _login_disallowtrigger: { opcode: 562, largeOperand: false },
    // 854 obf: bootstrap.zv._tcl
    _create_get_email: { opcode: 548, largeOperand: false },
    // 854 obf: bootstrap.zv._tcm
    _login_accountappeal: { opcode: 732, largeOperand: false },
    // 854 obf: bootstrap.zv._tco
    _detailget_brightness: { opcode: 713, largeOperand: false },
    // 854 obf: bootstrap.zv._tcq
    _detailget_removeroofs_option: { opcode: 196, largeOperand: false },
    // 854 obf: bootstrap.zv._tcs
    _detailget_grounddecor_on: { opcode: 87, largeOperand: false },
    // 854 obf: bootstrap.zv._tct
    _detailget_idleanims_many: { opcode: 1206, largeOperand: false },
    // 854 obf: bootstrap.zv._tcv
    _detailget_flickering_on: { opcode: 857, largeOperand: false },
    // 854 obf: bootstrap.zv._tcw
    _detailget_spotshadows_on: { opcode: 1186, largeOperand: false },
    // 854 obf: bootstrap.zv._tcx
    _detailget_hardshadows: { opcode: 616, largeOperand: false },
    // 854 obf: bootstrap.zv._tcz
    _detailget_shadowquality: { opcode: 363, largeOperand: false },
    // 854 obf: bootstrap.zv._tda
    _detailget_lightdetail_high: { opcode: 866, largeOperand: false },
    // 854 obf: bootstrap.zv._tdb
    _detailget_waterdetail_high: { opcode: 457, largeOperand: false },
    // 854 obf: bootstrap.zv._tdc
    _detailget_fog_on: { opcode: 182, largeOperand: false },
    // 854 obf: bootstrap.zv._tdd
    _detailget_antialiasing: { opcode: 714, largeOperand: false },
    // 854 obf: bootstrap.zv._tdf
    _detailget_antialiasing_quality: { opcode: 1095, largeOperand: false },
    // 854 obf: bootstrap.zv._tdg
    _detailget_stereo: { opcode: 44, largeOperand: false },
    // 854 obf: bootstrap.zv._tdh
    _detailget_soundvol: { opcode: 215, largeOperand: false },
    // 854 obf: bootstrap.zv._tdi
    _detailget_musicvol: { opcode: 105, largeOperand: false },
    // 854 obf: bootstrap.zv._tdk
    _detailget_bgsoundvol: { opcode: 1118, largeOperand: false },
    // 854 obf: bootstrap.zv._tdl
    _detailget_particles: { opcode: 695, largeOperand: false },
    // 854 obf: bootstrap.zv._tdm
    _detailget_antialiasing_default: { opcode: 203, largeOperand: false },
    // 854 obf: bootstrap.zv._tdo
    _detailget_buildarea: { opcode: 471, largeOperand: false },
    // 854 obf: bootstrap.zv._tdp
    _detailget_bloom: { opcode: 987, largeOperand: false },
    // 854 obf: bootstrap.zv._tdr
    _detailget_customcursors: { opcode: 304, largeOperand: false },
    // 854 obf: bootstrap.zv._tds
    _detailget_idleanims: { opcode: 1178, largeOperand: false },
    // 854 obf: bootstrap.zv._tdt
    _detailget_groundblending: { opcode: 62, largeOperand: false },
    // 854 obf: bootstrap.zv._tdv
    _detailget_toolkit: { opcode: 856, largeOperand: false },
    // 854 obf: bootstrap.zv._tdx
    _detailget_toolkit_default: { opcode: 819, largeOperand: false },
    // 854 obf: bootstrap.zv._tdy
    _detailget_cpuusage: { opcode: 502, largeOperand: false },
    // 854 obf: bootstrap.zv._tea
    _detailget_texturing: { opcode: 57, largeOperand: false },
    // 854 obf: bootstrap.zv._teb
    _detailget_performance_metric: { opcode: 179, largeOperand: false },
    // 854 obf: bootstrap.zv._tec
    _detailget_maxscreensize: { opcode: 571, largeOperand: false },
    // 854 obf: bootstrap.zv._ted
    _detailget_speechvol: { opcode: 45, largeOperand: false },
    // 854 obf: bootstrap.zv._tef
    _detailget_loginvol: { opcode: 1128, largeOperand: false },
    // 854 obf: bootstrap.zv._teg
    _detailget_safemode: { opcode: 783, largeOperand: false },
    // 854 obf: bootstrap.zv._teh
    _detailget_loadingscreentype: { opcode: 733, largeOperand: false },
    // 854 obf: bootstrap.zv._tej
    _detailget_orthographic: { opcode: 759, largeOperand: false },
    // 854 obf: bootstrap.zv._tel
    _detailget_canchoosesafemode: { opcode: 957, largeOperand: false },
    // 854 obf: bootstrap.zv._ten
    _detailget_chosesafemode: { opcode: 1147, largeOperand: false },
    // 854 obf: bootstrap.zv._teo
    _detailget_skydetail: { opcode: 292, largeOperand: false },
    // 854 obf: bootstrap.zv._teq
    _detailget_drawdistance: { opcode: 1052, largeOperand: false },
    // 854 obf: bootstrap.zv._tes
    _detailget_maxdiskcachesize: { opcode: 561, largeOperand: false },
    // 854 obf: bootstrap.zv._tet
    _detailget_mindiskcachesize: { opcode: 971, largeOperand: false },
    // 854 obf: bootstrap.zv._teu
    _detailget_recommendeddiskcachesize: { opcode: 799, largeOperand: false },
    // 854 obf: bootstrap.zv._tev
    _detailget_diskcachesize: { opcode: 583, largeOperand: false },
    // 854 obf: bootstrap.zv._tew
    _detailget_animdetail: { opcode: 852, largeOperand: false },
    // 854 obf: bootstrap.zv._tex
    _viewport_geteffectivesize: { opcode: 815, largeOperand: false },
    // 854 obf: bootstrap.zv._tez
    _viewport_getzoom: { opcode: 379, largeOperand: false },
    // 854 obf: bootstrap.zv._tfb
    _viewport_getfov: { opcode: 1185, largeOperand: false },
    // 854 obf: bootstrap.zv._tfd
    _date_minutes: { opcode: 985, largeOperand: false },
    // 854 obf: bootstrap.zv._tfe
    _date_runeday: { opcode: 758, largeOperand: false },
    // 854 obf: bootstrap.zv._tfg
    _date_runeday_fromdate: { opcode: 418, largeOperand: false },
    // 854 obf: bootstrap.zv._tfh
    _date_year: { opcode: 750, largeOperand: false },
    // 854 obf: bootstrap.zv._tfj
    _date_isleapyear: { opcode: 360, largeOperand: false },
    // 854 obf: bootstrap.zv._tfl
    _date_runeday_todate: { opcode: 645, largeOperand: false },
    // 854 obf: bootstrap.zv._tfm
    _date_minutes_fromruneday: { opcode: 429, largeOperand: false },
    // 854 obf: bootstrap.zv._tfo
    _worldlist_fetch: { opcode: 401, largeOperand: false },
    // 854 obf: bootstrap.zv._tfp
    _worldlist_start: { opcode: 855, largeOperand: false },
    // 854 obf: bootstrap.zv._tfq
    _worldlist_next: { opcode: 894, largeOperand: false },
    // 854 obf: bootstrap.zv._tfs
    _worldlist_switch: { opcode: 168, largeOperand: false },
    // 854 obf: bootstrap.zv._tft
    _worldlist_specific: { opcode: 922, largeOperand: false },
    // 854 obf: bootstrap.zv._tfv
    _worldlist_specific_thisworld: { opcode: 602, largeOperand: false },
    // 854 obf: bootstrap.zv._tfx
    _if_gettop: { opcode: 1, largeOperand: false },
    // 854 obf: bootstrap.zv._tfz
    _if_debug_getopenifcount: { opcode: 1002, largeOperand: false },
    // 854 obf: bootstrap.zv._tga
    _if_debug_getopenifid: { opcode: 228, largeOperand: false },
    // 854 obf: bootstrap.zv._tgb
    _if_debug_getname: { opcode: 1108, largeOperand: false },
    // 854 obf: bootstrap.zv._tgc
    _if_debug_getcomcount: { opcode: 465, largeOperand: false },
    // 854 obf: bootstrap.zv._tgd
    _if_debug_getcomname: { opcode: 147, largeOperand: false },
    // 854 obf: bootstrap.zv._tge
    _if_debug_getservertriggers: { opcode: 609, largeOperand: false },
    // 854 obf: bootstrap.zv._tgf
    _opcount: { opcode: 845, largeOperand: false },
    // 854 obf: bootstrap.zv._tgh
    _mec_text: { opcode: 1078, largeOperand: false },
    // 854 obf: bootstrap.zv._tgi
    _mec_sprite: { opcode: 1073, largeOperand: false },
    // 854 obf: bootstrap.zv._tgk
    _mec_textsize: { opcode: 736, largeOperand: false },
    // 854 obf: bootstrap.zv._tgm
    _mec_category: { opcode: 1033, largeOperand: false },
    // 854 obf: bootstrap.zv._tgo
    _mec_param: { opcode: 279, largeOperand: false },
    // 854 obf: bootstrap.zv._tgq
    _userdetail_quickchat: { opcode: 1132, largeOperand: false },
    // 854 obf: bootstrap.zv._tgs
    _userdetail_lobby_membership: { opcode: 878, largeOperand: false },
    // 854 obf: bootstrap.zv._tgu
    _userdetail_lobby_recoveryday: { opcode: 1084, largeOperand: false },
    // 854 obf: bootstrap.zv._tgw
    _userdetail_lobby_unreadmessages: { opcode: 963, largeOperand: false },
    // 854 obf: bootstrap.zv._tgy
    _userdetail_lobby_lastloginday: { opcode: 371, largeOperand: false },
    // 854 obf: bootstrap.zv._tha
    _userdetail_lobby_lastloginaddress: { opcode: 458, largeOperand: false },
    // 854 obf: bootstrap.zv._thc
    _userdetail_lobby_emailstatus: { opcode: 233, largeOperand: false },
    // 854 obf: bootstrap.zv._thd
    _userdetail_lobby_ccexpiry: { opcode: 1019, largeOperand: false },
    // 854 obf: bootstrap.zv._the
    _userdetail_lobby_graceexpiry: { opcode: 378, largeOperand: false },
    // 854 obf: bootstrap.zv._thf
    _userdetail_lobby_dobrequested: { opcode: 925, largeOperand: false },
    // 854 obf: bootstrap.zv._thg
    _userdetail_dob: { opcode: 1137, largeOperand: false },
    // 854 obf: bootstrap.zv._thi
    _userdetail_lobby_membersstats: { opcode: 445, largeOperand: false },
    // 854 obf: bootstrap.zv._thk
    _userdetail_lobby_playage: { opcode: 908, largeOperand: false },
    // 854 obf: bootstrap.zv._thl
    _userdetail_lobby_jcoins_balance: { opcode: 1160, largeOperand: false },
    // 854 obf: bootstrap.zv._thm
    _userdetail_lobby_loyalty_balance: { opcode: 27, largeOperand: false },
    // 854 obf: bootstrap.zv._thn
    _autosetup_dosetup: { opcode: 808, largeOperand: false },
    // 854 obf: bootstrap.zv._tho
    _autosetup_getlevel: { opcode: 362, largeOperand: false },
    // 854 obf: bootstrap.zv._thp
    _video_advert_play: { opcode: 1196, largeOperand: false },
    // 854 obf: bootstrap.zv._thr
    _video_advert_has_finished: { opcode: 128, largeOperand: false },
    // 854 obf: bootstrap.zv._tht
    _detailcanmod_grounddecor: { opcode: 413, largeOperand: false },
    // 854 obf: bootstrap.zv._thv
    _detailcanmod_spotshadows: { opcode: 248, largeOperand: false },
    // 854 obf: bootstrap.zv._thw
    _detailcanmod_hardshadows: { opcode: 46, largeOperand: false },
    // 854 obf: bootstrap.zv._thy
    _detailcanmod_shadowquality: { opcode: 287, largeOperand: false },
    // 854 obf: bootstrap.zv._tia
    _detailcanmod_waterdetail: { opcode: 734, largeOperand: false },
    // 854 obf: bootstrap.zv._tib
    _detailcanmod_antialiasing: { opcode: 816, largeOperand: false },
    // 854 obf: bootstrap.zv._tid
    _detailcanmod_antialiasing_quality: { opcode: 175, largeOperand: false },
    // 854 obf: bootstrap.zv._tie
    _detailcanmod_particles: { opcode: 729, largeOperand: false },
    // 854 obf: bootstrap.zv._tif
    _detailcanmod_buildarea: { opcode: 300, largeOperand: false },
    // 854 obf: bootstrap.zv._tig
    _detailcanmod_bloom: { opcode: 306, largeOperand: false },
    // 854 obf: bootstrap.zv._tii
    _detailcanmod_groundblending: { opcode: 123, largeOperand: false },
    // 854 obf: bootstrap.zv._tij
    _detailcanmod_texturing: { opcode: 640, largeOperand: false },
    // 854 obf: bootstrap.zv._tik
    _detailcanmod_maxscreensize: { opcode: 579, largeOperand: false },
    // 854 obf: bootstrap.zv._tim
    _detailcanmod_fog: { opcode: 1096, largeOperand: false },
    // 854 obf: bootstrap.zv._tio
    _detailcanmod_orthographic: { opcode: 677, largeOperand: false },
    // 854 obf: bootstrap.zv._tiq
    _detailcanmod_toolkit_default: { opcode: 187, largeOperand: false },
    // 854 obf: bootstrap.zv._tis
    _detailcanmod_skydetail: { opcode: 1089, largeOperand: false },
    // 854 obf: bootstrap.zv._tiu
    _detailcanmod_animdetail: { opcode: 885, largeOperand: false },
    // 854 obf: bootstrap.zv._tiv
    _detailcanset_grounddecor: { opcode: 347, largeOperand: false },
    // 854 obf: bootstrap.zv._tiw
    _detailcanset_spotshadows: { opcode: 820, largeOperand: false },
    // 854 obf: bootstrap.zv._tix
    _detailcanset_hardshadows: { opcode: 862, largeOperand: false },
    // 854 obf: bootstrap.zv._tiy
    _detailcanset_shadowquality: { opcode: 372, largeOperand: false },
    // 854 obf: bootstrap.zv._tja
    _detailcanset_waterdetail: { opcode: 582, largeOperand: false },
    // 854 obf: bootstrap.zv._tjb
    _detailcanset_antialiasing: { opcode: 367, largeOperand: false },
    // 854 obf: bootstrap.zv._tjc
    _detailcanset_antialiasing_quality: { opcode: 63, largeOperand: false },
    // 854 obf: bootstrap.zv._tjd
    _detailcanset_particles: { opcode: 703, largeOperand: false },
    // 854 obf: bootstrap.zv._tje
    _detailcanset_buildarea: { opcode: 107, largeOperand: false },
    // 854 obf: bootstrap.zv._tjg
    _detailcanset_bloom: { opcode: 423, largeOperand: false },
    // 854 obf: bootstrap.zv._tjh
    _detailcanset_groundblending: { opcode: 1069, largeOperand: false },
    // 854 obf: bootstrap.zv._tji
    _detailcanset_texturing: { opcode: 1184, largeOperand: false },
    // 854 obf: bootstrap.zv._tjj
    _detailcanset_maxscreensize: { opcode: 25, largeOperand: false },
    // 854 obf: bootstrap.zv._tjl
    _detailcanset_fog: { opcode: 417, largeOperand: false },
    // 854 obf: bootstrap.zv._tjn
    _detailcanset_orthographic: { opcode: 568, largeOperand: false },
    // 854 obf: bootstrap.zv._tjo
    _detailcanset_toolkit_default: { opcode: 904, largeOperand: false },
    // 854 obf: bootstrap.zv._tjq
    _detailcanset_skydetail: { opcode: 434, largeOperand: false },
    // 854 obf: bootstrap.zv._tjs
    _detailcanset_animdetail: { opcode: 149, largeOperand: false },
    // 854 obf: bootstrap.zv._tju
    _get_entity_say: { opcode: 928, largeOperand: false },
    // 854 obf: bootstrap.zv._tjv
    _get_displayname_withextras: { opcode: 779, largeOperand: false },
    // 854 obf: bootstrap.zv._tjx
    _get_npc_name: { opcode: 577, largeOperand: false },
    // 854 obf: bootstrap.zv._tjz
    _get_npc_vislevel: { opcode: 1202, largeOperand: false },
    // 854 obf: bootstrap.zv._tkb
    _get_entity_screen_position: { opcode: 515, largeOperand: false },
    // 854 obf: bootstrap.zv._tkc
    _if_get_gamescreen: { opcode: 1162, largeOperand: false },
    // 854 obf: bootstrap.zv._tkd
    _if_set_gamescreen_enabled: { opcode: 531, largeOperand: false },
    // 854 obf: bootstrap.zv._tkf
    _get_entity_overlay_height: { opcode: 997, largeOperand: false },
    // 854 obf: bootstrap.zv._tkh
    _get_npc_stat: { opcode: 393, largeOperand: false },
    // 854 obf: bootstrap.zv._tki
    _is_npc_active: { opcode: 804, largeOperand: false },
    // 854 obf: bootstrap.zv._tkj
    _is_npc_visible: { opcode: 234, largeOperand: false },
    // 854 obf: bootstrap.zv._tkl
    _is_targeted_entity: { opcode: 1051, largeOperand: false },
    // 854 obf: bootstrap.zv._tkm
    _npc_type: { opcode: 476, largeOperand: false },
    // 854 obf: bootstrap.zv._tkn
    _get_loc_screen_position: { opcode: 112, largeOperand: false },
    // 854 obf: bootstrap.zv._tko
    _get_obj_screen_position: { opcode: 282, largeOperand: false },
    // 854 obf: bootstrap.zv._tkp
    _get_loc_overlay_height: { opcode: 176, largeOperand: false },
    // 854 obf: bootstrap.zv._tkr
    _get_obj_overlay_height: { opcode: 322, largeOperand: false },
    // 854 obf: bootstrap.zv._tks
    _get_loc_bounding_box: { opcode: 638, largeOperand: false },
    // 854 obf: bootstrap.zv._tkt
    _get_obj_bounding_box: { opcode: 377, largeOperand: false },
    // 854 obf: bootstrap.zv._tkv
    _get_entity_bounding_box: { opcode: 412, largeOperand: false },
    // 854 obf: bootstrap.zv._tkx
    _quest_getname: { opcode: 354, largeOperand: false },
    // 854 obf: bootstrap.zv._tky
    _quest_getsortname: { opcode: 498, largeOperand: false },
    // 854 obf: bootstrap.zv._tla
    _quest_type: { opcode: 2, largeOperand: false },
    // 854 obf: bootstrap.zv._tlb
    _quest_getdifficulty: { opcode: 889, largeOperand: false },
    // 854 obf: bootstrap.zv._tlc
    _quest_getmembers: { opcode: 1120, largeOperand: false },
    // 854 obf: bootstrap.zv._tle
    _quest_points: { opcode: 1199, largeOperand: false },
    // 854 obf: bootstrap.zv._tlf
    _quest_questreq_count: { opcode: 1013, largeOperand: false },
    // 854 obf: bootstrap.zv._tlh
    _quest_questreq: { opcode: 212, largeOperand: false },
    // 854 obf: bootstrap.zv._tlj
    _quest_questreq_met: { opcode: 491, largeOperand: false },
    // 854 obf: bootstrap.zv._tll
    _quest_pointsreq: { opcode: 981, largeOperand: false },
    // 854 obf: bootstrap.zv._tln
    _quest_pointsreq_met: { opcode: 338, largeOperand: false },
    // 854 obf: bootstrap.zv._tlo
    _quest_statreq_count: { opcode: 462, largeOperand: false },
    // 854 obf: bootstrap.zv._tlq
    _quest_statreq_stat: { opcode: 1064, largeOperand: false },
    // 854 obf: bootstrap.zv._tlr
    _quest_statreq_level: { opcode: 511, largeOperand: false },
    // 854 obf: bootstrap.zv._tls
    _quest_statreq_met: { opcode: 487, largeOperand: false },
    // 854 obf: bootstrap.zv._tlt
    _quest_varpreq_count: { opcode: 1023, largeOperand: false },
    // 854 obf: bootstrap.zv._tlv
    _quest_varpreq_desc: { opcode: 1223, largeOperand: false },
    // 854 obf: bootstrap.zv._tlw
    _quest_varpreq_met: { opcode: 608, largeOperand: false },
    // 854 obf: bootstrap.zv._tly
    _quest_varbitreq_count: { opcode: 369, largeOperand: false },
    // 854 obf: bootstrap.zv._tlz
    _quest_varbitreq_desc: { opcode: 917, largeOperand: false },
    // 854 obf: bootstrap.zv._tmb
    _quest_varbitreq_met: { opcode: 598, largeOperand: false },
    // 854 obf: bootstrap.zv._tmd
    _quest_allreqmet: { opcode: 998, largeOperand: false },
    // 854 obf: bootstrap.zv._tmf
    _quest_started: { opcode: 1167, largeOperand: false },
    // 854 obf: bootstrap.zv._tmh
    _quest_finished: { opcode: 838, largeOperand: false },
    // 854 obf: bootstrap.zv._tmi
    _quest_param: { opcode: 679, largeOperand: false },
    // 854 obf: bootstrap.zv._tmj
    _map_build_complete: { opcode: 1201, largeOperand: false },
    // 854 obf: bootstrap.zv._tmk
    _sound_song_stop: { opcode: 781, largeOperand: false },
    // 854 obf: bootstrap.zv._tmm
    _sound_group_start: { opcode: 887, largeOperand: false },
    // 854 obf: bootstrap.zv._tmn
    _sound_group_stop: { opcode: 1066, largeOperand: false },
    // 854 obf: bootstrap.zv._tmo
    _sound_vorbis_volume_rate_group: { opcode: 303, largeOperand: false },
    // 854 obf: bootstrap.zv._tmq
    _sound_mixbuss_add: { opcode: 697, largeOperand: false },
    // 854 obf: bootstrap.zv._tms
    _sound_mixbuss_setlevel: { opcode: 920, largeOperand: false },
    // 854 obf: bootstrap.zv._tmt
    _sound_distancefocusfilter_setparams: { opcode: 254, largeOperand: false },
    // 854 obf: bootstrap.zv._tmu
    _preload_percent: { opcode: 669, largeOperand: false },
    // 854 obf: bootstrap.zv._tmv
    _shader_preload_allow: { opcode: 71, largeOperand: false },
    // 854 obf: bootstrap.zv._tmw
    _shader_preload_percent: { opcode: 945, largeOperand: false },
    // 854 obf: bootstrap.zv._tmx
    _shader_preload_throttle: { opcode: 232, largeOperand: false },
    // 854 obf: bootstrap.zv._tmz
    _can_run_java_client: { opcode: 835, largeOperand: false },
    // 854 obf: bootstrap.zv._tnb
    _fps_stats: { opcode: 1180, largeOperand: false },
    // 854 obf: bootstrap.zv._tnc
    _runjavascript: { opcode: 403, largeOperand: false },
    // 854 obf: bootstrap.zv._tnd
    _worldmap_jumptosourcecoord_instant: { opcode: 652, largeOperand: false },
    // 854 obf: bootstrap.zv._tne
    _worldmap_jumptodisplaycoord_instant: { opcode: 717, largeOperand: false },
    // 854 obf: bootstrap.zv._tnf
    _worldmap_setflashloops: { opcode: 1006, largeOperand: false },
    // 854 obf: bootstrap.zv._tnh
    _worldmap_setflashloops_default: { opcode: 967, largeOperand: false },
    // 854 obf: bootstrap.zv._tnj
    _worldmap_setflashtics: { opcode: 789, largeOperand: false },
    // 854 obf: bootstrap.zv._tnk
    _worldmap_setflashtics_default: { opcode: 189, largeOperand: false },
    // 854 obf: bootstrap.zv._tnm
    _worldmap_perpetualflash: { opcode: 267, largeOperand: false },
    // 854 obf: bootstrap.zv._tnn
    _worldmap_stopcurrentflashes: { opcode: 1060, largeOperand: false },
    // 854 obf: bootstrap.zv._tno
    _player_group_find: { opcode: 255, largeOperand: false },
    // 854 obf: bootstrap.zv._tnq
    _player_group_member_count: { opcode: 260, largeOperand: false },
    // 854 obf: bootstrap.zv._tns
    _player_group_member_get_same_world_var: { opcode: 256, largeOperand: false },
    // 854 obf: bootstrap.zv._tnu
    _player_group_member_get_rank: { opcode: 1209, largeOperand: false },
    // 854 obf: bootstrap.zv._tnw
    _player_group_member_get_team: { opcode: 1121, largeOperand: false },
    // 854 obf: bootstrap.zv._tnx
    _player_group_member_get_last_seen_node_id: { opcode: 339, largeOperand: false },
    // 854 obf: bootstrap.zv._tnz
    _player_group_member_get_status: { opcode: 447, largeOperand: false },
    // 854 obf: bootstrap.zv._tob
    _player_group_member_is_online: { opcode: 151, largeOperand: false },
    // 854 obf: bootstrap.zv._toc
    _player_group_member_is_member: { opcode: 1049, largeOperand: false },
    // 854 obf: bootstrap.zv._toe
    _player_group_member_get_displayname: { opcode: 1134, largeOperand: false },
    // 854 obf: bootstrap.zv._tog
    _player_group_member_get_join_xp: { opcode: 221, largeOperand: false },
    // 854 obf: bootstrap.zv._toh
    _player_group_member_is_owner: { opcode: 13, largeOperand: false },
    // 854 obf: bootstrap.zv._toj
    _player_group_banned_count: { opcode: 357, largeOperand: false },
    // 854 obf: bootstrap.zv._tol
    _player_group_banned_get_displayname: { opcode: 178, largeOperand: false },
    // 854 obf: bootstrap.zv._tom
    _player_group_get_displayname: { opcode: 518, largeOperand: false },
    // 854 obf: bootstrap.zv._ton
    _player_group_get_max_size: { opcode: 1113, largeOperand: false },
    // 854 obf: bootstrap.zv._tor
    _player_group_get_create_mins_since_epoch: { opcode: 942, largeOperand: false },
    // 854 obf: bootstrap.zv._tos
    _player_group_get_create_seconds_to_now: { opcode: 1088, largeOperand: false },
    // 854 obf: bootstrap.zv._tou
    _player_group_is_members_only: { opcode: 1085, largeOperand: false },
    // 854 obf: bootstrap.zv._tow
    _player_group_get_overall_status: { opcode: 780, largeOperand: false },
    // 854 obf: bootstrap.zv._toy
    _player_group_get_owner_slot: { opcode: 94, largeOperand: false },
    // 854 obf: bootstrap.zv._tpa
    _ttv_login: { opcode: 1001, largeOperand: false },
    // 854 obf: bootstrap.zv._tpb
    _ttv_login_getstate: { opcode: 319, largeOperand: false },
    // 854 obf: bootstrap.zv._tpd
    _ttv_logout: { opcode: 298, largeOperand: false },
    // 854 obf: bootstrap.zv._tpf
    _ttv_library_getstate: { opcode: 460, largeOperand: false },
    // 854 obf: bootstrap.zv._tph
    _ttv_library_request: { opcode: 720, largeOperand: false },
    // 854 obf: bootstrap.zv._tpi
    _ttv_stream_getstate: { opcode: 970, largeOperand: false },
    // 854 obf: bootstrap.zv._tpk
    _ttv_stream_start: { opcode: 1165, largeOperand: false },
    // 854 obf: bootstrap.zv._tpl
    _ttv_stream_stop: { opcode: 896, largeOperand: false },
    // 854 obf: bootstrap.zv._tpm
    _ttv_stream_settitle: { opcode: 337, largeOperand: false },
    // 854 obf: bootstrap.zv._tpn
    _ttv_stream_getviewers: { opcode: 91, largeOperand: false },
    // 854 obf: bootstrap.zv._tpo
    _ttv_stream_getquality: { opcode: 443, largeOperand: false },
    // 854 obf: bootstrap.zv._tpp
    _ttv_stream_setsmoothresize: { opcode: 1099, largeOperand: false },
    // 854 obf: bootstrap.zv._tpr
    _ttv_chat_getstate: { opcode: 352, largeOperand: false },
    // 854 obf: bootstrap.zv._tps
    _ttv_chat_sendmessage: { opcode: 469, largeOperand: false },
    // 854 obf: bootstrap.zv._tpt
    _ttv_webcam_getstate: { opcode: 316, largeOperand: false },
    // 854 obf: bootstrap.zv._tpu
    _ttv_webcam_supported: { opcode: 333, largeOperand: false },
    // 854 obf: bootstrap.zv._tpw
    _ttv_webcam_getdevice_count: { opcode: 848, largeOperand: false },
    // 854 obf: bootstrap.zv._tpy
    _ttv_webcam_getdevice_byindex: { opcode: 302, largeOperand: false },
    // 854 obf: bootstrap.zv._tpz
    _ttv_webcam_getdevice_byuniquename: { opcode: 747, largeOperand: false },
    // 854 obf: bootstrap.zv._tqa
    _ttv_webcam_getcap_count: { opcode: 1141, largeOperand: false },
    // 854 obf: bootstrap.zv._tqb
    _ttv_webcam_getcap_byindex: { opcode: 265, largeOperand: false },
    // 854 obf: bootstrap.zv._tqc
    _ttv_webcam_getcap_byuniqueid: { opcode: 613, largeOperand: false },
    // 854 obf: bootstrap.zv._tqd
    _ttv_webcam_start: { opcode: 495, largeOperand: false },
    // 854 obf: bootstrap.zv._tqf
    _ttv_webcam_stop: { opcode: 1161, largeOperand: false },
    // 854 obf: bootstrap.zv._tqg
    _ttv_webcam_flip: { opcode: 890, largeOperand: false },
    // 854 obf: bootstrap.zv._tqi
    _ttv_livestreams_update: { opcode: 219, largeOperand: false },
    // 854 obf: bootstrap.zv._tqk
    _ttv_livestreams_getstream_start: { opcode: 152, largeOperand: false },
    // 854 obf: bootstrap.zv._tql
    _ttv_livestreams_getstream_next: { opcode: 439, largeOperand: false },
    // 854 obf: bootstrap.zv._tqm
    _ttv_setdebugoutput: { opcode: 738, largeOperand: false },
    // 854 obf: bootstrap.zv._tqo
    _ttv_hasprerequisites: { opcode: 1159, largeOperand: false },
    // 854 obf: bootstrap.zv._tqq
    _os_ismac: { opcode: 433, largeOperand: false },
    // 854 obf: bootstrap.zv._tqs
    _os_iswindows: { opcode: 959, largeOperand: false },
    // 854 obf: bootstrap.zv._tqt
    _os_islinux: { opcode: 521, largeOperand: false },
    // 854 obf: bootstrap.zv._tqv
    _os_physicalmemorysize: { opcode: 584, largeOperand: false },
    // 854 obf: bootstrap.zv._tqw
    _getgridcoordrelativetocamera: { opcode: 1022, largeOperand: false },
    // 854 obf: bootstrap.zv._tqx
    _movescripted: { opcode: 764, largeOperand: false },
    // 854 obf: bootstrap.zv._tqz
    _telemetry_get_group_count: { opcode: 1119, largeOperand: false },
    // 854 obf: bootstrap.zv._trb
    _telemetry_get_group_index: { opcode: 505, largeOperand: false },
    // 854 obf: bootstrap.zv._trc
    _telemetry_get_group_id: { opcode: 958, largeOperand: false },
    // 854 obf: bootstrap.zv._trd
    _telemetry_get_row_count: { opcode: 1020, largeOperand: false },
    // 854 obf: bootstrap.zv._tre
    _telemetry_get_row_index: { opcode: 956, largeOperand: false },
    // 854 obf: bootstrap.zv._trg
    _telemetry_get_row_id: { opcode: 244, largeOperand: false },
    // 854 obf: bootstrap.zv._tri
    _telemetry_is_row_pinned: { opcode: 181, largeOperand: false },
    // 854 obf: bootstrap.zv._trj
    _telemetry_get_column_count: { opcode: 812, largeOperand: false },
    // 854 obf: bootstrap.zv._trl
    _telemetry_get_column_index: { opcode: 698, largeOperand: false },
    // 854 obf: bootstrap.zv._trm
    _telemetry_get_column_id: { opcode: 1044, largeOperand: false },
    // 854 obf: bootstrap.zv._trn
    _telemetry_get_grid_value: { opcode: 459, largeOperand: false },
    // 854 obf: bootstrap.zv._tro
    _telemetry_is_grid_processor_set: { opcode: 384, largeOperand: false },
    // 854 obf: bootstrap.zv._trq
    _emoji_add: { opcode: 1008, largeOperand: false },
    // 854 obf: bootstrap.zv._trr
    _emoji_remove: { opcode: 1192, largeOperand: false },
    // 854 obf: bootstrap.zv._trs
    _emoji_removeall: { opcode: 880, largeOperand: false },
    // 854 obf: bootstrap.zv._tru
    _emoji_substitute: { opcode: 936, largeOperand: false },
    // 854 obf: bootstrap.zv._trw
    _emoji_enable_auto_chatline: { opcode: 702, largeOperand: false }
};
// 854 mapped synthetic binding
const entries: Record<string, ClientScriptOpCode> = commands;
// 854 mapped synthetic binding
let maxId = -1;
for (const key in entries) {
    const command = entries[key];
    if (command.opcode > maxId) {
        maxId = command.opcode;
    }
}

// 854 mapped synthetic binding
const byId = new Array<ClientScriptOpCode>(maxId);
// 854 mapped synthetic binding
const namesById = new Array<string>(maxId);
for (const key in entries) {
    const command = entries[key];
    byId[command.opcode] = command;
    namesById[command.opcode] = key;
}

// 854 mapped synthetic binding
// 854 obf: bootstrap.zv
export const ClientScriptOpCode = commands as Record<keyof typeof commands, ClientScriptOpCode> & {
    field_2642: number;
    field_2580: ClientScriptOpCode[];
    field_2581: string[];
};
// 854 obf: bootstrap.zv._trz
ClientScriptOpCode.field_2642 = maxId;
// 854 obf: bootstrap.zv._dxy
ClientScriptOpCode.field_2580 = byId;
// 854 obf: bootstrap.zv._dxz
ClientScriptOpCode.field_2581 = namesById;

export type ClientScriptState<
    ObjectValue = string,
    LongValue = {
        // 854 obf: bootstrap._hta
        high: number;
        // 854 obf: bootstrap._htb
        low: number;
    }
> = {
    // 854 mapped synthetic member
    readonly arraySize: Int32Array;
    // 854 mapped synthetic member
    readonly arrayData: Int32Array[];
    // 854 obf: bootstrap._whq
    readonly field_2643: Int32Array;
    // 854 obf: bootstrap._tp
    field_2644: number;
    // 854 obf: bootstrap._whs
    readonly field_2645: ObjectValue[];
    // 854 obf: bootstrap._tq
    field_2646: number;
    // 854 obf: bootstrap._whu
    readonly longStack: LongValue[];
    // 854 obf: bootstrap._whw
    longStackPointer: number;
};
