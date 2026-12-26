import type { ActiveComponent } from './activepointers/ActiveComponent';
// 858 obf: bootstrap.bli
export interface ClientScriptOpCode {
    // 858 obf: bootstrap.bli._qwe
    readonly opcode: number;
    // 858 obf: bootstrap.bli._qwg
    readonly largeOperand: boolean;

    // 858 obf: bootstrap._bcc
    execute?(state: ClientScriptState): boolean | void;

    // 858 obf: bootstrap._isb
    method_1432?(index: number, intOperands: Int32Array): void;
}

// 858 mapped synthetic binding
const commands = {
    // 858 obf: bootstrap.bli._wr
    _push_constant_int: { opcode: 726, largeOperand: true },
    // 858 obf: bootstrap.bli._qwh
    _push_var: { opcode: 684, largeOperand: true },
    // 858 obf: bootstrap.bli._qwj
    _pop_var: { opcode: 877, largeOperand: true },
    // 858 obf: bootstrap.bli._qwk
    _push_varbit: { opcode: 378, largeOperand: true },
    // 858 obf: bootstrap.bli._qwl
    _pop_varbit: { opcode: 93, largeOperand: true },
    // 858 obf: bootstrap.bli._qwm
    _push_constant_string: { opcode: 66, largeOperand: true },
    // 858 obf: bootstrap.bli._qwn
    _branch: { opcode: 637, largeOperand: true },
    // 858 obf: bootstrap.bli._qwo
    _branch_not: { opcode: 850, largeOperand: true },
    // 858 obf: bootstrap.bli._qwp
    _branch_equals: { opcode: 236, largeOperand: true },
    // 858 obf: bootstrap.bli._qwr
    _branch_less_than: { opcode: 1214, largeOperand: true },
    // 858 obf: bootstrap.bli._qwt
    _branch_greater_than: { opcode: 170, largeOperand: true },
    // 858 obf: bootstrap.bli._qwu
    _branch_less_than_or_equals: { opcode: 809, largeOperand: true },
    // 858 obf: bootstrap.bli._qwv
    _branch_greater_than_or_equals: { opcode: 865, largeOperand: true },
    // 858 obf: bootstrap.bli._qww
    _push_int_local: { opcode: 522, largeOperand: true },
    // 858 obf: bootstrap.bli._qwx
    _pop_int_local: { opcode: 388, largeOperand: true },
    // 858 obf: bootstrap.bli._qwz
    _push_string_local: { opcode: 474, largeOperand: true },
    // 858 obf: bootstrap.bli._qxb
    _pop_string_local: { opcode: 428, largeOperand: true },
    // 858 obf: bootstrap.bli._qxc
    _join_string: { opcode: 12, largeOperand: true },
    // 858 obf: bootstrap.bli._qxd
    _pop_int_discard: { opcode: 935, largeOperand: false },
    // 858 obf: bootstrap.bli._qxe
    _pop_string_discard: { opcode: 1109, largeOperand: false },
    // 858 obf: bootstrap.bli._qxf
    _gosub_with_params: { opcode: 136, largeOperand: true },
    // 858 obf: bootstrap.bli._qxh
    _define_array: { opcode: 69, largeOperand: true },
    // 858 obf: bootstrap.bli._qxi
    _push_array_int: { opcode: 56, largeOperand: true },
    // 858 obf: bootstrap.bli._qxk
    _pop_array_int: { opcode: 677, largeOperand: true },
    // 858 obf: bootstrap.bli._qxl
    _switch: { opcode: 876, largeOperand: true },
    // 858 obf: bootstrap.bli._ws
    _push_long_constant: { opcode: 251, largeOperand: true },
    // 858 obf: bootstrap.bli._qxm
    _pop_long_discard: { opcode: 795, largeOperand: true },
    // 858 obf: bootstrap.bli._qxn
    _push_long_local: { opcode: 37, largeOperand: true },
    // 858 obf: bootstrap.bli._qxo
    _pop_long_local: { opcode: 993, largeOperand: true },
    // 858 obf: bootstrap.bli._qxp
    _long_branch_not: { opcode: 1114, largeOperand: true },
    // 858 obf: bootstrap.bli._qxq
    _long_branch_equals: { opcode: 444, largeOperand: true },
    // 858 obf: bootstrap.bli._qxr
    _long_branch_less_than: { opcode: 550, largeOperand: true },
    // 858 obf: bootstrap.bli._qxs
    _long_branch_greater_than: { opcode: 756, largeOperand: true },
    // 858 obf: bootstrap.bli._qxt
    _long_branch_less_than_or_equals: { opcode: 758, largeOperand: true },
    // 858 obf: bootstrap.bli._qxv
    _long_branch_greater_than_or_equals: { opcode: 122, largeOperand: true },
    // 858 obf: bootstrap.bli._qxx
    _push_array_int_leave_index_on_stack: { opcode: 366, largeOperand: true },
    // 858 obf: bootstrap.bli._qxy
    _push_array_int_and_index: { opcode: 55, largeOperand: true },
    // 858 obf: bootstrap.bli._qya
    _pop_array_int_leave_value_on_stack: { opcode: 930, largeOperand: true },
    // 858 obf: bootstrap.bli._qyc
    _branch_if_true: { opcode: 48, largeOperand: true },
    // 858 obf: bootstrap.bli._qyd
    _branch_if_false: { opcode: 291, largeOperand: true },
    // 858 obf: bootstrap.bli._qye
    _cc_create: { opcode: 43, largeOperand: false },
    // 858 obf: bootstrap.bli._qyf
    _cc_delete: { opcode: 173, largeOperand: false },
    // 858 obf: bootstrap.bli._qyg
    _cc_deleteall: { opcode: 769, largeOperand: false },
    // 858 obf: bootstrap.bli._qyi
    _cc_invalidate: { opcode: 1197, largeOperand: false },
    // 858 obf: bootstrap.bli._qyk
    _if_sendtofront: { opcode: 742, largeOperand: false },
    // 858 obf: bootstrap.bli._qyl
    _if_sendtoback: { opcode: 722, largeOperand: false },
    // 858 obf: bootstrap.bli._qym
    _cc_sendtofront: { opcode: 488, largeOperand: false },
    // 858 obf: bootstrap.bli._qyn
    _cc_sendtoback: { opcode: 278, largeOperand: false },
    // 858 obf: bootstrap.bli._qyo
    _if_resume_pausebutton: { opcode: 987, largeOperand: false },
    // 858 obf: bootstrap.bli._qyp
    _cc_resume_pausebutton: { opcode: 652, largeOperand: false },
    // 858 obf: bootstrap.bli._qyq
    _baseidkit: { opcode: 348, largeOperand: false },
    // 858 obf: bootstrap.bli._qyr
    _basecolour: { opcode: 350, largeOperand: false },
    // 858 obf: bootstrap.bli._qys
    _basematerial: { opcode: 1068, largeOperand: false },
    // 858 obf: bootstrap.bli._qyt
    _setgender: { opcode: 1213, largeOperand: false },
    // 858 obf: bootstrap.bli._qyv
    _setobj: { opcode: 180, largeOperand: false },
    // 858 obf: bootstrap.bli._qyx
    _cc_setposition: { opcode: 688, largeOperand: false },
    // 858 obf: bootstrap.bli._qyz
    _cc_setsize: { opcode: 1112, largeOperand: false },
    // 858 obf: bootstrap.bli._qzb
    _cc_sethide: { opcode: 515, largeOperand: false },
    // 858 obf: bootstrap.bli._qzd
    _cc_setaspect: { opcode: 690, largeOperand: false },
    // 858 obf: bootstrap.bli._qzf
    _cc_setnoclickthrough: { opcode: 1169, largeOperand: false },
    // 858 obf: bootstrap.bli._qzh
    _cc_setscrollpos: { opcode: 33, largeOperand: false },
    // 858 obf: bootstrap.bli._qzi
    _cc_setcolour: { opcode: 627, largeOperand: false },
    // 858 obf: bootstrap.bli._qzk
    _cc_setfill: { opcode: 998, largeOperand: false },
    // 858 obf: bootstrap.bli._qzl
    _cc_settrans: { opcode: 1081, largeOperand: false },
    // 858 obf: bootstrap.bli._qzn
    _cc_setlinewid: { opcode: 287, largeOperand: false },
    // 858 obf: bootstrap.bli._qzp
    _cc_setgraphic: { opcode: 60, largeOperand: false },
    // 858 obf: bootstrap.bli._qzq
    _cc_set2dangle: { opcode: 594, largeOperand: false },
    // 858 obf: bootstrap.bli._qzs
    _cc_settiling: { opcode: 41, largeOperand: false },
    // 858 obf: bootstrap.bli._qzu
    _cc_setmodel: { opcode: 1052, largeOperand: false },
    // 858 obf: bootstrap.bli._qzw
    _cc_setmodelangle: { opcode: 61, largeOperand: false },
    // 858 obf: bootstrap.bli._qzy
    _cc_setmodelanim: { opcode: 1064, largeOperand: false },
    // 858 obf: bootstrap.bli._qzz
    _cc_setmodelorthog: { opcode: 731, largeOperand: false },
    // 858 obf: bootstrap.bli._rab
    _cc_setmodeltint: { opcode: 327, largeOperand: false },
    // 858 obf: bootstrap.bli._rac
    _cc_setmodellighting: { opcode: 655, largeOperand: false },
    // 858 obf: bootstrap.bli._rae
    _cc_resetmodellighting: { opcode: 819, largeOperand: false },
    // 858 obf: bootstrap.bli._rag
    _cc_settext: { opcode: 541, largeOperand: false },
    // 858 obf: bootstrap.bli._rai
    _cc_settextfont: { opcode: 484, largeOperand: false },
    // 858 obf: bootstrap.bli._rak
    _cc_settextalign: { opcode: 8, largeOperand: false },
    // 858 obf: bootstrap.bli._ram
    _cc_settextshadow: { opcode: 1191, largeOperand: false },
    // 858 obf: bootstrap.bli._ran
    _cc_settextantimacro: { opcode: 148, largeOperand: false },
    // 858 obf: bootstrap.bli._rap
    _cc_setoutline: { opcode: 611, largeOperand: false },
    // 858 obf: bootstrap.bli._raq
    _cc_setgraphicshadow: { opcode: 412, largeOperand: false },
    // 858 obf: bootstrap.bli._ras
    _cc_setvflip: { opcode: 667, largeOperand: false },
    // 858 obf: bootstrap.bli._rau
    _cc_sethflip: { opcode: 1022, largeOperand: false },
    // 858 obf: bootstrap.bli._rav
    _cc_setscrollsize: { opcode: 72, largeOperand: false },
    // 858 obf: bootstrap.bli._raw
    _cc_setalpha: { opcode: 647, largeOperand: false },
    // 858 obf: bootstrap.bli._rax
    _cc_setmodelzoom: { opcode: 669, largeOperand: false },
    // 858 obf: bootstrap.bli._raz
    _cc_setlinedirection: { opcode: 701, largeOperand: false },
    // 858 obf: bootstrap.bli._rbb
    _cc_setmodelorigin: { opcode: 370, largeOperand: false },
    // 858 obf: bootstrap.bli._rbd
    _cc_setmaxlines: { opcode: 648, largeOperand: false },
    // 858 obf: bootstrap.bli._rbe
    _cc_setparam_int: { opcode: 840, largeOperand: false },
    // 858 obf: bootstrap.bli._rbf
    _cc_setparam_string: { opcode: 246, largeOperand: false },
    // 858 obf: bootstrap.bli._rbh
    _cc_setrecol: { opcode: 367, largeOperand: false },
    // 858 obf: bootstrap.bli._rbi
    _cc_setretex: { opcode: 391, largeOperand: false },
    // 858 obf: bootstrap.bli._rbj
    _cc_setfontmono: { opcode: 1140, largeOperand: false },
    // 858 obf: bootstrap.bli._rbl
    _cc_setparam: { opcode: 79, largeOperand: false },
    // 858 obf: bootstrap.bli._rbm
    _cc_setclickmask: { opcode: 675, largeOperand: false },
    // 858 obf: bootstrap.bli._rbo
    _cc_setobject: { opcode: 1099, largeOperand: false },
    // 858 obf: bootstrap.bli._rbp
    _cc_setnpchead: { opcode: 535, largeOperand: false },
    // 858 obf: bootstrap.bli._rbr
    _cc_setplayerhead_self: { opcode: 859, largeOperand: false },
    // 858 obf: bootstrap.bli._rbt
    _cc_setnpcmodel: { opcode: 551, largeOperand: false },
    // 858 obf: bootstrap.bli._rbu
    _cc_setplayermodel: { opcode: 1105, largeOperand: false },
    // 858 obf: bootstrap.bli._rbv
    _cc_setobject_nonum: { opcode: 269, largeOperand: false },
    // 858 obf: bootstrap.bli._rbx
    _cc_setlinkfriend: { opcode: 534, largeOperand: false },
    // 858 obf: bootstrap.bli._rbz
    _cc_setlinkfriendchat: { opcode: 329, largeOperand: false },
    // 858 obf: bootstrap.bli._rcb
    _cc_setlinkplayergroup: { opcode: 874, largeOperand: false },
    // 858 obf: bootstrap.bli._rcd
    _cc_setlinkactiveclanchannel: { opcode: 985, largeOperand: false },
    // 858 obf: bootstrap.bli._rcf
    _cc_resetlinkplayer: { opcode: 238, largeOperand: false },
    // 858 obf: bootstrap.bli._rch
    _cc_setobject_wearcol: { opcode: 747, largeOperand: false },
    // 858 obf: bootstrap.bli._rcj
    _cc_setobject_wearcol_nonum: { opcode: 872, largeOperand: false },
    // 858 obf: bootstrap.bli._rck
    _cc_setplayermodel_self: { opcode: 774, largeOperand: false },
    // 858 obf: bootstrap.bli._rcm
    _cc_setobject_alwaysnum: { opcode: 377, largeOperand: false },
    // 858 obf: bootstrap.bli._rco
    _cc_setobject_wearcol_alwaysnum: { opcode: 1154, largeOperand: false },
    // 858 obf: bootstrap.bli._rcp
    _cc_setop: { opcode: 497, largeOperand: false },
    // 858 obf: bootstrap.bli._rcq
    _cc_setdraggable: { opcode: 724, largeOperand: false },
    // 858 obf: bootstrap.bli._rcs
    _cc_setdragrenderbehaviour: { opcode: 1036, largeOperand: false },
    // 858 obf: bootstrap.bli._rcu
    _cc_setdragdeadzone: { opcode: 1206, largeOperand: false },
    // 858 obf: bootstrap.bli._rcv
    _cc_setdragdeadtime: { opcode: 894, largeOperand: false },
    // 858 obf: bootstrap.bli._rcw
    _cc_setopbase: { opcode: 226, largeOperand: false },
    // 858 obf: bootstrap.bli._rcx
    _cc_settargetverb: { opcode: 146, largeOperand: false },
    // 858 obf: bootstrap.bli._rcz
    _cc_clearops: { opcode: 262, largeOperand: false },
    // 858 obf: bootstrap.bli._rdb
    _cc_settargetcursors: { opcode: 319, largeOperand: false },
    // 858 obf: bootstrap.bli._rdc
    _cc_setopcursor: { opcode: 289, largeOperand: false },
    // 858 obf: bootstrap.bli._rdd
    _cc_setpausetext: { opcode: 634, largeOperand: false },
    // 858 obf: bootstrap.bli._rde
    _cc_settargetopcursor: { opcode: 830, largeOperand: false },
    // 858 obf: bootstrap.bli._rdf
    _cc_setopchar: { opcode: 1098, largeOperand: false },
    // 858 obf: bootstrap.bli._rdh
    _cc_setoptchar: { opcode: 260, largeOperand: false },
    // 858 obf: bootstrap.bli._rdi
    _cc_setopkey: { opcode: 1053, largeOperand: false },
    // 858 obf: bootstrap.bli._rdj
    _cc_setoptkey: { opcode: 132, largeOperand: false },
    // 858 obf: bootstrap.bli._rdl
    _cc_setopkeyrate: { opcode: 27, largeOperand: false },
    // 858 obf: bootstrap.bli._rdn
    _cc_setoptkeyrate: { opcode: 833, largeOperand: false },
    // 858 obf: bootstrap.bli._rdo
    _cc_setopkeyignoreheld: { opcode: 946, largeOperand: false },
    // 858 obf: bootstrap.bli._rdp
    _cc_setoptkeyignoreheld: { opcode: 351, largeOperand: false },
    // 858 obf: bootstrap.bli._rdr
    _cc_setmouseovercursor: { opcode: 739, largeOperand: false },
    // 858 obf: bootstrap.bli._rdt
    _cc_setonclick: { opcode: 181, largeOperand: false },
    // 858 obf: bootstrap.bli._rdv
    _cc_setonhold: { opcode: 34, largeOperand: false },
    // 858 obf: bootstrap.bli._rdx
    _cc_setonrelease: { opcode: 24, largeOperand: false },
    // 858 obf: bootstrap.bli._rdz
    _cc_setonmouseover: { opcode: 1042, largeOperand: false },
    // 858 obf: bootstrap.bli._reb
    _cc_setonmouseleave: { opcode: 610, largeOperand: false },
    // 858 obf: bootstrap.bli._red
    _cc_setondrag: { opcode: 771, largeOperand: false },
    // 858 obf: bootstrap.bli._ree
    _cc_setontargetleave: { opcode: 640, largeOperand: false },
    // 858 obf: bootstrap.bli._reg
    _cc_setonvartransmit: { opcode: 1210, largeOperand: false },
    // 858 obf: bootstrap.bli._rei
    _cc_setontimer: { opcode: 1037, largeOperand: false },
    // 858 obf: bootstrap.bli._rek
    _cc_setonop: { opcode: 591, largeOperand: false },
    // 858 obf: bootstrap.bli._rem
    _cc_setondragcomplete: { opcode: 476, largeOperand: false },
    // 858 obf: bootstrap.bli._reo
    _cc_setonclickrepeat: { opcode: 705, largeOperand: false },
    // 858 obf: bootstrap.bli._rer
    _cc_setonmouserepeat: { opcode: 602, largeOperand: false },
    // 858 obf: bootstrap.bli._rev
    _cc_setoninvtransmit: { opcode: 938, largeOperand: false },
    // 858 obf: bootstrap.bli._rex
    _cc_setonstattransmit: { opcode: 519, largeOperand: false },
    // 858 obf: bootstrap.bli._rey
    _cc_setontargetenter: { opcode: 394, largeOperand: false },
    // 858 obf: bootstrap.bli._rfa
    _cc_setonscrollwheel: { opcode: 1216, largeOperand: false },
    // 858 obf: bootstrap.bli._rfc
    _cc_setonchattransmit: { opcode: 297, largeOperand: false },
    // 858 obf: bootstrap.bli._rfe
    _cc_setonkey: { opcode: 787, largeOperand: false },
    // 858 obf: bootstrap.bli._rfh
    _cc_setongamepadbutton: { opcode: 201, largeOperand: false },
    // 858 obf: bootstrap.bli._rfj
    _cc_setongamepadbuttonheld: { opcode: 58, largeOperand: false },
    // 858 obf: bootstrap.bli._rfk
    _cc_setongamepadaxis: { opcode: 13, largeOperand: false },
    // 858 obf: bootstrap.bli._rfm
    _cc_setongamepadtrigger: { opcode: 665, largeOperand: false },
    // 858 obf: bootstrap.bli._rfo
    _cc_setonfriendtransmit: { opcode: 692, largeOperand: false },
    // 858 obf: bootstrap.bli._rfp
    _cc_setonclantransmit: { opcode: 949, largeOperand: false },
    // 858 obf: bootstrap.bli._rfq
    _cc_setonmisctransmit: { opcode: 851, largeOperand: false },
    // 858 obf: bootstrap.bli._rfs
    _cc_setondialogabort: { opcode: 981, largeOperand: false },
    // 858 obf: bootstrap.bli._rfu
    _cc_setonsubchange: { opcode: 612, largeOperand: false },
    // 858 obf: bootstrap.bli._rfv
    _cc_setonstocktransmit: { opcode: 838, largeOperand: false },
    // 858 obf: bootstrap.bli._rfx
    _cc_setoncamfinished: { opcode: 1087, largeOperand: false },
    // 858 obf: bootstrap.bli._rfz
    _cc_setonresize: { opcode: 741, largeOperand: false },
    // 858 obf: bootstrap.bli._rgc
    _cc_setonvarctransmit: { opcode: 75, largeOperand: false },
    // 858 obf: bootstrap.bli._rge
    _cc_setonvarcstrtransmit: { opcode: 1137, largeOperand: false },
    // 858 obf: bootstrap.bli._rgg
    _cc_setonopt: { opcode: 1204, largeOperand: false },
    // 858 obf: bootstrap.bli._rgh
    _cc_setonclansettingstransmit: { opcode: 461, largeOperand: false },
    // 858 obf: bootstrap.bli._rgj
    _cc_setonclanchanneltransmit: { opcode: 6, largeOperand: false },
    // 858 obf: bootstrap.bli._rgk
    _cc_setonvarclantransmit: { opcode: 445, largeOperand: false },
    // 858 obf: bootstrap.bli._rgm
    _cc_setonplayergrouptransmit: { opcode: 32, largeOperand: false },
    // 858 obf: bootstrap.bli._rgo
    _cc_setonplayergroupvarptransmit: { opcode: 858, largeOperand: false },
    // 858 obf: bootstrap.bli._rgp
    _cc_setoncameraupdatetransmit: { opcode: 686, largeOperand: false },
    // 858 obf: bootstrap.bli._rgq
    _cc_clearscripthooks: { opcode: 138, largeOperand: false },
    // 858 obf: bootstrap.bli._rgs
    _cc_callonresize: { opcode: 1003, largeOperand: false },
    // 858 obf: bootstrap.bli._rgt
    _if_setposition: { opcode: 988, largeOperand: false },
    // 858 obf: bootstrap.bli._rgv
    _if_setsize: { opcode: 1054, largeOperand: false },
    // 858 obf: bootstrap.bli._rgw
    _if_sethide: { opcode: 247, largeOperand: false },
    // 858 obf: bootstrap.bli._rgx
    _if_setaspect: { opcode: 387, largeOperand: false },
    // 858 obf: bootstrap.bli._rgy
    _if_setnoclickthrough: { opcode: 1190, largeOperand: false },
    // 858 obf: bootstrap.bli._rha
    _if_setscrollpos: { opcode: 982, largeOperand: false },
    // 858 obf: bootstrap.bli._rhb
    _if_setcolour: { opcode: 157, largeOperand: false },
    // 858 obf: bootstrap.bli._rhd
    _if_setfill: { opcode: 285, largeOperand: false },
    // 858 obf: bootstrap.bli._rhf
    _if_settrans: { opcode: 1155, largeOperand: false },
    // 858 obf: bootstrap.bli._rhg
    _if_setlinewid: { opcode: 70, largeOperand: false },
    // 858 obf: bootstrap.bli._rhi
    _if_setgraphic: { opcode: 815, largeOperand: false },
    // 858 obf: bootstrap.bli._rhj
    _if_set2dangle: { opcode: 364, largeOperand: false },
    // 858 obf: bootstrap.bli._rhk
    _if_settiling: { opcode: 603, largeOperand: false },
    // 858 obf: bootstrap.bli._rhl
    _if_setmodel: { opcode: 697, largeOperand: false },
    // 858 obf: bootstrap.bli._rhn
    _if_setmodelangle: { opcode: 891, largeOperand: false },
    // 858 obf: bootstrap.bli._rho
    _if_setmodelanim: { opcode: 848, largeOperand: false },
    // 858 obf: bootstrap.bli._rhp
    _if_setmodelorthog: { opcode: 943, largeOperand: false },
    // 858 obf: bootstrap.bli._rhr
    _if_setmodeltint: { opcode: 355, largeOperand: false },
    // 858 obf: bootstrap.bli._rhs
    _if_setmodellighting: { opcode: 875, largeOperand: false },
    // 858 obf: bootstrap.bli._rht
    _if_resetmodellighting: { opcode: 857, largeOperand: false },
    // 858 obf: bootstrap.bli._rhv
    _if_settext: { opcode: 1057, largeOperand: false },
    // 858 obf: bootstrap.bli._rhw
    _if_settextfont: { opcode: 956, largeOperand: false },
    // 858 obf: bootstrap.bli._rhx
    _if_settextalign: { opcode: 53, largeOperand: false },
    // 858 obf: bootstrap.bli._rhz
    _if_settextshadow: { opcode: 657, largeOperand: false },
    // 858 obf: bootstrap.bli._rib
    _if_settextantimacro: { opcode: 799, largeOperand: false },
    // 858 obf: bootstrap.bli._rid
    _if_setoutline: { opcode: 1199, largeOperand: false },
    // 858 obf: bootstrap.bli._rie
    _if_setgraphicshadow: { opcode: 989, largeOperand: false },
    // 858 obf: bootstrap.bli._rif
    _if_setvflip: { opcode: 549, largeOperand: false },
    // 858 obf: bootstrap.bli._rig
    _if_sethflip: { opcode: 263, largeOperand: false },
    // 858 obf: bootstrap.bli._rii
    _if_setscrollsize: { opcode: 162, largeOperand: false },
    // 858 obf: bootstrap.bli._rik
    _if_setalpha: { opcode: 1209, largeOperand: false },
    // 858 obf: bootstrap.bli._rim
    _if_setmodelzoom: { opcode: 708, largeOperand: false },
    // 858 obf: bootstrap.bli._rio
    _if_setlinedirection: { opcode: 195, largeOperand: false },
    // 858 obf: bootstrap.bli._rip
    _if_setmodelorigin: { opcode: 1121, largeOperand: false },
    // 858 obf: bootstrap.bli._riq
    _if_setmaxlines: { opcode: 155, largeOperand: false },
    // 858 obf: bootstrap.bli._ris
    _if_setparam_int: { opcode: 1161, largeOperand: false },
    // 858 obf: bootstrap.bli._riu
    _if_setparam_string: { opcode: 1185, largeOperand: false },
    // 858 obf: bootstrap.bli._riv
    _if_setrecol: { opcode: 218, largeOperand: false },
    // 858 obf: bootstrap.bli._riw
    _if_setretex: { opcode: 1122, largeOperand: false },
    // 858 obf: bootstrap.bli._riy
    _if_setfontmono: { opcode: 687, largeOperand: false },
    // 858 obf: bootstrap.bli._riz
    _if_setclickmask: { opcode: 913, largeOperand: false },
    // 858 obf: bootstrap.bli._rjb
    _if_setobject: { opcode: 509, largeOperand: false },
    // 858 obf: bootstrap.bli._rjd
    _if_setnpchead: { opcode: 725, largeOperand: false },
    // 858 obf: bootstrap.bli._rje
    _if_setplayerhead_self: { opcode: 133, largeOperand: false },
    // 858 obf: bootstrap.bli._rjf
    _if_setnpcmodel: { opcode: 214, largeOperand: false },
    // 858 obf: bootstrap.bli._rjg
    _if_setplayermodel: { opcode: 344, largeOperand: false },
    // 858 obf: bootstrap.bli._rjh
    _if_setobject_nonum: { opcode: 109, largeOperand: false },
    // 858 obf: bootstrap.bli._rji
    _if_setlinkfriend: { opcode: 1000, largeOperand: false },
    // 858 obf: bootstrap.bli._rjj
    _if_setlinkfriendchat: { opcode: 585, largeOperand: false },
    // 858 obf: bootstrap.bli._rjk
    _if_setlinkplayergroup: { opcode: 358, largeOperand: false },
    // 858 obf: bootstrap.bli._rjl
    _if_setlinkactiveclanchannel: { opcode: 1092, largeOperand: false },
    // 858 obf: bootstrap.bli._rjn
    _if_resetlinkplayer: { opcode: 779, largeOperand: false },
    // 858 obf: bootstrap.bli._rjo
    _if_setobject_wearcol: { opcode: 977, largeOperand: false },
    // 858 obf: bootstrap.bli._rjq
    _if_setobject_wearcol_nonum: { opcode: 446, largeOperand: false },
    // 858 obf: bootstrap.bli._rjs
    _if_setplayermodel_self: { opcode: 825, largeOperand: false },
    // 858 obf: bootstrap.bli._rju
    _if_setobject_alwaysnum: { opcode: 905, largeOperand: false },
    // 858 obf: bootstrap.bli._rjv
    _if_setobject_wearcol_alwaysnum: { opcode: 966, largeOperand: false },
    // 858 obf: bootstrap.bli._rjw
    _if_setop: { opcode: 1013, largeOperand: false },
    // 858 obf: bootstrap.bli._rjy
    _if_setdraggable: { opcode: 917, largeOperand: false },
    // 858 obf: bootstrap.bli._rjz
    _if_setdragrenderbehaviour: { opcode: 44, largeOperand: false },
    // 858 obf: bootstrap.bli._rka
    _if_setdragdeadzone: { opcode: 97, largeOperand: false },
    // 858 obf: bootstrap.bli._rkb
    _if_setdragdeadtime: { opcode: 501, largeOperand: false },
    // 858 obf: bootstrap.bli._rkd
    _if_setopbase: { opcode: 623, largeOperand: false },
    // 858 obf: bootstrap.bli._rkf
    _if_settargetverb: { opcode: 929, largeOperand: false },
    // 858 obf: bootstrap.bli._rkg
    _if_clearops: { opcode: 517, largeOperand: false },
    // 858 obf: bootstrap.bli._rkh
    _if_settargetcursors: { opcode: 101, largeOperand: false },
    // 858 obf: bootstrap.bli._rki
    _if_setopcursor: { opcode: 337, largeOperand: false },
    // 858 obf: bootstrap.bli._rkj
    _if_setpausetext: { opcode: 1141, largeOperand: false },
    // 858 obf: bootstrap.bli._rkl
    _if_settargetopcursor: { opcode: 166, largeOperand: false },
    // 858 obf: bootstrap.bli._rkm
    _if_setopchar: { opcode: 1139, largeOperand: false },
    // 858 obf: bootstrap.bli._rkn
    _if_setoptchar: { opcode: 767, largeOperand: false },
    // 858 obf: bootstrap.bli._rko
    _if_setopkey: { opcode: 385, largeOperand: false },
    // 858 obf: bootstrap.bli._rkq
    _if_setoptkey: { opcode: 129, largeOperand: false },
    // 858 obf: bootstrap.bli._rkr
    _if_setopkeyrate: { opcode: 1009, largeOperand: false },
    // 858 obf: bootstrap.bli._rkt
    _if_setoptkeyrate: { opcode: 748, largeOperand: false },
    // 858 obf: bootstrap.bli._rku
    _if_setopkeyignoreheld: { opcode: 1187, largeOperand: false },
    // 858 obf: bootstrap.bli._rkw
    _if_setoptkeyignoreheld: { opcode: 273, largeOperand: false },
    // 858 obf: bootstrap.bli._rkx
    _if_setmouseovercursor: { opcode: 601, largeOperand: false },
    // 858 obf: bootstrap.bli._rky
    _if_setonclick: { opcode: 806, largeOperand: false },
    // 858 obf: bootstrap.bli._rla
    _if_setonhold: { opcode: 899, largeOperand: false },
    // 858 obf: bootstrap.bli._rlb
    _if_setonrelease: { opcode: 975, largeOperand: false },
    // 858 obf: bootstrap.bli._rld
    _if_setonmouseover: { opcode: 816, largeOperand: false },
    // 858 obf: bootstrap.bli._rle
    _if_setonmouseleave: { opcode: 523, largeOperand: false },
    // 858 obf: bootstrap.bli._rlg
    _if_setondrag: { opcode: 398, largeOperand: false },
    // 858 obf: bootstrap.bli._rli
    _if_setontargetleave: { opcode: 864, largeOperand: false },
    // 858 obf: bootstrap.bli._rlj
    _if_setonvartransmit: { opcode: 638, largeOperand: false },
    // 858 obf: bootstrap.bli._rll
    _if_setontimer: { opcode: 860, largeOperand: false },
    // 858 obf: bootstrap.bli._rln
    _if_setonop: { opcode: 784, largeOperand: false },
    // 858 obf: bootstrap.bli._rlo
    _if_setondragcomplete: { opcode: 1039, largeOperand: false },
    // 858 obf: bootstrap.bli._rlp
    _if_setonclickrepeat: { opcode: 328, largeOperand: false },
    // 858 obf: bootstrap.bli._rlr
    _if_setonmouserepeat: { opcode: 429, largeOperand: false },
    // 858 obf: bootstrap.bli._rlt
    _if_setoninvtransmit: { opcode: 103, largeOperand: false },
    // 858 obf: bootstrap.bli._rlu
    _if_setonstattransmit: { opcode: 433, largeOperand: false },
    // 858 obf: bootstrap.bli._rlw
    _if_setontargetenter: { opcode: 869, largeOperand: false },
    // 858 obf: bootstrap.bli._rly
    _if_setonscrollwheel: { opcode: 292, largeOperand: false },
    // 858 obf: bootstrap.bli._rlz
    _if_setonchattransmit: { opcode: 470, largeOperand: false },
    // 858 obf: bootstrap.bli._rma
    _if_setonkey: { opcode: 778, largeOperand: false },
    // 858 obf: bootstrap.bli._rmb
    _if_setongamepadbutton: { opcode: 663, largeOperand: false },
    // 858 obf: bootstrap.bli._rmd
    _if_setongamepadbuttonheld: { opcode: 423, largeOperand: false },
    // 858 obf: bootstrap.bli._rme
    _if_setongamepadaxis: { opcode: 361, largeOperand: false },
    // 858 obf: bootstrap.bli._rmg
    _if_setongamepadtrigger: { opcode: 453, largeOperand: false },
    // 858 obf: bootstrap.bli._rmi
    _if_setonfriendtransmit: { opcode: 582, largeOperand: false },
    // 858 obf: bootstrap.bli._rmk
    _if_setonclantransmit: { opcode: 1173, largeOperand: false },
    // 858 obf: bootstrap.bli._rmm
    _if_setonmisctransmit: { opcode: 452, largeOperand: false },
    // 858 obf: bootstrap.bli._rmn
    _if_setondialogabort: { opcode: 820, largeOperand: false },
    // 858 obf: bootstrap.bli._rmp
    _if_setonsubchange: { opcode: 661, largeOperand: false },
    // 858 obf: bootstrap.bli._rmr
    _if_setonstocktransmit: { opcode: 371, largeOperand: false },
    // 858 obf: bootstrap.bli._rmt
    _if_setoncamfinished: { opcode: 1082, largeOperand: false },
    // 858 obf: bootstrap.bli._rmu
    _if_setonresize: { opcode: 496, largeOperand: false },
    // 858 obf: bootstrap.bli._rmw
    _if_setonvarctransmit: { opcode: 649, largeOperand: false },
    // 858 obf: bootstrap.bli._rmx
    _if_setonvarcstrtransmit: { opcode: 143, largeOperand: false },
    // 858 obf: bootstrap.bli._rmz
    _if_setonopt: { opcode: 597, largeOperand: false },
    // 858 obf: bootstrap.bli._rna
    _if_setonclansettingstransmit: { opcode: 928, largeOperand: false },
    // 858 obf: bootstrap.bli._rnb
    _if_setonclanchanneltransmit: { opcode: 222, largeOperand: false },
    // 858 obf: bootstrap.bli._rnd
    _if_setonvarclantransmit: { opcode: 1018, largeOperand: false },
    // 858 obf: bootstrap.bli._rnf
    _if_setonplayergrouptransmit: { opcode: 721, largeOperand: false },
    // 858 obf: bootstrap.bli._rnh
    _if_setonplayergroupvarptransmit: { opcode: 467, largeOperand: false },
    // 858 obf: bootstrap.bli._rni
    _if_setoncameraupdatetransmit: { opcode: 973, largeOperand: false },
    // 858 obf: bootstrap.bli._rnj
    _if_clearscripthooks: { opcode: 746, largeOperand: false },
    // 858 obf: bootstrap.bli._rnl
    _if_callonresize: { opcode: 937, largeOperand: false },
    // 858 obf: bootstrap.bli._rnn
    _if_npc_setcustombodymodel: { opcode: 670, largeOperand: false },
    // 858 obf: bootstrap.bli._rnp
    _cc_npc_setcustombodymodel: { opcode: 310, largeOperand: false },
    // 858 obf: bootstrap.bli._rnq
    _if_npc_setcustomheadmodel: { opcode: 455, largeOperand: false },
    // 858 obf: bootstrap.bli._rns
    _cc_npc_setcustomheadmodel: { opcode: 288, largeOperand: false },
    // 858 obf: bootstrap.bli._rnu
    _if_npc_setcustomrecol: { opcode: 915, largeOperand: false },
    // 858 obf: bootstrap.bli._rnv
    _cc_npc_setcustomrecol: { opcode: 879, largeOperand: false },
    // 858 obf: bootstrap.bli._rnw
    _if_npc_setcustomretex: { opcode: 239, largeOperand: false },
    // 858 obf: bootstrap.bli._rny
    _cc_npc_setcustomretex: { opcode: 719, largeOperand: false },
    // 858 obf: bootstrap.bli._roa
    _mes: { opcode: 1218, largeOperand: false },
    // 858 obf: bootstrap.bli._rob
    _return: { opcode: 255, largeOperand: false },
    // 858 obf: bootstrap.bli._roc
    _if_close: { opcode: 1156, largeOperand: false },
    // 858 obf: bootstrap.bli._rod
    _resume_countdialog: { opcode: 9, largeOperand: false },
    // 858 obf: bootstrap.bli._rof
    _resume_namedialog: { opcode: 995, largeOperand: false },
    // 858 obf: bootstrap.bli._roh
    _resume_stringdialog: { opcode: 1074, largeOperand: false },
    // 858 obf: bootstrap.bli._roi
    _abort_dialog: { opcode: 228, largeOperand: false },
    // 858 obf: bootstrap.bli._roj
    _opplayer: { opcode: 786, largeOperand: false },
    // 858 obf: bootstrap.bli._rok
    _resume_objdialog: { opcode: 156, largeOperand: false },
    // 858 obf: bootstrap.bli._rom
    _if_dragpickup: { opcode: 300, largeOperand: false },
    // 858 obf: bootstrap.bli._ron
    _cc_dragpickup: { opcode: 608, largeOperand: false },
    // 858 obf: bootstrap.bli._rop
    _if_opensubclient: { opcode: 414, largeOperand: false },
    // 858 obf: bootstrap.bli._roq
    _if_closesubclient: { opcode: 925, largeOperand: false },
    // 858 obf: bootstrap.bli._ror
    _opplayert: { opcode: 766, largeOperand: false },
    // 858 obf: bootstrap.bli._ros
    _mes_typed: { opcode: 252, largeOperand: false },
    // 858 obf: bootstrap.bli._rot
    _setup_messagebox: { opcode: 1142, largeOperand: false },
    // 858 obf: bootstrap.bli._rou
    _resume_hsldialog: { opcode: 1073, largeOperand: false },
    // 858 obf: bootstrap.bli._roy
    _resume_clanforumqfcdialog: { opcode: 844, largeOperand: false },
    // 858 obf: bootstrap.bli._roz
    _sound_synth: { opcode: 1091, largeOperand: false },
    // 858 obf: bootstrap.bli._rpa
    _sound_song: { opcode: 700, largeOperand: false },
    // 858 obf: bootstrap.bli._rpb
    _sound_jingle: { opcode: 174, largeOperand: false },
    // 858 obf: bootstrap.bli._rpd
    _sound_synth_volume: { opcode: 1111, largeOperand: false },
    // 858 obf: bootstrap.bli._rpe
    _sound_song_volume: { opcode: 1108, largeOperand: false },
    // 858 obf: bootstrap.bli._rpf
    _sound_jingle_volume: { opcode: 664, largeOperand: false },
    // 858 obf: bootstrap.bli._rpg
    _sound_vorbis_volume: { opcode: 283, largeOperand: false },
    // 858 obf: bootstrap.bli._rpi
    _sound_speech_volume: { opcode: 621, largeOperand: false },
    // 858 obf: bootstrap.bli._rpk
    _sound_synth_rate: { opcode: 1096, largeOperand: false },
    // 858 obf: bootstrap.bli._rpl
    _sound_vorbis_rate: { opcode: 1184, largeOperand: false },
    // 858 obf: bootstrap.bli._rpn
    _email_validation_submit_code: { opcode: 777, largeOperand: false },
    // 858 obf: bootstrap.bli._rpp
    _email_validation_change_address: { opcode: 321, largeOperand: false },
    // 858 obf: bootstrap.bli._rpq
    _email_validation_add_new_address: { opcode: 805, largeOperand: false },
    // 858 obf: bootstrap.bli._rpr
    _friend_setrank: { opcode: 775, largeOperand: false },
    // 858 obf: bootstrap.bli._rpt
    _friend_setnotes: { opcode: 353, largeOperand: false },
    // 858 obf: bootstrap.bli._rpu
    _friend_add: { opcode: 896, largeOperand: false },
    // 858 obf: bootstrap.bli._rpw
    _friend_del: { opcode: 544, largeOperand: false },
    // 858 obf: bootstrap.bli._rpy
    _ignore_add: { opcode: 217, largeOperand: false },
    // 858 obf: bootstrap.bli._rqa
    _ignore_del: { opcode: 834, largeOperand: false },
    // 858 obf: bootstrap.bli._rqc
    _ignore_setnotes: { opcode: 296, largeOperand: false },
    // 858 obf: bootstrap.bli._rqe
    _clan_kickuser: { opcode: 481, largeOperand: false },
    // 858 obf: bootstrap.bli._rqf
    _clan_joinchat: { opcode: 299, largeOperand: false },
    // 858 obf: bootstrap.bli._rqh
    _clan_leavechat: { opcode: 566, largeOperand: false },
    // 858 obf: bootstrap.bli._rqj
    _ignore_add_temp: { opcode: 190, largeOperand: false },
    // 858 obf: bootstrap.bli._rqk
    _affinedclansettings_addbanned_fromchannel: { opcode: 77, largeOperand: false },
    // 858 obf: bootstrap.bli._rqm
    _affinedclansettings_setmuted_fromchannel: { opcode: 971, largeOperand: false },
    // 858 obf: bootstrap.bli._rqo
    _activeclanchannel_kickuser: { opcode: 772, largeOperand: false },
    // 858 obf: bootstrap.bli._rqp
    _oc_findrestart: { opcode: 223, largeOperand: false },
    // 858 obf: bootstrap.bli._rqq
    _chat_setfilter: { opcode: 1014, largeOperand: false },
    // 858 obf: bootstrap.bli._rqr
    _chat_sendabusereport: { opcode: 532, largeOperand: false },
    // 858 obf: bootstrap.bli._rqs
    _chat_setmode: { opcode: 203, largeOperand: false },
    // 858 obf: bootstrap.bli._rqu
    _chat_sendpublic: { opcode: 511, largeOperand: false },
    // 858 obf: bootstrap.bli._rqw
    _chat_sendprivate: { opcode: 880, largeOperand: false },
    // 858 obf: bootstrap.bli._rqy
    _activechatphrase_prepare: { opcode: 276, largeOperand: false },
    // 858 obf: bootstrap.bli._rqz
    _activechatphrase_send: { opcode: 0, largeOperand: false },
    // 858 obf: bootstrap.bli._rra
    _activechatphrase_sendprivate: { opcode: 149, largeOperand: false },
    // 858 obf: bootstrap.bli._rrc
    _activechatphrase_setdynamicint: { opcode: 573, largeOperand: false },
    // 858 obf: bootstrap.bli._rrd
    _activechatphrase_setdynamicobj: { opcode: 715, largeOperand: false },
    // 858 obf: bootstrap.bli._rrf
    _chatphrase_findrestart: { opcode: 94, largeOperand: false },
    // 858 obf: bootstrap.bli._rrg
    _worldmap_3dview_enable: { opcode: 215, largeOperand: false },
    // 858 obf: bootstrap.bli._rri
    _worldmap_3dview_disable: { opcode: 1040, largeOperand: false },
    // 858 obf: bootstrap.bli._rrj
    _worldmap_3dview_setloddistance: { opcode: 737, largeOperand: false },
    // 858 obf: bootstrap.bli._rrl
    _worldmap_setcategorypriority: { opcode: 110, largeOperand: false },
    // 858 obf: bootstrap.bli._rrn
    _worldmap_3dview_settextfont: { opcode: 315, largeOperand: false },
    // 858 obf: bootstrap.bli._rrp
    _worldmap_disabletextsize: { opcode: 812, largeOperand: false },
    // 858 obf: bootstrap.bli._rrr
    _worldmap_disabletype: { opcode: 117, largeOperand: false },
    // 858 obf: bootstrap.bli._rrt
    _worldmap_3dview_setlighting: { opcode: 413, largeOperand: false },
    // 858 obf: bootstrap.bli._rrv
    _worldmap_setzoom: { opcode: 1007, largeOperand: false },
    // 858 obf: bootstrap.bli._rrw
    _worldmap_setmap: { opcode: 683, largeOperand: false },
    // 858 obf: bootstrap.bli._rrx
    _worldmap_jumptosourcecoord: { opcode: 422, largeOperand: false },
    // 858 obf: bootstrap.bli._rry
    _worldmap_jumptodisplaycoord: { opcode: 3, largeOperand: false },
    // 858 obf: bootstrap.bli._rrz
    _worldmap_setmap_coord: { opcode: 587, largeOperand: false },
    // 858 obf: bootstrap.bli._rsa
    _worldmap_flashelement: { opcode: 38, largeOperand: false },
    // 858 obf: bootstrap.bli._rsc
    _worldmap_setmap_coord_override: { opcode: 845, largeOperand: false },
    // 858 obf: bootstrap.bli._rse
    _worldmap_disableelements: { opcode: 112, largeOperand: false },
    // 858 obf: bootstrap.bli._rsg
    _worldmap_flashelementcategory: { opcode: 383, largeOperand: false },
    // 858 obf: bootstrap.bli._rsh
    _worldmap_disableelementcategory: { opcode: 220, largeOperand: false },
    // 858 obf: bootstrap.bli._rsi
    _worldmap_disableelement: { opcode: 1030, largeOperand: false },
    // 858 obf: bootstrap.bli._rsj
    _worldmap_closemap: { opcode: 681, largeOperand: false },
    // 858 obf: bootstrap.bli._rsn
    _fullscreen_exit: { opcode: 1061, largeOperand: false },
    // 858 obf: bootstrap.bli._rsp
    _setwindowmode: { opcode: 308, largeOperand: false },
    // 858 obf: bootstrap.bli._rsr
    _setdefaultwindowmode: { opcode: 912, largeOperand: false },
    // 858 obf: bootstrap.bli._rss
    _openurl: { opcode: 703, largeOperand: false },
    // 858 obf: bootstrap.bli._rsu
    _urlencode: { opcode: 558, largeOperand: false },
    // 858 obf: bootstrap.bli._rsv
    _spline_new: { opcode: 1002, largeOperand: false },
    // 858 obf: bootstrap.bli._rsw
    _spline_addpoint: { opcode: 618, largeOperand: false },
    // 858 obf: bootstrap.bli._rsy
    _quit: { opcode: 54, largeOperand: false },
    // 858 obf: bootstrap.bli._rta
    _openurl_nologin: { opcode: 254, largeOperand: false },
    // 858 obf: bootstrap.bli._rtc
    _writeconsole: { opcode: 359, largeOperand: false },
    // 858 obf: bootstrap.bli._rte
    _formatminimenu: { opcode: 78, largeOperand: false },
    // 858 obf: bootstrap.bli._rtf
    _defaultminimenu: { opcode: 600, largeOperand: false },
    // 858 obf: bootstrap.bli._rth
    _setdefaultcursors: { opcode: 293, largeOperand: false },
    // 858 obf: bootstrap.bli._rti
    _sethardcodedopcursors: { opcode: 17, largeOperand: false },
    // 858 obf: bootstrap.bli._rtk
    _docheat: { opcode: 229, largeOperand: false },
    // 858 obf: bootstrap.bli._rtm
    _notify_accountcreated: { opcode: 167, largeOperand: false },
    // 858 obf: bootstrap.bli._rto
    _notify_accountcreatestarted: { opcode: 757, largeOperand: false },
    // 858 obf: bootstrap.bli._rtq
    _setsubmenuminlength: { opcode: 237, largeOperand: false },
    // 858 obf: bootstrap.bli._rtr
    _openurl_shim: { opcode: 794, largeOperand: false },
    // 858 obf: bootstrap.bli._rts
    _cam_moveto: { opcode: 244, largeOperand: false },
    // 858 obf: bootstrap.bli._rtt
    _cam_lookat: { opcode: 571, largeOperand: false },
    // 858 obf: bootstrap.bli._rtu
    _cam_movealong: { opcode: 1020, largeOperand: false },
    // 858 obf: bootstrap.bli._rtv
    _cam_reset: { opcode: 401, largeOperand: false },
    // 858 obf: bootstrap.bli._rtx
    _cam_forceangle: { opcode: 440, largeOperand: false },
    // 858 obf: bootstrap.bli._rty
    _cam_inc_x: { opcode: 1, largeOperand: false },
    // 858 obf: bootstrap.bli._rua
    _cam_dec_x: { opcode: 1211, largeOperand: false },
    // 858 obf: bootstrap.bli._ruc
    _cam_inc_y: { opcode: 636, largeOperand: false },
    // 858 obf: bootstrap.bli._rud
    _cam_dec_y: { opcode: 1124, largeOperand: false },
    // 858 obf: bootstrap.bli._ruf
    _cam_setfollowheight: { opcode: 198, largeOperand: false },
    // 858 obf: bootstrap.bli._ruh
    _cam_followcoord: { opcode: 947, largeOperand: false },
    // 858 obf: bootstrap.bli._rui
    _cam_smoothreset: { opcode: 635, largeOperand: false },
    // 858 obf: bootstrap.bli._ruk
    _cam_removeroof: { opcode: 656, largeOperand: false },
    // 858 obf: bootstrap.bli._rum
    _cam2_setlookatmode: { opcode: 704, largeOperand: false },
    // 858 obf: bootstrap.bli._run
    _cam2_setpositionmode: { opcode: 1130, largeOperand: false },
    // 858 obf: bootstrap.bli._ruo
    _cam2_setlookatacceleration: { opcode: 831, largeOperand: false },
    // 858 obf: bootstrap.bli._rup
    _cam2_setpositionacceleration: { opcode: 458, largeOperand: false },
    // 858 obf: bootstrap.bli._rur
    _cam2_setlookatmaxspeed: { opcode: 465, largeOperand: false },
    // 858 obf: bootstrap.bli._rus
    _cam2_setpositionmaxspeed: { opcode: 1146, largeOperand: false },
    // 858 obf: bootstrap.bli._rut
    _cam2_setdepthplanes: { opcode: 765, largeOperand: false },
    // 858 obf: bootstrap.bli._ruv
    _cam2_setfieldofview: { opcode: 630, largeOperand: false },
    // 858 obf: bootstrap.bli._ruw
    _cam2_setlookatpoint_point: { opcode: 510, largeOperand: false },
    // 858 obf: bootstrap.bli._ruy
    _cam2_setpositionpoint_point: { opcode: 309, largeOperand: false },
    // 858 obf: bootstrap.bli._rva
    _cam2_getpositionpoint_point: { opcode: 392, largeOperand: false },
    // 858 obf: bootstrap.bli._rvc
    _cam2_setlookatentity_player: { opcode: 1179, largeOperand: false },
    // 858 obf: bootstrap.bli._rvd
    _cam2_setlookatentity_npc: { opcode: 960, largeOperand: false },
    // 858 obf: bootstrap.bli._rvf
    _cam2_setpositionentity_player: { opcode: 755, largeOperand: false },
    // 858 obf: bootstrap.bli._rvh
    _cam2_setpositionentity_npc: { opcode: 335, largeOperand: false },
    // 858 obf: bootstrap.bli._rvi
    _cam2_setfieldofviewscreen: { opcode: 376, largeOperand: false },
    // 858 obf: bootstrap.bli._rvk
    _cam2_setpositionspline_spline: { opcode: 957, largeOperand: false },
    // 858 obf: bootstrap.bli._rvl
    _cam2_setlookatspline_spline: { opcode: 183, largeOperand: false },
    // 858 obf: bootstrap.bli._rvn
    _cam2_removeeffect: { opcode: 685, largeOperand: false },
    // 858 obf: bootstrap.bli._rvo
    _cam2_removealleffects: { opcode: 96, largeOperand: false },
    // 858 obf: bootstrap.bli._rvp
    _cam2_setlookatacceleration_axis: { opcode: 590, largeOperand: false },
    // 858 obf: bootstrap.bli._rvr
    _cam2_setpositionacceleration_axis: { opcode: 1015, largeOperand: false },
    // 858 obf: bootstrap.bli._rvt
    _cam2_setlookatmaxspeed_axis: { opcode: 290, largeOperand: false },
    // 858 obf: bootstrap.bli._rvu
    _cam2_setpositionmaxspeed_axis: { opcode: 89, largeOperand: false },
    // 858 obf: bootstrap.bli._rvw
    _cam2_setcollisionmode: { opcode: 211, largeOperand: false },
    // 858 obf: bootstrap.bli._rvx
    _cam2_setpositionpointcollision: { opcode: 761, largeOperand: false },
    // 858 obf: bootstrap.bli._rvz
    _cam2_updateeffect_ztilt: { opcode: 402, largeOperand: false },
    // 858 obf: bootstrap.bli._rwb
    _cam2_settraildistance: { opcode: 342, largeOperand: false },
    // 858 obf: bootstrap.bli._rwd
    _cam2_setlinearmovementmode: { opcode: 626, largeOperand: false },
    // 858 obf: bootstrap.bli._rwf
    _cam2_setspringproperties: { opcode: 720, largeOperand: false },
    // 858 obf: bootstrap.bli._rwh
    _cam2_setlookatangularinterpolation: { opcode: 651, largeOperand: false },
    // 858 obf: bootstrap.bli._rwj
    _cam2_setpositionangularinterpolation: { opcode: 507, largeOperand: false },
    // 858 obf: bootstrap.bli._rwl
    _cam2_setlookatspringproperties: { opcode: 745, largeOperand: false },
    // 858 obf: bootstrap.bli._rwm
    _cam2_setpositionspringproperties: { opcode: 961, largeOperand: false },
    // 858 obf: bootstrap.bli._rwn
    _cam2_enable: { opcode: 1219, largeOperand: false },
    // 858 obf: bootstrap.bli._rwo
    _cam2_setsnapdistances: { opcode: 486, largeOperand: false },
    // 858 obf: bootstrap.bli._rwq
    _cam2_resetsnapdistances: { opcode: 827, largeOperand: false },
    // 858 obf: bootstrap.bli._rws
    _login_request: { opcode: 1045, largeOperand: false },
    // 858 obf: bootstrap.bli._rwt
    _cam2_setlookatorientation_vector: { opcode: 111, largeOperand: false },
    // 858 obf: bootstrap.bli._rwv
    _cam2_setlookatorientation_xrotation: { opcode: 208, largeOperand: false },
    // 858 obf: bootstrap.bli._rwx
    _cam2_setlookatorientation_yrotation: { opcode: 399, largeOperand: false },
    // 858 obf: bootstrap.bli._rwz
    _cam2_setlookatorientation_xmovement: { opcode: 749, largeOperand: false },
    // 858 obf: bootstrap.bli._rxb
    _cam2_setlookatorientation_zmovement: { opcode: 459, largeOperand: false },
    // 858 obf: bootstrap.bli._rxd
    _cam2_setlookatorientation_maxdistanceclamping: { opcode: 51, largeOperand: false },
    // 858 obf: bootstrap.bli._rxe
    _login_continue: { opcode: 99, largeOperand: false },
    // 858 obf: bootstrap.bli._rxf
    _login_resetreply: { opcode: 130, largeOperand: false },
    // 858 obf: bootstrap.bli._rxh
    _resend_uid_passport_request: { opcode: 716, largeOperand: false },
    // 858 obf: bootstrap.bli._rxi
    _create_availablerequest: { opcode: 1217, largeOperand: false },
    // 858 obf: bootstrap.bli._rxj
    _create_name_availablerequest: { opcode: 978, largeOperand: false },
    // 858 obf: bootstrap.bli._rxl
    _create_suggest_name_request: { opcode: 823, largeOperand: false },
    // 858 obf: bootstrap.bli._rxn
    _create_createrequest: { opcode: 836, largeOperand: false },
    // 858 obf: bootstrap.bli._rxp
    _create_connectrequest: { opcode: 472, largeOperand: false },
    // 858 obf: bootstrap.bli._rxr
    _create_step_reached: { opcode: 679, largeOperand: false },
    // 858 obf: bootstrap.bli._rxt
    _lobby_entergame: { opcode: 257, largeOperand: false },
    // 858 obf: bootstrap.bli._rxu
    _lobby_enterlobby: { opcode: 349, largeOperand: false },
    // 858 obf: bootstrap.bli._rxv
    _lobby_leavelobby: { opcode: 1005, largeOperand: false },
    // 858 obf: bootstrap.bli._rxw
    _create_setunder13: { opcode: 425, largeOperand: false },
    // 858 obf: bootstrap.bli._rxy
    _login_cancel: { opcode: 449, largeOperand: false },
    // 858 obf: bootstrap.bli._rya
    _login_request_social_network: { opcode: 67, largeOperand: false },
    // 858 obf: bootstrap.bli._ryc
    _lobby_enterlobby_social_network: { opcode: 822, largeOperand: false },
    // 858 obf: bootstrap.bli._ryd
    _detail_brightness: { opcode: 1016, largeOperand: false },
    // 858 obf: bootstrap.bli._ryf
    _detail_removeroofs_option: { opcode: 547, largeOperand: false },
    // 858 obf: bootstrap.bli._ryg
    _detail_grounddecor_on: { opcode: 1079, largeOperand: false },
    // 858 obf: bootstrap.bli._ryh
    _detail_idleanims_many: { opcode: 847, largeOperand: false },
    // 858 obf: bootstrap.bli._ryi
    _detail_flickering_on: { opcode: 379, largeOperand: false },
    // 858 obf: bootstrap.bli._ryk
    _detail_spotshadows_on: { opcode: 275, largeOperand: false },
    // 858 obf: bootstrap.bli._rym
    _detail_hardshadows: { opcode: 107, largeOperand: false },
    // 858 obf: bootstrap.bli._ryo
    _detail_shadowquality: { opcode: 1144, largeOperand: false },
    // 858 obf: bootstrap.bli._ryp
    _detail_lightdetail_high: { opcode: 1086, largeOperand: false },
    // 858 obf: bootstrap.bli._ryr
    _detail_waterdetail_high: { opcode: 25, largeOperand: false },
    // 858 obf: bootstrap.bli._ryt
    _detail_fog_on: { opcode: 1008, largeOperand: false },
    // 858 obf: bootstrap.bli._ryv
    _detail_antialiasing: { opcode: 1071, largeOperand: false },
    // 858 obf: bootstrap.bli._ryx
    _detail_antialiasing_quality: { opcode: 942, largeOperand: false },
    // 858 obf: bootstrap.bli._ryy
    _detail_stereo: { opcode: 153, largeOperand: false },
    // 858 obf: bootstrap.bli._ryz
    _detail_soundvol: { opcode: 1194, largeOperand: false },
    // 858 obf: bootstrap.bli._rza
    _detail_musicvol: { opcode: 646, largeOperand: false },
    // 858 obf: bootstrap.bli._rzc
    _detail_bgsoundvol: { opcode: 113, largeOperand: false },
    // 858 obf: bootstrap.bli._rzd
    _detail_removeroofs_option_override: { opcode: 776, largeOperand: false },
    // 858 obf: bootstrap.bli._rzf
    _detail_particles: { opcode: 498, largeOperand: false },
    // 858 obf: bootstrap.bli._rzh
    _detail_antialiasing_default: { opcode: 197, largeOperand: false },
    // 858 obf: bootstrap.bli._rzi
    _detail_buildarea: { opcode: 1078, largeOperand: false },
    // 858 obf: bootstrap.bli._rzj
    _detail_bloom: { opcode: 324, largeOperand: false },
    // 858 obf: bootstrap.bli._rzk
    _detail_customcursors: { opcode: 1080, largeOperand: false },
    // 858 obf: bootstrap.bli._rzl
    _detail_idleanims: { opcode: 907, largeOperand: false },
    // 858 obf: bootstrap.bli._rzn
    _detail_groundblending: { opcode: 105, largeOperand: false },
    // 858 obf: bootstrap.bli._rzp
    _detail_toolkit: { opcode: 15, largeOperand: false },
    // 858 obf: bootstrap.bli._rzr
    _detail_toolkit_default: { opcode: 783, largeOperand: false },
    // 858 obf: bootstrap.bli._rzs
    _detail_cpuusage: { opcode: 628, largeOperand: false },
    // 858 obf: bootstrap.bli._rzt
    _detail_texturing: { opcode: 596, largeOperand: false },
    // 858 obf: bootstrap.bli._rzv
    _detail_maxscreensize: { opcode: 1157, largeOperand: false },
    // 858 obf: bootstrap.bli._rzw
    _detail_speechvol: { opcode: 83, largeOperand: false },
    // 858 obf: bootstrap.bli._rzx
    _detail_loginvol: { opcode: 698, largeOperand: false },
    // 858 obf: bootstrap.bli._rzz
    _detail_loadingscreentype: { opcode: 271, largeOperand: false },
    // 858 obf: bootstrap.bli._saa
    _detail_drawdistance: { opcode: 921, largeOperand: false },
    // 858 obf: bootstrap.bli._sab
    _detail_skydetail: { opcode: 63, largeOperand: false },
    // 858 obf: bootstrap.bli._sac
    _detail_animdetail: { opcode: 554, largeOperand: false },
    // 858 obf: bootstrap.bli._sae
    _detail_diskcachesize: { opcode: 322, largeOperand: false },
    // 858 obf: bootstrap.bli._sag
    _viewport_setfov: { opcode: 35, largeOperand: false },
    // 858 obf: bootstrap.bli._sai
    _viewport_setzoom: { opcode: 976, largeOperand: false },
    // 858 obf: bootstrap.bli._saj
    _viewport_clampfov: { opcode: 259, largeOperand: false },
    // 858 obf: bootstrap.bli._sak
    _worldlist_sort: { opcode: 545, largeOperand: false },
    // 858 obf: bootstrap.bli._sal
    _worldlist_autoworld: { opcode: 639, largeOperand: false },
    // 858 obf: bootstrap.bli._san
    _worldlist_pingworlds: { opcode: 233, largeOperand: false },
    // 858 obf: bootstrap.bli._sap
    _if_debug_button1: { opcode: 104, largeOperand: false },
    // 858 obf: bootstrap.bli._saq
    _if_debug_button2: { opcode: 1025, largeOperand: false },
    // 858 obf: bootstrap.bli._sar
    _if_debug_button3: { opcode: 427, largeOperand: false },
    // 858 obf: bootstrap.bli._sas
    _if_debug_button4: { opcode: 448, largeOperand: false },
    // 858 obf: bootstrap.bli._sat
    _if_debug_button5: { opcode: 40, largeOperand: false },
    // 858 obf: bootstrap.bli._sav
    _if_debug_button6: { opcode: 753, largeOperand: false },
    // 858 obf: bootstrap.bli._saw
    _if_debug_button7: { opcode: 818, largeOperand: false },
    // 858 obf: bootstrap.bli._say
    _if_debug_button8: { opcode: 232, largeOperand: false },
    // 858 obf: bootstrap.bli._sba
    _if_debug_button9: { opcode: 1198, largeOperand: false },
    // 858 obf: bootstrap.bli._sbb
    _if_debug_button10: { opcode: 213, largeOperand: false },
    // 858 obf: bootstrap.bli._sbc
    _if_debug_target: { opcode: 5, largeOperand: false },
    // 858 obf: bootstrap.bli._sbe
    _if_triggerop: { opcode: 518, largeOperand: false },
    // 858 obf: bootstrap.bli._sbg
    _cc_triggerop: { opcode: 828, largeOperand: false },
    // 858 obf: bootstrap.bli._sbh
    _force_interface_drag: { opcode: 65, largeOperand: false },
    // 858 obf: bootstrap.bli._sbj
    _cancel_interface_drag: { opcode: 773, largeOperand: false },
    // 858 obf: bootstrap.bli._sbl
    _targetmode_active: { opcode: 471, largeOperand: false },
    // 858 obf: bootstrap.bli._sbm
    _targetmode_cancel: { opcode: 1107, largeOperand: false },
    // 858 obf: bootstrap.bli._sbn
    _autosetup_sethigh: { opcode: 141, largeOperand: false },
    // 858 obf: bootstrap.bli._sbp
    _autosetup_setmedium: { opcode: 994, largeOperand: false },
    // 858 obf: bootstrap.bli._sbr
    _autosetup_setlow: { opcode: 139, largeOperand: false },
    // 858 obf: bootstrap.bli._sbt
    _autosetup_setmin: { opcode: 1126, largeOperand: false },
    // 858 obf: bootstrap.bli._sbv
    _autosetup_setcustom: { opcode: 951, largeOperand: false },
    // 858 obf: bootstrap.bli._sbx
    _autosetup_blackflaglast: { opcode: 735, largeOperand: false },
    // 858 obf: bootstrap.bli._sbz
    _video_advert_force_remove: { opcode: 1174, largeOperand: false },
    // 858 obf: bootstrap.bli._scb
    _video_advert_allow_skip: { opcode: 91, largeOperand: false },
    // 858 obf: bootstrap.bli._scd
    _bug_report: { opcode: 343, largeOperand: false },
    // 858 obf: bootstrap.bli._sce
    _array_sort: { opcode: 1113, largeOperand: false },
    // 858 obf: bootstrap.bli._scg
    _cc_find: { opcode: 1162, largeOperand: false },
    // 858 obf: bootstrap.bli._sci
    _if_find: { opcode: 454, largeOperand: false },
    // 858 obf: bootstrap.bli._scj
    _cc_getx: { opcode: 303, largeOperand: false },
    // 858 obf: bootstrap.bli._scl
    _cc_gety: { opcode: 264, largeOperand: false },
    // 858 obf: bootstrap.bli._scm
    _cc_getwidth: { opcode: 116, largeOperand: false },
    // 858 obf: bootstrap.bli._sco
    _cc_getheight: { opcode: 462, largeOperand: false },
    // 858 obf: bootstrap.bli._scp
    _cc_gethide: { opcode: 301, largeOperand: false },
    // 858 obf: bootstrap.bli._scq
    _cc_getlayer: { opcode: 673, largeOperand: false },
    // 858 obf: bootstrap.bli._scs
    _cc_getparentlayer: { opcode: 574, largeOperand: false },
    // 858 obf: bootstrap.bli._sct
    _cc_getcolour: { opcode: 1167, largeOperand: false },
    // 858 obf: bootstrap.bli._scu
    _cc_getscrollx: { opcode: 997, largeOperand: false },
    // 858 obf: bootstrap.bli._scv
    _cc_getscrolly: { opcode: 7, largeOperand: false },
    // 858 obf: bootstrap.bli._scw
    _cc_gettext: { opcode: 846, largeOperand: false },
    // 858 obf: bootstrap.bli._scy
    _cc_getscrollwidth: { opcode: 253, largeOperand: false },
    // 858 obf: bootstrap.bli._scz
    _cc_getscrollheight: { opcode: 160, largeOperand: false },
    // 858 obf: bootstrap.bli._sda
    _cc_getmodelzoom: { opcode: 802, largeOperand: false },
    // 858 obf: bootstrap.bli._sdb
    _cc_getmodelangle_x: { opcode: 1043, largeOperand: false },
    // 858 obf: bootstrap.bli._sdc
    _cc_getmodelangle_z: { opcode: 889, largeOperand: false },
    // 858 obf: bootstrap.bli._sdd
    _cc_getmodelangle_y: { opcode: 1070, largeOperand: false },
    // 858 obf: bootstrap.bli._sde
    _cc_gettrans: { opcode: 209, largeOperand: false },
    // 858 obf: bootstrap.bli._sdg
    _cc_getmodelxof: { opcode: 707, largeOperand: false },
    // 858 obf: bootstrap.bli._sdh
    _cc_getmodelyof: { opcode: 487, largeOperand: false },
    // 858 obf: bootstrap.bli._sdi
    _cc_getgraphic: { opcode: 450, largeOperand: false },
    // 858 obf: bootstrap.bli._sdk
    _cc_param: { opcode: 320, largeOperand: false },
    // 858 obf: bootstrap.bli._sdl
    _cc_get2dangle: { opcode: 118, largeOperand: false },
    // 858 obf: bootstrap.bli._sdm
    _cc_getmodel: { opcode: 524, largeOperand: false },
    // 858 obf: bootstrap.bli._sdo
    _cc_getfontgraphic: { opcode: 736, largeOperand: false },
    // 858 obf: bootstrap.bli._sdp
    _cc_getgraphicdimensions: { opcode: 1049, largeOperand: false },
    // 858 obf: bootstrap.bli._sdr
    _cc_getfontmetrics: { opcode: 1193, largeOperand: false },
    // 858 obf: bootstrap.bli._sdt
    _cc_getinvobject: { opcode: 406, largeOperand: false },
    // 858 obf: bootstrap.bli._sdu
    _cc_getinvcount: { opcode: 234, largeOperand: false },
    // 858 obf: bootstrap.bli._sdw
    _cc_getid: { opcode: 959, largeOperand: false },
    // 858 obf: bootstrap.bli._sdx
    _cc_gettargetmask: { opcode: 408, largeOperand: false },
    // 858 obf: bootstrap.bli._sdy
    _cc_getop: { opcode: 1093, largeOperand: false },
    // 858 obf: bootstrap.bli._sdz
    _cc_getopbase: { opcode: 789, largeOperand: false },
    // 858 obf: bootstrap.bli._sea
    _cc_getcharindexatpos: { opcode: 696, largeOperand: false },
    // 858 obf: bootstrap.bli._sec
    _cc_getcharposatindex: { opcode: 1034, largeOperand: false },
    // 858 obf: bootstrap.bli._sed
    _if_getx: { opcode: 933, largeOperand: false },
    // 858 obf: bootstrap.bli._see
    _if_gety: { opcode: 338, largeOperand: false },
    // 858 obf: bootstrap.bli._seg
    _if_getwidth: { opcode: 1038, largeOperand: false },
    // 858 obf: bootstrap.bli._sei
    _if_getheight: { opcode: 225, largeOperand: false },
    // 858 obf: bootstrap.bli._sej
    _if_gethide: { opcode: 1220, largeOperand: false },
    // 858 obf: bootstrap.bli._sel
    _if_getlayer: { opcode: 931, largeOperand: false },
    // 858 obf: bootstrap.bli._sen
    _if_getparentlayer: { opcode: 468, largeOperand: false },
    // 858 obf: bootstrap.bli._seo
    _if_getcolour: { opcode: 1110, largeOperand: false },
    // 858 obf: bootstrap.bli._ses
    _if_getscrollx: { opcode: 224, largeOperand: false },
    // 858 obf: bootstrap.bli._seu
    _if_getscrolly: { opcode: 632, largeOperand: false },
    // 858 obf: bootstrap.bli._sev
    _if_gettext: { opcode: 407, largeOperand: false },
    // 858 obf: bootstrap.bli._sew
    _if_getscrollwidth: { opcode: 1134, largeOperand: false },
    // 858 obf: bootstrap.bli._sex
    _if_getscrollheight: { opcode: 999, largeOperand: false },
    // 858 obf: bootstrap.bli._sez
    _if_getmodelzoom: { opcode: 258, largeOperand: false },
    // 858 obf: bootstrap.bli._sfa
    _if_getmodelangle_x: { opcode: 352, largeOperand: false },
    // 858 obf: bootstrap.bli._sfc
    _if_getmodelangle_z: { opcode: 1119, largeOperand: false },
    // 858 obf: bootstrap.bli._sfe
    _if_getmodelangle_y: { opcode: 354, largeOperand: false },
    // 858 obf: bootstrap.bli._sfg
    _if_gettrans: { opcode: 1047, largeOperand: false },
    // 858 obf: bootstrap.bli._sfi
    _if_getmodelxof: { opcode: 944, largeOperand: false },
    // 858 obf: bootstrap.bli._sfk
    _if_getmodelyof: { opcode: 674, largeOperand: false },
    // 858 obf: bootstrap.bli._sfm
    _if_getgraphic: { opcode: 1089, largeOperand: false },
    // 858 obf: bootstrap.bli._sfo
    _if_get2dangle: { opcode: 530, largeOperand: false },
    // 858 obf: bootstrap.bli._sfq
    _if_getmodel: { opcode: 568, largeOperand: false },
    // 858 obf: bootstrap.bli._sfr
    _if_getfontgraphic: { opcode: 441, largeOperand: false },
    // 858 obf: bootstrap.bli._sfs
    _if_getgraphicdimensions: { opcode: 1171, largeOperand: false },
    // 858 obf: bootstrap.bli._sft
    _if_getfontmetrics: { opcode: 768, largeOperand: false },
    // 858 obf: bootstrap.bli._sfv
    _if_getinvobject: { opcode: 1067, largeOperand: false },
    // 858 obf: bootstrap.bli._sfx
    _if_getinvcount: { opcode: 967, largeOperand: false },
    // 858 obf: bootstrap.bli._sfy
    _if_hassub: { opcode: 499, largeOperand: false },
    // 858 obf: bootstrap.bli._sfz
    _if_getnextsubid: { opcode: 1075, largeOperand: false },
    // 858 obf: bootstrap.bli._sgb
    _if_hassubmodal: { opcode: 212, largeOperand: false },
    // 858 obf: bootstrap.bli._sgd
    _if_hassuboverlay: { opcode: 1023, largeOperand: false },
    // 858 obf: bootstrap.bli._sge
    _if_gettargetmask: { opcode: 751, largeOperand: false },
    // 858 obf: bootstrap.bli._sgf
    _if_getop: { opcode: 245, largeOperand: false },
    // 858 obf: bootstrap.bli._sgg
    _if_getopbase: { opcode: 248, largeOperand: false },
    // 858 obf: bootstrap.bli._sgi
    _if_getcharindexatpos: { opcode: 1181, largeOperand: false },
    // 858 obf: bootstrap.bli._sgk
    _if_getcharposatindex: { opcode: 188, largeOperand: false },
    // 858 obf: bootstrap.bli._sgm
    _clientclock: { opcode: 668, largeOperand: false },
    // 858 obf: bootstrap.bli._sgn
    _inv_getobj: { opcode: 919, largeOperand: false },
    // 858 obf: bootstrap.bli._sgp
    _inv_getnum: { opcode: 1188, largeOperand: false },
    // 858 obf: bootstrap.bli._sgr
    _inv_total: { opcode: 473, largeOperand: false },
    // 858 obf: bootstrap.bli._sgs
    _inv_totalcat: { opcode: 712, largeOperand: false },
    // 858 obf: bootstrap.bli._sgt
    _inv_size: { opcode: 1208, largeOperand: false },
    // 858 obf: bootstrap.bli._sgv
    _inv_stockbase: { opcode: 1026, largeOperand: false },
    // 858 obf: bootstrap.bli._sgx
    _stat: { opcode: 922, largeOperand: false },
    // 858 obf: bootstrap.bli._sgz
    _stat_base: { opcode: 460, largeOperand: false },
    // 858 obf: bootstrap.bli._sha
    _stat_visible_xp: { opcode: 1182, largeOperand: false },
    // 858 obf: bootstrap.bli._shb
    _stat_base_actual: { opcode: 439, largeOperand: false },
    // 858 obf: bootstrap.bli._shd
    _stat_visible_xp_actual: { opcode: 185, largeOperand: false },
    // 858 obf: bootstrap.bli._shf
    _facing_fine: { opcode: 42, largeOperand: false },
    // 858 obf: bootstrap.bli._shh
    _coord: { opcode: 711, largeOperand: false },
    // 858 obf: bootstrap.bli._shi
    _coordx: { opcode: 19, largeOperand: false },
    // 858 obf: bootstrap.bli._shj
    _coordy: { opcode: 750, largeOperand: false },
    // 858 obf: bootstrap.bli._shk
    _coordz: { opcode: 405, largeOperand: false },
    // 858 obf: bootstrap.bli._shl
    _coord_fine: { opcode: 835, largeOperand: false },
    // 858 obf: bootstrap.bli._shn
    _coordx_fine: { opcode: 821, largeOperand: false },
    // 858 obf: bootstrap.bli._shp
    _coordy_fine: { opcode: 298, largeOperand: false },
    // 858 obf: bootstrap.bli._shr
    _coordz_fine: { opcode: 307, largeOperand: false },
    // 858 obf: bootstrap.bli._sht
    _coordlevel_fine: { opcode: 609, largeOperand: false },
    // 858 obf: bootstrap.bli._shv
    _movecoord_fine: { opcode: 934, largeOperand: false },
    // 858 obf: bootstrap.bli._shw
    _coord_gridtofine: { opcode: 759, largeOperand: false },
    // 858 obf: bootstrap.bli._shx
    _coord_finetogrid: { opcode: 151, largeOperand: false },
    // 858 obf: bootstrap.bli._shz
    _map_members: { opcode: 316, largeOperand: false },
    // 858 obf: bootstrap.bli._sib
    _map_preload: { opcode: 950, largeOperand: false },
    // 858 obf: bootstrap.bli._sid
    _map_loadedpercent: { opcode: 469, largeOperand: false },
    // 858 obf: bootstrap.bli._sif
    _invother_getobj: { opcode: 893, largeOperand: false },
    // 858 obf: bootstrap.bli._sih
    _invother_getnum: { opcode: 1090, largeOperand: false },
    // 858 obf: bootstrap.bli._sij
    _invother_total: { opcode: 1063, largeOperand: false },
    // 858 obf: bootstrap.bli._sil
    _staffmodlevel: { opcode: 1152, largeOperand: false },
    // 858 obf: bootstrap.bli._sim
    _reboottimer: { opcode: 764, largeOperand: false },
    // 858 obf: bootstrap.bli._sio
    _map_world: { opcode: 206, largeOperand: false },
    // 858 obf: bootstrap.bli._siq
    _runenergy_visible: { opcode: 318, largeOperand: false },
    // 858 obf: bootstrap.bli._sir
    _runweight_visible: { opcode: 1116, largeOperand: false },
    // 858 obf: bootstrap.bli._sit
    _playermod: { opcode: 268, largeOperand: false },
    // 858 obf: bootstrap.bli._siu
    _playermodlevel: { opcode: 1180, largeOperand: false },
    // 858 obf: bootstrap.bli._siw
    _playermember: { opcode: 564, largeOperand: false },
    // 858 obf: bootstrap.bli._siy
    _comlevel_active: { opcode: 680, largeOperand: false },
    // 858 obf: bootstrap.bli._sja
    _gender: { opcode: 824, largeOperand: false },
    // 858 obf: bootstrap.bli._sjc
    _map_quickchat: { opcode: 30, largeOperand: false },
    // 858 obf: bootstrap.bli._sjd
    _inv_freespace: { opcode: 1101, largeOperand: false },
    // 858 obf: bootstrap.bli._sje
    _inv_totalparam: { opcode: 382, largeOperand: false },
    // 858 obf: bootstrap.bli._sjg
    _inv_totalparam_stack: { opcode: 619, largeOperand: false },
    // 858 obf: bootstrap.bli._sji
    _map_lang: { opcode: 990, largeOperand: false },
    // 858 obf: bootstrap.bli._sjj
    _movecoord: { opcode: 1041, largeOperand: false },
    // 858 obf: bootstrap.bli._sjk
    _affiliate: { opcode: 854, largeOperand: false },
    // 858 obf: bootstrap.bli._sjm
    _profile_cpu: { opcode: 1138, largeOperand: false },
    // 858 obf: bootstrap.bli._sjn
    _playerdemo: { opcode: 521, largeOperand: false },
    // 858 obf: bootstrap.bli._sjo
    _applet_hasfocus: { opcode: 695, largeOperand: false },
    // 858 obf: bootstrap.bli._sjp
    _frombilling: { opcode: 870, largeOperand: false },
    // 858 obf: bootstrap.bli._sjr
    _get_mousex: { opcode: 843, largeOperand: false },
    // 858 obf: bootstrap.bli._sjs
    _get_mousey: { opcode: 154, largeOperand: false },
    // 858 obf: bootstrap.bli._sju
    _get_active_minimenu_entry: { opcode: 539, largeOperand: false },
    // 858 obf: bootstrap.bli._sjw
    _get_second_minimenu_entry: { opcode: 438, largeOperand: false },
    // 858 obf: bootstrap.bli._sjy
    _get_minimenu_length: { opcode: 1222, largeOperand: false },
    // 858 obf: bootstrap.bli._sjz
    _npc_find_active_minimenu_entry: { opcode: 1205, largeOperand: false },
    // 858 obf: bootstrap.bli._ska
    _player_find_active_minimenu_entry: { opcode: 1183, largeOperand: false },
    // 858 obf: bootstrap.bli._skc
    _get_currentcursor: { opcode: 360, largeOperand: false },
    // 858 obf: bootstrap.bli._skd
    _get_selfyangle: { opcode: 168, largeOperand: false },
    // 858 obf: bootstrap.bli._skf
    _map_isowner: { opcode: 1176, largeOperand: false },
    // 858 obf: bootstrap.bli._skg
    _get_mousebuttons: { opcode: 666, largeOperand: false },
    // 858 obf: bootstrap.bli._ski
    _self_player_uid: { opcode: 1033, largeOperand: false },
    // 858 obf: bootstrap.bli._skk
    _get_minimenu_target: { opcode: 853, largeOperand: false },
    // 858 obf: bootstrap.bli._skm
    _enum_string: { opcode: 650, largeOperand: false },
    // 858 obf: bootstrap.bli._sko
    _enum: { opcode: 386, largeOperand: false },
    // 858 obf: bootstrap.bli._skq
    _enum_hasoutput: { opcode: 1145, largeOperand: false },
    // 858 obf: bootstrap.bli._skr
    _enum_hasoutput_string: { opcode: 738, largeOperand: false },
    // 858 obf: bootstrap.bli._skt
    _enum_getoutputcount: { opcode: 1072, largeOperand: false },
    // 858 obf: bootstrap.bli._sku
    _enum_getreversecount: { opcode: 477, largeOperand: false },
    // 858 obf: bootstrap.bli._skw
    _enum_getreversecount_string: { opcode: 723, largeOperand: false },
    // 858 obf: bootstrap.bli._sky
    _enum_getreverseindex: { opcode: 1143, largeOperand: false },
    // 858 obf: bootstrap.bli._skz
    _enum_getreverseindex_string: { opcode: 50, largeOperand: false },
    // 858 obf: bootstrap.bli._slb
    _friend_count: { opcode: 902, largeOperand: false },
    // 858 obf: bootstrap.bli._slc
    _friend_getname: { opcode: 964, largeOperand: false },
    // 858 obf: bootstrap.bli._sle
    _friend_getworld: { opcode: 18, largeOperand: false },
    // 858 obf: bootstrap.bli._slf
    _friend_getrank: { opcode: 137, largeOperand: false },
    // 858 obf: bootstrap.bli._slg
    _friend_getnotes: { opcode: 313, largeOperand: false },
    // 858 obf: bootstrap.bli._sli
    _friend_getworldflags: { opcode: 272, largeOperand: false },
    // 858 obf: bootstrap.bli._slk
    _friend_test: { opcode: 106, largeOperand: false },
    // 858 obf: bootstrap.bli._slm
    _friend_getworldname: { opcode: 242, largeOperand: false },
    // 858 obf: bootstrap.bli._slo
    _clan_getchatdisplayname: { opcode: 415, largeOperand: false },
    // 858 obf: bootstrap.bli._slq
    _clan_getchatcount: { opcode: 16, largeOperand: false },
    // 858 obf: bootstrap.bli._slr
    _clan_getchatusername: { opcode: 1059, largeOperand: false },
    // 858 obf: bootstrap.bli._slt
    _clan_getchatuserworld: { opcode: 45, largeOperand: false },
    // 858 obf: bootstrap.bli._slv
    _clan_getchatuserrank: { opcode: 537, largeOperand: false },
    // 858 obf: bootstrap.bli._slx
    _clan_getchatminkick: { opcode: 559, largeOperand: false },
    // 858 obf: bootstrap.bli._slz
    _clan_getchatrank: { opcode: 832, largeOperand: false },
    // 858 obf: bootstrap.bli._smb
    _ignore_count: { opcode: 811, largeOperand: false },
    // 858 obf: bootstrap.bli._smd
    _ignore_getname: { opcode: 120, largeOperand: false },
    // 858 obf: bootstrap.bli._smf
    _ignore_getnotes: { opcode: 734, largeOperand: false },
    // 858 obf: bootstrap.bli._smg
    _ignore_test: { opcode: 1189, largeOperand: false },
    // 858 obf: bootstrap.bli._smh
    _clan_isself: { opcode: 924, largeOperand: false },
    // 858 obf: bootstrap.bli._smj
    _clan_getchatownername: { opcode: 866, largeOperand: false },
    // 858 obf: bootstrap.bli._smk
    _clan_getchatuserworldname: { opcode: 740, largeOperand: false },
    // 858 obf: bootstrap.bli._smm
    _friend_platform: { opcode: 641, largeOperand: false },
    // 858 obf: bootstrap.bli._smo
    _friend_getslotfromname: { opcode: 500, largeOperand: false },
    // 858 obf: bootstrap.bli._smp
    _ignore_getslotfromname: { opcode: 397, largeOperand: false },
    // 858 obf: bootstrap.bli._smq
    _playercountry: { opcode: 862, largeOperand: false },
    // 858 obf: bootstrap.bli._sms
    _ignore_is_temp: { opcode: 1115, largeOperand: false },
    // 858 obf: bootstrap.bli._smt
    _clan_getchatusername_unfiltered: { opcode: 926, largeOperand: false },
    // 858 obf: bootstrap.bli._smu
    _ignore_getname_unfiltered: { opcode: 911, largeOperand: false },
    // 858 obf: bootstrap.bli._smw
    _friend_is_referrer: { opcode: 710, largeOperand: false },
    // 858 obf: bootstrap.bli._smx
    _friend_is_referred: { opcode: 560, largeOperand: false },
    // 858 obf: bootstrap.bli._smz
    _activeclansettings_find_listened: { opcode: 1094, largeOperand: false },
    // 858 obf: bootstrap.bli._snb
    _activeclansettings_find_affined: { opcode: 906, largeOperand: false },
    // 858 obf: bootstrap.bli._snc
    _activeclansettings_getclanname: { opcode: 512, largeOperand: false },
    // 858 obf: bootstrap.bli._snd
    _activeclansettings_getallowunaffined: { opcode: 542, largeOperand: false },
    // 858 obf: bootstrap.bli._snf
    _activeclansettings_getranktalk: { opcode: 305, largeOperand: false },
    // 858 obf: bootstrap.bli._sng
    _activeclansettings_getrankkick: { opcode: 502, largeOperand: false },
    // 858 obf: bootstrap.bli._snh
    _activeclansettings_getranklootshare: { opcode: 631, largeOperand: false },
    // 858 obf: bootstrap.bli._snj
    _activeclansettings_getcoinshare: { opcode: 294, largeOperand: false },
    // 858 obf: bootstrap.bli._snl
    _activeclansettings_getaffinedcount: { opcode: 57, largeOperand: false },
    // 858 obf: bootstrap.bli._snm
    _activeclansettings_getaffineddisplayname: { opcode: 706, largeOperand: false },
    // 858 obf: bootstrap.bli._snn
    _activeclansettings_getaffinedrank: { opcode: 52, largeOperand: false },
    // 858 obf: bootstrap.bli._snp
    _activeclansettings_getaffinedmuted: { opcode: 362, largeOperand: false },
    // 858 obf: bootstrap.bli._snq
    _activeclansettings_getbannedcount: { opcode: 159, largeOperand: false },
    // 858 obf: bootstrap.bli._sns
    _activeclansettings_getbanneddisplayname: { opcode: 1103, largeOperand: false },
    // 858 obf: bootstrap.bli._snt
    _activeclansettings_getaffinedextrainfo: { opcode: 4, largeOperand: false },
    // 858 obf: bootstrap.bli._snv
    _activeclansettings_getcurrentowner_slot: { opcode: 396, largeOperand: false },
    // 858 obf: bootstrap.bli._snw
    _activeclansettings_getreplacementowner_slot: { opcode: 555, largeOperand: false },
    // 858 obf: bootstrap.bli._sny
    _activeclansettings_getaffinedslot: { opcode: 1017, largeOperand: false },
    // 858 obf: bootstrap.bli._soa
    _activeclansettings_getsortedaffinedslot: { opcode: 442, largeOperand: false },
    // 858 obf: bootstrap.bli._sob
    _activeclansettings_getaffinedjoinruneday: { opcode: 953, largeOperand: false },
    // 858 obf: bootstrap.bli._sod
    _activeclanchannel_find_listened: { opcode: 235, largeOperand: false },
    // 858 obf: bootstrap.bli._sof
    _activeclanchannel_find_affined: { opcode: 179, largeOperand: false },
    // 858 obf: bootstrap.bli._soh
    _activeclanchannel_getclanname: { opcode: 482, largeOperand: false },
    // 858 obf: bootstrap.bli._soi
    _activeclanchannel_getrankkick: { opcode: 974, largeOperand: false },
    // 858 obf: bootstrap.bli._sok
    _activeclanchannel_getranktalk: { opcode: 416, largeOperand: false },
    // 858 obf: bootstrap.bli._som
    _activeclanchannel_getusercount: { opcode: 340, largeOperand: false },
    // 858 obf: bootstrap.bli._son
    _activeclanchannel_getuserdisplayname: { opcode: 882, largeOperand: false },
    // 858 obf: bootstrap.bli._soo
    _activeclanchannel_getuserrank: { opcode: 728, largeOperand: false },
    // 858 obf: bootstrap.bli._soq
    _activeclanchannel_getuserworld: { opcode: 345, largeOperand: false },
    // 858 obf: bootstrap.bli._sor
    _activeclanchannel_getuserslot: { opcode: 464, largeOperand: false },
    // 858 obf: bootstrap.bli._sot
    _activeclanchannel_getsorteduserslot: { opcode: 595, largeOperand: false },
    // 858 obf: bootstrap.bli._sou
    _clanprofile_find: { opcode: 565, largeOperand: false },
    // 858 obf: bootstrap.bli._sow
    _stockmarket_getoffertype: { opcode: 576, largeOperand: false },
    // 858 obf: bootstrap.bli._sox
    _stockmarket_getofferitem: { opcode: 286, largeOperand: false },
    // 858 obf: bootstrap.bli._soz
    _stockmarket_getofferprice: { opcode: 447, largeOperand: false },
    // 858 obf: bootstrap.bli._spb
    _stockmarket_getoffercount: { opcode: 941, largeOperand: false },
    // 858 obf: bootstrap.bli._spc
    _stockmarket_getoffercompletedcount: { opcode: 903, largeOperand: false },
    // 858 obf: bootstrap.bli._spe
    _stockmarket_getoffercompletedgold: { opcode: 375, largeOperand: false },
    // 858 obf: bootstrap.bli._spf
    _stockmarket_isofferempty: { opcode: 163, largeOperand: false },
    // 858 obf: bootstrap.bli._sph
    _stockmarket_isofferstable: { opcode: 1097, largeOperand: false },
    // 858 obf: bootstrap.bli._spj
    _stockmarket_isofferfinished: { opcode: 954, largeOperand: false },
    // 858 obf: bootstrap.bli._spl
    _stockmarket_isofferadding: { opcode: 1172, largeOperand: false },
    // 858 obf: bootstrap.bli._spm
    _add: { opcode: 475, largeOperand: false },
    // 858 obf: bootstrap.bli._spo
    _sub: { opcode: 780, largeOperand: false },
    // 858 obf: bootstrap.bli._spq
    _multiply: { opcode: 578, largeOperand: false },
    // 858 obf: bootstrap.bli._spt
    _divide: { opcode: 873, largeOperand: false },
    // 858 obf: bootstrap.bli._spv
    _random: { opcode: 520, largeOperand: false },
    // 858 obf: bootstrap.bli._spw
    _randominc: { opcode: 395, largeOperand: false },
    // 858 obf: bootstrap.bli._spy
    _interpolate: { opcode: 743, largeOperand: false },
    // 858 obf: bootstrap.bli._sqa
    _addpercent: { opcode: 463, largeOperand: false },
    // 858 obf: bootstrap.bli._sqb
    _setbit: { opcode: 791, largeOperand: false },
    // 858 obf: bootstrap.bli._sqd
    _clearbit: { opcode: 525, largeOperand: false },
    // 858 obf: bootstrap.bli._sqf
    _testbit: { opcode: 194, largeOperand: false },
    // 858 obf: bootstrap.bli._sqg
    _modulo: { opcode: 940, largeOperand: false },
    // 858 obf: bootstrap.bli._sqi
    _pow: { opcode: 28, largeOperand: false },
    // 858 obf: bootstrap.bli._sqk
    _invpow: { opcode: 171, largeOperand: false },
    // 858 obf: bootstrap.bli._sqm
    _and: { opcode: 607, largeOperand: false },
    // 858 obf: bootstrap.bli._sqn
    _or: { opcode: 1123, largeOperand: false },
    // 858 obf: bootstrap.bli._sqp
    _min: { opcode: 1102, largeOperand: false },
    // 858 obf: bootstrap.bli._sqr
    _max: { opcode: 1024, largeOperand: false },
    // 858 obf: bootstrap.bli._sqs
    _scale: { opcode: 421, largeOperand: false },
    // 858 obf: bootstrap.bli._squ
    _random_sound_pitch: { opcode: 202, largeOperand: false },
    // 858 obf: bootstrap.bli._sqw
    _hsvtorgb: { opcode: 709, largeOperand: false },
    // 858 obf: bootstrap.bli._sqx
    _not: { opcode: 341, largeOperand: false },
    // 858 obf: bootstrap.bli._sqz
    _append_num: { opcode: 426, largeOperand: false },
    // 858 obf: bootstrap.bli._srb
    _append: { opcode: 372, largeOperand: false },
    // 858 obf: bootstrap.bli._srd
    _append_signnum: { opcode: 336, largeOperand: false },
    // 858 obf: bootstrap.bli._sre
    _get_col_tag: { opcode: 131, largeOperand: false },
    // 858 obf: bootstrap.bli._srf
    _lowercase: { opcode: 962, largeOperand: false },
    // 858 obf: bootstrap.bli._srh
    _fromdate: { opcode: 108, largeOperand: false },
    // 858 obf: bootstrap.bli._sri
    _text_gender: { opcode: 424, largeOperand: false },
    // 858 obf: bootstrap.bli._srj
    _tostring: { opcode: 1127, largeOperand: false },
    // 858 obf: bootstrap.bli._srl
    _compare: { opcode: 939, largeOperand: false },
    // 858 obf: bootstrap.bli._srm
    _paraheight: { opcode: 617, largeOperand: false },
    // 858 obf: bootstrap.bli._sro
    _parawidth: { opcode: 1195, largeOperand: false },
    // 858 obf: bootstrap.bli._srq
    _paraline: { opcode: 331, largeOperand: false },
    // 858 obf: bootstrap.bli._srr
    _text_switch: { opcode: 184, largeOperand: false },
    // 858 obf: bootstrap.bli._srs
    _escape: { opcode: 330, largeOperand: false },
    // 858 obf: bootstrap.bli._srt
    _append_char: { opcode: 365, largeOperand: false },
    // 858 obf: bootstrap.bli._sru
    _char_isprintable: { opcode: 553, largeOperand: false },
    // 858 obf: bootstrap.bli._srw
    _char_isalphanumeric: { opcode: 295, largeOperand: false },
    // 858 obf: bootstrap.bli._srx
    _char_isalpha: { opcode: 478, largeOperand: false },
    // 858 obf: bootstrap.bli._srz
    _char_isnumeric: { opcode: 1136, largeOperand: false },
    // 858 obf: bootstrap.bli._ssb
    _string_length: { opcode: 323, largeOperand: false },
    // 858 obf: bootstrap.bli._ssd
    _substring: { opcode: 250, largeOperand: false },
    // 858 obf: bootstrap.bli._sse
    _removetags: { opcode: 932, largeOperand: false },
    // 858 obf: bootstrap.bli._ssf
    _string_indexof_char: { opcode: 490, largeOperand: false },
    // 858 obf: bootstrap.bli._ssg
    _string_indexof_string: { opcode: 404, largeOperand: false },
    // 858 obf: bootstrap.bli._ssi
    _char_tolowercase: { opcode: 643, largeOperand: false },
    // 858 obf: bootstrap.bli._ssk
    _char_touppercase: { opcode: 436, largeOperand: false },
    // 858 obf: bootstrap.bli._ssm
    _tostring_localised: { opcode: 1166, largeOperand: false },
    // 858 obf: bootstrap.bli._ssn
    _stringwidth: { opcode: 270, largeOperand: false },
    // 858 obf: bootstrap.bli._sso
    _string_distance: { opcode: 420, largeOperand: false },
    // 858 obf: bootstrap.bli._ssq
    _format_datetime_from_minutes: { opcode: 1032, largeOperand: false },
    // 858 obf: bootstrap.bli._ssr
    _clanforumqfc_tostring: { opcode: 801, largeOperand: false },
    // 858 obf: bootstrap.bli._sss
    _oc_name: { opcode: 713, largeOperand: false },
    // 858 obf: bootstrap.bli._sst
    _oc_op: { opcode: 570, largeOperand: false },
    // 858 obf: bootstrap.bli._ssu
    _oc_iop: { opcode: 73, largeOperand: false },
    // 858 obf: bootstrap.bli._ssw
    _oc_cost: { opcode: 633, largeOperand: false },
    // 858 obf: bootstrap.bli._ssx
    _oc_stackable: { opcode: 785, largeOperand: false },
    // 858 obf: bootstrap.bli._ssz
    _oc_category: { opcode: 867, largeOperand: false },
    // 858 obf: bootstrap.bli._stb
    _oc_hasvarobj: { opcode: 1044, largeOperand: false },
    // 858 obf: bootstrap.bli._std
    _oc_cert: { opcode: 1148, largeOperand: false },
    // 858 obf: bootstrap.bli._stf
    _oc_uncert: { opcode: 479, largeOperand: false },
    // 858 obf: bootstrap.bli._sth
    _oc_shard: { opcode: 516, largeOperand: false },
    // 858 obf: bootstrap.bli._stj
    _oc_unshard: { opcode: 176, largeOperand: false },
    // 858 obf: bootstrap.bli._stk
    _oc_shardcount: { opcode: 592, largeOperand: false },
    // 858 obf: bootstrap.bli._stm
    _oc_wearpos: { opcode: 718, largeOperand: false },
    // 858 obf: bootstrap.bli._stn
    _oc_wearpos2: { opcode: 485, largeOperand: false },
    // 858 obf: bootstrap.bli._stp
    _oc_wearpos3: { opcode: 807, largeOperand: false },
    // 858 obf: bootstrap.bli._stt
    _oc_members: { opcode: 881, largeOperand: false },
    // 858 obf: bootstrap.bli._stv
    _oc_param: { opcode: 1069, largeOperand: false },
    // 858 obf: bootstrap.bli._stx
    _oc_icursor: { opcode: 126, largeOperand: false },
    // 858 obf: bootstrap.bli._sty
    _oc_multistacksize: { opcode: 861, largeOperand: false },
    // 858 obf: bootstrap.bli._sua
    _oc_find: { opcode: 302, largeOperand: false },
    // 858 obf: bootstrap.bli._suc
    _oc_findnext: { opcode: 274, largeOperand: false },
    // 858 obf: bootstrap.bli._sud
    _oc_minimenu_colour_overridden: { opcode: 604, largeOperand: false },
    // 858 obf: bootstrap.bli._suf
    _oc_minimenu_colour: { opcode: 142, largeOperand: false },
    // 858 obf: bootstrap.bli._sug
    _nc_param: { opcode: 192, largeOperand: false },
    // 858 obf: bootstrap.bli._suh
    _lc_param: { opcode: 1212, largeOperand: false },
    // 858 obf: bootstrap.bli._suj
    _struct_param: { opcode: 2, largeOperand: false },
    // 858 obf: bootstrap.bli._suk
    _seq_param: { opcode: 84, largeOperand: false },
    // 858 obf: bootstrap.bli._sul
    _seqlength: { opcode: 955, largeOperand: false },
    // 858 obf: bootstrap.bli._suo
    _bas_getanim_ready: { opcode: 856, largeOperand: false },
    // 858 obf: bootstrap.bli._sup
    _chat_getfilter_public: { opcode: 1046, largeOperand: false },
    // 858 obf: bootstrap.bli._suq
    _chat_gethistory_bytypeandline: { opcode: 613, largeOperand: false },
    // 858 obf: bootstrap.bli._sur
    _chat_gethistory_byuid: { opcode: 46, largeOperand: false },
    // 858 obf: bootstrap.bli._sut
    _chat_getfilter_private: { opcode: 1120, largeOperand: false },
    // 858 obf: bootstrap.bli._suv
    _chat_playername: { opcode: 1158, largeOperand: false },
    // 858 obf: bootstrap.bli._suw
    _chat_getfilter_trade: { opcode: 1083, largeOperand: false },
    // 858 obf: bootstrap.bli._suy
    _chat_gethistorylength: { opcode: 538, largeOperand: false },
    // 858 obf: bootstrap.bli._sva
    _chat_getnextuid: { opcode: 64, largeOperand: false },
    // 858 obf: bootstrap.bli._svc
    _chat_getprevuid: { opcode: 186, largeOperand: false },
    // 858 obf: bootstrap.bli._svd
    _chat_playername_unfiltered: { opcode: 936, largeOperand: false },
    // 858 obf: bootstrap.bli._svf
    _chatcat_getdesc: { opcode: 904, largeOperand: false },
    // 858 obf: bootstrap.bli._svh
    _chatcat_getsubcatcount: { opcode: 68, largeOperand: false },
    // 858 obf: bootstrap.bli._svi
    _chatcat_getsubcat: { opcode: 134, largeOperand: false },
    // 858 obf: bootstrap.bli._svk
    _chatcat_getphrasecount: { opcode: 221, largeOperand: false },
    // 858 obf: bootstrap.bli._svl
    _chatcat_getphrase: { opcode: 1132, largeOperand: false },
    // 858 obf: bootstrap.bli._svm
    _chatphrase_gettext: { opcode: 1196, largeOperand: false },
    // 858 obf: bootstrap.bli._svo
    _chatphrase_getautoresponsecount: { opcode: 868, largeOperand: false },
    // 858 obf: bootstrap.bli._svp
    _chatphrase_getautoresponse: { opcode: 311, largeOperand: false },
    // 858 obf: bootstrap.bli._svq
    _chatcat_getsubcatshortcut: { opcode: 1050, largeOperand: false },
    // 858 obf: bootstrap.bli._svr
    _chatcat_getphraseshortcut: { opcode: 1129, largeOperand: false },
    // 858 obf: bootstrap.bli._svs
    _chatcat_findsubcatbyshortcut: { opcode: 417, largeOperand: false },
    // 858 obf: bootstrap.bli._svu
    _chatcat_findphrasebyshortcut: { opcode: 339, largeOperand: false },
    // 858 obf: bootstrap.bli._svv
    _chatphrase_getdynamiccommandcount: { opcode: 504, largeOperand: false },
    // 858 obf: bootstrap.bli._svx
    _chatphrase_getdynamiccommand: { opcode: 914, largeOperand: false },
    // 858 obf: bootstrap.bli._svy
    _chatphrase_getdynamiccommandparam_enum: { opcode: 410, largeOperand: false },
    // 858 obf: bootstrap.bli._swa
    _chatphrase_find: { opcode: 314, largeOperand: false },
    // 858 obf: bootstrap.bli._swb
    _chatphrase_findnext: { opcode: 1019, largeOperand: false },
    // 858 obf: bootstrap.bli._swc
    _keyheld_alt: { opcode: 74, largeOperand: false },
    // 858 obf: bootstrap.bli._swe
    _keyheld_ctrl: { opcode: 279, largeOperand: false },
    // 858 obf: bootstrap.bli._swg
    _keyheld_shift: { opcode: 231, largeOperand: false },
    // 858 obf: bootstrap.bli._swh
    _worldmap_3dview_active: { opcode: 792, largeOperand: false },
    // 858 obf: bootstrap.bli._swi
    _worldmap_3dview_getcoordfine: { opcode: 380, largeOperand: false },
    // 858 obf: bootstrap.bli._swk
    _worldmap_3dview_getloddistance: { opcode: 589, largeOperand: false },
    // 858 obf: bootstrap.bli._swm
    _worldmap_getcategorypriority: { opcode: 1055, largeOperand: false },
    // 858 obf: bootstrap.bli._swo
    _worldmap_3dview_gettextfont: { opcode: 1135, largeOperand: false },
    // 858 obf: bootstrap.bli._swq
    _worldmap_3dview_getscreenposition: { opcode: 1177, largeOperand: false },
    // 858 obf: bootstrap.bli._sws
    _worldmap_getdisabletextsize: { opcode: 546, largeOperand: false },
    // 858 obf: bootstrap.bli._swt
    _worldmap_getdisabletype: { opcode: 1118, largeOperand: false },
    // 858 obf: bootstrap.bli._swu
    _worldmap_getzoom: { opcode: 114, largeOperand: false },
    // 858 obf: bootstrap.bli._swv
    _worldmap_getmap: { opcode: 127, largeOperand: false },
    // 858 obf: bootstrap.bli._swx
    _worldmap_getmapname: { opcode: 1168, largeOperand: false },
    // 858 obf: bootstrap.bli._swz
    _worldmap_getsize: { opcode: 95, largeOperand: false },
    // 858 obf: bootstrap.bli._sxb
    _worldmap_getdisplayposition: { opcode: 855, largeOperand: false },
    // 858 obf: bootstrap.bli._sxc
    _worldmap_getconfigorigin: { opcode: 92, largeOperand: false },
    // 858 obf: bootstrap.bli._sxd
    _worldmap_getconfigsize: { opcode: 265, largeOperand: false },
    // 858 obf: bootstrap.bli._sxf
    _worldmap_getconfigbounds: { opcode: 503, largeOperand: false },
    // 858 obf: bootstrap.bli._sxh
    _worldmap_listelement_start: { opcode: 346, largeOperand: false },
    // 858 obf: bootstrap.bli._sxi
    _worldmap_listelement_next: { opcode: 1066, largeOperand: false },
    // 858 obf: bootstrap.bli._sxk
    _worldmap_coordinmap: { opcode: 890, largeOperand: false },
    // 858 obf: bootstrap.bli._sxl
    _worldmap_getconfigzoom: { opcode: 968, largeOperand: false },
    // 858 obf: bootstrap.bli._sxm
    _worldmap_isloaded: { opcode: 678, largeOperand: false },
    // 858 obf: bootstrap.bli._sxo
    _worldmap_getsourceposition: { opcode: 624, largeOperand: false },
    // 858 obf: bootstrap.bli._sxp
    _worldmap_getdisplaycoord: { opcode: 71, largeOperand: false },
    // 858 obf: bootstrap.bli._sxr
    _worldmap_getsourcecoord: { opcode: 945, largeOperand: false },
    // 858 obf: bootstrap.bli._sxt
    _worldmap_getdisableelements: { opcode: 983, largeOperand: false },
    // 858 obf: bootstrap.bli._sxv
    _worldmap_getdisableelementcategory: { opcode: 87, largeOperand: false },
    // 858 obf: bootstrap.bli._sxw
    _worldmap_getdisableelement: { opcode: 508, largeOperand: false },
    // 858 obf: bootstrap.bli._sxy
    _worldmap_getcurrentmap: { opcode: 409, largeOperand: false },
    // 858 obf: bootstrap.bli._sxz
    _worldmap_findnearestelement: { opcode: 901, largeOperand: false },
    // 858 obf: bootstrap.bli._sya
    _fullscreen_enter: { opcode: 1100, largeOperand: false },
    // 858 obf: bootstrap.bli._syb
    _fullscreen_modecount: { opcode: 599, largeOperand: false },
    // 858 obf: bootstrap.bli._syc
    _fullscreen_getmode: { opcode: 1060, largeOperand: false },
    // 858 obf: bootstrap.bli._sye
    _fullscreen_lastmode: { opcode: 47, largeOperand: false },
    // 858 obf: bootstrap.bli._syg
    _getwindowmode: { opcode: 552, largeOperand: false },
    // 858 obf: bootstrap.bli._syh
    _getdefaultwindowmode: { opcode: 616, largeOperand: false },
    // 858 obf: bootstrap.bli._syi
    _spline_length: { opcode: 389, largeOperand: false },
    // 858 obf: bootstrap.bli._syk
    _lastlogin: { opcode: 658, largeOperand: false },
    // 858 obf: bootstrap.bli._sym
    _minimenuopen: { opcode: 36, largeOperand: false },
    // 858 obf: bootstrap.bli._syn
    _getclipboard: { opcode: 986, largeOperand: false },
    // 858 obf: bootstrap.bli._syp
    _has_html5: { opcode: 952, largeOperand: false },
    // 858 obf: bootstrap.bli._syr
    _has_nxt: { opcode: 1186, largeOperand: false },
    // 858 obf: bootstrap.bli._syt
    _clienttype: { opcode: 280, largeOperand: false },
    // 858 obf: bootstrap.bli._syu
    _is_gamescreen_state: { opcode: 29, largeOperand: false },
    // 858 obf: bootstrap.bli._syv
    _cam_getangle_xa: { opcode: 1151, largeOperand: false },
    // 858 obf: bootstrap.bli._syw
    _cam_getangle_ya: { opcode: 26, largeOperand: false },
    // 858 obf: bootstrap.bli._syx
    _cam_getfollowheight: { opcode: 400, largeOperand: false },
    // 858 obf: bootstrap.bli._syy
    _cam2_getcontrolmode: { opcode: 842, largeOperand: false },
    // 858 obf: bootstrap.bli._syz
    _cam2_getlookatmode: { opcode: 480, largeOperand: false },
    // 858 obf: bootstrap.bli._sza
    _cam2_getpositionmode: { opcode: 527, largeOperand: false },
    // 858 obf: bootstrap.bli._szb
    _cam2_getpositionentity_angleoffsets: { opcode: 85, largeOperand: false },
    // 858 obf: bootstrap.bli._szc
    _cam2_addeffect_shake: { opcode: 548, largeOperand: false },
    // 858 obf: bootstrap.bli._sze
    _cam2_getpositionentity_lookatangleoffsets: { opcode: 992, largeOperand: false },
    // 858 obf: bootstrap.bli._szg
    _cam2_getpositionentity_lookatangle: { opcode: 659, largeOperand: false },
    // 858 obf: bootstrap.bli._szi
    _cam2_getpositionentity_lookatdistance: { opcode: 144, largeOperand: false },
    // 858 obf: bootstrap.bli._szk
    _cam2_addeffect_ztilt: { opcode: 1201, largeOperand: false },
    // 858 obf: bootstrap.bli._szl
    _cam2_isenabled: { opcode: 363, largeOperand: false },
    // 858 obf: bootstrap.bli._szm
    _cam2_legacycam_ready: { opcode: 798, largeOperand: false },
    // 858 obf: bootstrap.bli._szo
    _cam_modeisfollowplayer: { opcode: 923, largeOperand: false },
    // 858 obf: bootstrap.bli._szp
    _login_reply: { opcode: 90, largeOperand: false },
    // 858 obf: bootstrap.bli._szr
    _login_hoptime: { opcode: 796, largeOperand: false },
    // 858 obf: bootstrap.bli._szt
    _login_ban_duration: { opcode: 115, largeOperand: false },
    // 858 obf: bootstrap.bli._szv
    _create_reply: { opcode: 615, largeOperand: false },
    // 858 obf: bootstrap.bli._szw
    _create_email_validate_reply: { opcode: 434, largeOperand: false },
    // 858 obf: bootstrap.bli._szx
    _create_name_validate_reply: { opcode: 788, largeOperand: false },
    // 858 obf: bootstrap.bli._szy
    _create_suggest_name_reply: { opcode: 963, largeOperand: false },
    // 858 obf: bootstrap.bli._taa
    _create_connect_reply: { opcode: 230, largeOperand: false },
    // 858 obf: bootstrap.bli._tad
    _login_disallowresult: { opcode: 31, largeOperand: false },
    // 858 obf: bootstrap.bli._taf
    _lobby_entergamereply: { opcode: 577, largeOperand: false },
    // 858 obf: bootstrap.bli._tah
    _lobby_enterlobbyreply: { opcode: 451, largeOperand: false },
    // 858 obf: bootstrap.bli._taj
    _userflowflags: { opcode: 871, largeOperand: false },
    // 858 obf: bootstrap.bli._tal
    _automatedtestflags: { opcode: 654, largeOperand: false },
    // 858 obf: bootstrap.bli._tam
    _create_under13: { opcode: 969, largeOperand: false },
    // 858 obf: bootstrap.bli._tao
    _login_last_transfer_reply: { opcode: 1065, largeOperand: false },
    // 858 obf: bootstrap.bli._tap
    _login_inprogress: { opcode: 556, largeOperand: false },
    // 858 obf: bootstrap.bli._tar
    _login_queue_position: { opcode: 261, largeOperand: false },
    // 858 obf: bootstrap.bli._tas
    _login_disallowtrigger: { opcode: 1163, largeOperand: false },
    // 858 obf: bootstrap.bli._tat
    _create_get_email: { opcode: 277, largeOperand: false },
    // 858 obf: bootstrap.bli._tav
    _login_accountappeal: { opcode: 752, largeOperand: false },
    // 858 obf: bootstrap.bli._taw
    _detailget_brightness: { opcode: 1076, largeOperand: false },
    // 858 obf: bootstrap.bli._tay
    _detailget_removeroofs_option: { opcode: 536, largeOperand: false },
    // 858 obf: bootstrap.bli._taz
    _detailget_grounddecor_on: { opcode: 575, largeOperand: false },
    // 858 obf: bootstrap.bli._tbb
    _detailget_idleanims_many: { opcode: 152, largeOperand: false },
    // 858 obf: bootstrap.bli._tbd
    _detailget_flickering_on: { opcode: 282, largeOperand: false },
    // 858 obf: bootstrap.bli._tbf
    _detailget_spotshadows_on: { opcode: 813, largeOperand: false },
    // 858 obf: bootstrap.bli._tbh
    _detailget_hardshadows: { opcode: 1192, largeOperand: false },
    // 858 obf: bootstrap.bli._tbj
    _detailget_shadowquality: { opcode: 326, largeOperand: false },
    // 858 obf: bootstrap.bli._tbl
    _detailget_lightdetail_high: { opcode: 702, largeOperand: false },
    // 858 obf: bootstrap.bli._tbm
    _detailget_waterdetail_high: { opcode: 369, largeOperand: false },
    // 858 obf: bootstrap.bli._tbo
    _detailget_fog_on: { opcode: 494, largeOperand: false },
    // 858 obf: bootstrap.bli._tbq
    _detailget_antialiasing: { opcode: 689, largeOperand: false },
    // 858 obf: bootstrap.bli._tbr
    _detailget_antialiasing_quality: { opcode: 80, largeOperand: false },
    // 858 obf: bootstrap.bli._tbs
    _detailget_stereo: { opcode: 514, largeOperand: false },
    // 858 obf: bootstrap.bli._tbt
    _detailget_soundvol: { opcode: 996, largeOperand: false },
    // 858 obf: bootstrap.bli._tbv
    _detailget_musicvol: { opcode: 76, largeOperand: false },
    // 858 obf: bootstrap.bli._tbw
    _detailget_bgsoundvol: { opcode: 124, largeOperand: false },
    // 858 obf: bootstrap.bli._tby
    _detailget_particles: { opcode: 918, largeOperand: false },
    // 858 obf: bootstrap.bli._tbz
    _detailget_antialiasing_default: { opcode: 123, largeOperand: false },
    // 858 obf: bootstrap.bli._tca
    _detailget_buildarea: { opcode: 419, largeOperand: false },
    // 858 obf: bootstrap.bli._tcc
    _detailget_bloom: { opcode: 147, largeOperand: false },
    // 858 obf: bootstrap.bli._tce
    _detailget_customcursors: { opcode: 1147, largeOperand: false },
    // 858 obf: bootstrap.bli._tcg
    _detailget_idleanims: { opcode: 557, largeOperand: false },
    // 858 obf: bootstrap.bli._tch
    _detailget_groundblending: { opcode: 435, largeOperand: false },
    // 858 obf: bootstrap.bli._tci
    _detailget_toolkit: { opcode: 189, largeOperand: false },
    // 858 obf: bootstrap.bli._tck
    _detailget_toolkit_default: { opcode: 489, largeOperand: false },
    // 858 obf: bootstrap.bli._tcm
    _detailget_cpuusage: { opcode: 561, largeOperand: false },
    // 858 obf: bootstrap.bli._tcn
    _detailget_texturing: { opcode: 200, largeOperand: false },
    // 858 obf: bootstrap.bli._tco
    _detailget_performance_metric: { opcode: 965, largeOperand: false },
    // 858 obf: bootstrap.bli._tcq
    _detailget_maxscreensize: { opcode: 177, largeOperand: false },
    // 858 obf: bootstrap.bli._tcs
    _detailget_speechvol: { opcode: 158, largeOperand: false },
    // 858 obf: bootstrap.bli._tct
    _detailget_loginvol: { opcode: 1028, largeOperand: false },
    // 858 obf: bootstrap.bli._tcv
    _detailget_safemode: { opcode: 334, largeOperand: false },
    // 858 obf: bootstrap.bli._tcw
    _detailget_loadingscreentype: { opcode: 256, largeOperand: false },
    // 858 obf: bootstrap.bli._tcy
    _detailget_orthographic: { opcode: 892, largeOperand: false },
    // 858 obf: bootstrap.bli._tda
    _detailget_canchoosesafemode: { opcode: 10, largeOperand: false },
    // 858 obf: bootstrap.bli._tdb
    _detailget_chosesafemode: { opcode: 804, largeOperand: false },
    // 858 obf: bootstrap.bli._tdc
    _detailget_skydetail: { opcode: 145, largeOperand: false },
    // 858 obf: bootstrap.bli._tdd
    _detailget_drawdistance: { opcode: 895, largeOperand: false },
    // 858 obf: bootstrap.bli._tdf
    _detailget_maxdiskcachesize: { opcode: 863, largeOperand: false },
    // 858 obf: bootstrap.bli._tdg
    _detailget_mindiskcachesize: { opcode: 267, largeOperand: false },
    // 858 obf: bootstrap.bli._tdh
    _detailget_recommendeddiskcachesize: { opcode: 418, largeOperand: false },
    // 858 obf: bootstrap.bli._tdj
    _detailget_diskcachesize: { opcode: 540, largeOperand: false },
    // 858 obf: bootstrap.bli._tdk
    _detailget_animdetail: { opcode: 980, largeOperand: false },
    // 858 obf: bootstrap.bli._tdl
    _viewport_geteffectivesize: { opcode: 533, largeOperand: false },
    // 858 obf: bootstrap.bli._tdn
    _viewport_getzoom: { opcode: 1223, largeOperand: false },
    // 858 obf: bootstrap.bli._tdo
    _viewport_getfov: { opcode: 21, largeOperand: false },
    // 858 obf: bootstrap.bli._tdq
    _date_minutes: { opcode: 817, largeOperand: false },
    // 858 obf: bootstrap.bli._tdr
    _date_runeday: { opcode: 614, largeOperand: false },
    // 858 obf: bootstrap.bli._tds
    _date_runeday_fromdate: { opcode: 878, largeOperand: false },
    // 858 obf: bootstrap.bli._tdt
    _date_year: { opcode: 1011, largeOperand: false },
    // 858 obf: bootstrap.bli._tdu
    _date_isleapyear: { opcode: 770, largeOperand: false },
    // 858 obf: bootstrap.bli._tdw
    _date_runeday_todate: { opcode: 483, largeOperand: false },
    // 858 obf: bootstrap.bli._tdx
    _date_minutes_fromruneday: { opcode: 1058, largeOperand: false },
    // 858 obf: bootstrap.bli._tdz
    _worldlist_fetch: { opcode: 662, largeOperand: false },
    // 858 obf: bootstrap.bli._tea
    _worldlist_start: { opcode: 1010, largeOperand: false },
    // 858 obf: bootstrap.bli._tec
    _worldlist_next: { opcode: 243, largeOperand: false },
    // 858 obf: bootstrap.bli._tee
    _worldlist_switch: { opcode: 754, largeOperand: false },
    // 858 obf: bootstrap.bli._teg
    _worldlist_specific: { opcode: 763, largeOperand: false },
    // 858 obf: bootstrap.bli._tei
    _worldlist_specific_thisworld: { opcode: 580, largeOperand: false },
    // 858 obf: bootstrap.bli._tej
    _if_gettop: { opcode: 814, largeOperand: false },
    // 858 obf: bootstrap.bli._tel
    _if_debug_getopenifcount: { opcode: 645, largeOperand: false },
    // 858 obf: bootstrap.bli._ten
    _if_debug_getopenifid: { opcode: 1215, largeOperand: false },
    // 858 obf: bootstrap.bli._tep
    _if_debug_getname: { opcode: 172, largeOperand: false },
    // 858 obf: bootstrap.bli._ter
    _if_debug_getcomcount: { opcode: 1159, largeOperand: false },
    // 858 obf: bootstrap.bli._tet
    _if_debug_getcomname: { opcode: 165, largeOperand: false },
    // 858 obf: bootstrap.bli._tev
    _if_debug_getservertriggers: { opcode: 693, largeOperand: false },
    // 858 obf: bootstrap.bli._tew
    _opcount: { opcode: 909, largeOperand: false },
    // 858 obf: bootstrap.bli._tey
    _mec_text: { opcode: 958, largeOperand: false },
    // 858 obf: bootstrap.bli._tez
    _mec_sprite: { opcode: 744, largeOperand: false },
    // 858 obf: bootstrap.bli._tfb
    _mec_textsize: { opcode: 581, largeOperand: false },
    // 858 obf: bootstrap.bli._tfd
    _mec_category: { opcode: 790, largeOperand: false },
    // 858 obf: bootstrap.bli._tff
    _mec_param: { opcode: 135, largeOperand: false },
    // 858 obf: bootstrap.bli._tfh
    _userdetail_quickchat: { opcode: 839, largeOperand: false },
    // 858 obf: bootstrap.bli._tfi
    _userdetail_lobby_membership: { opcode: 175, largeOperand: false },
    // 858 obf: bootstrap.bli._tfk
    _userdetail_lobby_recoveryday: { opcode: 900, largeOperand: false },
    // 858 obf: bootstrap.bli._tfm
    _userdetail_lobby_unreadmessages: { opcode: 598, largeOperand: false },
    // 858 obf: bootstrap.bli._tfo
    _userdetail_lobby_lastloginday: { opcode: 605, largeOperand: false },
    // 858 obf: bootstrap.bli._tfq
    _userdetail_lobby_lastloginaddress: { opcode: 374, largeOperand: false },
    // 858 obf: bootstrap.bli._tfs
    _userdetail_lobby_emailstatus: { opcode: 456, largeOperand: false },
    // 858 obf: bootstrap.bli._tfu
    _userdetail_lobby_ccexpiry: { opcode: 98, largeOperand: false },
    // 858 obf: bootstrap.bli._tfv
    _userdetail_lobby_graceexpiry: { opcode: 782, largeOperand: false },
    // 858 obf: bootstrap.bli._tfw
    _userdetail_lobby_dobrequested: { opcode: 381, largeOperand: false },
    // 858 obf: bootstrap.bli._tfx
    _userdetail_dob: { opcode: 82, largeOperand: false },
    // 858 obf: bootstrap.bli._tfz
    _userdetail_lobby_membersstats: { opcode: 808, largeOperand: false },
    // 858 obf: bootstrap.bli._tga
    _userdetail_lobby_playage: { opcode: 1128, largeOperand: false },
    // 858 obf: bootstrap.bli._tgc
    _userdetail_lobby_jcoins_balance: { opcode: 1031, largeOperand: false },
    // 858 obf: bootstrap.bli._tgd
    _userdetail_lobby_loyalty_balance: { opcode: 588, largeOperand: false },
    // 858 obf: bootstrap.bli._tge
    _autosetup_dosetup: { opcode: 119, largeOperand: false },
    // 858 obf: bootstrap.bli._tgg
    _autosetup_getlevel: { opcode: 671, largeOperand: false },
    // 858 obf: bootstrap.bli._tgi
    _video_advert_play: { opcode: 1035, largeOperand: false },
    // 858 obf: bootstrap.bli._tgj
    _video_advert_has_finished: { opcode: 210, largeOperand: false },
    // 858 obf: bootstrap.bli._tgl
    _detailcanmod_grounddecor: { opcode: 1048, largeOperand: false },
    // 858 obf: bootstrap.bli._tgn
    _detailcanmod_spotshadows: { opcode: 317, largeOperand: false },
    // 858 obf: bootstrap.bli._tgp
    _detailcanmod_hardshadows: { opcode: 241, largeOperand: false },
    // 858 obf: bootstrap.bli._tgq
    _detailcanmod_shadowquality: { opcode: 1175, largeOperand: false },
    // 858 obf: bootstrap.bli._tgr
    _detailcanmod_waterdetail: { opcode: 11, largeOperand: false },
    // 858 obf: bootstrap.bli._tgs
    _detailcanmod_antialiasing: { opcode: 760, largeOperand: false },
    // 858 obf: bootstrap.bli._tgu
    _detailcanmod_antialiasing_quality: { opcode: 887, largeOperand: false },
    // 858 obf: bootstrap.bli._tgv
    _detailcanmod_particles: { opcode: 620, largeOperand: false },
    // 858 obf: bootstrap.bli._tgw
    _detailcanmod_buildarea: { opcode: 1125, largeOperand: false },
    // 858 obf: bootstrap.bli._tgy
    _detailcanmod_bloom: { opcode: 579, largeOperand: false },
    // 858 obf: bootstrap.bli._tgz
    _detailcanmod_groundblending: { opcode: 430, largeOperand: false },
    // 858 obf: bootstrap.bli._thb
    _detailcanmod_texturing: { opcode: 803, largeOperand: false },
    // 858 obf: bootstrap.bli._thd
    _detailcanmod_maxscreensize: { opcode: 1160, largeOperand: false },
    // 858 obf: bootstrap.bli._the
    _detailcanmod_fog: { opcode: 193, largeOperand: false },
    // 858 obf: bootstrap.bli._thg
    _detailcanmod_orthographic: { opcode: 125, largeOperand: false },
    // 858 obf: bootstrap.bli._thh
    _detailcanmod_toolkit_default: { opcode: 23, largeOperand: false },
    // 858 obf: bootstrap.bli._thj
    _detailcanmod_skydetail: { opcode: 1131, largeOperand: false },
    // 858 obf: bootstrap.bli._thk
    _detailcanmod_animdetail: { opcode: 187, largeOperand: false },
    // 858 obf: bootstrap.bli._thl
    _detailcanset_grounddecor: { opcode: 653, largeOperand: false },
    // 858 obf: bootstrap.bli._thn
    _detailcanset_spotshadows: { opcode: 1085, largeOperand: false },
    // 858 obf: bootstrap.bli._tho
    _detailcanset_hardshadows: { opcode: 216, largeOperand: false },
    // 858 obf: bootstrap.bli._thp
    _detailcanset_shadowquality: { opcode: 390, largeOperand: false },
    // 858 obf: bootstrap.bli._thq
    _detailcanset_waterdetail: { opcode: 178, largeOperand: false },
    // 858 obf: bootstrap.bli._thr
    _detailcanset_antialiasing: { opcode: 1178, largeOperand: false },
    // 858 obf: bootstrap.bli._ths
    _detailcanset_antialiasing_quality: { opcode: 20, largeOperand: false },
    // 858 obf: bootstrap.bli._thu
    _detailcanset_particles: { opcode: 1056, largeOperand: false },
    // 858 obf: bootstrap.bli._thv
    _detailcanset_buildarea: { opcode: 793, largeOperand: false },
    // 858 obf: bootstrap.bli._thw
    _detailcanset_bloom: { opcode: 281, largeOperand: false },
    // 858 obf: bootstrap.bli._thx
    _detailcanset_groundblending: { opcode: 1062, largeOperand: false },
    // 858 obf: bootstrap.bli._thz
    _detailcanset_texturing: { opcode: 121, largeOperand: false },
    // 858 obf: bootstrap.bli._tib
    _detailcanset_maxscreensize: { opcode: 22, largeOperand: false },
    // 858 obf: bootstrap.bli._tid
    _detailcanset_fog: { opcode: 727, largeOperand: false },
    // 858 obf: bootstrap.bli._tie
    _detailcanset_orthographic: { opcode: 837, largeOperand: false },
    // 858 obf: bootstrap.bli._tig
    _detailcanset_toolkit_default: { opcode: 622, largeOperand: false },
    // 858 obf: bootstrap.bli._tih
    _detailcanset_skydetail: { opcode: 897, largeOperand: false },
    // 858 obf: bootstrap.bli._tij
    _detailcanset_animdetail: { opcode: 495, largeOperand: false },
    // 858 obf: bootstrap.bli._tik
    _get_entity_say: { opcode: 714, largeOperand: false },
    // 858 obf: bootstrap.bli._tim
    _get_displayname_withextras: { opcode: 810, largeOperand: false },
    // 858 obf: bootstrap.bli._tin
    _get_npc_name: { opcode: 781, largeOperand: false },
    // 858 obf: bootstrap.bli._tip
    _get_npc_vislevel: { opcode: 49, largeOperand: false },
    // 858 obf: bootstrap.bli._tiq
    _get_entity_screen_position: { opcode: 1170, largeOperand: false },
    // 858 obf: bootstrap.bli._tis
    _if_get_gamescreen: { opcode: 886, largeOperand: false },
    // 858 obf: bootstrap.bli._tit
    _if_set_gamescreen_enabled: { opcode: 1027, largeOperand: false },
    // 858 obf: bootstrap.bli._tiv
    _get_entity_overlay_height: { opcode: 979, largeOperand: false },
    // 858 obf: bootstrap.bli._tiw
    _get_npc_stat: { opcode: 1203, largeOperand: false },
    // 858 obf: bootstrap.bli._tiy
    _is_npc_active: { opcode: 492, largeOperand: false },
    // 858 obf: bootstrap.bli._tiz
    _is_npc_visible: { opcode: 457, largeOperand: false },
    // 858 obf: bootstrap.bli._tja
    _is_targeted_entity: { opcode: 62, largeOperand: false },
    // 858 obf: bootstrap.bli._tjb
    _npc_type: { opcode: 1200, largeOperand: false },
    // 858 obf: bootstrap.bli._tjd
    _get_loc_screen_position: { opcode: 431, largeOperand: false },
    // 858 obf: bootstrap.bli._tjf
    _get_obj_screen_position: { opcode: 505, largeOperand: false },
    // 858 obf: bootstrap.bli._tjh
    _get_loc_overlay_height: { opcode: 493, largeOperand: false },
    // 858 obf: bootstrap.bli._tji
    _get_obj_overlay_height: { opcode: 312, largeOperand: false },
    // 858 obf: bootstrap.bli._tjj
    _get_loc_bounding_box: { opcode: 169, largeOperand: false },
    // 858 obf: bootstrap.bli._tjk
    _get_obj_bounding_box: { opcode: 403, largeOperand: false },
    // 858 obf: bootstrap.bli._tjm
    _get_entity_bounding_box: { opcode: 347, largeOperand: false },
    // 858 obf: bootstrap.bli._tjn
    _quest_getname: { opcode: 161, largeOperand: false },
    // 858 obf: bootstrap.bli._tjo
    _quest_getsortname: { opcode: 593, largeOperand: false },
    // 858 obf: bootstrap.bli._tjq
    _quest_type: { opcode: 543, largeOperand: false },
    // 858 obf: bootstrap.bli._tjs
    _quest_getdifficulty: { opcode: 800, largeOperand: false },
    // 858 obf: bootstrap.bli._tjt
    _quest_getmembers: { opcode: 205, largeOperand: false },
    // 858 obf: bootstrap.bli._tju
    _quest_points: { opcode: 266, largeOperand: false },
    // 858 obf: bootstrap.bli._tjw
    _quest_questreq_count: { opcode: 59, largeOperand: false },
    // 858 obf: bootstrap.bli._tjx
    _quest_questreq: { opcode: 984, largeOperand: false },
    // 858 obf: bootstrap.bli._tjy
    _quest_questreq_met: { opcode: 128, largeOperand: false },
    // 858 obf: bootstrap.bli._tka
    _quest_pointsreq: { opcode: 1164, largeOperand: false },
    // 858 obf: bootstrap.bli._tkb
    _quest_pointsreq_met: { opcode: 100, largeOperand: false },
    // 858 obf: bootstrap.bli._tkd
    _quest_statreq_count: { opcode: 694, largeOperand: false },
    // 858 obf: bootstrap.bli._tke
    _quest_statreq_stat: { opcode: 86, largeOperand: false },
    // 858 obf: bootstrap.bli._tkg
    _quest_statreq_level: { opcode: 884, largeOperand: false },
    // 858 obf: bootstrap.bli._tki
    _quest_statreq_met: { opcode: 88, largeOperand: false },
    // 858 obf: bootstrap.bli._tkk
    _quest_varpreq_count: { opcode: 569, largeOperand: false },
    // 858 obf: bootstrap.bli._tkm
    _quest_varpreq_desc: { opcode: 1153, largeOperand: false },
    // 858 obf: bootstrap.bli._tkn
    _quest_varpreq_met: { opcode: 849, largeOperand: false },
    // 858 obf: bootstrap.bli._tko
    _quest_varbitreq_count: { opcode: 1021, largeOperand: false },
    // 858 obf: bootstrap.bli._tkq
    _quest_varbitreq_desc: { opcode: 691, largeOperand: false },
    // 858 obf: bootstrap.bli._tkr
    _quest_varbitreq_met: { opcode: 466, largeOperand: false },
    // 858 obf: bootstrap.bli._tks
    _quest_allreqmet: { opcode: 513, largeOperand: false },
    // 858 obf: bootstrap.bli._tku
    _quest_started: { opcode: 249, largeOperand: false },
    // 858 obf: bootstrap.bli._tkw
    _quest_finished: { opcode: 528, largeOperand: false },
    // 858 obf: bootstrap.bli._tkx
    _quest_param: { opcode: 1077, largeOperand: false },
    // 858 obf: bootstrap.bli._tkz
    _map_build_complete: { opcode: 852, largeOperand: false },
    // 858 obf: bootstrap.bli._tlb
    _sound_song_stop: { opcode: 506, largeOperand: false },
    // 858 obf: bootstrap.bli._tld
    _sound_group_start: { opcode: 676, largeOperand: false },
    // 858 obf: bootstrap.bli._tlf
    _sound_group_stop: { opcode: 682, largeOperand: false },
    // 858 obf: bootstrap.bli._tlg
    _sound_vorbis_volume_rate_group: { opcode: 584, largeOperand: false },
    // 858 obf: bootstrap.bli._tlh
    _sound_mixbuss_add: { opcode: 1133, largeOperand: false },
    // 858 obf: bootstrap.bli._tlj
    _sound_mixbuss_setlevel: { opcode: 629, largeOperand: false },
    // 858 obf: bootstrap.bli._tll
    _sound_distancefocusfilter_setparams: { opcode: 207, largeOperand: false },
    // 858 obf: bootstrap.bli._tln
    _preload_percent: { opcode: 826, largeOperand: false },
    // 858 obf: bootstrap.bli._tlo
    _shader_preload_allow: { opcode: 920, largeOperand: false },
    // 858 obf: bootstrap.bli._tlp
    _shader_preload_percent: { opcode: 699, largeOperand: false },
    // 858 obf: bootstrap.bli._tlr
    _shader_preload_throttle: { opcode: 644, largeOperand: false },
    // 858 obf: bootstrap.bli._tls
    _can_run_java_client: { opcode: 970, largeOperand: false },
    // 858 obf: bootstrap.bli._tlu
    _fps_stats: { opcode: 81, largeOperand: false },
    // 858 obf: bootstrap.bli._tlw
    _runjavascript: { opcode: 411, largeOperand: false },
    // 858 obf: bootstrap.bli._tlx
    _worldmap_jumptosourcecoord_instant: { opcode: 1088, largeOperand: false },
    // 858 obf: bootstrap.bli._tly
    _worldmap_jumptodisplaycoord_instant: { opcode: 908, largeOperand: false },
    // 858 obf: bootstrap.bli._tlz
    _worldmap_setflashloops: { opcode: 140, largeOperand: false },
    // 858 obf: bootstrap.bli._tma
    _worldmap_setflashloops_default: { opcode: 1149, largeOperand: false },
    // 858 obf: bootstrap.bli._tmb
    _worldmap_setflashtics: { opcode: 356, largeOperand: false },
    // 858 obf: bootstrap.bli._tmc
    _worldmap_setflashtics_default: { opcode: 888, largeOperand: false },
    // 858 obf: bootstrap.bli._tmd
    _worldmap_perpetualflash: { opcode: 182, largeOperand: false },
    // 858 obf: bootstrap.bli._tmf
    _worldmap_stopcurrentflashes: { opcode: 660, largeOperand: false },
    // 858 obf: bootstrap.bli._tmg
    _player_group_find: { opcode: 526, largeOperand: false },
    // 858 obf: bootstrap.bli._tmh
    _player_group_member_count: { opcode: 729, largeOperand: false },
    // 858 obf: bootstrap.bli._tmi
    _player_group_member_get_same_world_var: { opcode: 1207, largeOperand: false },
    // 858 obf: bootstrap.bli._tmk
    _player_group_member_get_rank: { opcode: 730, largeOperand: false },
    // 858 obf: bootstrap.bli._tml
    _player_group_member_get_team: { opcode: 1150, largeOperand: false },
    // 858 obf: bootstrap.bli._tmn
    _player_group_member_get_last_seen_node_id: { opcode: 304, largeOperand: false },
    // 858 obf: bootstrap.bli._tmq
    _player_group_member_get_status: { opcode: 948, largeOperand: false },
    // 858 obf: bootstrap.bli._tmr
    _player_group_member_is_online: { opcode: 199, largeOperand: false },
    // 858 obf: bootstrap.bli._tmt
    _player_group_member_is_member: { opcode: 39, largeOperand: false },
    // 858 obf: bootstrap.bli._tmu
    _player_group_member_get_displayname: { opcode: 1106, largeOperand: false },
    // 858 obf: bootstrap.bli._tmw
    _player_group_member_get_join_xp: { opcode: 332, largeOperand: false },
    // 858 obf: bootstrap.bli._tmx
    _player_group_member_is_owner: { opcode: 642, largeOperand: false },
    // 858 obf: bootstrap.bli._tmy
    _player_group_banned_count: { opcode: 1104, largeOperand: false },
    // 858 obf: bootstrap.bli._tna
    _player_group_banned_get_displayname: { opcode: 583, largeOperand: false },
    // 858 obf: bootstrap.bli._tnc
    _player_group_get_displayname: { opcode: 563, largeOperand: false },
    // 858 obf: bootstrap.bli._tne
    _player_group_get_max_size: { opcode: 531, largeOperand: false },
    // 858 obf: bootstrap.bli._tng
    _player_group_get_create_mins_since_epoch: { opcode: 1117, largeOperand: false },
    // 858 obf: bootstrap.bli._tnh
    _player_group_get_create_seconds_to_now: { opcode: 102, largeOperand: false },
    // 858 obf: bootstrap.bli._tni
    _player_group_is_members_only: { opcode: 586, largeOperand: false },
    // 858 obf: bootstrap.bli._tnj
    _player_group_get_overall_status: { opcode: 991, largeOperand: false },
    // 858 obf: bootstrap.bli._tnk
    _player_group_get_owner_slot: { opcode: 384, largeOperand: false },
    // 858 obf: bootstrap.bli._tnm
    _ttv_login: { opcode: 1084, largeOperand: false },
    // 858 obf: bootstrap.bli._tno
    _ttv_login_getstate: { opcode: 443, largeOperand: false },
    // 858 obf: bootstrap.bli._tnq
    _ttv_logout: { opcode: 762, largeOperand: false },
    // 858 obf: bootstrap.bli._tnr
    _ttv_library_getstate: { opcode: 1221, largeOperand: false },
    // 858 obf: bootstrap.bli._tnt
    _ttv_library_request: { opcode: 1051, largeOperand: false },
    // 858 obf: bootstrap.bli._tnu
    _ttv_stream_getstate: { opcode: 1029, largeOperand: false },
    // 858 obf: bootstrap.bli._tnv
    _ttv_stream_start: { opcode: 797, largeOperand: false },
    // 858 obf: bootstrap.bli._tnx
    _ttv_stream_stop: { opcode: 437, largeOperand: false },
    // 858 obf: bootstrap.bli._tnz
    _ttv_stream_settitle: { opcode: 306, largeOperand: false },
    // 858 obf: bootstrap.bli._toa
    _ttv_stream_getviewers: { opcode: 333, largeOperand: false },
    // 858 obf: bootstrap.bli._tob
    _ttv_stream_getquality: { opcode: 1001, largeOperand: false },
    // 858 obf: bootstrap.bli._tod
    _ttv_stream_setsmoothresize: { opcode: 373, largeOperand: false },
    // 858 obf: bootstrap.bli._tof
    _ttv_chat_getstate: { opcode: 240, largeOperand: false },
    // 858 obf: bootstrap.bli._tog
    _ttv_chat_sendmessage: { opcode: 562, largeOperand: false },
    // 858 obf: bootstrap.bli._toi
    _ttv_webcam_getstate: { opcode: 927, largeOperand: false },
    // 858 obf: bootstrap.bli._toj
    _ttv_webcam_supported: { opcode: 732, largeOperand: false },
    // 858 obf: bootstrap.bli._tok
    _ttv_webcam_getdevice_count: { opcode: 883, largeOperand: false },
    // 858 obf: bootstrap.bli._tol
    _ttv_webcam_getdevice_byindex: { opcode: 910, largeOperand: false },
    // 858 obf: bootstrap.bli._tom
    _ttv_webcam_getdevice_byuniquename: { opcode: 357, largeOperand: false },
    // 858 obf: bootstrap.bli._too
    _ttv_webcam_getcap_count: { opcode: 829, largeOperand: false },
    // 858 obf: bootstrap.bli._toq
    _ttv_webcam_getcap_byindex: { opcode: 368, largeOperand: false },
    // 858 obf: bootstrap.bli._tos
    _ttv_webcam_getcap_byuniqueid: { opcode: 567, largeOperand: false },
    // 858 obf: bootstrap.bli._tou
    _ttv_webcam_start: { opcode: 1165, largeOperand: false },
    // 858 obf: bootstrap.bli._tov
    _ttv_webcam_stop: { opcode: 672, largeOperand: false },
    // 858 obf: bootstrap.bli._tox
    _ttv_webcam_flip: { opcode: 1012, largeOperand: false },
    // 858 obf: bootstrap.bli._toz
    _ttv_livestreams_update: { opcode: 625, largeOperand: false },
    // 858 obf: bootstrap.bli._tpb
    _ttv_livestreams_getstream_start: { opcode: 432, largeOperand: false },
    // 858 obf: bootstrap.bli._tpd
    _ttv_livestreams_getstream_next: { opcode: 325, largeOperand: false },
    // 858 obf: bootstrap.bli._tpe
    _ttv_setdebugoutput: { opcode: 219, largeOperand: false },
    // 858 obf: bootstrap.bli._tpf
    _ttv_hasprerequisites: { opcode: 572, largeOperand: false },
    // 858 obf: bootstrap.bli._tpg
    _os_ismac: { opcode: 1006, largeOperand: false },
    // 858 obf: bootstrap.bli._tpi
    _os_iswindows: { opcode: 885, largeOperand: false },
    // 858 obf: bootstrap.bli._tpj
    _os_islinux: { opcode: 284, largeOperand: false },
    // 858 obf: bootstrap.bli._tpk
    _os_physicalmemorysize: { opcode: 717, largeOperand: false },
    // 858 obf: bootstrap.bli._tpm
    _getgridcoordrelativetocamera: { opcode: 14, largeOperand: false },
    // 858 obf: bootstrap.bli._tpn
    _movescripted: { opcode: 191, largeOperand: false },
    // 858 obf: bootstrap.bli._tpo
    _telemetry_get_group_count: { opcode: 916, largeOperand: false },
    // 858 obf: bootstrap.bli._tpq
    _telemetry_get_group_index: { opcode: 1004, largeOperand: false },
    // 858 obf: bootstrap.bli._tps
    _telemetry_get_group_id: { opcode: 1202, largeOperand: false },
    // 858 obf: bootstrap.bli._tpt
    _telemetry_get_row_count: { opcode: 898, largeOperand: false },
    // 858 obf: bootstrap.bli._tpu
    _telemetry_get_row_index: { opcode: 150, largeOperand: false },
    // 858 obf: bootstrap.bli._tpw
    _telemetry_get_row_id: { opcode: 393, largeOperand: false },
    // 858 obf: bootstrap.bli._tpx
    _telemetry_is_row_pinned: { opcode: 204, largeOperand: false },
    // 858 obf: bootstrap.bli._tpy
    _telemetry_get_column_count: { opcode: 733, largeOperand: false },
    // 858 obf: bootstrap.bli._tqa
    _telemetry_get_column_index: { opcode: 606, largeOperand: false },
    // 858 obf: bootstrap.bli._tqc
    _telemetry_get_column_id: { opcode: 227, largeOperand: false },
    // 858 obf: bootstrap.bli._tqe
    _telemetry_get_grid_value: { opcode: 196, largeOperand: false },
    // 858 obf: bootstrap.bli._tqg
    _telemetry_is_grid_processor_set: { opcode: 841, largeOperand: false },
    // 858 obf: bootstrap.bli._tqi
    _emoji_add: { opcode: 529, largeOperand: false },
    // 858 obf: bootstrap.bli._tqj
    _emoji_remove: { opcode: 972, largeOperand: false },
    // 858 obf: bootstrap.bli._tqk
    _emoji_removeall: { opcode: 491, largeOperand: false },
    // 858 obf: bootstrap.bli._tqm
    _emoji_substitute: { opcode: 164, largeOperand: false },
    // 858 obf: bootstrap.bli._tqn
    _emoji_enable_auto_chatline: { opcode: 1095, largeOperand: false }
};
// 858 mapped synthetic binding
const entries: Record<string, ClientScriptOpCode> = commands;
// 858 mapped synthetic binding
let maxId = -1;
for (const key in entries) {
    const command = entries[key];
    if (command.opcode > maxId) {
        maxId = command.opcode;
    }
}

// 858 mapped synthetic binding
const byId = new Array<ClientScriptOpCode>(maxId);
// 858 mapped synthetic binding
const namesById = new Array<string>(maxId);
for (const key in entries) {
    const command = entries[key];
    byId[command.opcode] = command;
    namesById[command.opcode] = key;
}

// 858 mapped synthetic binding
// 858 obf: bootstrap.bli
export const ClientScriptOpCode = commands as Record<keyof typeof commands, ClientScriptOpCode> & {
    maxOpcode: number;
    byId: ClientScriptOpCode[];
    namesById: string[];
};
// 858 obf: bootstrap.bli._tqp
ClientScriptOpCode.maxOpcode = maxId;
// 858 obf: bootstrap.bli._sb
ClientScriptOpCode.byId = byId;
// 858 obf: bootstrap.bli._dya
ClientScriptOpCode.namesById = namesById;

export type ClientScriptState<
    ObjectValue = string,
    LongValue = {
        // 858 obf: bootstrap._hsq
        high: number;
        // 858 obf: bootstrap._hsr
        low: number;
    }
> = {
    // 858 mapped synthetic member
    readonly arraySize: Int32Array;
    // 858 mapped synthetic member
    readonly arrayData: Int32Array[];
    // 858 obf: bootstrap._wgs
    readonly intStack: Int32Array;
    // 858 obf: bootstrap._tu
    intStackPointer: number;
    // 858 obf: bootstrap._wgu
    readonly objectStack: ObjectValue[];
    // 858 obf: bootstrap._tv
    objectStackPointer: number;
    // 858 obf: bootstrap._wgw
    readonly longStack: LongValue[];
    // 858 obf: bootstrap._wgx
    longStackPointer: number;
    // 858 obf: bootstrap.bgv._un
    dotCommand: boolean;
    // 858 obf: bootstrap.bgv._iey
    dotActiveComponent: ActiveComponent;
    // 858 obf: bootstrap.bgv._iez
    activeComponent: ActiveComponent;
};
