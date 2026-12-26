// 855 obf: bootstrap.cbk
export interface ClientScriptOpCode {
    // 855 obf: bootstrap.cbk._qxe
    readonly opcode: number;
    // 855 obf: bootstrap.cbk._qxg
    readonly largeOperand: boolean;

    // 855 obf: bootstrap._bbz
    execute?(state: ClientScriptState): boolean | void;

    // 855 obf: bootstrap._isf
    method_2378?(index: number, intOperands: Int32Array): void;
}

// 855 mapped synthetic binding
const commands = {
    // 855 obf: bootstrap.cbk._wk
    _push_constant_int: { opcode: 924, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxi
    _push_var: { opcode: 941, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxk
    _pop_var: { opcode: 919, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxm
    _push_varbit: { opcode: 250, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxn
    _pop_varbit: { opcode: 803, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxp
    _push_constant_string: { opcode: 545, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxr
    _branch: { opcode: 58, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxt
    _branch_not: { opcode: 1037, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxu
    _branch_equals: { opcode: 766, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxw
    _branch_less_than: { opcode: 895, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxy
    _branch_greater_than: { opcode: 485, largeOperand: true },
    // 855 obf: bootstrap.cbk._qxz
    _branch_less_than_or_equals: { opcode: 1220, largeOperand: true },
    // 855 obf: bootstrap.cbk._qya
    _branch_greater_than_or_equals: { opcode: 655, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyb
    _push_int_local: { opcode: 816, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyc
    _pop_int_local: { opcode: 441, largeOperand: true },
    // 855 obf: bootstrap.cbk._qye
    _push_string_local: { opcode: 529, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyf
    _pop_string_local: { opcode: 989, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyg
    _join_string: { opcode: 1157, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyi
    _pop_int_discard: { opcode: 300, largeOperand: false },
    // 855 obf: bootstrap.cbk._qyk
    _pop_string_discard: { opcode: 1038, largeOperand: false },
    // 855 obf: bootstrap.cbk._qym
    _gosub_with_params: { opcode: 594, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyn
    _define_array: { opcode: 1207, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyo
    _push_array_int: { opcode: 883, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyq
    _pop_array_int: { opcode: 217, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyr
    _switch: { opcode: 264, largeOperand: true },
    // 855 obf: bootstrap.cbk._wn
    _push_long_constant: { opcode: 273, largeOperand: true },
    // 855 obf: bootstrap.cbk._qys
    _pop_long_discard: { opcode: 481, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyt
    _push_long_local: { opcode: 227, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyv
    _pop_long_local: { opcode: 1033, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyw
    _long_branch_not: { opcode: 608, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyx
    _long_branch_equals: { opcode: 813, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyy
    _long_branch_less_than: { opcode: 790, largeOperand: true },
    // 855 obf: bootstrap.cbk._qyz
    _long_branch_greater_than: { opcode: 23, largeOperand: true },
    // 855 obf: bootstrap.cbk._qza
    _long_branch_less_than_or_equals: { opcode: 196, largeOperand: true },
    // 855 obf: bootstrap.cbk._qzc
    _long_branch_greater_than_or_equals: { opcode: 182, largeOperand: true },
    // 855 obf: bootstrap.cbk._qze
    _push_array_int_leave_index_on_stack: { opcode: 1019, largeOperand: true },
    // 855 obf: bootstrap.cbk._qzf
    _push_array_int_and_index: { opcode: 75, largeOperand: true },
    // 855 obf: bootstrap.cbk._qzh
    _pop_array_int_leave_value_on_stack: { opcode: 1140, largeOperand: true },
    // 855 obf: bootstrap.cbk._qzj
    _branch_if_true: { opcode: 804, largeOperand: true },
    // 855 obf: bootstrap.cbk._qzl
    _branch_if_false: { opcode: 792, largeOperand: true },
    // 855 obf: bootstrap.cbk._qzn
    _cc_create: { opcode: 581, largeOperand: false },
    // 855 obf: bootstrap.cbk._qzo
    _cc_delete: { opcode: 316, largeOperand: false },
    // 855 obf: bootstrap.cbk._qzq
    _cc_deleteall: { opcode: 524, largeOperand: false },
    // 855 obf: bootstrap.cbk._qzr
    _cc_invalidate: { opcode: 987, largeOperand: false },
    // 855 obf: bootstrap.cbk._qzt
    _if_sendtofront: { opcode: 102, largeOperand: false },
    // 855 obf: bootstrap.cbk._qzv
    _if_sendtoback: { opcode: 353, largeOperand: false },
    // 855 obf: bootstrap.cbk._qzw
    _cc_sendtofront: { opcode: 35, largeOperand: false },
    // 855 obf: bootstrap.cbk._qzy
    _cc_sendtoback: { opcode: 223, largeOperand: false },
    // 855 obf: bootstrap.cbk._qzz
    _if_resume_pausebutton: { opcode: 128, largeOperand: false },
    // 855 obf: bootstrap.cbk._raa
    _cc_resume_pausebutton: { opcode: 202, largeOperand: false },
    // 855 obf: bootstrap.cbk._rac
    _baseidkit: { opcode: 170, largeOperand: false },
    // 855 obf: bootstrap.cbk._raf
    _basecolour: { opcode: 414, largeOperand: false },
    // 855 obf: bootstrap.cbk._rag
    _basematerial: { opcode: 358, largeOperand: false },
    // 855 obf: bootstrap.cbk._rah
    _setgender: { opcode: 79, largeOperand: false },
    // 855 obf: bootstrap.cbk._raj
    _setobj: { opcode: 1088, largeOperand: false },
    // 855 obf: bootstrap.cbk._ral
    _cc_setposition: { opcode: 1211, largeOperand: false },
    // 855 obf: bootstrap.cbk._ran
    _cc_setsize: { opcode: 665, largeOperand: false },
    // 855 obf: bootstrap.cbk._rao
    _cc_sethide: { opcode: 1086, largeOperand: false },
    // 855 obf: bootstrap.cbk._rap
    _cc_setaspect: { opcode: 517, largeOperand: false },
    // 855 obf: bootstrap.cbk._rar
    _cc_setnoclickthrough: { opcode: 234, largeOperand: false },
    // 855 obf: bootstrap.cbk._rat
    _cc_setscrollpos: { opcode: 782, largeOperand: false },
    // 855 obf: bootstrap.cbk._rau
    _cc_setcolour: { opcode: 378, largeOperand: false },
    // 855 obf: bootstrap.cbk._raw
    _cc_setfill: { opcode: 620, largeOperand: false },
    // 855 obf: bootstrap.cbk._ray
    _cc_settrans: { opcode: 1135, largeOperand: false },
    // 855 obf: bootstrap.cbk._rba
    _cc_setlinewid: { opcode: 1162, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbc
    _cc_setgraphic: { opcode: 100, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbe
    _cc_set2dangle: { opcode: 92, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbf
    _cc_settiling: { opcode: 374, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbh
    _cc_setmodel: { opcode: 578, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbj
    _cc_setmodelangle: { opcode: 249, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbl
    _cc_setmodelanim: { opcode: 589, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbm
    _cc_setmodelorthog: { opcode: 964, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbn
    _cc_setmodeltint: { opcode: 240, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbp
    _cc_setmodellighting: { opcode: 50, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbq
    _cc_resetmodellighting: { opcode: 371, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbs
    _cc_settext: { opcode: 209, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbu
    _cc_settextfont: { opcode: 51, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbw
    _cc_settextalign: { opcode: 783, largeOperand: false },
    // 855 obf: bootstrap.cbk._rby
    _cc_settextshadow: { opcode: 207, largeOperand: false },
    // 855 obf: bootstrap.cbk._rbz
    _cc_settextantimacro: { opcode: 65, largeOperand: false },
    // 855 obf: bootstrap.cbk._rca
    _cc_setoutline: { opcode: 1044, largeOperand: false },
    // 855 obf: bootstrap.cbk._rcc
    _cc_setgraphicshadow: { opcode: 693, largeOperand: false },
    // 855 obf: bootstrap.cbk._rce
    _cc_setvflip: { opcode: 116, largeOperand: false },
    // 855 obf: bootstrap.cbk._rcg
    _cc_sethflip: { opcode: 157, largeOperand: false },
    // 855 obf: bootstrap.cbk._rch
    _cc_setscrollsize: { opcode: 776, largeOperand: false },
    // 855 obf: bootstrap.cbk._rci
    _cc_setalpha: { opcode: 235, largeOperand: false },
    // 855 obf: bootstrap.cbk._rck
    _cc_setmodelzoom: { opcode: 1014, largeOperand: false },
    // 855 obf: bootstrap.cbk._rcl
    _cc_setlinedirection: { opcode: 559, largeOperand: false },
    // 855 obf: bootstrap.cbk._rcm
    _cc_setmodelorigin: { opcode: 1103, largeOperand: false },
    // 855 obf: bootstrap.cbk._rco
    _cc_setmaxlines: { opcode: 400, largeOperand: false },
    // 855 obf: bootstrap.cbk._rcq
    _cc_setparam_int: { opcode: 309, largeOperand: false },
    // 855 obf: bootstrap.cbk._rcs
    _cc_setparam_string: { opcode: 727, largeOperand: false },
    // 855 obf: bootstrap.cbk._rcu
    _cc_setrecol: { opcode: 935, largeOperand: false },
    // 855 obf: bootstrap.cbk._rcw
    _cc_setretex: { opcode: 305, largeOperand: false },
    // 855 obf: bootstrap.cbk._rcx
    _cc_setfontmono: { opcode: 628, largeOperand: false },
    // 855 obf: bootstrap.cbk._rcz
    _cc_setparam: { opcode: 571, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdb
    _cc_setclickmask: { opcode: 455, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdd
    _cc_setobject: { opcode: 24, largeOperand: false },
    // 855 obf: bootstrap.cbk._rde
    _cc_setnpchead: { opcode: 1148, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdf
    _cc_setplayerhead_self: { opcode: 259, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdg
    _cc_setnpcmodel: { opcode: 856, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdi
    _cc_setplayermodel: { opcode: 1078, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdj
    _cc_setobject_nonum: { opcode: 599, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdk
    _cc_setlinkfriend: { opcode: 40, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdl
    _cc_setlinkfriendchat: { opcode: 758, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdm
    _cc_setlinkplayergroup: { opcode: 1020, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdo
    _cc_setlinkactiveclanchannel: { opcode: 891, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdp
    _cc_resetlinkplayer: { opcode: 963, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdq
    _cc_setobject_wearcol: { opcode: 715, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdr
    _cc_setobject_wearcol_nonum: { opcode: 178, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdt
    _cc_setplayermodel_self: { opcode: 762, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdv
    _cc_setobject_alwaysnum: { opcode: 823, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdx
    _cc_setobject_wearcol_alwaysnum: { opcode: 853, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdy
    _cc_setop: { opcode: 1071, largeOperand: false },
    // 855 obf: bootstrap.cbk._rdz
    _cc_setdraggable: { opcode: 610, largeOperand: false },
    // 855 obf: bootstrap.cbk._reb
    _cc_setdragrenderbehaviour: { opcode: 926, largeOperand: false },
    // 855 obf: bootstrap.cbk._red
    _cc_setdragdeadzone: { opcode: 918, largeOperand: false },
    // 855 obf: bootstrap.cbk._ree
    _cc_setdragdeadtime: { opcode: 225, largeOperand: false },
    // 855 obf: bootstrap.cbk._reg
    _cc_setopbase: { opcode: 710, largeOperand: false },
    // 855 obf: bootstrap.cbk._rei
    _cc_settargetverb: { opcode: 21, largeOperand: false },
    // 855 obf: bootstrap.cbk._rek
    _cc_clearops: { opcode: 477, largeOperand: false },
    // 855 obf: bootstrap.cbk._rem
    _cc_settargetcursors: { opcode: 479, largeOperand: false },
    // 855 obf: bootstrap.cbk._reo
    _cc_setopcursor: { opcode: 1175, largeOperand: false },
    // 855 obf: bootstrap.cbk._rep
    _cc_setpausetext: { opcode: 689, largeOperand: false },
    // 855 obf: bootstrap.cbk._rer
    _cc_settargetopcursor: { opcode: 338, largeOperand: false },
    // 855 obf: bootstrap.cbk._reu
    _cc_setopchar: { opcode: 22, largeOperand: false },
    // 855 obf: bootstrap.cbk._rew
    _cc_setoptchar: { opcode: 1133, largeOperand: false },
    // 855 obf: bootstrap.cbk._rex
    _cc_setopkey: { opcode: 409, largeOperand: false },
    // 855 obf: bootstrap.cbk._rez
    _cc_setoptkey: { opcode: 73, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfb
    _cc_setopkeyrate: { opcode: 190, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfc
    _cc_setoptkeyrate: { opcode: 961, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfe
    _cc_setopkeyignoreheld: { opcode: 547, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfi
    _cc_setoptkeyignoreheld: { opcode: 590, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfj
    _cc_setmouseovercursor: { opcode: 1051, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfl
    _cc_setonclick: { opcode: 1092, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfm
    _cc_setonhold: { opcode: 488, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfo
    _cc_setonrelease: { opcode: 905, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfq
    _cc_setonmouseover: { opcode: 968, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfs
    _cc_setonmouseleave: { opcode: 425, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfu
    _cc_setondrag: { opcode: 265, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfv
    _cc_setontargetleave: { opcode: 680, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfx
    _cc_setonvartransmit: { opcode: 810, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfy
    _cc_setontimer: { opcode: 104, largeOperand: false },
    // 855 obf: bootstrap.cbk._rfz
    _cc_setonop: { opcode: 463, largeOperand: false },
    // 855 obf: bootstrap.cbk._rga
    _cc_setondragcomplete: { opcode: 376, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgc
    _cc_setonclickrepeat: { opcode: 615, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgd
    _cc_setonmouserepeat: { opcode: 238, largeOperand: false },
    // 855 obf: bootstrap.cbk._rge
    _cc_setoninvtransmit: { opcode: 439, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgg
    _cc_setonstattransmit: { opcode: 973, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgi
    _cc_setontargetenter: { opcode: 1001, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgk
    _cc_setonscrollwheel: { opcode: 1107, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgl
    _cc_setonchattransmit: { opcode: 885, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgm
    _cc_setonkey: { opcode: 742, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgo
    _cc_setongamepadbutton: { opcode: 1141, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgp
    _cc_setongamepadbuttonheld: { opcode: 603, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgq
    _cc_setongamepadaxis: { opcode: 535, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgr
    _cc_setongamepadtrigger: { opcode: 219, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgt
    _cc_setonfriendtransmit: { opcode: 1109, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgv
    _cc_setonclantransmit: { opcode: 171, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgx
    _cc_setonmisctransmit: { opcode: 749, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgy
    _cc_setondialogabort: { opcode: 269, largeOperand: false },
    // 855 obf: bootstrap.cbk._rgz
    _cc_setonsubchange: { opcode: 900, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhb
    _cc_setonstocktransmit: { opcode: 745, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhd
    _cc_setoncamfinished: { opcode: 1188, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhe
    _cc_setonresize: { opcode: 629, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhg
    _cc_setonvarctransmit: { opcode: 662, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhi
    _cc_setonvarcstrtransmit: { opcode: 84, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhk
    _cc_setonopt: { opcode: 504, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhm
    _cc_setonclansettingstransmit: { opcode: 354, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhn
    _cc_setonclanchanneltransmit: { opcode: 380, largeOperand: false },
    // 855 obf: bootstrap.cbk._rho
    _cc_setonvarclantransmit: { opcode: 711, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhq
    _cc_setonplayergrouptransmit: { opcode: 115, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhs
    _cc_setonplayergroupvarptransmit: { opcode: 1216, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhu
    _cc_setoncameraupdatetransmit: { opcode: 459, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhw
    _cc_clearscripthooks: { opcode: 435, largeOperand: false },
    // 855 obf: bootstrap.cbk._rhy
    _cc_callonresize: { opcode: 64, largeOperand: false },
    // 855 obf: bootstrap.cbk._ria
    _if_setposition: { opcode: 38, largeOperand: false },
    // 855 obf: bootstrap.cbk._ric
    _if_setsize: { opcode: 705, largeOperand: false },
    // 855 obf: bootstrap.cbk._rid
    _if_sethide: { opcode: 843, largeOperand: false },
    // 855 obf: bootstrap.cbk._rif
    _if_setaspect: { opcode: 948, largeOperand: false },
    // 855 obf: bootstrap.cbk._rih
    _if_setnoclickthrough: { opcode: 583, largeOperand: false },
    // 855 obf: bootstrap.cbk._rii
    _if_setscrollpos: { opcode: 886, largeOperand: false },
    // 855 obf: bootstrap.cbk._rik
    _if_setcolour: { opcode: 625, largeOperand: false },
    // 855 obf: bootstrap.cbk._ril
    _if_setfill: { opcode: 609, largeOperand: false },
    // 855 obf: bootstrap.cbk._rim
    _if_settrans: { opcode: 95, largeOperand: false },
    // 855 obf: bootstrap.cbk._rio
    _if_setlinewid: { opcode: 405, largeOperand: false },
    // 855 obf: bootstrap.cbk._riq
    _if_setgraphic: { opcode: 68, largeOperand: false },
    // 855 obf: bootstrap.cbk._rir
    _if_set2dangle: { opcode: 503, largeOperand: false },
    // 855 obf: bootstrap.cbk._ris
    _if_settiling: { opcode: 357, largeOperand: false },
    // 855 obf: bootstrap.cbk._rit
    _if_setmodel: { opcode: 909, largeOperand: false },
    // 855 obf: bootstrap.cbk._riv
    _if_setmodelangle: { opcode: 746, largeOperand: false },
    // 855 obf: bootstrap.cbk._rix
    _if_setmodelanim: { opcode: 336, largeOperand: false },
    // 855 obf: bootstrap.cbk._riy
    _if_setmodelorthog: { opcode: 1089, largeOperand: false },
    // 855 obf: bootstrap.cbk._riz
    _if_setmodeltint: { opcode: 424, largeOperand: false },
    // 855 obf: bootstrap.cbk._rja
    _if_setmodellighting: { opcode: 111, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjc
    _if_resetmodellighting: { opcode: 661, largeOperand: false },
    // 855 obf: bootstrap.cbk._rje
    _if_settext: { opcode: 929, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjg
    _if_settextfont: { opcode: 845, largeOperand: false },
    // 855 obf: bootstrap.cbk._rji
    _if_settextalign: { opcode: 647, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjj
    _if_settextshadow: { opcode: 230, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjl
    _if_settextantimacro: { opcode: 911, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjm
    _if_setoutline: { opcode: 525, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjn
    _if_setgraphicshadow: { opcode: 194, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjo
    _if_setvflip: { opcode: 761, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjq
    _if_sethflip: { opcode: 869, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjs
    _if_setscrollsize: { opcode: 747, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjt
    _if_setalpha: { opcode: 1079, largeOperand: false },
    // 855 obf: bootstrap.cbk._rju
    _if_setmodelzoom: { opcode: 722, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjw
    _if_setlinedirection: { opcode: 478, largeOperand: false },
    // 855 obf: bootstrap.cbk._rjy
    _if_setmodelorigin: { opcode: 1021, largeOperand: false },
    // 855 obf: bootstrap.cbk._rka
    _if_setmaxlines: { opcode: 101, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkb
    _if_setparam_int: { opcode: 677, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkd
    _if_setparam_string: { opcode: 568, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkf
    _if_setrecol: { opcode: 306, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkh
    _if_setretex: { opcode: 423, largeOperand: false },
    // 855 obf: bootstrap.cbk._rki
    _if_setfontmono: { opcode: 975, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkk
    _if_setclickmask: { opcode: 593, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkl
    _if_setobject: { opcode: 587, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkm
    _if_setnpchead: { opcode: 276, largeOperand: false },
    // 855 obf: bootstrap.cbk._rko
    _if_setplayerhead_self: { opcode: 476, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkp
    _if_setnpcmodel: { opcode: 1171, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkr
    _if_setplayermodel: { opcode: 322, largeOperand: false },
    // 855 obf: bootstrap.cbk._rks
    _if_setobject_nonum: { opcode: 340, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkt
    _if_setlinkfriend: { opcode: 198, largeOperand: false },
    // 855 obf: bootstrap.cbk._rku
    _if_setlinkfriendchat: { opcode: 63, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkw
    _if_setlinkplayergroup: { opcode: 871, largeOperand: false },
    // 855 obf: bootstrap.cbk._rkx
    _if_setlinkactiveclanchannel: { opcode: 43, largeOperand: false },
    // 855 obf: bootstrap.cbk._rky
    _if_resetlinkplayer: { opcode: 637, largeOperand: false },
    // 855 obf: bootstrap.cbk._rla
    _if_setobject_wearcol: { opcode: 1095, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlc
    _if_setobject_wearcol_nonum: { opcode: 482, largeOperand: false },
    // 855 obf: bootstrap.cbk._rle
    _if_setplayermodel_self: { opcode: 1104, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlf
    _if_setobject_alwaysnum: { opcode: 484, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlh
    _if_setobject_wearcol_alwaysnum: { opcode: 30, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlj
    _if_setop: { opcode: 938, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlk
    _if_setdraggable: { opcode: 179, largeOperand: false },
    // 855 obf: bootstrap.cbk._rll
    _if_setdragrenderbehaviour: { opcode: 555, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlm
    _if_setdragdeadzone: { opcode: 1028, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlo
    _if_setdragdeadtime: { opcode: 150, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlp
    _if_setopbase: { opcode: 596, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlr
    _if_settargetverb: { opcode: 828, largeOperand: false },
    // 855 obf: bootstrap.cbk._rls
    _if_clearops: { opcode: 1125, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlt
    _if_settargetcursors: { opcode: 329, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlu
    _if_setopcursor: { opcode: 943, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlw
    _if_setpausetext: { opcode: 696, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlx
    _if_settargetopcursor: { opcode: 262, largeOperand: false },
    // 855 obf: bootstrap.cbk._rly
    _if_setopchar: { opcode: 1151, largeOperand: false },
    // 855 obf: bootstrap.cbk._rlz
    _if_setoptchar: { opcode: 960, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmb
    _if_setopkey: { opcode: 622, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmc
    _if_setoptkey: { opcode: 295, largeOperand: false },
    // 855 obf: bootstrap.cbk._rme
    _if_setopkeyrate: { opcode: 796, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmg
    _if_setoptkeyrate: { opcode: 454, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmi
    _if_setopkeyignoreheld: { opcode: 431, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmk
    _if_setoptkeyignoreheld: { opcode: 47, largeOperand: false },
    // 855 obf: bootstrap.cbk._rml
    _if_setmouseovercursor: { opcode: 343, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmm
    _if_setonclick: { opcode: 536, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmo
    _if_setonhold: { opcode: 12, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmp
    _if_setonrelease: { opcode: 364, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmq
    _if_setonmouseover: { opcode: 328, largeOperand: false },
    // 855 obf: bootstrap.cbk._rms
    _if_setonmouseleave: { opcode: 716, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmt
    _if_setondrag: { opcode: 89, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmv
    _if_setontargetleave: { opcode: 950, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmw
    _if_setonvartransmit: { opcode: 743, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmy
    _if_setontimer: { opcode: 735, largeOperand: false },
    // 855 obf: bootstrap.cbk._rmz
    _if_setonop: { opcode: 541, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnb
    _if_setondragcomplete: { opcode: 432, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnd
    _if_setonclickrepeat: { opcode: 444, largeOperand: false },
    // 855 obf: bootstrap.cbk._rne
    _if_setonmouserepeat: { opcode: 29, largeOperand: false },
    // 855 obf: bootstrap.cbk._rng
    _if_setoninvtransmit: { opcode: 1007, largeOperand: false },
    // 855 obf: bootstrap.cbk._rni
    _if_setonstattransmit: { opcode: 5, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnj
    _if_setontargetenter: { opcode: 1214, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnl
    _if_setonscrollwheel: { opcode: 660, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnm
    _if_setonchattransmit: { opcode: 508, largeOperand: false },
    // 855 obf: bootstrap.cbk._rno
    _if_setonkey: { opcode: 700, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnp
    _if_setongamepadbutton: { opcode: 469, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnq
    _if_setongamepadbuttonheld: { opcode: 1106, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnr
    _if_setongamepadaxis: { opcode: 1130, largeOperand: false },
    // 855 obf: bootstrap.cbk._rns
    _if_setongamepadtrigger: { opcode: 487, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnu
    _if_setonfriendtransmit: { opcode: 1112, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnv
    _if_setonclantransmit: { opcode: 339, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnw
    _if_setonmisctransmit: { opcode: 215, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnx
    _if_setondialogabort: { opcode: 1191, largeOperand: false },
    // 855 obf: bootstrap.cbk._rnz
    _if_setonsubchange: { opcode: 534, largeOperand: false },
    // 855 obf: bootstrap.cbk._roa
    _if_setonstocktransmit: { opcode: 805, largeOperand: false },
    // 855 obf: bootstrap.cbk._rob
    _if_setoncamfinished: { opcode: 1006, largeOperand: false },
    // 855 obf: bootstrap.cbk._roc
    _if_setonresize: { opcode: 114, largeOperand: false },
    // 855 obf: bootstrap.cbk._rod
    _if_setonvarctransmit: { opcode: 592, largeOperand: false },
    // 855 obf: bootstrap.cbk._rof
    _if_setonvarcstrtransmit: { opcode: 187, largeOperand: false },
    // 855 obf: bootstrap.cbk._roh
    _if_setonopt: { opcode: 438, largeOperand: false },
    // 855 obf: bootstrap.cbk._roj
    _if_setonclansettingstransmit: { opcode: 998, largeOperand: false },
    // 855 obf: bootstrap.cbk._rol
    _if_setonclanchanneltransmit: { opcode: 672, largeOperand: false },
    // 855 obf: bootstrap.cbk._rom
    _if_setonvarclantransmit: { opcode: 1139, largeOperand: false },
    // 855 obf: bootstrap.cbk._roo
    _if_setonplayergrouptransmit: { opcode: 427, largeOperand: false },
    // 855 obf: bootstrap.cbk._rop
    _if_setonplayergroupvarptransmit: { opcode: 152, largeOperand: false },
    // 855 obf: bootstrap.cbk._roq
    _if_setoncameraupdatetransmit: { opcode: 733, largeOperand: false },
    // 855 obf: bootstrap.cbk._ros
    _if_clearscripthooks: { opcode: 49, largeOperand: false },
    // 855 obf: bootstrap.cbk._rot
    _if_callonresize: { opcode: 1110, largeOperand: false },
    // 855 obf: bootstrap.cbk._rov
    _if_npc_setcustombodymodel: { opcode: 1152, largeOperand: false },
    // 855 obf: bootstrap.cbk._rox
    _cc_npc_setcustombodymodel: { opcode: 330, largeOperand: false },
    // 855 obf: bootstrap.cbk._roy
    _if_npc_setcustomheadmodel: { opcode: 531, largeOperand: false },
    // 855 obf: bootstrap.cbk._roz
    _cc_npc_setcustomheadmodel: { opcode: 1218, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpa
    _if_npc_setcustomrecol: { opcode: 1193, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpb
    _cc_npc_setcustomrecol: { opcode: 1185, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpc
    _if_npc_setcustomretex: { opcode: 53, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpe
    _cc_npc_setcustomretex: { opcode: 897, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpg
    _mes: { opcode: 416, largeOperand: false },
    // 855 obf: bootstrap.cbk._rph
    _return: { opcode: 831, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpj
    _if_close: { opcode: 294, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpk
    _resume_countdialog: { opcode: 1177, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpm
    _resume_namedialog: { opcode: 468, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpo
    _resume_stringdialog: { opcode: 770, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpp
    _abort_dialog: { opcode: 66, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpq
    _opplayer: { opcode: 990, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpr
    _resume_objdialog: { opcode: 1067, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpt
    _if_dragpickup: { opcode: 736, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpu
    _cc_dragpickup: { opcode: 940, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpv
    _if_opensubclient: { opcode: 121, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpx
    _if_closesubclient: { opcode: 966, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpy
    _opplayert: { opcode: 880, largeOperand: false },
    // 855 obf: bootstrap.cbk._rpz
    _mes_typed: { opcode: 580, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqa
    _setup_messagebox: { opcode: 1059, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqc
    _resume_hsldialog: { opcode: 72, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqd
    _resume_clanforumqfcdialog: { opcode: 449, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqe
    _sound_synth: { opcode: 802, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqg
    _sound_song: { opcode: 489, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqi
    _sound_jingle: { opcode: 899, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqj
    _sound_synth_volume: { opcode: 15, largeOperand: false },
    // 855 obf: bootstrap.cbk._rql
    _sound_song_volume: { opcode: 346, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqm
    _sound_jingle_volume: { opcode: 848, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqo
    field_2755: { opcode: 140, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqp
    _sound_speech_volume: { opcode: 917, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqq
    _sound_synth_rate: { opcode: 575, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqr
    field_2756: { opcode: 658, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqt
    _email_validation_submit_code: { opcode: 1221, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqv
    _email_validation_change_address: { opcode: 137, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqx
    _email_validation_add_new_address: { opcode: 801, largeOperand: false },
    // 855 obf: bootstrap.cbk._rqz
    _friend_setrank: { opcode: 548, largeOperand: false },
    // 855 obf: bootstrap.cbk._rra
    _friend_setnotes: { opcode: 74, largeOperand: false },
    // 855 obf: bootstrap.cbk._rrb
    _friend_add: { opcode: 585, largeOperand: false },
    // 855 obf: bootstrap.cbk._rrd
    _friend_del: { opcode: 193, largeOperand: false },
    // 855 obf: bootstrap.cbk._rre
    _ignore_add: { opcode: 413, largeOperand: false },
    // 855 obf: bootstrap.cbk._rrg
    _ignore_del: { opcode: 88, largeOperand: false },
    // 855 obf: bootstrap.cbk._rrh
    _ignore_setnotes: { opcode: 388, largeOperand: false },
    // 855 obf: bootstrap.cbk._rrj
    _clan_kickuser: { opcode: 1031, largeOperand: false },
    // 855 obf: bootstrap.cbk._rrk
    _clan_joinchat: { opcode: 163, largeOperand: false },
    // 855 obf: bootstrap.cbk._rrm
    _clan_leavechat: { opcode: 820, largeOperand: false },
    // 855 obf: bootstrap.cbk._rro
    _ignore_add_temp: { opcode: 246, largeOperand: false },
    // 855 obf: bootstrap.cbk._rrq
    _affinedclansettings_addbanned_fromchannel: { opcode: 521, largeOperand: false },
    // 855 obf: bootstrap.cbk._rrs
    _affinedclansettings_setmuted_fromchannel: { opcode: 949, largeOperand: false },
    // 855 obf: bootstrap.cbk._rru
    _activeclanchannel_kickuser: { opcode: 483, largeOperand: false },
    // 855 obf: bootstrap.cbk._rrw
    _oc_findrestart: { opcode: 62, largeOperand: false },
    // 855 obf: bootstrap.cbk._rry
    _chat_setfilter: { opcode: 533, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsa
    _chat_sendabusereport: { opcode: 1198, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsb
    _chat_setmode: { opcode: 753, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsc
    _chat_sendpublic: { opcode: 1145, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsd
    _chat_sendprivate: { opcode: 582, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsf
    _activechatphrase_prepare: { opcode: 490, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsh
    _activechatphrase_send: { opcode: 142, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsi
    _activechatphrase_sendprivate: { opcode: 331, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsk
    _activechatphrase_setdynamicint: { opcode: 1049, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsm
    _activechatphrase_setdynamicobj: { opcode: 1055, largeOperand: false },
    // 855 obf: bootstrap.cbk._rso
    _chatphrase_findrestart: { opcode: 1184, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsp
    _worldmap_3dview_enable: { opcode: 561, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsq
    _worldmap_3dview_disable: { opcode: 624, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsr
    _worldmap_3dview_setloddistance: { opcode: 348, largeOperand: false },
    // 855 obf: bootstrap.cbk._rss
    _worldmap_setcategorypriority: { opcode: 1176, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsu
    _worldmap_3dview_settextfont: { opcode: 514, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsv
    _worldmap_disabletextsize: { opcode: 220, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsw
    _worldmap_disabletype: { opcode: 714, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsx
    _worldmap_3dview_setlighting: { opcode: 85, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsy
    _worldmap_setzoom: { opcode: 1015, largeOperand: false },
    // 855 obf: bootstrap.cbk._rsz
    _worldmap_setmap: { opcode: 1199, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtb
    _worldmap_jumptosourcecoord: { opcode: 404, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtc
    _worldmap_jumptodisplaycoord: { opcode: 729, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtd
    _worldmap_setmap_coord: { opcode: 147, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtf
    _worldmap_flashelement: { opcode: 453, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtg
    _worldmap_setmap_coord_override: { opcode: 221, largeOperand: false },
    // 855 obf: bootstrap.cbk._rth
    _worldmap_disableelements: { opcode: 731, largeOperand: false },
    // 855 obf: bootstrap.cbk._rti
    _worldmap_flashelementcategory: { opcode: 268, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtk
    _worldmap_disableelementcategory: { opcode: 1070, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtl
    _worldmap_disableelement: { opcode: 915, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtn
    _worldmap_closemap: { opcode: 148, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtp
    _fullscreen_exit: { opcode: 764, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtr
    _setwindowmode: { opcode: 174, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtt
    _setdefaultwindowmode: { opcode: 19, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtu
    _openurl: { opcode: 980, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtv
    _urlencode: { opcode: 811, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtx
    _spline_new: { opcode: 939, largeOperand: false },
    // 855 obf: bootstrap.cbk._rtz
    _spline_addpoint: { opcode: 134, largeOperand: false },
    // 855 obf: bootstrap.cbk._rub
    _quit: { opcode: 368, largeOperand: false },
    // 855 obf: bootstrap.cbk._rud
    _openurl_nologin: { opcode: 422, largeOperand: false },
    // 855 obf: bootstrap.cbk._rue
    _writeconsole: { opcode: 314, largeOperand: false },
    // 855 obf: bootstrap.cbk._ruf
    _formatminimenu: { opcode: 199, largeOperand: false },
    // 855 obf: bootstrap.cbk._rug
    _defaultminimenu: { opcode: 875, largeOperand: false },
    // 855 obf: bootstrap.cbk._ruh
    _setdefaultcursors: { opcode: 788, largeOperand: false },
    // 855 obf: bootstrap.cbk._rui
    _sethardcodedopcursors: { opcode: 319, largeOperand: false },
    // 855 obf: bootstrap.cbk._ruk
    _docheat: { opcode: 335, largeOperand: false },
    // 855 obf: bootstrap.cbk._rul
    _notify_accountcreated: { opcode: 326, largeOperand: false },
    // 855 obf: bootstrap.cbk._run
    _notify_accountcreatestarted: { opcode: 415, largeOperand: false },
    // 855 obf: bootstrap.cbk._ruo
    _setsubmenuminlength: { opcode: 839, largeOperand: false },
    // 855 obf: bootstrap.cbk._ruq
    _openurl_shim: { opcode: 1136, largeOperand: false },
    // 855 obf: bootstrap.cbk._rur
    _cam_moveto: { opcode: 751, largeOperand: false },
    // 855 obf: bootstrap.cbk._rus
    _cam_lookat: { opcode: 344, largeOperand: false },
    // 855 obf: bootstrap.cbk._ruu
    _cam_movealong: { opcode: 1034, largeOperand: false },
    // 855 obf: bootstrap.cbk._ruv
    _cam_reset: { opcode: 670, largeOperand: false },
    // 855 obf: bootstrap.cbk._rux
    _cam_forceangle: { opcode: 841, largeOperand: false },
    // 855 obf: bootstrap.cbk._ruz
    _cam_inc_x: { opcode: 1189, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvb
    _cam_dec_x: { opcode: 442, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvc
    _cam_inc_y: { opcode: 9, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvd
    _cam_dec_y: { opcode: 904, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvf
    _cam_setfollowheight: { opcode: 112, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvg
    _cam_followcoord: { opcode: 383, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvh
    _cam_smoothreset: { opcode: 937, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvj
    _cam_removeroof: { opcode: 978, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvl
    _cam2_setlookatmode: { opcode: 1013, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvm
    _cam2_setpositionmode: { opcode: 890, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvn
    _cam2_setlookatacceleration: { opcode: 206, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvp
    _cam2_setpositionacceleration: { opcode: 216, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvr
    _cam2_setlookatmaxspeed: { opcode: 633, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvt
    _cam2_setpositionmaxspeed: { opcode: 859, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvu
    _cam2_setdepthplanes: { opcode: 617, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvw
    _cam2_setfieldofview: { opcode: 814, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvx
    _cam2_setlookatpoint_point: { opcode: 981, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvy
    _cam2_setpositionpoint_point: { opcode: 448, largeOperand: false },
    // 855 obf: bootstrap.cbk._rvz
    _cam2_getpositionpoint_point: { opcode: 355, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwa
    _cam2_setlookatentity_player: { opcode: 951, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwb
    _cam2_setlookatentity_npc: { opcode: 151, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwc
    _cam2_setpositionentity_player: { opcode: 99, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwe
    _cam2_setpositionentity_npc: { opcode: 877, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwg
    _cam2_setfieldofviewscreen: { opcode: 180, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwi
    _cam2_setpositionspline_spline: { opcode: 1178, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwk
    _cam2_setlookatspline_spline: { opcode: 445, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwm
    _cam2_removeeffect: { opcode: 793, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwn
    _cam2_removealleffects: { opcode: 910, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwp
    _cam2_setlookatacceleration_axis: { opcode: 1046, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwr
    _cam2_setpositionacceleration_axis: { opcode: 149, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwt
    _cam2_setlookatmaxspeed_axis: { opcode: 701, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwv
    _cam2_setpositionmaxspeed_axis: { opcode: 991, largeOperand: false },
    // 855 obf: bootstrap.cbk._rww
    _cam2_setcollisionmode: { opcode: 450, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwx
    _cam2_setpositionpointcollision: { opcode: 892, largeOperand: false },
    // 855 obf: bootstrap.cbk._rwz
    _cam2_updateeffect_ztilt: { opcode: 675, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxb
    _cam2_settraildistance: { opcode: 499, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxd
    _cam2_setlinearmovementmode: { opcode: 945, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxe
    _cam2_setspringproperties: { opcode: 691, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxf
    _cam2_setlookatangularinterpolation: { opcode: 955, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxg
    _cam2_setpositionangularinterpolation: { opcode: 11, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxi
    _cam2_setlookatspringproperties: { opcode: 208, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxk
    _cam2_setpositionspringproperties: { opcode: 144, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxm
    _cam2_enable: { opcode: 756, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxn
    _cam2_setsnapdistances: { opcode: 176, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxp
    _cam2_resetsnapdistances: { opcode: 595, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxr
    _login_request: { opcode: 641, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxs
    _cam2_setlookatorientation_vector: { opcode: 822, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxt
    _cam2_setlookatorientation_xrotation: { opcode: 1161, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxv
    _cam2_setlookatorientation_yrotation: { opcode: 252, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxw
    _cam2_setlookatorientation_xmovement: { opcode: 402, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxy
    _cam2_setlookatorientation_zmovement: { opcode: 983, largeOperand: false },
    // 855 obf: bootstrap.cbk._rxz
    _cam2_setlookatorientation_maxdistanceclamping: { opcode: 365, largeOperand: false },
    // 855 obf: bootstrap.cbk._rya
    _login_continue: { opcode: 7, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryb
    _login_resetreply: { opcode: 974, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryc
    _resend_uid_passport_request: { opcode: 654, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryd
    _create_availablerequest: { opcode: 126, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryf
    _create_name_availablerequest: { opcode: 146, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryg
    _create_suggest_name_request: { opcode: 61, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryh
    _create_createrequest: { opcode: 181, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryi
    _create_connectrequest: { opcode: 37, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryk
    _create_step_reached: { opcode: 324, largeOperand: false },
    // 855 obf: bootstrap.cbk._rym
    _lobby_entergame: { opcode: 936, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryo
    _lobby_enterlobby: { opcode: 778, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryq
    _lobby_leavelobby: { opcode: 257, largeOperand: false },
    // 855 obf: bootstrap.cbk._rys
    _create_setunder13: { opcode: 307, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryu
    _login_cancel: { opcode: 272, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryw
    _login_request_social_network: { opcode: 606, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryx
    _lobby_enterlobby_social_network: { opcode: 898, largeOperand: false },
    // 855 obf: bootstrap.cbk._ryy
    _detail_brightness: { opcode: 186, largeOperand: false },
    // 855 obf: bootstrap.cbk._rza
    _detail_removeroofs_option: { opcode: 882, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzc
    _detail_grounddecor_on: { opcode: 278, largeOperand: false },
    // 855 obf: bootstrap.cbk._rze
    _detail_idleanims_many: { opcode: 82, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzg
    _detail_flickering_on: { opcode: 732, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzi
    _detail_spotshadows_on: { opcode: 183, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzj
    _detail_hardshadows: { opcode: 1203, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzl
    _detail_shadowquality: { opcode: 730, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzm
    _detail_lightdetail_high: { opcode: 970, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzn
    _detail_waterdetail_high: { opcode: 668, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzp
    _detail_fog_on: { opcode: 728, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzq
    _detail_antialiasing: { opcode: 1179, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzr
    _detail_antialiasing_quality: { opcode: 26, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzs
    _detail_stereo: { opcode: 332, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzt
    _detail_soundvol: { opcode: 787, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzv
    _detail_musicvol: { opcode: 391, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzw
    _detail_bgsoundvol: { opcode: 397, largeOperand: false },
    // 855 obf: bootstrap.cbk._rzy
    _detail_removeroofs_option_override: { opcode: 509, largeOperand: false },
    // 855 obf: bootstrap.cbk._saa
    _detail_particles: { opcode: 958, largeOperand: false },
    // 855 obf: bootstrap.cbk._sac
    _detail_antialiasing_default: { opcode: 1064, largeOperand: false },
    // 855 obf: bootstrap.cbk._sad
    _detail_buildarea: { opcode: 836, largeOperand: false },
    // 855 obf: bootstrap.cbk._saf
    _detail_bloom: { opcode: 313, largeOperand: false },
    // 855 obf: bootstrap.cbk._sah
    _detail_customcursors: { opcode: 263, largeOperand: false },
    // 855 obf: bootstrap.cbk._saj
    _detail_idleanims: { opcode: 673, largeOperand: false },
    // 855 obf: bootstrap.cbk._sal
    _detail_groundblending: { opcode: 321, largeOperand: false },
    // 855 obf: bootstrap.cbk._sam
    _detail_toolkit: { opcode: 913, largeOperand: false },
    // 855 obf: bootstrap.cbk._san
    _detail_toolkit_default: { opcode: 965, largeOperand: false },
    // 855 obf: bootstrap.cbk._sap
    _detail_cpuusage: { opcode: 844, largeOperand: false },
    // 855 obf: bootstrap.cbk._sar
    _detail_texturing: { opcode: 136, largeOperand: false },
    // 855 obf: bootstrap.cbk._sat
    _detail_maxscreensize: { opcode: 944, largeOperand: false },
    // 855 obf: bootstrap.cbk._sav
    _detail_speechvol: { opcode: 956, largeOperand: false },
    // 855 obf: bootstrap.cbk._sax
    _detail_loginvol: { opcode: 323, largeOperand: false },
    // 855 obf: bootstrap.cbk._saz
    _detail_loadingscreentype: { opcode: 256, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbb
    _detail_drawdistance: { opcode: 1128, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbc
    _detail_skydetail: { opcode: 785, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbe
    _detail_animdetail: { opcode: 218, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbf
    _detail_diskcachesize: { opcode: 1154, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbg
    _viewport_setfov: { opcode: 692, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbi
    _viewport_setzoom: { opcode: 420, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbk
    _viewport_clampfov: { opcode: 310, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbl
    _worldlist_sort: { opcode: 1063, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbn
    _worldlist_autoworld: { opcode: 1119, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbp
    _worldlist_pingworlds: { opcode: 569, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbr
    _if_debug_button1: { opcode: 473, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbs
    _if_debug_button2: { opcode: 684, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbt
    _if_debug_button3: { opcode: 103, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbu
    _if_debug_button4: { opcode: 574, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbv
    _if_debug_button5: { opcode: 342, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbx
    _if_debug_button6: { opcode: 237, largeOperand: false },
    // 855 obf: bootstrap.cbk._sbz
    _if_debug_button7: { opcode: 1168, largeOperand: false },
    // 855 obf: bootstrap.cbk._scb
    _if_debug_button8: { opcode: 373, largeOperand: false },
    // 855 obf: bootstrap.cbk._scd
    _if_debug_button9: { opcode: 345, largeOperand: false },
    // 855 obf: bootstrap.cbk._scf
    _if_debug_button10: { opcode: 611, largeOperand: false },
    // 855 obf: bootstrap.cbk._sch
    _if_debug_target: { opcode: 725, largeOperand: false },
    // 855 obf: bootstrap.cbk._scj
    _if_triggerop: { opcode: 507, largeOperand: false },
    // 855 obf: bootstrap.cbk._sck
    _cc_triggerop: { opcode: 835, largeOperand: false },
    // 855 obf: bootstrap.cbk._scm
    _force_interface_drag: { opcode: 161, largeOperand: false },
    // 855 obf: bootstrap.cbk._scn
    _cancel_interface_drag: { opcode: 666, largeOperand: false },
    // 855 obf: bootstrap.cbk._sco
    _targetmode_active: { opcode: 1045, largeOperand: false },
    // 855 obf: bootstrap.cbk._scq
    _targetmode_cancel: { opcode: 1183, largeOperand: false },
    // 855 obf: bootstrap.cbk._scr
    _autosetup_sethigh: { opcode: 460, largeOperand: false },
    // 855 obf: bootstrap.cbk._sct
    _autosetup_setmedium: { opcode: 927, largeOperand: false },
    // 855 obf: bootstrap.cbk._scv
    _autosetup_setlow: { opcode: 229, largeOperand: false },
    // 855 obf: bootstrap.cbk._scw
    _autosetup_setmin: { opcode: 922, largeOperand: false },
    // 855 obf: bootstrap.cbk._scx
    _autosetup_setcustom: { opcode: 500, largeOperand: false },
    // 855 obf: bootstrap.cbk._scz
    _autosetup_blackflaglast: { opcode: 780, largeOperand: false },
    // 855 obf: bootstrap.cbk._sda
    _video_advert_force_remove: { opcode: 315, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdb
    _video_advert_allow_skip: { opcode: 879, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdc
    _bug_report: { opcode: 145, largeOperand: false },
    // 855 obf: bootstrap.cbk._sde
    _array_sort: { opcode: 1011, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdg
    _cc_find: { opcode: 1009, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdh
    _if_find: { opcode: 1054, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdi
    _cc_getx: { opcode: 253, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdk
    _cc_gety: { opcode: 512, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdm
    _cc_getwidth: { opcode: 341, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdn
    _cc_getheight: { opcode: 18, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdp
    _cc_gethide: { opcode: 258, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdq
    _cc_getlayer: { opcode: 367, largeOperand: false },
    // 855 obf: bootstrap.cbk._sds
    _cc_getparentlayer: { opcode: 282, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdu
    _cc_getcolour: { opcode: 564, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdw
    _cc_getscrollx: { opcode: 466, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdx
    _cc_getscrolly: { opcode: 515, largeOperand: false },
    // 855 obf: bootstrap.cbk._sdz
    _cc_gettext: { opcode: 434, largeOperand: false },
    // 855 obf: bootstrap.cbk._sea
    _cc_getscrollwidth: { opcode: 45, largeOperand: false },
    // 855 obf: bootstrap.cbk._seb
    _cc_getscrollheight: { opcode: 1061, largeOperand: false },
    // 855 obf: bootstrap.cbk._sec
    _cc_getmodelzoom: { opcode: 1111, largeOperand: false },
    // 855 obf: bootstrap.cbk._sed
    _cc_getmodelangle_x: { opcode: 953, largeOperand: false },
    // 855 obf: bootstrap.cbk._sef
    _cc_getmodelangle_z: { opcode: 972, largeOperand: false },
    // 855 obf: bootstrap.cbk._seh
    _cc_getmodelangle_y: { opcode: 520, largeOperand: false },
    // 855 obf: bootstrap.cbk._sei
    _cc_gettrans: { opcode: 784, largeOperand: false },
    // 855 obf: bootstrap.cbk._sek
    _cc_getmodelxof: { opcode: 204, largeOperand: false },
    // 855 obf: bootstrap.cbk._sel
    _cc_getmodelyof: { opcode: 1076, largeOperand: false },
    // 855 obf: bootstrap.cbk._sem
    _cc_getgraphic: { opcode: 612, largeOperand: false },
    // 855 obf: bootstrap.cbk._sen
    _cc_param: { opcode: 120, largeOperand: false },
    // 855 obf: bootstrap.cbk._sep
    _cc_get2dangle: { opcode: 712, largeOperand: false },
    // 855 obf: bootstrap.cbk._ser
    _cc_getmodel: { opcode: 713, largeOperand: false },
    // 855 obf: bootstrap.cbk._seu
    _cc_getfontgraphic: { opcode: 164, largeOperand: false },
    // 855 obf: bootstrap.cbk._sew
    _cc_getgraphicdimensions: { opcode: 36, largeOperand: false },
    // 855 obf: bootstrap.cbk._sey
    _cc_getfontmetrics: { opcode: 1008, largeOperand: false },
    // 855 obf: bootstrap.cbk._sez
    _cc_getinvobject: { opcode: 312, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfa
    _cc_getinvcount: { opcode: 360, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfb
    _cc_getid: { opcode: 887, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfd
    _cc_gettargetmask: { opcode: 789, largeOperand: false },
    // 855 obf: bootstrap.cbk._sff
    _cc_getop: { opcode: 1100, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfh
    _cc_getopbase: { opcode: 588, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfj
    _cc_getcharindexatpos: { opcode: 864, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfl
    _cc_getcharposatindex: { opcode: 87, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfn
    _if_getx: { opcode: 93, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfp
    _if_gety: { opcode: 873, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfq
    _if_getwidth: { opcode: 1017, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfr
    _if_getheight: { opcode: 708, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfs
    _if_gethide: { opcode: 390, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfu
    _if_getlayer: { opcode: 131, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfw
    _if_getparentlayer: { opcode: 687, largeOperand: false },
    // 855 obf: bootstrap.cbk._sfy
    _if_getcolour: { opcode: 855, largeOperand: false },
    // 855 obf: bootstrap.cbk._sga
    _if_getscrollx: { opcode: 982, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgc
    _if_getscrolly: { opcode: 613, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgd
    _if_gettext: { opcode: 646, largeOperand: false },
    // 855 obf: bootstrap.cbk._sge
    _if_getscrollwidth: { opcode: 467, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgf
    _if_getscrollheight: { opcode: 379, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgh
    _if_getmodelzoom: { opcode: 90, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgj
    _if_getmodelangle_x: { opcode: 1029, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgk
    _if_getmodelangle_z: { opcode: 586, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgl
    _if_getmodelangle_y: { opcode: 931, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgn
    _if_gettrans: { opcode: 760, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgp
    _if_getmodelxof: { opcode: 105, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgr
    _if_getmodelyof: { opcode: 297, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgt
    _if_getgraphic: { opcode: 165, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgu
    _if_get2dangle: { opcode: 1108, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgv
    _if_getmodel: { opcode: 757, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgw
    _if_getfontgraphic: { opcode: 1170, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgx
    _if_getgraphicdimensions: { opcode: 403, largeOperand: false },
    // 855 obf: bootstrap.cbk._sgz
    _if_getfontmetrics: { opcode: 410, largeOperand: false },
    // 855 obf: bootstrap.cbk._sha
    _if_getinvobject: { opcode: 392, largeOperand: false },
    // 855 obf: bootstrap.cbk._shb
    _if_getinvcount: { opcode: 1197, largeOperand: false },
    // 855 obf: bootstrap.cbk._shd
    _if_hassub: { opcode: 532, largeOperand: false },
    // 855 obf: bootstrap.cbk._shf
    _if_getnextsubid: { opcode: 123, largeOperand: false },
    // 855 obf: bootstrap.cbk._shh
    _if_hassubmodal: { opcode: 1153, largeOperand: false },
    // 855 obf: bootstrap.cbk._shi
    _if_hassuboverlay: { opcode: 173, largeOperand: false },
    // 855 obf: bootstrap.cbk._shj
    _if_gettargetmask: { opcode: 113, largeOperand: false },
    // 855 obf: bootstrap.cbk._shk
    _if_getop: { opcode: 1093, largeOperand: false },
    // 855 obf: bootstrap.cbk._shm
    _if_getopbase: { opcode: 1035, largeOperand: false },
    // 855 obf: bootstrap.cbk._sho
    _if_getcharindexatpos: { opcode: 510, largeOperand: false },
    // 855 obf: bootstrap.cbk._shq
    _if_getcharposatindex: { opcode: 690, largeOperand: false },
    // 855 obf: bootstrap.cbk._shs
    _clientclock: { opcode: 1155, largeOperand: false },
    // 855 obf: bootstrap.cbk._sht
    _inv_getobj: { opcode: 505, largeOperand: false },
    // 855 obf: bootstrap.cbk._shu
    _inv_getnum: { opcode: 818, largeOperand: false },
    // 855 obf: bootstrap.cbk._shw
    _inv_total: { opcode: 815, largeOperand: false },
    // 855 obf: bootstrap.cbk._shx
    _inv_totalcat: { opcode: 428, largeOperand: false },
    // 855 obf: bootstrap.cbk._shz
    _inv_size: { opcode: 1074, largeOperand: false },
    // 855 obf: bootstrap.cbk._sia
    _inv_stockbase: { opcode: 984, largeOperand: false },
    // 855 obf: bootstrap.cbk._sib
    _stat: { opcode: 694, largeOperand: false },
    // 855 obf: bootstrap.cbk._sid
    _stat_base: { opcode: 699, largeOperand: false },
    // 855 obf: bootstrap.cbk._sif
    _stat_visible_xp: { opcode: 1039, largeOperand: false },
    // 855 obf: bootstrap.cbk._sih
    _stat_base_actual: { opcode: 1002, largeOperand: false },
    // 855 obf: bootstrap.cbk._sij
    _stat_visible_xp_actual: { opcode: 491, largeOperand: false },
    // 855 obf: bootstrap.cbk._sil
    _facing_fine: { opcode: 486, largeOperand: false },
    // 855 obf: bootstrap.cbk._sio
    _coord: { opcode: 902, largeOperand: false },
    // 855 obf: bootstrap.cbk._siq
    _coordx: { opcode: 475, largeOperand: false },
    // 855 obf: bootstrap.cbk._sir
    _coordy: { opcode: 1003, largeOperand: false },
    // 855 obf: bootstrap.cbk._sit
    _coordz: { opcode: 851, largeOperand: false },
    // 855 obf: bootstrap.cbk._siu
    _coord_fine: { opcode: 800, largeOperand: false },
    // 855 obf: bootstrap.cbk._siv
    _coordx_fine: { opcode: 812, largeOperand: false },
    // 855 obf: bootstrap.cbk._siw
    _coordy_fine: { opcode: 210, largeOperand: false },
    // 855 obf: bootstrap.cbk._six
    _coordz_fine: { opcode: 440, largeOperand: false },
    // 855 obf: bootstrap.cbk._siz
    _coordlevel_fine: { opcode: 389, largeOperand: false },
    // 855 obf: bootstrap.cbk._sja
    _movecoord_fine: { opcode: 866, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjb
    _coord_gridtofine: { opcode: 795, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjd
    _coord_finetogrid: { opcode: 1144, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjf
    _map_members: { opcode: 493, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjg
    _map_preload: { opcode: 0, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjh
    _map_loadedpercent: { opcode: 125, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjj
    _invother_getobj: { opcode: 287, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjl
    _invother_getnum: { opcode: 20, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjn
    _invother_total: { opcode: 495, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjp
    _staffmodlevel: { opcode: 865, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjr
    _reboottimer: { opcode: 738, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjs
    _map_world: { opcode: 934, largeOperand: false },
    // 855 obf: bootstrap.cbk._sju
    _runenergy_visible: { opcode: 301, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjv
    _runweight_visible: { opcode: 502, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjx
    _playermod: { opcode: 1196, largeOperand: false },
    // 855 obf: bootstrap.cbk._sjz
    _playermodlevel: { opcode: 60, largeOperand: false },
    // 855 obf: bootstrap.cbk._skb
    _playermember: { opcode: 498, largeOperand: false },
    // 855 obf: bootstrap.cbk._skc
    _comlevel_active: { opcode: 106, largeOperand: false },
    // 855 obf: bootstrap.cbk._skd
    _gender: { opcode: 285, largeOperand: false },
    // 855 obf: bootstrap.cbk._skf
    _map_quickchat: { opcode: 1123, largeOperand: false },
    // 855 obf: bootstrap.cbk._skg
    _inv_freespace: { opcode: 1058, largeOperand: false },
    // 855 obf: bootstrap.cbk._skh
    _inv_totalparam: { opcode: 537, largeOperand: false },
    // 855 obf: bootstrap.cbk._skj
    _inv_totalparam_stack: { opcode: 513, largeOperand: false },
    // 855 obf: bootstrap.cbk._skk
    _map_lang: { opcode: 464, largeOperand: false },
    // 855 obf: bootstrap.cbk._skl
    _movecoord: { opcode: 1129, largeOperand: false },
    // 855 obf: bootstrap.cbk._skm
    _affiliate: { opcode: 76, largeOperand: false },
    // 855 obf: bootstrap.cbk._sko
    _profile_cpu: { opcode: 57, largeOperand: false },
    // 855 obf: bootstrap.cbk._skq
    _playerdemo: { opcode: 189, largeOperand: false },
    // 855 obf: bootstrap.cbk._skr
    _applet_hasfocus: { opcode: 1090, largeOperand: false },
    // 855 obf: bootstrap.cbk._skt
    _frombilling: { opcode: 1027, largeOperand: false },
    // 855 obf: bootstrap.cbk._skv
    _get_mousex: { opcode: 616, largeOperand: false },
    // 855 obf: bootstrap.cbk._skx
    _get_mousey: { opcode: 707, largeOperand: false },
    // 855 obf: bootstrap.cbk._sky
    _get_active_minimenu_entry: { opcode: 33, largeOperand: false },
    // 855 obf: bootstrap.cbk._skz
    _get_second_minimenu_entry: { opcode: 480, largeOperand: false },
    // 855 obf: bootstrap.cbk._slb
    _get_minimenu_length: { opcode: 1056, largeOperand: false },
    // 855 obf: bootstrap.cbk._sld
    _npc_find_active_minimenu_entry: { opcode: 347, largeOperand: false },
    // 855 obf: bootstrap.cbk._slf
    _player_find_active_minimenu_entry: { opcode: 1004, largeOperand: false },
    // 855 obf: bootstrap.cbk._slh
    _get_currentcursor: { opcode: 1018, largeOperand: false },
    // 855 obf: bootstrap.cbk._sli
    _get_selfyangle: { opcode: 110, largeOperand: false },
    // 855 obf: bootstrap.cbk._slk
    _map_isowner: { opcode: 604, largeOperand: false },
    // 855 obf: bootstrap.cbk._sll
    _get_mousebuttons: { opcode: 750, largeOperand: false },
    // 855 obf: bootstrap.cbk._sln
    _self_player_uid: { opcode: 544, largeOperand: false },
    // 855 obf: bootstrap.cbk._slp
    _get_minimenu_target: { opcode: 56, largeOperand: false },
    // 855 obf: bootstrap.cbk._slr
    _enum_string: { opcode: 686, largeOperand: false },
    // 855 obf: bootstrap.cbk._slt
    _enum: { opcode: 807, largeOperand: false },
    // 855 obf: bootstrap.cbk._slu
    _enum_hasoutput: { opcode: 768, largeOperand: false },
    // 855 obf: bootstrap.cbk._slv
    _enum_hasoutput_string: { opcode: 878, largeOperand: false },
    // 855 obf: bootstrap.cbk._slx
    _enum_getoutputcount: { opcode: 494, largeOperand: false },
    // 855 obf: bootstrap.cbk._sly
    _enum_getreversecount: { opcode: 80, largeOperand: false },
    // 855 obf: bootstrap.cbk._sma
    _enum_getreversecount_string: { opcode: 1164, largeOperand: false },
    // 855 obf: bootstrap.cbk._smb
    _enum_getreverseindex: { opcode: 838, largeOperand: false },
    // 855 obf: bootstrap.cbk._smd
    _enum_getreverseindex_string: { opcode: 224, largeOperand: false },
    // 855 obf: bootstrap.cbk._sme
    _friend_count: { opcode: 177, largeOperand: false },
    // 855 obf: bootstrap.cbk._smf
    _friend_getname: { opcode: 1000, largeOperand: false },
    // 855 obf: bootstrap.cbk._smg
    _friend_getworld: { opcode: 971, largeOperand: false },
    // 855 obf: bootstrap.cbk._smi
    _friend_getrank: { opcode: 808, largeOperand: false },
    // 855 obf: bootstrap.cbk._smj
    _friend_getnotes: { opcode: 351, largeOperand: false },
    // 855 obf: bootstrap.cbk._sml
    _friend_getworldflags: { opcode: 597, largeOperand: false },
    // 855 obf: bootstrap.cbk._smn
    _friend_test: { opcode: 862, largeOperand: false },
    // 855 obf: bootstrap.cbk._smo
    _friend_getworldname: { opcode: 1174, largeOperand: false },
    // 855 obf: bootstrap.cbk._smp
    _clan_getchatdisplayname: { opcode: 584, largeOperand: false },
    // 855 obf: bootstrap.cbk._smr
    _clan_getchatcount: { opcode: 786, largeOperand: false },
    // 855 obf: bootstrap.cbk._smt
    _clan_getchatusername: { opcode: 518, largeOperand: false },
    // 855 obf: bootstrap.cbk._smv
    _clan_getchatuserworld: { opcode: 530, largeOperand: false },
    // 855 obf: bootstrap.cbk._smx
    _clan_getchatuserrank: { opcode: 25, largeOperand: false },
    // 855 obf: bootstrap.cbk._smy
    _clan_getchatminkick: { opcode: 773, largeOperand: false },
    // 855 obf: bootstrap.cbk._smz
    _clan_getchatrank: { opcode: 600, largeOperand: false },
    // 855 obf: bootstrap.cbk._snb
    _ignore_count: { opcode: 318, largeOperand: false },
    // 855 obf: bootstrap.cbk._snd
    _ignore_getname: { opcode: 720, largeOperand: false },
    // 855 obf: bootstrap.cbk._sne
    _ignore_getnotes: { opcode: 635, largeOperand: false },
    // 855 obf: bootstrap.cbk._sng
    _ignore_test: { opcode: 754, largeOperand: false },
    // 855 obf: bootstrap.cbk._sni
    _clan_isself: { opcode: 437, largeOperand: false },
    // 855 obf: bootstrap.cbk._snj
    _clan_getchatownername: { opcode: 34, largeOperand: false },
    // 855 obf: bootstrap.cbk._snk
    _clan_getchatuserworldname: { opcode: 233, largeOperand: false },
    // 855 obf: bootstrap.cbk._snm
    _friend_platform: { opcode: 242, largeOperand: false },
    // 855 obf: bootstrap.cbk._sno
    _friend_getslotfromname: { opcode: 241, largeOperand: false },
    // 855 obf: bootstrap.cbk._snq
    _ignore_getslotfromname: { opcode: 232, largeOperand: false },
    // 855 obf: bootstrap.cbk._snr
    _playercountry: { opcode: 1005, largeOperand: false },
    // 855 obf: bootstrap.cbk._snt
    _ignore_is_temp: { opcode: 1025, largeOperand: false },
    // 855 obf: bootstrap.cbk._snv
    _clan_getchatusername_unfiltered: { opcode: 1117, largeOperand: false },
    // 855 obf: bootstrap.cbk._snw
    _ignore_getname_unfiltered: { opcode: 676, largeOperand: false },
    // 855 obf: bootstrap.cbk._sny
    _friend_is_referrer: { opcode: 752, largeOperand: false },
    // 855 obf: bootstrap.cbk._soa
    _friend_is_referred: { opcode: 375, largeOperand: false },
    // 855 obf: bootstrap.cbk._soc
    _activeclansettings_find_listened: { opcode: 291, largeOperand: false },
    // 855 obf: bootstrap.cbk._soe
    _activeclansettings_find_affined: { opcode: 279, largeOperand: false },
    // 855 obf: bootstrap.cbk._sog
    _activeclansettings_getclanname: { opcode: 98, largeOperand: false },
    // 855 obf: bootstrap.cbk._soh
    _activeclansettings_getallowunaffined: { opcode: 868, largeOperand: false },
    // 855 obf: bootstrap.cbk._soi
    _activeclansettings_getranktalk: { opcode: 396, largeOperand: false },
    // 855 obf: bootstrap.cbk._soj
    _activeclansettings_getrankkick: { opcode: 122, largeOperand: false },
    // 855 obf: bootstrap.cbk._sok
    _activeclansettings_getranklootshare: { opcode: 1187, largeOperand: false },
    // 855 obf: bootstrap.cbk._som
    _activeclansettings_getcoinshare: { opcode: 67, largeOperand: false },
    // 855 obf: bootstrap.cbk._soo
    _activeclansettings_getaffinedcount: { opcode: 551, largeOperand: false },
    // 855 obf: bootstrap.cbk._soq
    _activeclansettings_getaffineddisplayname: { opcode: 976, largeOperand: false },
    // 855 obf: bootstrap.cbk._sos
    _activeclansettings_getaffinedrank: { opcode: 430, largeOperand: false },
    // 855 obf: bootstrap.cbk._sou
    _activeclansettings_getaffinedmuted: { opcode: 849, largeOperand: false },
    // 855 obf: bootstrap.cbk._sow
    _activeclansettings_getbannedcount: { opcode: 765, largeOperand: false },
    // 855 obf: bootstrap.cbk._sox
    _activeclansettings_getbanneddisplayname: { opcode: 117, largeOperand: false },
    // 855 obf: bootstrap.cbk._soy
    _activeclansettings_getaffinedextrainfo: { opcode: 8, largeOperand: false },
    // 855 obf: bootstrap.cbk._soz
    _activeclansettings_getcurrentowner_slot: { opcode: 644, largeOperand: false },
    // 855 obf: bootstrap.cbk._spb
    _activeclansettings_getreplacementowner_slot: { opcode: 959, largeOperand: false },
    // 855 obf: bootstrap.cbk._spd
    _activeclansettings_getaffinedslot: { opcode: 667, largeOperand: false },
    // 855 obf: bootstrap.cbk._spe
    _activeclansettings_getsortedaffinedslot: { opcode: 298, largeOperand: false },
    // 855 obf: bootstrap.cbk._spf
    _activeclansettings_getaffinedjoinruneday: { opcode: 1072, largeOperand: false },
    // 855 obf: bootstrap.cbk._spg
    _activeclanchannel_find_listened: { opcode: 1047, largeOperand: false },
    // 855 obf: bootstrap.cbk._spi
    _activeclanchannel_find_affined: { opcode: 1131, largeOperand: false },
    // 855 obf: bootstrap.cbk._spk
    _activeclanchannel_getclanname: { opcode: 566, largeOperand: false },
    // 855 obf: bootstrap.cbk._spl
    _activeclanchannel_getrankkick: { opcode: 1075, largeOperand: false },
    // 855 obf: bootstrap.cbk._spm
    _activeclanchannel_getranktalk: { opcode: 1101, largeOperand: false },
    // 855 obf: bootstrap.cbk._spn
    _activeclanchannel_getusercount: { opcode: 763, largeOperand: false },
    // 855 obf: bootstrap.cbk._spo
    _activeclanchannel_getuserdisplayname: { opcode: 1156, largeOperand: false },
    // 855 obf: bootstrap.cbk._spp
    _activeclanchannel_getuserrank: { opcode: 261, largeOperand: false },
    // 855 obf: bootstrap.cbk._spq
    _activeclanchannel_getuserworld: { opcode: 921, largeOperand: false },
    // 855 obf: bootstrap.cbk._spt
    _activeclanchannel_getuserslot: { opcode: 1163, largeOperand: false },
    // 855 obf: bootstrap.cbk._spv
    _activeclanchannel_getsorteduserslot: { opcode: 657, largeOperand: false },
    // 855 obf: bootstrap.cbk._spx
    _clanprofile_find: { opcode: 302, largeOperand: false },
    // 855 obf: bootstrap.cbk._spy
    _stockmarket_getoffertype: { opcode: 1160, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqa
    _stockmarket_getofferitem: { opcode: 847, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqb
    _stockmarket_getofferprice: { opcode: 671, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqc
    _stockmarket_getoffercount: { opcode: 649, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqd
    _stockmarket_getoffercompletedcount: { opcode: 27, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqf
    _stockmarket_getoffercompletedgold: { opcode: 69, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqg
    _stockmarket_isofferempty: { opcode: 907, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqi
    _stockmarket_isofferstable: { opcode: 791, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqj
    _stockmarket_isofferfinished: { opcode: 1159, largeOperand: false },
    // 855 obf: bootstrap.cbk._sql
    _stockmarket_isofferadding: { opcode: 506, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqn
    _add: { opcode: 946, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqp
    _sub: { opcode: 436, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqq
    _multiply: { opcode: 226, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqs
    _divide: { opcode: 203, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqt
    _random: { opcode: 411, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqv
    _randominc: { opcode: 723, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqw
    _interpolate: { opcode: 947, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqy
    _addpercent: { opcode: 781, largeOperand: false },
    // 855 obf: bootstrap.cbk._sqz
    _setbit: { opcode: 372, largeOperand: false },
    // 855 obf: bootstrap.cbk._sra
    _clearbit: { opcode: 1150, largeOperand: false },
    // 855 obf: bootstrap.cbk._sre
    _testbit: { opcode: 118, largeOperand: false },
    // 855 obf: bootstrap.cbk._srf
    _modulo: { opcode: 1122, largeOperand: false },
    // 855 obf: bootstrap.cbk._srh
    _pow: { opcode: 771, largeOperand: false },
    // 855 obf: bootstrap.cbk._srj
    _invpow: { opcode: 884, largeOperand: false },
    // 855 obf: bootstrap.cbk._srk
    _and: { opcode: 1010, largeOperand: false },
    // 855 obf: bootstrap.cbk._srm
    _or: { opcode: 748, largeOperand: false },
    // 855 obf: bootstrap.cbk._srn
    _min: { opcode: 861, largeOperand: false },
    // 855 obf: bootstrap.cbk._sro
    _max: { opcode: 369, largeOperand: false },
    // 855 obf: bootstrap.cbk._srq
    _scale: { opcode: 228, largeOperand: false },
    // 855 obf: bootstrap.cbk._srs
    _random_sound_pitch: { opcode: 703, largeOperand: false },
    // 855 obf: bootstrap.cbk._sru
    _hsvtorgb: { opcode: 362, largeOperand: false },
    // 855 obf: bootstrap.cbk._srw
    _not: { opcode: 601, largeOperand: false },
    // 855 obf: bootstrap.cbk._sry
    _append_num: { opcode: 212, largeOperand: false },
    // 855 obf: bootstrap.cbk._srz
    _append: { opcode: 527, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssb
    _append_signnum: { opcode: 446, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssd
    _get_col_tag: { opcode: 830, largeOperand: false },
    // 855 obf: bootstrap.cbk._sse
    _lowercase: { opcode: 247, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssf
    _fromdate: { opcode: 614, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssh
    _text_gender: { opcode: 474, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssi
    _tostring: { opcode: 648, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssj
    _compare: { opcode: 669, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssk
    _paraheight: { opcode: 832, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssm
    _parawidth: { opcode: 718, largeOperand: false },
    // 855 obf: bootstrap.cbk._sso
    _paraline: { opcode: 888, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssp
    _text_switch: { opcode: 1087, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssq
    _escape: { opcode: 381, largeOperand: false },
    // 855 obf: bootstrap.cbk._sss
    _append_char: { opcode: 214, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssu
    _char_isprintable: { opcode: 1134, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssv
    _char_isalphanumeric: { opcode: 39, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssx
    _char_isalpha: { opcode: 721, largeOperand: false },
    // 855 obf: bootstrap.cbk._ssy
    _char_isnumeric: { opcode: 6, largeOperand: false },
    // 855 obf: bootstrap.cbk._sta
    _string_length: { opcode: 290, largeOperand: false },
    // 855 obf: bootstrap.cbk._stb
    _substring: { opcode: 55, largeOperand: false },
    // 855 obf: bootstrap.cbk._stc
    _removetags: { opcode: 519, largeOperand: false },
    // 855 obf: bootstrap.cbk._ste
    _string_indexof_char: { opcode: 1036, largeOperand: false },
    // 855 obf: bootstrap.cbk._stf
    _string_indexof_string: { opcode: 1205, largeOperand: false },
    // 855 obf: bootstrap.cbk._sth
    _char_tolowercase: { opcode: 200, largeOperand: false },
    // 855 obf: bootstrap.cbk._sti
    _char_touppercase: { opcode: 639, largeOperand: false },
    // 855 obf: bootstrap.cbk._stj
    _tostring_localised: { opcode: 986, largeOperand: false },
    // 855 obf: bootstrap.cbk._stk
    _stringwidth: { opcode: 239, largeOperand: false },
    // 855 obf: bootstrap.cbk._stl
    _string_distance: { opcode: 651, largeOperand: false },
    // 855 obf: bootstrap.cbk._stn
    _format_datetime_from_minutes: { opcode: 1165, largeOperand: false },
    // 855 obf: bootstrap.cbk._sto
    _clanforumqfc_tostring: { opcode: 1091, largeOperand: false },
    // 855 obf: bootstrap.cbk._stp
    _oc_name: { opcode: 271, largeOperand: false },
    // 855 obf: bootstrap.cbk._sts
    _oc_op: { opcode: 623, largeOperand: false },
    // 855 obf: bootstrap.cbk._stt
    _oc_iop: { opcode: 1084, largeOperand: false },
    // 855 obf: bootstrap.cbk._stv
    _oc_cost: { opcode: 1022, largeOperand: false },
    // 855 obf: bootstrap.cbk._stw
    _oc_stackable: { opcode: 570, largeOperand: false },
    // 855 obf: bootstrap.cbk._stx
    _oc_category: { opcode: 417, largeOperand: false },
    // 855 obf: bootstrap.cbk._sty
    _oc_hasvarobj: { opcode: 462, largeOperand: false },
    // 855 obf: bootstrap.cbk._sua
    _oc_cert: { opcode: 1217, largeOperand: false },
    // 855 obf: bootstrap.cbk._suc
    _oc_uncert: { opcode: 870, largeOperand: false },
    // 855 obf: bootstrap.cbk._sud
    _oc_shard: { opcode: 759, largeOperand: false },
    // 855 obf: bootstrap.cbk._suf
    _oc_unshard: { opcode: 13, largeOperand: false },
    // 855 obf: bootstrap.cbk._suh
    _oc_shardcount: { opcode: 275, largeOperand: false },
    // 855 obf: bootstrap.cbk._suj
    _oc_wearpos: { opcode: 124, largeOperand: false },
    // 855 obf: bootstrap.cbk._suk
    _oc_wearpos2: { opcode: 1073, largeOperand: false },
    // 855 obf: bootstrap.cbk._sun
    _oc_wearpos3: { opcode: 185, largeOperand: false },
    // 855 obf: bootstrap.cbk._suo
    _oc_members: { opcode: 522, largeOperand: false },
    // 855 obf: bootstrap.cbk._sup
    _oc_param: { opcode: 213, largeOperand: false },
    // 855 obf: bootstrap.cbk._sur
    _oc_icursor: { opcode: 119, largeOperand: false },
    // 855 obf: bootstrap.cbk._sut
    _oc_multistacksize: { opcode: 516, largeOperand: false },
    // 855 obf: bootstrap.cbk._suv
    _oc_find: { opcode: 222, largeOperand: false },
    // 855 obf: bootstrap.cbk._sux
    _oc_findnext: { opcode: 32, largeOperand: false },
    // 855 obf: bootstrap.cbk._suy
    _oc_minimenu_colour_overridden: { opcode: 334, largeOperand: false },
    // 855 obf: bootstrap.cbk._sva
    _oc_minimenu_colour: { opcode: 1124, largeOperand: false },
    // 855 obf: bootstrap.cbk._svb
    _nc_param: { opcode: 554, largeOperand: false },
    // 855 obf: bootstrap.cbk._svd
    _lc_param: { opcode: 858, largeOperand: false },
    // 855 obf: bootstrap.cbk._sve
    _struct_param: { opcode: 621, largeOperand: false },
    // 855 obf: bootstrap.cbk._svf
    _seq_param: { opcode: 709, largeOperand: false },
    // 855 obf: bootstrap.cbk._svh
    _seqlength: { opcode: 744, largeOperand: false },
    // 855 obf: bootstrap.cbk._svj
    _bas_getanim_ready: { opcode: 1024, largeOperand: false },
    // 855 obf: bootstrap.cbk._svk
    _chat_getfilter_public: { opcode: 553, largeOperand: false },
    // 855 obf: bootstrap.cbk._svl
    _chat_gethistory_bytypeandline: { opcode: 598, largeOperand: false },
    // 855 obf: bootstrap.cbk._svn
    _chat_gethistory_byuid: { opcode: 127, largeOperand: false },
    // 855 obf: bootstrap.cbk._svp
    _chat_getfilter_private: { opcode: 1206, largeOperand: false },
    // 855 obf: bootstrap.cbk._svr
    _chat_playername: { opcode: 465, largeOperand: false },
    // 855 obf: bootstrap.cbk._svt
    _chat_getfilter_trade: { opcode: 659, largeOperand: false },
    // 855 obf: bootstrap.cbk._svv
    _chat_gethistorylength: { opcode: 407, largeOperand: false },
    // 855 obf: bootstrap.cbk._svw
    _chat_getnextuid: { opcode: 995, largeOperand: false },
    // 855 obf: bootstrap.cbk._svx
    _chat_getprevuid: { opcode: 952, largeOperand: false },
    // 855 obf: bootstrap.cbk._svy
    _chat_playername_unfiltered: { opcode: 141, largeOperand: false },
    // 855 obf: bootstrap.cbk._swa
    _chatcat_getdesc: { opcode: 928, largeOperand: false },
    // 855 obf: bootstrap.cbk._swc
    _chatcat_getsubcatcount: { opcode: 837, largeOperand: false },
    // 855 obf: bootstrap.cbk._swe
    _chatcat_getsubcat: { opcode: 549, largeOperand: false },
    // 855 obf: bootstrap.cbk._swf
    _chatcat_getphrasecount: { opcode: 94, largeOperand: false },
    // 855 obf: bootstrap.cbk._swh
    _chatcat_getphrase: { opcode: 4, largeOperand: false },
    // 855 obf: bootstrap.cbk._swj
    _chatphrase_gettext: { opcode: 456, largeOperand: false },
    // 855 obf: bootstrap.cbk._swl
    _chatphrase_getautoresponsecount: { opcode: 1080, largeOperand: false },
    // 855 obf: bootstrap.cbk._swm
    _chatphrase_getautoresponse: { opcode: 734, largeOperand: false },
    // 855 obf: bootstrap.cbk._swo
    _chatcat_getsubcatshortcut: { opcode: 457, largeOperand: false },
    // 855 obf: bootstrap.cbk._swp
    _chatcat_getphraseshortcut: { opcode: 826, largeOperand: false },
    // 855 obf: bootstrap.cbk._swr
    _chatcat_findsubcatbyshortcut: { opcode: 320, largeOperand: false },
    // 855 obf: bootstrap.cbk._sws
    _chatcat_findphrasebyshortcut: { opcode: 399, largeOperand: false },
    // 855 obf: bootstrap.cbk._swt
    _chatphrase_getdynamiccommandcount: { opcode: 626, largeOperand: false },
    // 855 obf: bootstrap.cbk._swu
    _chatphrase_getdynamiccommand: { opcode: 799, largeOperand: false },
    // 855 obf: bootstrap.cbk._sww
    _chatphrase_getdynamiccommandparam_enum: { opcode: 71, largeOperand: false },
    // 855 obf: bootstrap.cbk._swy
    _chatphrase_find: { opcode: 3, largeOperand: false },
    // 855 obf: bootstrap.cbk._swz
    _chatphrase_findnext: { opcode: 682, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxa
    _keyheld_alt: { opcode: 656, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxc
    _keyheld_ctrl: { opcode: 1194, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxd
    _keyheld_shift: { opcode: 562, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxe
    _worldmap_3dview_active: { opcode: 638, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxg
    _worldmap_3dview_getcoordfine: { opcode: 433, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxi
    _worldmap_3dview_getloddistance: { opcode: 1026, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxj
    _worldmap_getcategorypriority: { opcode: 1158, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxl
    _worldmap_3dview_gettextfont: { opcode: 77, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxm
    _worldmap_3dview_getscreenposition: { opcode: 1105, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxo
    _worldmap_getdisabletextsize: { opcode: 83, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxq
    _worldmap_getdisabletype: { opcode: 1142, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxr
    _worldmap_getzoom: { opcode: 704, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxs
    _worldmap_getmap: { opcode: 1042, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxt
    _worldmap_getmapname: { opcode: 806, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxv
    _worldmap_getsize: { opcode: 988, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxw
    _worldmap_getdisplayposition: { opcode: 605, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxx
    _worldmap_getconfigorigin: { opcode: 755, largeOperand: false },
    // 855 obf: bootstrap.cbk._sxz
    _worldmap_getconfigsize: { opcode: 591, largeOperand: false },
    // 855 obf: bootstrap.cbk._sya
    _worldmap_getconfigbounds: { opcode: 860, largeOperand: false },
    // 855 obf: bootstrap.cbk._syc
    _worldmap_listelement_start: { opcode: 550, largeOperand: false },
    // 855 obf: bootstrap.cbk._syd
    _worldmap_listelement_next: { opcode: 563, largeOperand: false },
    // 855 obf: bootstrap.cbk._syf
    _worldmap_coordinmap: { opcode: 889, largeOperand: false },
    // 855 obf: bootstrap.cbk._syg
    _worldmap_getconfigzoom: { opcode: 1068, largeOperand: false },
    // 855 obf: bootstrap.cbk._syi
    _worldmap_isloaded: { opcode: 325, largeOperand: false },
    // 855 obf: bootstrap.cbk._syk
    _worldmap_getsourceposition: { opcode: 1053, largeOperand: false },
    // 855 obf: bootstrap.cbk._syl
    _worldmap_getdisplaycoord: { opcode: 556, largeOperand: false },
    // 855 obf: bootstrap.cbk._syn
    _worldmap_getsourcecoord: { opcode: 421, largeOperand: false },
    // 855 obf: bootstrap.cbk._syp
    _worldmap_getdisableelements: { opcode: 1132, largeOperand: false },
    // 855 obf: bootstrap.cbk._syr
    _worldmap_getdisableelementcategory: { opcode: 825, largeOperand: false },
    // 855 obf: bootstrap.cbk._sys
    _worldmap_getdisableelement: { opcode: 1083, largeOperand: false },
    // 855 obf: bootstrap.cbk._syu
    _worldmap_getcurrentmap: { opcode: 1121, largeOperand: false },
    // 855 obf: bootstrap.cbk._syw
    _worldmap_findnearestelement: { opcode: 741, largeOperand: false },
    // 855 obf: bootstrap.cbk._syx
    _fullscreen_enter: { opcode: 429, largeOperand: false },
    // 855 obf: bootstrap.cbk._syy
    _fullscreen_modecount: { opcode: 794, largeOperand: false },
    // 855 obf: bootstrap.cbk._syz
    _fullscreen_getmode: { opcode: 243, largeOperand: false },
    // 855 obf: bootstrap.cbk._sza
    _fullscreen_lastmode: { opcode: 1085, largeOperand: false },
    // 855 obf: bootstrap.cbk._szc
    _getwindowmode: { opcode: 231, largeOperand: false },
    // 855 obf: bootstrap.cbk._szd
    _getdefaultwindowmode: { opcode: 685, largeOperand: false },
    // 855 obf: bootstrap.cbk._szf
    _spline_length: { opcode: 930, largeOperand: false },
    // 855 obf: bootstrap.cbk._szh
    _lastlogin: { opcode: 896, largeOperand: false },
    // 855 obf: bootstrap.cbk._szi
    _minimenuopen: { opcode: 78, largeOperand: false },
    // 855 obf: bootstrap.cbk._szj
    _getclipboard: { opcode: 197, largeOperand: false },
    // 855 obf: bootstrap.cbk._szk
    _has_html5: { opcode: 129, largeOperand: false },
    // 855 obf: bootstrap.cbk._szl
    _has_nxt: { opcode: 643, largeOperand: false },
    // 855 obf: bootstrap.cbk._szn
    _clienttype: { opcode: 501, largeOperand: false },
    // 855 obf: bootstrap.cbk._szo
    _is_gamescreen_state: { opcode: 14, largeOperand: false },
    // 855 obf: bootstrap.cbk._szq
    _cam_getangle_xa: { opcode: 1012, largeOperand: false },
    // 855 obf: bootstrap.cbk._szr
    _cam_getangle_ya: { opcode: 688, largeOperand: false },
    // 855 obf: bootstrap.cbk._szs
    _cam_getfollowheight: { opcode: 1041, largeOperand: false },
    // 855 obf: bootstrap.cbk._szu
    _cam2_getcontrolmode: { opcode: 664, largeOperand: false },
    // 855 obf: bootstrap.cbk._szw
    _cam2_getlookatmode: { opcode: 1190, largeOperand: false },
    // 855 obf: bootstrap.cbk._szx
    _cam2_getpositionmode: { opcode: 377, largeOperand: false },
    // 855 obf: bootstrap.cbk._szz
    _cam2_getpositionentity_angleoffsets: { opcode: 205, largeOperand: false },
    // 855 obf: bootstrap.cbk._tac
    _cam2_addeffect_shake: { opcode: 317, largeOperand: false },
    // 855 obf: bootstrap.cbk._tad
    _cam2_getpositionentity_lookatangleoffsets: { opcode: 97, largeOperand: false },
    // 855 obf: bootstrap.cbk._taf
    _cam2_getpositionentity_lookatangle: { opcode: 1138, largeOperand: false },
    // 855 obf: bootstrap.cbk._tah
    _cam2_getpositionentity_lookatdistance: { opcode: 618, largeOperand: false },
    // 855 obf: bootstrap.cbk._taj
    _cam2_addeffect_ztilt: { opcode: 267, largeOperand: false },
    // 855 obf: bootstrap.cbk._tak
    _cam2_isenabled: { opcode: 565, largeOperand: false },
    // 855 obf: bootstrap.cbk._tam
    _cam2_legacycam_ready: { opcode: 679, largeOperand: false },
    // 855 obf: bootstrap.cbk._tao
    _cam_modeisfollowplayer: { opcode: 169, largeOperand: false },
    // 855 obf: bootstrap.cbk._tap
    _login_reply: { opcode: 994, largeOperand: false },
    // 855 obf: bootstrap.cbk._tar
    _login_hoptime: { opcode: 81, largeOperand: false },
    // 855 obf: bootstrap.cbk._tat
    _login_ban_duration: { opcode: 471, largeOperand: false },
    // 855 obf: bootstrap.cbk._tav
    _create_reply: { opcode: 817, largeOperand: false },
    // 855 obf: bootstrap.cbk._tax
    _create_email_validate_reply: { opcode: 280, largeOperand: false },
    // 855 obf: bootstrap.cbk._tay
    _create_name_validate_reply: { opcode: 395, largeOperand: false },
    // 855 obf: bootstrap.cbk._taz
    _create_suggest_name_reply: { opcode: 923, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbb
    _create_connect_reply: { opcode: 96, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbd
    _login_disallowresult: { opcode: 130, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbf
    _lobby_entergamereply: { opcode: 726, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbh
    _lobby_enterlobbyreply: { opcode: 59, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbj
    _userflowflags: { opcode: 1213, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbl
    _automatedtestflags: { opcode: 636, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbm
    _create_under13: { opcode: 1166, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbo
    _login_last_transfer_reply: { opcode: 697, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbp
    _login_inprogress: { opcode: 526, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbq
    _login_queue_position: { opcode: 133, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbr
    _login_disallowtrigger: { opcode: 139, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbt
    _create_get_email: { opcode: 461, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbv
    _login_accountappeal: { opcode: 824, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbx
    _detailget_brightness: { opcode: 154, largeOperand: false },
    // 855 obf: bootstrap.cbk._tby
    _detailget_removeroofs_option: { opcode: 1069, largeOperand: false },
    // 855 obf: bootstrap.cbk._tbz
    _detailget_grounddecor_on: { opcode: 558, largeOperand: false },
    // 855 obf: bootstrap.cbk._tca
    _detailget_idleanims_many: { opcode: 281, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcb
    _detailget_flickering_on: { opcode: 901, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcc
    _detailget_spotshadows_on: { opcode: 852, largeOperand: false },
    // 855 obf: bootstrap.cbk._tce
    _detailget_hardshadows: { opcode: 850, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcg
    _detailget_shadowquality: { opcode: 678, largeOperand: false },
    // 855 obf: bootstrap.cbk._tch
    _detailget_lightdetail_high: { opcode: 567, largeOperand: false },
    // 855 obf: bootstrap.cbk._tci
    _detailget_waterdetail_high: { opcode: 867, largeOperand: false },
    // 855 obf: bootstrap.cbk._tck
    _detailget_fog_on: { opcode: 539, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcl
    _detailget_antialiasing: { opcode: 162, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcm
    _detailget_antialiasing_quality: { opcode: 1098, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcn
    _detailget_stereo: { opcode: 925, largeOperand: false },
    // 855 obf: bootstrap.cbk._tco
    _detailget_soundvol: { opcode: 244, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcq
    _detailget_musicvol: { opcode: 912, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcr
    _detailget_bgsoundvol: { opcode: 543, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcs
    _detailget_particles: { opcode: 496, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcu
    _detailget_antialiasing_default: { opcode: 283, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcw
    _detailget_buildarea: { opcode: 333, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcx
    _detailget_bloom: { opcode: 299, largeOperand: false },
    // 855 obf: bootstrap.cbk._tcy
    _detailget_customcursors: { opcode: 1149, largeOperand: false },
    // 855 obf: bootstrap.cbk._tda
    _detailget_idleanims: { opcode: 54, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdb
    _detailget_groundblending: { opcode: 962, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdc
    _detailget_toolkit: { opcode: 308, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdd
    _detailget_toolkit_default: { opcode: 876, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdf
    _detailget_cpuusage: { opcode: 881, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdh
    _detailget_texturing: { opcode: 327, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdj
    _detailget_performance_metric: { opcode: 993, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdk
    _detailget_maxscreensize: { opcode: 1195, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdl
    _detailget_speechvol: { opcode: 857, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdn
    _detailget_loginvol: { opcode: 167, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdo
    _detailget_safemode: { opcode: 772, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdp
    _detailget_loadingscreentype: { opcode: 31, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdq
    _detailget_orthographic: { opcode: 607, largeOperand: false },
    // 855 obf: bootstrap.cbk._tds
    _detailget_canchoosesafemode: { opcode: 497, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdt
    _detailget_chosesafemode: { opcode: 211, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdu
    _detailget_skydetail: { opcode: 132, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdw
    _detailget_drawdistance: { opcode: 920, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdx
    _detailget_maxdiskcachesize: { opcode: 296, largeOperand: false },
    // 855 obf: bootstrap.cbk._tdy
    _detailget_mindiskcachesize: { opcode: 683, largeOperand: false },
    // 855 obf: bootstrap.cbk._tea
    _detailget_recommendeddiskcachesize: { opcode: 384, largeOperand: false },
    // 855 obf: bootstrap.cbk._tec
    _detailget_diskcachesize: { opcode: 1115, largeOperand: false },
    // 855 obf: bootstrap.cbk._tee
    _detailget_animdetail: { opcode: 1210, largeOperand: false },
    // 855 obf: bootstrap.cbk._tef
    _viewport_geteffectivesize: { opcode: 779, largeOperand: false },
    // 855 obf: bootstrap.cbk._teg
    _viewport_getzoom: { opcode: 1202, largeOperand: false },
    // 855 obf: bootstrap.cbk._teh
    _viewport_getfov: { opcode: 996, largeOperand: false },
    // 855 obf: bootstrap.cbk._tej
    _date_minutes: { opcode: 1169, largeOperand: false },
    // 855 obf: bootstrap.cbk._tek
    _date_runeday: { opcode: 266, largeOperand: false },
    // 855 obf: bootstrap.cbk._tem
    _date_runeday_fromdate: { opcode: 719, largeOperand: false },
    // 855 obf: bootstrap.cbk._ten
    _date_year: { opcode: 1082, largeOperand: false },
    // 855 obf: bootstrap.cbk._teo
    _date_isleapyear: { opcode: 552, largeOperand: false },
    // 855 obf: bootstrap.cbk._teq
    _date_runeday_todate: { opcode: 1204, largeOperand: false },
    // 855 obf: bootstrap.cbk._tes
    _date_minutes_fromruneday: { opcode: 1180, largeOperand: false },
    // 855 obf: bootstrap.cbk._teu
    _worldlist_fetch: { opcode: 702, largeOperand: false },
    // 855 obf: bootstrap.cbk._tev
    _worldlist_start: { opcode: 560, largeOperand: false },
    // 855 obf: bootstrap.cbk._tex
    _worldlist_next: { opcode: 1167, largeOperand: false },
    // 855 obf: bootstrap.cbk._tey
    _worldlist_switch: { opcode: 840, largeOperand: false },
    // 855 obf: bootstrap.cbk._tez
    _worldlist_specific: { opcode: 777, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfa
    _worldlist_specific_thisworld: { opcode: 1, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfc
    _if_gettop: { opcode: 201, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfe
    _if_debug_getopenifcount: { opcode: 472, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfg
    _if_debug_getopenifid: { opcode: 248, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfi
    _if_debug_getname: { opcode: 447, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfk
    _if_debug_getcomcount: { opcode: 1172, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfm
    _if_debug_getcomname: { opcode: 706, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfo
    _if_debug_getservertriggers: { opcode: 1032, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfp
    _opcount: { opcode: 361, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfq
    _mec_text: { opcode: 631, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfs
    _mec_sprite: { opcode: 443, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfu
    _mec_textsize: { opcode: 997, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfw
    _mec_category: { opcode: 109, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfy
    _mec_param: { opcode: 385, largeOperand: false },
    // 855 obf: bootstrap.cbk._tfz
    _userdetail_quickchat: { opcode: 1066, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgb
    _userdetail_lobby_membership: { opcode: 42, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgd
    _userdetail_lobby_recoveryday: { opcode: 470, largeOperand: false },
    // 855 obf: bootstrap.cbk._tge
    _userdetail_lobby_unreadmessages: { opcode: 577, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgg
    _userdetail_lobby_lastloginday: { opcode: 1181, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgh
    _userdetail_lobby_lastloginaddress: { opcode: 1219, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgi
    _userdetail_lobby_emailstatus: { opcode: 653, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgk
    _userdetail_lobby_ccexpiry: { opcode: 619, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgm
    _userdetail_lobby_graceexpiry: { opcode: 1137, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgn
    _userdetail_lobby_dobrequested: { opcode: 70, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgp
    _userdetail_dob: { opcode: 546, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgq
    _userdetail_lobby_membersstats: { opcode: 1060, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgr
    _userdetail_lobby_playage: { opcode: 576, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgs
    _userdetail_lobby_jcoins_balance: { opcode: 872, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgu
    _userdetail_lobby_loyalty_balance: { opcode: 1048, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgw
    _autosetup_dosetup: { opcode: 1186, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgx
    _autosetup_getlevel: { opcode: 1114, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgy
    _video_advert_play: { opcode: 834, largeOperand: false },
    // 855 obf: bootstrap.cbk._tgz
    _video_advert_has_finished: { opcode: 166, largeOperand: false },
    // 855 obf: bootstrap.cbk._thb
    _detailcanmod_grounddecor: { opcode: 406, largeOperand: false },
    // 855 obf: bootstrap.cbk._thc
    _detailcanmod_spotshadows: { opcode: 292, largeOperand: false },
    // 855 obf: bootstrap.cbk._the
    _detailcanmod_hardshadows: { opcode: 172, largeOperand: false },
    // 855 obf: bootstrap.cbk._thf
    _detailcanmod_shadowquality: { opcode: 846, largeOperand: false },
    // 855 obf: bootstrap.cbk._thg
    _detailcanmod_waterdetail: { opcode: 28, largeOperand: false },
    // 855 obf: bootstrap.cbk._thh
    _detailcanmod_antialiasing: { opcode: 349, largeOperand: false },
    // 855 obf: bootstrap.cbk._thi
    _detailcanmod_antialiasing_quality: { opcode: 366, largeOperand: false },
    // 855 obf: bootstrap.cbk._thj
    _detailcanmod_particles: { opcode: 255, largeOperand: false },
    // 855 obf: bootstrap.cbk._thk
    _detailcanmod_buildarea: { opcode: 153, largeOperand: false },
    // 855 obf: bootstrap.cbk._thl
    _detailcanmod_bloom: { opcode: 160, largeOperand: false },
    // 855 obf: bootstrap.cbk._thm
    _detailcanmod_groundblending: { opcode: 827, largeOperand: false },
    // 855 obf: bootstrap.cbk._thn
    _detailcanmod_texturing: { opcode: 108, largeOperand: false },
    // 855 obf: bootstrap.cbk._thp
    _detailcanmod_maxscreensize: { opcode: 1120, largeOperand: false },
    // 855 obf: bootstrap.cbk._thq
    _detailcanmod_fog: { opcode: 311, largeOperand: false },
    // 855 obf: bootstrap.cbk._thr
    _detailcanmod_orthographic: { opcode: 663, largeOperand: false },
    // 855 obf: bootstrap.cbk._ths
    _detailcanmod_toolkit_default: { opcode: 640, largeOperand: false },
    // 855 obf: bootstrap.cbk._thu
    _detailcanmod_skydetail: { opcode: 277, largeOperand: false },
    // 855 obf: bootstrap.cbk._thw
    _detailcanmod_animdetail: { opcode: 107, largeOperand: false },
    // 855 obf: bootstrap.cbk._thy
    _detailcanset_grounddecor: { opcode: 767, largeOperand: false },
    // 855 obf: bootstrap.cbk._tia
    _detailcanset_spotshadows: { opcode: 540, largeOperand: false },
    // 855 obf: bootstrap.cbk._tib
    _detailcanset_hardshadows: { opcode: 418, largeOperand: false },
    // 855 obf: bootstrap.cbk._tid
    _detailcanset_shadowquality: { opcode: 17, largeOperand: false },
    // 855 obf: bootstrap.cbk._tif
    _detailcanset_waterdetail: { opcode: 270, largeOperand: false },
    // 855 obf: bootstrap.cbk._tig
    _detailcanset_antialiasing: { opcode: 1182, largeOperand: false },
    // 855 obf: bootstrap.cbk._tih
    _detailcanset_antialiasing_quality: { opcode: 893, largeOperand: false },
    // 855 obf: bootstrap.cbk._tij
    _detailcanset_particles: { opcode: 1081, largeOperand: false },
    // 855 obf: bootstrap.cbk._til
    _detailcanset_buildarea: { opcode: 1200, largeOperand: false },
    // 855 obf: bootstrap.cbk._tim
    _detailcanset_bloom: { opcode: 1030, largeOperand: false },
    // 855 obf: bootstrap.cbk._tin
    _detailcanset_groundblending: { opcode: 874, largeOperand: false },
    // 855 obf: bootstrap.cbk._tio
    _detailcanset_texturing: { opcode: 528, largeOperand: false },
    // 855 obf: bootstrap.cbk._tiq
    _detailcanset_maxscreensize: { opcode: 1096, largeOperand: false },
    // 855 obf: bootstrap.cbk._tir
    _detailcanset_fog: { opcode: 91, largeOperand: false },
    // 855 obf: bootstrap.cbk._tis
    _detailcanset_orthographic: { opcode: 274, largeOperand: false },
    // 855 obf: bootstrap.cbk._tit
    _detailcanset_toolkit_default: { opcode: 1201, largeOperand: false },
    // 855 obf: bootstrap.cbk._tiv
    _detailcanset_skydetail: { opcode: 356, largeOperand: false },
    // 855 obf: bootstrap.cbk._tiw
    _detailcanset_animdetail: { opcode: 908, largeOperand: false },
    // 855 obf: bootstrap.cbk._tix
    _get_entity_say: { opcode: 1113, largeOperand: false },
    // 855 obf: bootstrap.cbk._tiz
    _get_displayname_withextras: { opcode: 511, largeOperand: false },
    // 855 obf: bootstrap.cbk._tja
    _get_npc_name: { opcode: 737, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjb
    _get_npc_vislevel: { opcode: 1192, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjc
    _get_entity_screen_position: { opcode: 1126, largeOperand: false },
    // 855 obf: bootstrap.cbk._tje
    _if_get_gamescreen: { opcode: 2, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjg
    _if_set_gamescreen_enabled: { opcode: 303, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjh
    _get_entity_overlay_height: { opcode: 1043, largeOperand: false },
    // 855 obf: bootstrap.cbk._tji
    _get_npc_stat: { opcode: 398, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjj
    _is_npc_active: { opcode: 236, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjl
    _is_npc_visible: { opcode: 289, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjn
    _is_targeted_entity: { opcode: 245, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjo
    _npc_type: { opcode: 695, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjp
    _get_loc_screen_position: { opcode: 954, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjr
    _get_obj_screen_position: { opcode: 1023, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjt
    _get_loc_overlay_height: { opcode: 286, largeOperand: false },
    // 855 obf: bootstrap.cbk._tju
    _get_obj_overlay_height: { opcode: 992, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjw
    _get_loc_bounding_box: { opcode: 916, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjy
    _get_obj_bounding_box: { opcode: 1212, largeOperand: false },
    // 855 obf: bootstrap.cbk._tjz
    _get_entity_bounding_box: { opcode: 1147, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkb
    _quest_getname: { opcode: 630, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkd
    _quest_getsortname: { opcode: 191, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkf
    _quest_type: { opcode: 833, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkg
    _quest_getdifficulty: { opcode: 359, largeOperand: false },
    // 855 obf: bootstrap.cbk._tki
    _quest_getmembers: { opcode: 16, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkk
    _quest_points: { opcode: 387, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkm
    _quest_questreq_count: { opcode: 769, largeOperand: false },
    // 855 obf: bootstrap.cbk._tko
    _quest_questreq: { opcode: 426, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkp
    _quest_questreq_met: { opcode: 642, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkq
    _quest_pointsreq: { opcode: 903, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkr
    _quest_pointsreq_met: { opcode: 1223, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkt
    _quest_statreq_count: { opcode: 579, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkv
    _quest_statreq_stat: { opcode: 175, largeOperand: false },
    // 855 obf: bootstrap.cbk._tkw
    _quest_statreq_level: { opcode: 10, largeOperand: false },
    // 855 obf: bootstrap.cbk._tky
    _quest_statreq_met: { opcode: 1222, largeOperand: false },
    // 855 obf: bootstrap.cbk._tla
    _quest_varpreq_count: { opcode: 634, largeOperand: false },
    // 855 obf: bootstrap.cbk._tlc
    _quest_varpreq_desc: { opcode: 969, largeOperand: false },
    // 855 obf: bootstrap.cbk._tld
    _quest_varpreq_met: { opcode: 674, largeOperand: false },
    // 855 obf: bootstrap.cbk._tle
    _quest_varbitreq_count: { opcode: 1016, largeOperand: false },
    // 855 obf: bootstrap.cbk._tlg
    _quest_varbitreq_desc: { opcode: 538, largeOperand: false },
    // 855 obf: bootstrap.cbk._tli
    _quest_varbitreq_met: { opcode: 572, largeOperand: false },
    // 855 obf: bootstrap.cbk._tlk
    _quest_allreqmet: { opcode: 602, largeOperand: false },
    // 855 obf: bootstrap.cbk._tll
    _quest_started: { opcode: 458, largeOperand: false },
    // 855 obf: bootstrap.cbk._tln
    _quest_finished: { opcode: 1146, largeOperand: false },
    // 855 obf: bootstrap.cbk._tlp
    _quest_param: { opcode: 451, largeOperand: false },
    // 855 obf: bootstrap.cbk._tlq
    _map_build_complete: { opcode: 284, largeOperand: false },
    // 855 obf: bootstrap.cbk._tls
    _sound_song_stop: { opcode: 251, largeOperand: false },
    // 855 obf: bootstrap.cbk._tlt
    _sound_group_start: { opcode: 798, largeOperand: false },
    // 855 obf: bootstrap.cbk._tlu
    _sound_group_stop: { opcode: 557, largeOperand: false },
    // 855 obf: bootstrap.cbk._tlw
    _sound_vorbis_volume_rate_group: { opcode: 1208, largeOperand: false },
    // 855 obf: bootstrap.cbk._tly
    _sound_mixbuss_add: { opcode: 717, largeOperand: false },
    // 855 obf: bootstrap.cbk._tlz
    _sound_mixbuss_setlevel: { opcode: 337, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmb
    _sound_distancefocusfilter_setparams: { opcode: 942, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmc
    _preload_percent: { opcode: 906, largeOperand: false },
    // 855 obf: bootstrap.cbk._tme
    _shader_preload_allow: { opcode: 184, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmf
    _shader_preload_percent: { opcode: 1057, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmg
    _shader_preload_throttle: { opcode: 352, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmh
    _can_run_java_client: { opcode: 724, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmj
    _fps_stats: { opcode: 156, largeOperand: false },
    // 855 obf: bootstrap.cbk._tml
    _runjavascript: { opcode: 370, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmm
    _worldmap_jumptosourcecoord_instant: { opcode: 542, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmn
    _worldmap_jumptodisplaycoord_instant: { opcode: 1209, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmo
    _worldmap_setflashloops: { opcode: 739, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmr
    _worldmap_setflashloops_default: { opcode: 155, largeOperand: false },
    // 855 obf: bootstrap.cbk._tms
    _worldmap_setflashtics: { opcode: 168, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmt
    _worldmap_setflashtics_default: { opcode: 979, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmv
    _worldmap_perpetualflash: { opcode: 452, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmx
    _worldmap_stopcurrentflashes: { opcode: 809, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmy
    _player_group_find: { opcode: 933, largeOperand: false },
    // 855 obf: bootstrap.cbk._tmz
    _player_group_member_count: { opcode: 159, largeOperand: false },
    // 855 obf: bootstrap.cbk._tna
    _player_group_member_get_same_world_var: { opcode: 698, largeOperand: false },
    // 855 obf: bootstrap.cbk._tnc
    _player_group_member_get_rank: { opcode: 932, largeOperand: false },
    // 855 obf: bootstrap.cbk._tnd
    _player_group_member_get_team: { opcode: 419, largeOperand: false },
    // 855 obf: bootstrap.cbk._tne
    _player_group_member_get_last_seen_node_id: { opcode: 829, largeOperand: false },
    // 855 obf: bootstrap.cbk._tng
    _player_group_member_get_status: { opcode: 573, largeOperand: false },
    // 855 obf: bootstrap.cbk._tni
    _player_group_member_is_online: { opcode: 819, largeOperand: false },
    // 855 obf: bootstrap.cbk._tnj
    _player_group_member_is_member: { opcode: 195, largeOperand: false },
    // 855 obf: bootstrap.cbk._tnk
    _player_group_member_get_displayname: { opcode: 957, largeOperand: false },
    // 855 obf: bootstrap.cbk._tnm
    _player_group_member_get_join_xp: { opcode: 842, largeOperand: false },
    // 855 obf: bootstrap.cbk._tno
    _player_group_member_is_owner: { opcode: 1094, largeOperand: false },
    // 855 obf: bootstrap.cbk._tnp
    _player_group_banned_count: { opcode: 740, largeOperand: false },
    // 855 obf: bootstrap.cbk._tnr
    _player_group_banned_get_displayname: { opcode: 894, largeOperand: false },
    // 855 obf: bootstrap.cbk._tns
    _player_group_get_displayname: { opcode: 1040, largeOperand: false },
    // 855 obf: bootstrap.cbk._tnt
    _player_group_get_max_size: { opcode: 999, largeOperand: false },
    // 855 obf: bootstrap.cbk._tnv
    _player_group_get_create_mins_since_epoch: { opcode: 288, largeOperand: false },
    // 855 obf: bootstrap.cbk._tnw
    _player_group_get_create_seconds_to_now: { opcode: 977, largeOperand: false },
    // 855 obf: bootstrap.cbk._tny
    _player_group_is_members_only: { opcode: 46, largeOperand: false },
    // 855 obf: bootstrap.cbk._toa
    _player_group_get_overall_status: { opcode: 627, largeOperand: false },
    // 855 obf: bootstrap.cbk._tob
    _player_group_get_owner_slot: { opcode: 293, largeOperand: false },
    // 855 obf: bootstrap.cbk._tod
    _ttv_login: { opcode: 1173, largeOperand: false },
    // 855 obf: bootstrap.cbk._tof
    _ttv_login_getstate: { opcode: 394, largeOperand: false },
    // 855 obf: bootstrap.cbk._tog
    _ttv_logout: { opcode: 44, largeOperand: false },
    // 855 obf: bootstrap.cbk._toi
    _ttv_library_getstate: { opcode: 1062, largeOperand: false },
    // 855 obf: bootstrap.cbk._toj
    _ttv_library_request: { opcode: 260, largeOperand: false },
    // 855 obf: bootstrap.cbk._tok
    _ttv_stream_getstate: { opcode: 914, largeOperand: false },
    // 855 obf: bootstrap.cbk._tom
    _ttv_stream_start: { opcode: 650, largeOperand: false },
    // 855 obf: bootstrap.cbk._too
    _ttv_stream_stop: { opcode: 412, largeOperand: false },
    // 855 obf: bootstrap.cbk._toq
    _ttv_stream_settitle: { opcode: 138, largeOperand: false },
    // 855 obf: bootstrap.cbk._tos
    _ttv_stream_getviewers: { opcode: 492, largeOperand: false },
    // 855 obf: bootstrap.cbk._tot
    _ttv_stream_getquality: { opcode: 1065, largeOperand: false },
    // 855 obf: bootstrap.cbk._tov
    _ttv_stream_setsmoothresize: { opcode: 1050, largeOperand: false },
    // 855 obf: bootstrap.cbk._tox
    _ttv_chat_getstate: { opcode: 1143, largeOperand: false },
    // 855 obf: bootstrap.cbk._toy
    _ttv_chat_sendmessage: { opcode: 1215, largeOperand: false },
    // 855 obf: bootstrap.cbk._toz
    _ttv_webcam_getstate: { opcode: 774, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpa
    _ttv_webcam_supported: { opcode: 192, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpb
    _ttv_webcam_getdevice_count: { opcode: 1097, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpc
    _ttv_webcam_getdevice_byindex: { opcode: 681, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpe
    _ttv_webcam_getdevice_byuniquename: { opcode: 254, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpg
    _ttv_webcam_getcap_count: { opcode: 408, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpi
    _ttv_webcam_getcap_byindex: { opcode: 775, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpj
    _ttv_webcam_getcap_byuniqueid: { opcode: 632, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpl
    _ttv_webcam_start: { opcode: 1099, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpn
    _ttv_webcam_stop: { opcode: 1102, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpo
    _ttv_webcam_flip: { opcode: 985, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpq
    _ttv_livestreams_update: { opcode: 48, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpr
    _ttv_livestreams_getstream_start: { opcode: 645, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpt
    _ttv_livestreams_getstream_next: { opcode: 863, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpv
    _ttv_setdebugoutput: { opcode: 363, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpx
    _ttv_hasprerequisites: { opcode: 1077, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpy
    _os_ismac: { opcode: 304, largeOperand: false },
    // 855 obf: bootstrap.cbk._tpz
    _os_iswindows: { opcode: 158, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqa
    _os_islinux: { opcode: 797, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqb
    _os_physicalmemorysize: { opcode: 967, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqc
    _getgridcoordrelativetocamera: { opcode: 401, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqe
    _movescripted: { opcode: 52, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqf
    _telemetry_get_group_count: { opcode: 188, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqg
    _telemetry_get_group_index: { opcode: 86, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqi
    _telemetry_get_group_id: { opcode: 1118, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqk
    _telemetry_get_row_count: { opcode: 821, largeOperand: false },
    // 855 obf: bootstrap.cbk._tql
    _telemetry_get_row_index: { opcode: 854, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqn
    _telemetry_get_row_id: { opcode: 143, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqo
    _telemetry_is_row_pinned: { opcode: 41, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqq
    _telemetry_get_column_count: { opcode: 1116, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqs
    _telemetry_get_column_index: { opcode: 350, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqt
    _telemetry_get_column_id: { opcode: 382, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqu
    _telemetry_get_grid_value: { opcode: 1127, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqv
    _telemetry_is_grid_processor_set: { opcode: 652, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqx
    _emoji_add: { opcode: 135, largeOperand: false },
    // 855 obf: bootstrap.cbk._tqz
    _emoji_remove: { opcode: 523, largeOperand: false },
    // 855 obf: bootstrap.cbk._trb
    _emoji_removeall: { opcode: 1052, largeOperand: false },
    // 855 obf: bootstrap.cbk._trd
    _emoji_substitute: { opcode: 393, largeOperand: false },
    // 855 obf: bootstrap.cbk._tre
    _emoji_enable_auto_chatline: { opcode: 386, largeOperand: false }
};
// 855 mapped synthetic binding
const entries: Record<string, ClientScriptOpCode> = commands;
// 855 mapped synthetic binding
let maxId = -1;
for (const key in entries) {
    const command = entries[key];
    if (command.opcode > maxId) {
        maxId = command.opcode;
    }
}

// 855 mapped synthetic binding
const byId = new Array<ClientScriptOpCode>(maxId);
// 855 mapped synthetic binding
const namesById = new Array<string>(maxId);
for (const key in entries) {
    const command = entries[key];
    byId[command.opcode] = command;
    namesById[command.opcode] = key;
}

// 855 mapped synthetic binding
// 855 obf: bootstrap.cbk
export const ClientScriptOpCode = commands as Record<keyof typeof commands, ClientScriptOpCode> & {
    field_2757: number;
    field_1556: ClientScriptOpCode[];
    field_2686: string[];
};
// 855 obf: bootstrap.cbk._trf
ClientScriptOpCode.field_2757 = maxId;
// 855 obf: bootstrap.cbk._dxj
ClientScriptOpCode.field_1556 = byId;
// 855 obf: bootstrap.cbk._dxl
ClientScriptOpCode.field_2686 = namesById;

export type ClientScriptState<
    ObjectValue = string,
    LongValue = {
        // 855 obf: bootstrap._htl
        high: number;
        // 855 obf: bootstrap._htm
        low: number;
    }
> = {
    // 855 mapped synthetic member
    readonly arraySize: Int32Array;
    // 855 mapped synthetic member
    readonly arrayData: Int32Array[];
    // 855 obf: bootstrap._whe
    readonly field_2758: Int32Array;
    // 855 obf: bootstrap._tu
    field_2759: number;
    // 855 obf: bootstrap._whf
    readonly field_2760: ObjectValue[];
    // 855 obf: bootstrap._tv
    field_2761: number;
    // 855 obf: bootstrap._whg
    readonly longStack: LongValue[];
    // 855 obf: bootstrap._whh
    longStackPointer: number;
};
