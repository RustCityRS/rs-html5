// 783 obf: bootstrap.bfl
export interface ClientScriptOpCode {
    // 783 obf: bootstrap.bfl._pwg
    readonly opcode: number;
    // 783 obf: bootstrap.bfl._pwi
    readonly largeOperand: boolean;

    // 783 obf: bootstrap._bbq
    execute?(state: ClientScriptState): boolean | void;

    // 783 obf: bootstrap._ihe
    method_644?(index: number, intOperands: Int32Array): void;
}

// 783 mapped synthetic binding
const commands = {
    // 783 obf: bootstrap.bfl._wg
    _push_constant_int: { opcode: 4, largeOperand: true },
    // 783 obf: bootstrap.bfl._pwk
    _push_var: { opcode: 257, largeOperand: true },
    // 783 obf: bootstrap.bfl._pwl
    _pop_var: { opcode: 1073, largeOperand: true },
    // 783 obf: bootstrap.bfl._pwn
    _push_varbit: { opcode: 448, largeOperand: true },
    // 783 obf: bootstrap.bfl._pwo
    _pop_varbit: { opcode: 653, largeOperand: true },
    // 783 obf: bootstrap.bfl._pwp
    _push_constant_string: { opcode: 801, largeOperand: true },
    // 783 obf: bootstrap.bfl._pwr
    _branch: { opcode: 1014, largeOperand: true },
    // 783 obf: bootstrap.bfl._pws
    _branch_not: { opcode: 134, largeOperand: true },
    // 783 obf: bootstrap.bfl._pwu
    _branch_equals: { opcode: 976, largeOperand: true },
    // 783 obf: bootstrap.bfl._pwv
    _branch_less_than: { opcode: 1092, largeOperand: true },
    // 783 obf: bootstrap.bfl._pwx
    _branch_greater_than: { opcode: 863, largeOperand: true },
    // 783 obf: bootstrap.bfl._pwz
    _branch_less_than_or_equals: { opcode: 246, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxb
    _branch_greater_than_or_equals: { opcode: 221, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxc
    _push_int_local: { opcode: 203, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxd
    _pop_int_local: { opcode: 677, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxf
    _push_string_local: { opcode: 78, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxh
    _pop_string_local: { opcode: 818, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxj
    _join_string: { opcode: 928, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxk
    _pop_int_discard: { opcode: 974, largeOperand: false },
    // 783 obf: bootstrap.bfl._pxm
    _pop_string_discard: { opcode: 1033, largeOperand: false },
    // 783 obf: bootstrap.bfl._pxo
    _gosub_with_params: { opcode: 489, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxp
    field_667: { opcode: 532, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxq
    _push_array_int: { opcode: 761, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxr
    _pop_array_int: { opcode: 1052, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxt
    _switch: { opcode: 493, largeOperand: true },
    // 783 obf: bootstrap.bfl._wh
    _push_long_constant: { opcode: 254, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxu
    _pop_long_discard: { opcode: 1081, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxw
    _push_long_local: { opcode: 1010, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxy
    _pop_long_local: { opcode: 481, largeOperand: true },
    // 783 obf: bootstrap.bfl._pxz
    _long_branch_not: { opcode: 1018, largeOperand: true },
    // 783 obf: bootstrap.bfl._pya
    _long_branch_equals: { opcode: 837, largeOperand: true },
    // 783 obf: bootstrap.bfl._pyc
    _long_branch_less_than: { opcode: 949, largeOperand: true },
    // 783 obf: bootstrap.bfl._pye
    _long_branch_greater_than: { opcode: 464, largeOperand: true },
    // 783 obf: bootstrap.bfl._pyf
    _long_branch_less_than_or_equals: { opcode: 622, largeOperand: true },
    // 783 obf: bootstrap.bfl._pyh
    _long_branch_greater_than_or_equals: { opcode: 367, largeOperand: true },
    // 783 obf: bootstrap.bfl._pyj
    _branch_if_true: { opcode: 655, largeOperand: true },
    // 783 obf: bootstrap.bfl._pyk
    _branch_if_false: { opcode: 946, largeOperand: true },
    // 783 obf: bootstrap.bfl._pyl
    _cc_create: { opcode: 388, largeOperand: false },
    // 783 obf: bootstrap.bfl._pyn
    _cc_delete: { opcode: 107, largeOperand: false },
    // 783 obf: bootstrap.bfl._pyo
    _cc_deleteall: { opcode: 261, largeOperand: false },
    // 783 obf: bootstrap.bfl._pyq
    field_668: { opcode: 1127, largeOperand: false },
    // 783 obf: bootstrap.bfl._pyr
    _if_sendtofront: { opcode: 307, largeOperand: false },
    // 783 obf: bootstrap.bfl._pyt
    _if_sendtoback: { opcode: 743, largeOperand: false },
    // 783 obf: bootstrap.bfl._pyv
    _cc_sendtofront: { opcode: 48, largeOperand: false },
    // 783 obf: bootstrap.bfl._pyx
    _cc_sendtoback: { opcode: 747, largeOperand: false },
    // 783 obf: bootstrap.bfl._pyz
    _if_resume_pausebutton: { opcode: 1047, largeOperand: false },
    // 783 obf: bootstrap.bfl._pza
    _cc_resume_pausebutton: { opcode: 895, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzb
    field_669: { opcode: 725, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzd
    field_670: { opcode: 402, largeOperand: false },
    // 783 obf: bootstrap.bfl._pze
    field_671: { opcode: 368, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzf
    field_672: { opcode: 321, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzg
    field_673: { opcode: 885, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzi
    field_674: { opcode: 793, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzj
    _cc_sethide: { opcode: 789, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzl
    field_675: { opcode: 802, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzm
    _cc_setnoclickthrough: { opcode: 566, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzn
    _cc_setscrollpos: { opcode: 936, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzp
    _cc_setcolour: { opcode: 730, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzq
    _cc_setfill: { opcode: 94, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzs
    _cc_settrans: { opcode: 850, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzt
    _cc_setlinewid: { opcode: 294, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzv
    _cc_setgraphic: { opcode: 739, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzx
    _cc_set2dangle: { opcode: 745, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzy
    _cc_settiling: { opcode: 666, largeOperand: false },
    // 783 obf: bootstrap.bfl._pzz
    _cc_setmodel: { opcode: 122, largeOperand: false },
    // 783 obf: bootstrap.bfl._qaa
    _cc_setmodelangle: { opcode: 894, largeOperand: false },
    // 783 obf: bootstrap.bfl._qac
    _cc_setmodelanim: { opcode: 35, largeOperand: false },
    // 783 obf: bootstrap.bfl._qae
    _cc_setmodelorthog: { opcode: 854, largeOperand: false },
    // 783 obf: bootstrap.bfl._qaf
    _cc_setmodeltint: { opcode: 769, largeOperand: false },
    // 783 obf: bootstrap.bfl._qag
    _cc_settext: { opcode: 432, largeOperand: false },
    // 783 obf: bootstrap.bfl._qai
    _cc_settextfont: { opcode: 502, largeOperand: false },
    // 783 obf: bootstrap.bfl._qak
    _cc_settextalign: { opcode: 64, largeOperand: false },
    // 783 obf: bootstrap.bfl._qal
    _cc_settextshadow: { opcode: 1008, largeOperand: false },
    // 783 obf: bootstrap.bfl._qam
    _cc_settextantimacro: { opcode: 1041, largeOperand: false },
    // 783 obf: bootstrap.bfl._qan
    _cc_setoutline: { opcode: 660, largeOperand: false },
    // 783 obf: bootstrap.bfl._qao
    _cc_setgraphicshadow: { opcode: 34, largeOperand: false },
    // 783 obf: bootstrap.bfl._qap
    _cc_setvflip: { opcode: 1095, largeOperand: false },
    // 783 obf: bootstrap.bfl._qar
    _cc_sethflip: { opcode: 323, largeOperand: false },
    // 783 obf: bootstrap.bfl._qat
    _cc_setscrollsize: { opcode: 951, largeOperand: false },
    // 783 obf: bootstrap.bfl._qav
    _cc_setalpha: { opcode: 335, largeOperand: false },
    // 783 obf: bootstrap.bfl._qba
    _cc_setmodelzoom: { opcode: 550, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbc
    _cc_setlinedirection: { opcode: 1084, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbe
    _cc_setmodelorigin: { opcode: 300, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbf
    _cc_setmaxlines: { opcode: 462, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbh
    _cc_setparam_int: { opcode: 549, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbj
    _cc_setparam_string: { opcode: 877, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbl
    field_676: { opcode: 235, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbn
    field_677: { opcode: 1002, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbo
    _cc_setrecol: { opcode: 659, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbq
    _cc_setretex: { opcode: 684, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbr
    _cc_setfontmono: { opcode: 1069, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbt
    _cc_setparam: { opcode: 652, largeOperand: false },
    // 783 obf: bootstrap.bfl._qbv
    _cc_setclickmask: { opcode: 848, largeOperand: false },
    // 783 obf: bootstrap.bfl._qca
    _cc_setobject: { opcode: 89, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcb
    _cc_setnpchead: { opcode: 1100, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcd
    _cc_setplayerhead_self: { opcode: 1094, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcf
    _cc_setnpcmodel: { opcode: 175, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcg
    _cc_setplayermodel: { opcode: 350, largeOperand: false },
    // 783 obf: bootstrap.bfl._qch
    _cc_setobject_nonum: { opcode: 579, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcj
    field_678: { opcode: 204, largeOperand: false },
    // 783 obf: bootstrap.bfl._qck
    field_679: { opcode: 968, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcm
    field_680: { opcode: 430, largeOperand: false },
    // 783 obf: bootstrap.bfl._qco
    _cc_setobject_wearcol: { opcode: 981, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcq
    _cc_setobject_wearcol_nonum: { opcode: 207, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcs
    field_681: { opcode: 399, largeOperand: false },
    // 783 obf: bootstrap.bfl._qct
    _cc_setplayermodel_self: { opcode: 905, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcu
    _cc_setobject_alwaysnum: { opcode: 433, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcw
    _cc_setobject_wearcol_alwaysnum: { opcode: 705, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcy
    _cc_setop: { opcode: 162, largeOperand: false },
    // 783 obf: bootstrap.bfl._qcz
    _cc_setdraggable: { opcode: 690, largeOperand: false },
    // 783 obf: bootstrap.bfl._qda
    _cc_setdragrenderbehaviour: { opcode: 174, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdc
    _cc_setdragdeadzone: { opcode: 252, largeOperand: false },
    // 783 obf: bootstrap.bfl._qde
    _cc_setdragdeadtime: { opcode: 97, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdf
    _cc_setopbase: { opcode: 410, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdh
    _cc_settargetverb: { opcode: 243, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdj
    _cc_clearops: { opcode: 893, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdl
    _cc_settargetcursors: { opcode: 1000, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdn
    _cc_setopcursor: { opcode: 564, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdp
    _cc_setpausetext: { opcode: 671, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdq
    _cc_settargetopcursor: { opcode: 274, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdr
    field_682: { opcode: 800, largeOperand: false },
    // 783 obf: bootstrap.bfl._qds
    _cc_setoptchar: { opcode: 363, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdt
    _cc_setopkey: { opcode: 704, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdu
    _cc_setoptkey: { opcode: 191, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdw
    field_683: { opcode: 773, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdx
    field_684: { opcode: 630, largeOperand: false },
    // 783 obf: bootstrap.bfl._qdz
    field_685: { opcode: 106, largeOperand: false },
    // 783 obf: bootstrap.bfl._qeb
    _cc_setoptkeyignoreheld: { opcode: 15, largeOperand: false },
    // 783 obf: bootstrap.bfl._qec
    _cc_setmouseovercursor: { opcode: 926, largeOperand: false },
    // 783 obf: bootstrap.bfl._qee
    _cc_setonclick: { opcode: 635, largeOperand: false },
    // 783 obf: bootstrap.bfl._qeg
    _cc_setonhold: { opcode: 777, largeOperand: false },
    // 783 obf: bootstrap.bfl._qeh
    _cc_setonrelease: { opcode: 1085, largeOperand: false },
    // 783 obf: bootstrap.bfl._qej
    _cc_setonmouseover: { opcode: 438, largeOperand: false },
    // 783 obf: bootstrap.bfl._qek
    _cc_setonmouseleave: { opcode: 401, largeOperand: false },
    // 783 obf: bootstrap.bfl._qel
    _cc_setondrag: { opcode: 991, largeOperand: false },
    // 783 obf: bootstrap.bfl._qem
    _cc_setontargetleave: { opcode: 494, largeOperand: false },
    // 783 obf: bootstrap.bfl._qen
    _cc_setonvartransmit: { opcode: 853, largeOperand: false },
    // 783 obf: bootstrap.bfl._qeo
    _cc_setontimer: { opcode: 642, largeOperand: false },
    // 783 obf: bootstrap.bfl._qep
    _cc_setonop: { opcode: 249, largeOperand: false },
    // 783 obf: bootstrap.bfl._qer
    _cc_setondragcomplete: { opcode: 61, largeOperand: false },
    // 783 obf: bootstrap.bfl._qes
    _cc_setonclickrepeat: { opcode: 340, largeOperand: false },
    // 783 obf: bootstrap.bfl._qeu
    _cc_setonmouserepeat: { opcode: 91, largeOperand: false },
    // 783 obf: bootstrap.bfl._qew
    _cc_setoninvtransmit: { opcode: 131, largeOperand: false },
    // 783 obf: bootstrap.bfl._qex
    _cc_setonstattransmit: { opcode: 283, largeOperand: false },
    // 783 obf: bootstrap.bfl._qey
    _cc_setontargetenter: { opcode: 1029, largeOperand: false },
    // 783 obf: bootstrap.bfl._qez
    _cc_setonscrollwheel: { opcode: 962, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfb
    _cc_setonchattransmit: { opcode: 96, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfe
    field_686: { opcode: 1079, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfg
    _cc_setonfriendtransmit: { opcode: 712, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfi
    _cc_setonclantransmit: { opcode: 756, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfk
    _cc_setonmisctransmit: { opcode: 586, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfm
    _cc_setondialogabort: { opcode: 152, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfn
    _cc_setonsubchange: { opcode: 555, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfo
    _cc_setonstocktransmit: { opcode: 908, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfp
    _cc_setoncamfinished: { opcode: 915, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfr
    _cc_setonresize: { opcode: 1096, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfs
    _cc_setonvarctransmit: { opcode: 1072, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfu
    _cc_setonvarcstrtransmit: { opcode: 200, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfv
    _cc_setonopt: { opcode: 195, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfx
    field_687: { opcode: 233, largeOperand: false },
    // 783 obf: bootstrap.bfl._qfy
    field_688: { opcode: 763, largeOperand: false },
    // 783 obf: bootstrap.bfl._qga
    field_689: { opcode: 156, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgc
    _cc_clearscripthooks: { opcode: 529, largeOperand: false },
    // 783 obf: bootstrap.bfl._qge
    _cc_callonresize: { opcode: 219, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgf
    field_690: { opcode: 878, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgg
    field_691: { opcode: 687, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgh
    _if_sethide: { opcode: 602, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgj
    field_692: { opcode: 472, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgk
    _if_setnoclickthrough: { opcode: 1101, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgl
    _if_setscrollpos: { opcode: 1034, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgn
    _if_setcolour: { opcode: 465, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgo
    _if_setfill: { opcode: 1068, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgp
    _if_settrans: { opcode: 507, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgq
    _if_setlinewid: { opcode: 471, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgs
    _if_setgraphic: { opcode: 52, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgt
    _if_set2dangle: { opcode: 546, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgv
    _if_settiling: { opcode: 887, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgx
    _if_setmodel: { opcode: 124, largeOperand: false },
    // 783 obf: bootstrap.bfl._qgz
    _if_setmodelangle: { opcode: 394, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhb
    _if_setmodelanim: { opcode: 51, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhd
    _if_setmodelorthog: { opcode: 384, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhe
    _if_setmodeltint: { opcode: 422, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhg
    _if_settext: { opcode: 67, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhh
    _if_settextfont: { opcode: 166, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhj
    _if_settextalign: { opcode: 118, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhk
    _if_settextshadow: { opcode: 230, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhl
    _if_settextantimacro: { opcode: 784, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhn
    _if_setoutline: { opcode: 449, largeOperand: false },
    // 783 obf: bootstrap.bfl._qho
    _if_setgraphicshadow: { opcode: 498, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhq
    _if_setvflip: { opcode: 577, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhs
    _if_sethflip: { opcode: 364, largeOperand: false },
    // 783 obf: bootstrap.bfl._qht
    _if_setscrollsize: { opcode: 1039, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhv
    _if_setalpha: { opcode: 891, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhw
    _if_setmodelzoom: { opcode: 689, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhy
    _if_setlinedirection: { opcode: 133, largeOperand: false },
    // 783 obf: bootstrap.bfl._qhz
    _if_setmodelorigin: { opcode: 806, largeOperand: false },
    // 783 obf: bootstrap.bfl._qia
    _if_setmaxlines: { opcode: 341, largeOperand: false },
    // 783 obf: bootstrap.bfl._qib
    _if_setparam_int: { opcode: 101, largeOperand: false },
    // 783 obf: bootstrap.bfl._qid
    _if_setparam_string: { opcode: 1024, largeOperand: false },
    // 783 obf: bootstrap.bfl._qif
    field_693: { opcode: 88, largeOperand: false },
    // 783 obf: bootstrap.bfl._qig
    field_694: { opcode: 606, largeOperand: false },
    // 783 obf: bootstrap.bfl._qih
    _if_setrecol: { opcode: 119, largeOperand: false },
    // 783 obf: bootstrap.bfl._qij
    _if_setretex: { opcode: 587, largeOperand: false },
    // 783 obf: bootstrap.bfl._qik
    _if_setfontmono: { opcode: 649, largeOperand: false },
    // 783 obf: bootstrap.bfl._qil
    _if_setclickmask: { opcode: 910, largeOperand: false },
    // 783 obf: bootstrap.bfl._qin
    _if_setobject: { opcode: 590, largeOperand: false },
    // 783 obf: bootstrap.bfl._qio
    _if_setnpchead: { opcode: 148, largeOperand: false },
    // 783 obf: bootstrap.bfl._qiq
    _if_setplayerhead_self: { opcode: 325, largeOperand: false },
    // 783 obf: bootstrap.bfl._qir
    _if_setnpcmodel: { opcode: 480, largeOperand: false },
    // 783 obf: bootstrap.bfl._qis
    _if_setplayermodel: { opcode: 504, largeOperand: false },
    // 783 obf: bootstrap.bfl._qit
    _if_setobject_nonum: { opcode: 208, largeOperand: false },
    // 783 obf: bootstrap.bfl._qiv
    field_695: { opcode: 527, largeOperand: false },
    // 783 obf: bootstrap.bfl._qix
    field_696: { opcode: 7, largeOperand: false },
    // 783 obf: bootstrap.bfl._qiy
    field_697: { opcode: 631, largeOperand: false },
    // 783 obf: bootstrap.bfl._qiz
    _if_setobject_wearcol: { opcode: 996, largeOperand: false },
    // 783 obf: bootstrap.bfl._qja
    _if_setobject_wearcol_nonum: { opcode: 456, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjb
    field_698: { opcode: 240, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjd
    _if_setplayermodel_self: { opcode: 626, largeOperand: false },
    // 783 obf: bootstrap.bfl._qje
    _if_setobject_alwaysnum: { opcode: 375, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjf
    _if_setobject_wearcol_alwaysnum: { opcode: 817, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjg
    _if_setop: { opcode: 108, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjh
    _if_setdraggable: { opcode: 477, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjj
    _if_setdragrenderbehaviour: { opcode: 1062, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjl
    _if_setdragdeadzone: { opcode: 889, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjm
    _if_setdragdeadtime: { opcode: 147, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjn
    _if_setopbase: { opcode: 461, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjo
    _if_settargetverb: { opcode: 545, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjp
    _if_clearops: { opcode: 1037, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjr
    _if_settargetcursors: { opcode: 614, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjs
    _if_setopcursor: { opcode: 380, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjt
    _if_setpausetext: { opcode: 347, largeOperand: false },
    // 783 obf: bootstrap.bfl._qju
    _if_settargetopcursor: { opcode: 289, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjw
    field_699: { opcode: 251, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjx
    _if_setoptchar: { opcode: 585, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjy
    _if_setopkey: { opcode: 892, largeOperand: false },
    // 783 obf: bootstrap.bfl._qjz
    _if_setoptkey: { opcode: 759, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkb
    field_700: { opcode: 977, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkc
    field_701: { opcode: 145, largeOperand: false },
    // 783 obf: bootstrap.bfl._qke
    field_702: { opcode: 190, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkg
    _if_setoptkeyignoreheld: { opcode: 450, largeOperand: false },
    // 783 obf: bootstrap.bfl._qki
    _if_setmouseovercursor: { opcode: 512, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkk
    _if_setonclick: { opcode: 1064, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkl
    _if_setonhold: { opcode: 706, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkn
    _if_setonrelease: { opcode: 643, largeOperand: false },
    // 783 obf: bootstrap.bfl._qko
    _if_setonmouseover: { opcode: 1061, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkq
    _if_setonmouseleave: { opcode: 578, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkr
    _if_setondrag: { opcode: 844, largeOperand: false },
    // 783 obf: bootstrap.bfl._qks
    _if_setontargetleave: { opcode: 597, largeOperand: false },
    // 783 obf: bootstrap.bfl._qku
    _if_setonvartransmit: { opcode: 305, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkv
    _if_setontimer: { opcode: 938, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkx
    _if_setonop: { opcode: 691, largeOperand: false },
    // 783 obf: bootstrap.bfl._qkz
    _if_setondragcomplete: { opcode: 654, largeOperand: false },
    // 783 obf: bootstrap.bfl._qla
    _if_setonclickrepeat: { opcode: 967, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlc
    _if_setonmouserepeat: { opcode: 263, largeOperand: false },
    // 783 obf: bootstrap.bfl._qld
    _if_setoninvtransmit: { opcode: 562, largeOperand: false },
    // 783 obf: bootstrap.bfl._qle
    _if_setonstattransmit: { opcode: 925, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlf
    _if_setontargetenter: { opcode: 291, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlg
    _if_setonscrollwheel: { opcode: 733, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlh
    _if_setonchattransmit: { opcode: 702, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlj
    field_703: { opcode: 676, largeOperand: false },
    // 783 obf: bootstrap.bfl._qll
    _if_setonfriendtransmit: { opcode: 543, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlm
    _if_setonclantransmit: { opcode: 1078, largeOperand: false },
    // 783 obf: bootstrap.bfl._qln
    _if_setonmisctransmit: { opcode: 466, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlo
    _if_setondialogabort: { opcode: 776, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlp
    _if_setonsubchange: { opcode: 1119, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlr
    _if_setonstocktransmit: { opcode: 619, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlt
    _if_setoncamfinished: { opcode: 1057, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlv
    _if_setonresize: { opcode: 799, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlw
    _if_setonvarctransmit: { opcode: 714, largeOperand: false },
    // 783 obf: bootstrap.bfl._qlx
    _if_setonvarcstrtransmit: { opcode: 708, largeOperand: false },
    // 783 obf: bootstrap.bfl._qly
    _if_setonopt: { opcode: 533, largeOperand: false },
    // 783 obf: bootstrap.bfl._qma
    field_704: { opcode: 922, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmb
    field_705: { opcode: 709, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmc
    field_706: { opcode: 421, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmd
    _if_clearscripthooks: { opcode: 220, largeOperand: false },
    // 783 obf: bootstrap.bfl._qme
    _if_callonresize: { opcode: 1083, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmg
    _if_npc_setcustombodymodel: { opcode: 50, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmi
    _cc_npc_setcustombodymodel: { opcode: 186, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmj
    _if_npc_setcustomheadmodel: { opcode: 1098, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmk
    _cc_npc_setcustomheadmodel: { opcode: 883, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmm
    _if_npc_setcustomrecol: { opcode: 417, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmo
    _cc_npc_setcustomrecol: { opcode: 369, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmq
    _if_npc_setcustomretex: { opcode: 9, largeOperand: false },
    // 783 obf: bootstrap.bfl._qms
    _cc_npc_setcustomretex: { opcode: 516, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmt
    _mes: { opcode: 904, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmu
    field_707: { opcode: 607, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmv
    _return: { opcode: 762, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmw
    _if_close: { opcode: 918, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmx
    _resume_countdialog: { opcode: 948, largeOperand: false },
    // 783 obf: bootstrap.bfl._qmz
    _resume_namedialog: { opcode: 753, largeOperand: false },
    // 783 obf: bootstrap.bfl._qna
    _resume_stringdialog: { opcode: 234, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnb
    _abort_dialog: { opcode: 567, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnd
    _opplayer: { opcode: 262, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnf
    _resume_objdialog: { opcode: 514, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnh
    _if_dragpickup: { opcode: 479, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnj
    _cc_dragpickup: { opcode: 920, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnl
    _if_opensubclient: { opcode: 831, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnn
    _if_closesubclient: { opcode: 1054, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnp
    _opplayert: { opcode: 757, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnq
    _mes_typed: { opcode: 429, largeOperand: false },
    // 783 obf: bootstrap.bfl._qns
    _setup_messagebox: { opcode: 95, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnt
    _resume_hsldialog: { opcode: 463, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnv
    _resume_clanforumqfcdialog: { opcode: 202, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnx
    _sound_synth: { opcode: 557, largeOperand: false },
    // 783 obf: bootstrap.bfl._qnz
    _sound_song: { opcode: 852, largeOperand: false },
    // 783 obf: bootstrap.bfl._qob
    _sound_jingle: { opcode: 929, largeOperand: false },
    // 783 obf: bootstrap.bfl._qod
    _sound_synth_volume: { opcode: 964, largeOperand: false },
    // 783 obf: bootstrap.bfl._qof
    _sound_song_volume: { opcode: 939, largeOperand: false },
    // 783 obf: bootstrap.bfl._qog
    _sound_jingle_volume: { opcode: 435, largeOperand: false },
    // 783 obf: bootstrap.bfl._qoi
    field_708: { opcode: 423, largeOperand: false },
    // 783 obf: bootstrap.bfl._qok
    _sound_speech_volume: { opcode: 873, largeOperand: false },
    // 783 obf: bootstrap.bfl._qol
    _sound_synth_rate: { opcode: 553, largeOperand: false },
    // 783 obf: bootstrap.bfl._qon
    field_709: { opcode: 1106, largeOperand: false },
    // 783 obf: bootstrap.bfl._qop
    _email_validation_submit_code: { opcode: 476, largeOperand: false },
    // 783 obf: bootstrap.bfl._qor
    _email_validation_change_address: { opcode: 1051, largeOperand: false },
    // 783 obf: bootstrap.bfl._qos
    _email_validation_add_new_address: { opcode: 612, largeOperand: false },
    // 783 obf: bootstrap.bfl._qot
    field_710: { opcode: 135, largeOperand: false },
    // 783 obf: bootstrap.bfl._qov
    _friend_setnotes: { opcode: 965, largeOperand: false },
    // 783 obf: bootstrap.bfl._qox
    field_711: { opcode: 43, largeOperand: false },
    // 783 obf: bootstrap.bfl._qoz
    field_712: { opcode: 366, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpb
    _ignore_add: { opcode: 1104, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpc
    field_713: { opcode: 144, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpe
    field_714: { opcode: 665, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpg
    _clan_kickuser: { opcode: 349, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpi
    _clan_joinchat: { opcode: 201, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpj
    _clan_leavechat: { opcode: 113, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpk
    _ignore_add_temp: { opcode: 693, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpl
    _affinedclansettings_addbanned_fromchannel: { opcode: 1103, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpm
    _affinedclansettings_setmuted_fromchannel: { opcode: 167, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpn
    field_715: { opcode: 210, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpp
    _oc_findrestart: { opcode: 475, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpr
    _chat_setfilter: { opcode: 836, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpt
    field_716: { opcode: 491, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpv
    field_717: { opcode: 581, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpw
    field_718: { opcode: 1120, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpx
    field_719: { opcode: 530, largeOperand: false },
    // 783 obf: bootstrap.bfl._qpy
    _activechatphrase_prepare: { opcode: 458, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqa
    field_720: { opcode: 521, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqc
    _activechatphrase_sendprivate: { opcode: 624, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqd
    field_721: { opcode: 1089, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqf
    _activechatphrase_setdynamicint: { opcode: 541, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqg
    _activechatphrase_setdynamicobj: { opcode: 309, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqh
    _chatphrase_findrestart: { opcode: 353, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqj
    field_722: { opcode: 22, largeOperand: false },
    // 783 obf: bootstrap.bfl._qql
    field_723: { opcode: 872, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqm
    _worldmap_3dview_enable: { opcode: 957, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqo
    _worldmap_3dview_disable: { opcode: 1027, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqq
    _worldmap_3dview_setloddistance: { opcode: 484, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqr
    _worldmap_setcategorypriority: { opcode: 731, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqs
    _worldmap_3dview_settextfont: { opcode: 265, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqu
    _worldmap_disabletextsize: { opcode: 600, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqw
    _worldmap_disabletype: { opcode: 332, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqy
    _worldmap_3dview_setlighting: { opcode: 897, largeOperand: false },
    // 783 obf: bootstrap.bfl._qqz
    _worldmap_setzoom: { opcode: 37, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrb
    _worldmap_setmap: { opcode: 46, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrd
    _worldmap_jumptosourcecoord: { opcode: 594, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrf
    _worldmap_jumptodisplaycoord: { opcode: 330, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrh
    _worldmap_setmap_coord: { opcode: 236, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrj
    _worldmap_flashelement: { opcode: 933, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrk
    _worldmap_setmap_coord_override: { opcode: 264, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrl
    _worldmap_disableelements: { opcode: 680, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrn
    _worldmap_flashelementcategory: { opcode: 160, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrp
    _worldmap_disableelementcategory: { opcode: 409, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrq
    _worldmap_disableelement: { opcode: 992, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrr
    _worldmap_closemap: { opcode: 674, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrt
    _fullscreen_exit: { opcode: 334, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrv
    _setwindowmode: { opcode: 1035, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrw
    _setdefaultwindowmode: { opcode: 416, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrx
    _openurl: { opcode: 284, largeOperand: false },
    // 783 obf: bootstrap.bfl._qrz
    _urlencode: { opcode: 45, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsb
    field_724: { opcode: 306, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsd
    _spline_new: { opcode: 787, largeOperand: false },
    // 783 obf: bootstrap.bfl._qse
    _spline_addpoint: { opcode: 182, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsg
    _quit: { opcode: 540, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsi
    _openurl_nologin: { opcode: 523, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsk
    _writeconsole: { opcode: 149, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsl
    _formatminimenu: { opcode: 211, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsm
    _defaultminimenu: { opcode: 855, largeOperand: false },
    // 783 obf: bootstrap.bfl._qso
    _setdefaultcursors: { opcode: 256, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsq
    _sethardcodedopcursors: { opcode: 864, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsr
    _docheat: { opcode: 168, largeOperand: false },
    // 783 obf: bootstrap.bfl._qst
    _notify_accountcreated: { opcode: 785, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsv
    _notify_accountcreatestarted: { opcode: 362, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsx
    _setsubmenuminlength: { opcode: 381, largeOperand: false },
    // 783 obf: bootstrap.bfl._qsy
    _openurl_shim: { opcode: 932, largeOperand: false },
    // 783 obf: bootstrap.bfl._qta
    field_725: { opcode: 1013, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtc
    _cam_moveto: { opcode: 963, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtd
    _cam_lookat: { opcode: 775, largeOperand: false },
    // 783 obf: bootstrap.bfl._qte
    _cam_movealong: { opcode: 954, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtg
    _cam_reset: { opcode: 495, largeOperand: false },
    // 783 obf: bootstrap.bfl._qti
    _cam_forceangle: { opcode: 1053, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtj
    _cam_inc_x: { opcode: 224, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtl
    _cam_dec_x: { opcode: 867, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtm
    _cam_inc_y: { opcode: 906, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtn
    _cam_dec_y: { opcode: 651, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtp
    _cam_setfollowheight: { opcode: 621, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtq
    _cam_followcoord: { opcode: 92, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtr
    _cam_smoothreset: { opcode: 317, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtt
    _cam_removeroof: { opcode: 670, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtv
    _cam2_setlookatmode: { opcode: 383, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtx
    _cam2_setpositionmode: { opcode: 278, largeOperand: false },
    // 783 obf: bootstrap.bfl._qtz
    _cam2_setlookatacceleration: { opcode: 534, largeOperand: false },
    // 783 obf: bootstrap.bfl._qua
    _cam2_setpositionacceleration: { opcode: 439, largeOperand: false },
    // 783 obf: bootstrap.bfl._quc
    _cam2_setlookatmaxspeed: { opcode: 241, largeOperand: false },
    // 783 obf: bootstrap.bfl._qud
    _cam2_setpositionmaxspeed: { opcode: 301, largeOperand: false },
    // 783 obf: bootstrap.bfl._quf
    _cam2_setdepthplanes: { opcode: 68, largeOperand: false },
    // 783 obf: bootstrap.bfl._quh
    _cam2_setfieldofview: { opcode: 866, largeOperand: false },
    // 783 obf: bootstrap.bfl._qui
    _cam2_setlookatpoint_point: { opcode: 296, largeOperand: false },
    // 783 obf: bootstrap.bfl._quk
    _cam2_setpositionpoint_point: { opcode: 909, largeOperand: false },
    // 783 obf: bootstrap.bfl._qum
    field_726: { opcode: 576, largeOperand: false },
    // 783 obf: bootstrap.bfl._quo
    _cam2_setlookatentity_npc: { opcode: 647, largeOperand: false },
    // 783 obf: bootstrap.bfl._qup
    field_727: { opcode: 226, largeOperand: false },
    // 783 obf: bootstrap.bfl._qur
    _cam2_setpositionentity_npc: { opcode: 178, largeOperand: false },
    // 783 obf: bootstrap.bfl._qut
    _cam2_setfieldofviewscreen: { opcode: 405, largeOperand: false },
    // 783 obf: bootstrap.bfl._quu
    _cam2_setpositionspline_spline: { opcode: 225, largeOperand: false },
    // 783 obf: bootstrap.bfl._quv
    _cam2_setlookatspline_spline: { opcode: 279, largeOperand: false },
    // 783 obf: bootstrap.bfl._quw
    _cam2_removeeffect: { opcode: 404, largeOperand: false },
    // 783 obf: bootstrap.bfl._quy
    _cam2_removealleffects: { opcode: 209, largeOperand: false },
    // 783 obf: bootstrap.bfl._quz
    _cam2_setlookatacceleration_axis: { opcode: 717, largeOperand: false },
    // 783 obf: bootstrap.bfl._qva
    _cam2_setpositionacceleration_axis: { opcode: 126, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvc
    _cam2_setlookatmaxspeed_axis: { opcode: 382, largeOperand: false },
    // 783 obf: bootstrap.bfl._qve
    _cam2_setpositionmaxspeed_axis: { opcode: 361, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvf
    _cam2_setcollisionmode: { opcode: 228, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvg
    _cam2_updateeffect_ztilt: { opcode: 38, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvi
    _cam2_settraildistance: { opcode: 808, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvj
    _cam2_setlinearmovementmode: { opcode: 843, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvl
    _cam2_setspringproperties: { opcode: 875, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvn
    _cam2_setlookatangularinterpolation: { opcode: 822, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvp
    _cam2_setpositionangularinterpolation: { opcode: 1124, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvq
    _cam2_setlookatspringproperties: { opcode: 85, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvs
    _cam2_setpositionspringproperties: { opcode: 425, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvt
    _cam2_enable: { opcode: 911, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvv
    _cam2_setsnapdistances: { opcode: 506, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvx
    _cam2_resetsnapdistances: { opcode: 1107, largeOperand: false },
    // 783 obf: bootstrap.bfl._qvz
    field_728: { opcode: 584, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwa
    _login_continue: { opcode: 26, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwb
    _login_resetreply: { opcode: 736, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwd
    _resend_uid_passport_request: { opcode: 902, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwf
    _create_availablerequest: { opcode: 314, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwh
    _create_name_availablerequest: { opcode: 258, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwj
    _create_suggest_name_request: { opcode: 697, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwl
    _create_createrequest: { opcode: 1087, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwm
    _create_connectrequest: { opcode: 646, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwn
    _create_step_reached: { opcode: 427, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwo
    field_729: { opcode: 169, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwp
    field_730: { opcode: 132, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwq
    _lobby_leavelobby: { opcode: 681, largeOperand: false },
    // 783 obf: bootstrap.bfl._qws
    _create_setunder13: { opcode: 503, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwt
    _login_cancel: { opcode: 420, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwu
    field_731: { opcode: 960, largeOperand: false },
    // 783 obf: bootstrap.bfl._qww
    field_732: { opcode: 86, largeOperand: false },
    // 783 obf: bootstrap.bfl._qwy
    _detail_brightness: { opcode: 623, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxa
    field_733: { opcode: 678, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxc
    _detail_grounddecor_on: { opcode: 556, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxe
    _detail_idleanims_many: { opcode: 638, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxg
    _detail_flickering_on: { opcode: 713, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxi
    _detail_spotshadows_on: { opcode: 803, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxk
    _detail_hardshadows: { opcode: 247, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxl
    _detail_shadowquality: { opcode: 58, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxn
    _detail_lightdetail_high: { opcode: 483, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxp
    _detail_waterdetail_high: { opcode: 1005, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxq
    _detail_fog_on: { opcode: 764, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxs
    _detail_antialiasing: { opcode: 74, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxu
    _detail_antialiasing_quality: { opcode: 395, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxv
    _detail_stereo: { opcode: 570, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxw
    _detail_soundvol: { opcode: 79, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxx
    _detail_musicvol: { opcode: 627, largeOperand: false },
    // 783 obf: bootstrap.bfl._qxz
    _detail_bgsoundvol: { opcode: 608, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyb
    _detail_removeroofs_option_override: { opcode: 1121, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyd
    _detail_particles: { opcode: 861, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyf
    _detail_antialiasing_default: { opcode: 478, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyg
    _detail_buildarea: { opcode: 945, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyi
    _detail_bloom: { opcode: 1063, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyj
    _detail_customcursors: { opcode: 882, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyl
    _detail_idleanims: { opcode: 871, largeOperand: false },
    // 783 obf: bootstrap.bfl._qym
    _detail_groundblending: { opcode: 215, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyn
    _detail_toolkit: { opcode: 569, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyp
    _detail_toolkit_default: { opcode: 32, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyq
    _detail_cpuusage: { opcode: 346, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyr
    _detail_texturing: { opcode: 1011, largeOperand: false },
    // 783 obf: bootstrap.bfl._qys
    _detail_maxscreensize: { opcode: 903, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyt
    _detail_speechvol: { opcode: 459, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyv
    _detail_loginvol: { opcode: 242, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyx
    _detail_loadingscreentype: { opcode: 695, largeOperand: false },
    // 783 obf: bootstrap.bfl._qyz
    _detail_drawdistance: { opcode: 616, largeOperand: false },
    // 783 obf: bootstrap.bfl._qza
    _detail_skydetail: { opcode: 184, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzb
    _detail_animdetail: { opcode: 408, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzd
    _detail_diskcachesize: { opcode: 538, largeOperand: false },
    // 783 obf: bootstrap.bfl._qze
    _viewport_setfov: { opcode: 393, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzf
    _viewport_setzoom: { opcode: 826, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzg
    _viewport_clampfov: { opcode: 966, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzh
    _worldlist_sort: { opcode: 280, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzj
    _worldlist_autoworld: { opcode: 358, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzl
    _worldlist_pingworlds: { opcode: 1080, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzm
    field_734: { opcode: 604, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzn
    field_735: { opcode: 953, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzp
    field_736: { opcode: 501, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzr
    field_737: { opcode: 815, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzs
    field_738: { opcode: 1020, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzt
    field_739: { opcode: 161, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzv
    field_740: { opcode: 914, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzw
    field_741: { opcode: 795, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzx
    field_742: { opcode: 522, largeOperand: false },
    // 783 obf: bootstrap.bfl._qzy
    field_743: { opcode: 331, largeOperand: false },
    // 783 obf: bootstrap.bfl._raa
    field_744: { opcode: 322, largeOperand: false },
    // 783 obf: bootstrap.bfl._rac
    _if_debug_target: { opcode: 575, largeOperand: false },
    // 783 obf: bootstrap.bfl._rae
    _force_interface_drag: { opcode: 30, largeOperand: false },
    // 783 obf: bootstrap.bfl._rag
    _cancel_interface_drag: { opcode: 620, largeOperand: false },
    // 783 obf: bootstrap.bfl._rai
    _targetmode_active: { opcode: 971, largeOperand: false },
    // 783 obf: bootstrap.bfl._rak
    _targetmode_cancel: { opcode: 700, largeOperand: false },
    // 783 obf: bootstrap.bfl._ram
    _autosetup_sethigh: { opcode: 858, largeOperand: false },
    // 783 obf: bootstrap.bfl._ran
    _autosetup_setmedium: { opcode: 248, largeOperand: false },
    // 783 obf: bootstrap.bfl._rao
    _autosetup_setlow: { opcode: 482, largeOperand: false },
    // 783 obf: bootstrap.bfl._rap
    _autosetup_setmin: { opcode: 526, largeOperand: false },
    // 783 obf: bootstrap.bfl._raq
    _autosetup_setcustom: { opcode: 245, largeOperand: false },
    // 783 obf: bootstrap.bfl._rar
    _autosetup_blackflaglast: { opcode: 117, largeOperand: false },
    // 783 obf: bootstrap.bfl._ras
    field_745: { opcode: 163, largeOperand: false },
    // 783 obf: bootstrap.bfl._rau
    field_746: { opcode: 838, largeOperand: false },
    // 783 obf: bootstrap.bfl._raw
    field_747: { opcode: 356, largeOperand: false },
    // 783 obf: bootstrap.bfl._rax
    _video_advert_force_remove: { opcode: 387, largeOperand: false },
    // 783 obf: bootstrap.bfl._raz
    _video_advert_allow_skip: { opcode: 639, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbb
    field_748: { opcode: 237, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbd
    field_749: { opcode: 1128, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbf
    field_750: { opcode: 329, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbg
    field_751: { opcode: 25, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbh
    _bug_report: { opcode: 755, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbj
    field_752: { opcode: 1123, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbk
    _cc_find: { opcode: 138, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbm
    _if_find: { opcode: 333, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbo
    _cc_getx: { opcode: 302, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbq
    _cc_gety: { opcode: 41, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbr
    _cc_getwidth: { opcode: 667, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbt
    _cc_getheight: { opcode: 59, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbv
    _cc_gethide: { opcode: 675, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbw
    _cc_getlayer: { opcode: 568, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbx
    _cc_getparentlayer: { opcode: 711, largeOperand: false },
    // 783 obf: bootstrap.bfl._rbz
    _cc_getcolour: { opcode: 173, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcb
    _cc_getscrollx: { opcode: 898, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcd
    _cc_getscrolly: { opcode: 998, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcf
    _cc_gettext: { opcode: 824, largeOperand: false },
    // 783 obf: bootstrap.bfl._rch
    _cc_getscrollwidth: { opcode: 33, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcj
    _cc_getscrollheight: { opcode: 71, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcl
    _cc_getmodelzoom: { opcode: 781, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcn
    _cc_getmodelangle_x: { opcode: 104, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcp
    _cc_getmodelangle_z: { opcode: 519, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcq
    _cc_getmodelangle_y: { opcode: 752, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcs
    _cc_gettrans: { opcode: 672, largeOperand: false },
    // 783 obf: bootstrap.bfl._rct
    _cc_getmodelxof: { opcode: 70, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcu
    _cc_getmodelyof: { opcode: 719, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcv
    _cc_getgraphic: { opcode: 956, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcx
    _cc_param: { opcode: 617, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcy
    _cc_get2dangle: { opcode: 105, largeOperand: false },
    // 783 obf: bootstrap.bfl._rcz
    _cc_getmodel: { opcode: 259, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdb
    _cc_getfontgraphic: { opcode: 338, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdc
    _cc_getgraphicdimensions: { opcode: 941, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdd
    field_753: { opcode: 412, largeOperand: false },
    // 783 obf: bootstrap.bfl._rde
    field_754: { opcode: 180, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdg
    field_755: { opcode: 141, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdi
    _cc_getid: { opcode: 295, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdk
    _cc_gettargetmask: { opcode: 146, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdm
    _cc_getop: { opcode: 959, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdn
    _cc_getopbase: { opcode: 828, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdo
    _cc_getcharindexatpos: { opcode: 499, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdp
    _cc_getcharposatindex: { opcode: 950, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdq
    _if_getx: { opcode: 900, largeOperand: false },
    // 783 obf: bootstrap.bfl._rds
    _if_gety: { opcode: 979, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdt
    _if_getwidth: { opcode: 176, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdv
    _if_getheight: { opcode: 281, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdw
    _if_gethide: { opcode: 267, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdx
    _if_getlayer: { opcode: 170, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdy
    _if_getparentlayer: { opcode: 641, largeOperand: false },
    // 783 obf: bootstrap.bfl._rdz
    _if_getcolour: { opcode: 972, largeOperand: false },
    // 783 obf: bootstrap.bfl._reb
    _if_getscrollx: { opcode: 365, largeOperand: false },
    // 783 obf: bootstrap.bfl._rec
    _if_getscrolly: { opcode: 77, largeOperand: false },
    // 783 obf: bootstrap.bfl._ree
    _if_gettext: { opcode: 601, largeOperand: false },
    // 783 obf: bootstrap.bfl._reg
    _if_getscrollwidth: { opcode: 990, largeOperand: false },
    // 783 obf: bootstrap.bfl._reh
    _if_getscrollheight: { opcode: 833, largeOperand: false },
    // 783 obf: bootstrap.bfl._rej
    _if_getmodelzoom: { opcode: 155, largeOperand: false },
    // 783 obf: bootstrap.bfl._rek
    _if_getmodelangle_x: { opcode: 919, largeOperand: false },
    // 783 obf: bootstrap.bfl._rem
    _if_getmodelangle_z: { opcode: 766, largeOperand: false },
    // 783 obf: bootstrap.bfl._ren
    _if_getmodelangle_y: { opcode: 1088, largeOperand: false },
    // 783 obf: bootstrap.bfl._rep
    _if_gettrans: { opcode: 993, largeOperand: false },
    // 783 obf: bootstrap.bfl._rer
    _if_getmodelxof: { opcode: 413, largeOperand: false },
    // 783 obf: bootstrap.bfl._reu
    _if_getmodelyof: { opcode: 455, largeOperand: false },
    // 783 obf: bootstrap.bfl._rew
    _if_getgraphic: { opcode: 1032, largeOperand: false },
    // 783 obf: bootstrap.bfl._rey
    _if_get2dangle: { opcode: 661, largeOperand: false },
    // 783 obf: bootstrap.bfl._rez
    _if_getmodel: { opcode: 14, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfb
    _if_getfontgraphic: { opcode: 825, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfc
    _if_getgraphicdimensions: { opcode: 559, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfe
    field_756: { opcode: 699, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfg
    field_757: { opcode: 159, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfh
    field_758: { opcode: 1110, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfi
    _if_hassub: { opcode: 917, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfk
    _if_getnextsubid: { opcode: 223, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfm
    _if_hassubmodal: { opcode: 524, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfo
    _if_hassuboverlay: { opcode: 1031, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfp
    _if_gettargetmask: { opcode: 198, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfq
    _if_getop: { opcode: 605, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfs
    _if_getopbase: { opcode: 40, largeOperand: false },
    // 783 obf: bootstrap.bfl._rft
    _if_getcharindexatpos: { opcode: 194, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfu
    _if_getcharposatindex: { opcode: 385, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfv
    _clientclock: { opcode: 29, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfx
    _inv_getobj: { opcode: 796, largeOperand: false },
    // 783 obf: bootstrap.bfl._rfz
    _inv_getnum: { opcode: 715, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgc
    _inv_total: { opcode: 199, largeOperand: false },
    // 783 obf: bootstrap.bfl._rge
    _inv_totalcat: { opcode: 320, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgf
    _inv_size: { opcode: 548, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgg
    _inv_stockbase: { opcode: 748, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgh
    _stat: { opcode: 357, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgi
    _stat_base: { opcode: 164, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgk
    _stat_visible_xp: { opcode: 270, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgl
    _stat_base_actual: { opcode: 511, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgm
    _stat_visible_xp_actual: { opcode: 805, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgo
    _facing_fine: { opcode: 276, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgp
    _coord: { opcode: 632, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgq
    _coordx: { opcode: 986, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgs
    _coordy: { opcode: 1056, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgt
    _coordz: { opcode: 994, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgu
    _coord_fine: { opcode: 496, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgw
    _coordx_fine: { opcode: 772, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgy
    _coordy_fine: { opcode: 441, largeOperand: false },
    // 783 obf: bootstrap.bfl._rgz
    _coordz_fine: { opcode: 102, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhb
    _coordlevel_fine: { opcode: 311, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhc
    _movecoord_fine: { opcode: 835, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhe
    _coord_gridtofine: { opcode: 1117, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhf
    _coord_finetogrid: { opcode: 360, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhh
    field_759: { opcode: 391, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhj
    field_760: { opcode: 474, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhk
    _map_members: { opcode: 370, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhl
    field_761: { opcode: 552, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhm
    _map_loadedpercent: { opcode: 419, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhn
    _invother_getobj: { opcode: 1043, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhp
    _invother_getnum: { opcode: 1091, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhq
    _invother_total: { opcode: 1006, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhs
    _staffmodlevel: { opcode: 727, largeOperand: false },
    // 783 obf: bootstrap.bfl._rht
    _reboottimer: { opcode: 411, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhv
    _map_world: { opcode: 312, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhw
    _runenergy_visible: { opcode: 535, largeOperand: false },
    // 783 obf: bootstrap.bfl._rhy
    _runweight_visible: { opcode: 47, largeOperand: false },
    // 783 obf: bootstrap.bfl._ria
    field_762: { opcode: 989, largeOperand: false },
    // 783 obf: bootstrap.bfl._rib
    field_763: { opcode: 718, largeOperand: false },
    // 783 obf: bootstrap.bfl._ric
    _playermember: { opcode: 18, largeOperand: false },
    // 783 obf: bootstrap.bfl._rid
    _comlevel_active: { opcode: 754, largeOperand: false },
    // 783 obf: bootstrap.bfl._rie
    _gender: { opcode: 790, largeOperand: false },
    // 783 obf: bootstrap.bfl._rif
    _map_quickchat: { opcode: 701, largeOperand: false },
    // 783 obf: bootstrap.bfl._rig
    _inv_freespace: { opcode: 44, largeOperand: false },
    // 783 obf: bootstrap.bfl._rii
    _inv_totalparam: { opcode: 116, largeOperand: false },
    // 783 obf: bootstrap.bfl._rik
    _inv_totalparam_stack: { opcode: 328, largeOperand: false },
    // 783 obf: bootstrap.bfl._ril
    _map_lang: { opcode: 403, largeOperand: false },
    // 783 obf: bootstrap.bfl._rin
    _movecoord: { opcode: 673, largeOperand: false },
    // 783 obf: bootstrap.bfl._rio
    _affiliate: { opcode: 460, largeOperand: false },
    // 783 obf: bootstrap.bfl._riq
    _profile_cpu: { opcode: 344, largeOperand: false },
    // 783 obf: bootstrap.bfl._rir
    _playerdemo: { opcode: 668, largeOperand: false },
    // 783 obf: bootstrap.bfl._rit
    _applet_hasfocus: { opcode: 983, largeOperand: false },
    // 783 obf: bootstrap.bfl._riv
    _frombilling: { opcode: 143, largeOperand: false },
    // 783 obf: bootstrap.bfl._rix
    _get_mousex: { opcode: 810, largeOperand: false },
    // 783 obf: bootstrap.bfl._riy
    _get_mousey: { opcode: 400, largeOperand: false },
    // 783 obf: bootstrap.bfl._riz
    _get_active_minimenu_entry: { opcode: 958, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjb
    _get_second_minimenu_entry: { opcode: 93, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjd
    _get_minimenu_length: { opcode: 830, largeOperand: false },
    // 783 obf: bootstrap.bfl._rje
    field_764: { opcode: 1082, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjf
    field_765: { opcode: 304, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjh
    _get_currentcursor: { opcode: 834, largeOperand: false },
    // 783 obf: bootstrap.bfl._rji
    _get_selfyangle: { opcode: 467, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjk
    _map_isowner: { opcode: 688, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjm
    _get_mousebuttons: { opcode: 327, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjo
    _self_player_uid: { opcode: 669, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjq
    _get_minimenu_target: { opcode: 721, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjs
    field_766: { opcode: 634, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjt
    field_767: { opcode: 845, largeOperand: false },
    // 783 obf: bootstrap.bfl._rju
    field_768: { opcode: 354, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjv
    field_769: { opcode: 610, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjx
    _enum_getoutputcount: { opcode: 315, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjy
    field_770: { opcode: 813, largeOperand: false },
    // 783 obf: bootstrap.bfl._rjz
    field_771: { opcode: 431, largeOperand: false },
    // 783 obf: bootstrap.bfl._rka
    field_772: { opcode: 856, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkc
    field_773: { opcode: 560, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkd
    _friend_count: { opcode: 80, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkf
    _friend_getname: { opcode: 857, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkh
    _friend_getworld: { opcode: 139, largeOperand: false },
    // 783 obf: bootstrap.bfl._rki
    _friend_getrank: { opcode: 644, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkk
    _friend_getnotes: { opcode: 1093, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkm
    _friend_getworldflags: { opcode: 266, largeOperand: false },
    // 783 obf: bootstrap.bfl._rko
    _friend_test: { opcode: 123, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkq
    _friend_getworldname: { opcode: 563, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkr
    _clan_getchatdisplayname: { opcode: 794, largeOperand: false },
    // 783 obf: bootstrap.bfl._rks
    _clan_getchatcount: { opcode: 115, largeOperand: false },
    // 783 obf: bootstrap.bfl._rku
    _clan_getchatusername: { opcode: 183, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkv
    _clan_getchatuserworld: { opcode: 154, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkw
    _clan_getchatuserrank: { opcode: 984, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkx
    _clan_getchatminkick: { opcode: 286, largeOperand: false },
    // 783 obf: bootstrap.bfl._rkz
    _clan_getchatrank: { opcode: 222, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlb
    field_774: { opcode: 582, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlc
    _ignore_getname: { opcode: 1036, largeOperand: false },
    // 783 obf: bootstrap.bfl._rld
    _ignore_getnotes: { opcode: 406, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlf
    _ignore_test: { opcode: 434, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlg
    _clan_isself: { opcode: 916, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlh
    _clan_getchatownername: { opcode: 371, largeOperand: false },
    // 783 obf: bootstrap.bfl._rli
    _clan_getchatuserworldname: { opcode: 842, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlj
    _friend_platform: { opcode: 326, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlk
    _friend_getslotfromname: { opcode: 316, largeOperand: false },
    // 783 obf: bootstrap.bfl._rll
    _ignore_getslotfromname: { opcode: 299, largeOperand: false },
    // 783 obf: bootstrap.bfl._rln
    _playercountry: { opcode: 554, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlp
    _ignore_is_temp: { opcode: 373, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlq
    _clan_getchatusername_unfiltered: { opcode: 31, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlr
    _ignore_getname_unfiltered: { opcode: 961, largeOperand: false },
    // 783 obf: bootstrap.bfl._rls
    _friend_is_referrer: { opcode: 69, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlt
    _friend_is_referred: { opcode: 1102, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlu
    _activeclansettings_find_listened: { opcode: 282, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlw
    _activeclansettings_find_affined: { opcode: 5, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlx
    _activeclansettings_getclanname: { opcode: 348, largeOperand: false },
    // 783 obf: bootstrap.bfl._rlz
    _activeclansettings_getallowunaffined: { opcode: 618, largeOperand: false },
    // 783 obf: bootstrap.bfl._rma
    _activeclansettings_getranktalk: { opcode: 231, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmc
    _activeclansettings_getrankkick: { opcode: 1050, largeOperand: false },
    // 783 obf: bootstrap.bfl._rme
    _activeclansettings_getranklootshare: { opcode: 544, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmg
    _activeclansettings_getcoinshare: { opcode: 437, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmh
    _activeclansettings_getaffinedcount: { opcode: 398, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmj
    _activeclansettings_getaffineddisplayname: { opcode: 268, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmk
    _activeclansettings_getaffinedrank: { opcode: 390, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmm
    _activeclansettings_getaffinedmuted: { opcode: 732, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmn
    _activeclansettings_getbannedcount: { opcode: 392, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmp
    _activeclansettings_getbanneddisplayname: { opcode: 436, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmq
    _activeclansettings_getaffinedextrainfo: { opcode: 859, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmr
    _activeclansettings_getcurrentowner_slot: { opcode: 172, largeOperand: false },
    // 783 obf: bootstrap.bfl._rms
    _activeclansettings_getreplacementowner_slot: { opcode: 212, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmu
    _activeclansettings_getaffinedslot: { opcode: 870, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmw
    _activeclansettings_getsortedaffinedslot: { opcode: 1012, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmx
    _activeclansettings_getaffinedjoinruneday: { opcode: 206, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmy
    _activeclanchannel_find_listened: { opcode: 84, largeOperand: false },
    // 783 obf: bootstrap.bfl._rmz
    _activeclanchannel_find_affined: { opcode: 313, largeOperand: false },
    // 783 obf: bootstrap.bfl._rna
    _activeclanchannel_getclanname: { opcode: 73, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnc
    _activeclanchannel_getrankkick: { opcode: 255, largeOperand: false },
    // 783 obf: bootstrap.bfl._rne
    _activeclanchannel_getranktalk: { opcode: 734, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnf
    _activeclanchannel_getusercount: { opcode: 636, largeOperand: false },
    // 783 obf: bootstrap.bfl._rng
    _activeclanchannel_getuserdisplayname: { opcode: 487, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnh
    _activeclanchannel_getuserrank: { opcode: 615, largeOperand: false },
    // 783 obf: bootstrap.bfl._rni
    _activeclanchannel_getuserworld: { opcode: 1116, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnk
    _activeclanchannel_getuserslot: { opcode: 165, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnl
    _activeclanchannel_getsorteduserslot: { opcode: 650, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnn
    _clanprofile_find: { opcode: 120, largeOperand: false },
    // 783 obf: bootstrap.bfl._rno
    field_775: { opcode: 640, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnp
    field_776: { opcode: 372, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnq
    field_777: { opcode: 28, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnr
    field_778: { opcode: 589, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnt
    field_779: { opcode: 11, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnu
    field_780: { opcode: 783, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnv
    field_781: { opcode: 1114, largeOperand: false },
    // 783 obf: bootstrap.bfl._rnw
    field_782: { opcode: 973, largeOperand: false },
    // 783 obf: bootstrap.bfl._rny
    field_783: { opcode: 290, largeOperand: false },
    // 783 obf: bootstrap.bfl._roa
    field_784: { opcode: 36, largeOperand: false },
    // 783 obf: bootstrap.bfl._rob
    _add: { opcode: 65, largeOperand: false },
    // 783 obf: bootstrap.bfl._roc
    _sub: { opcode: 378, largeOperand: false },
    // 783 obf: bootstrap.bfl._rod
    _multiply: { opcode: 319, largeOperand: false },
    // 783 obf: bootstrap.bfl._rof
    _divide: { opcode: 181, largeOperand: false },
    // 783 obf: bootstrap.bfl._roh
    _random: { opcode: 39, largeOperand: false },
    // 783 obf: bootstrap.bfl._roj
    _randominc: { opcode: 287, largeOperand: false },
    // 783 obf: bootstrap.bfl._rok
    _interpolate: { opcode: 657, largeOperand: false },
    // 783 obf: bootstrap.bfl._rol
    _addpercent: { opcode: 1016, largeOperand: false },
    // 783 obf: bootstrap.bfl._rom
    _setbit: { opcode: 229, largeOperand: false },
    // 783 obf: bootstrap.bfl._roo
    _clearbit: { opcode: 742, largeOperand: false },
    // 783 obf: bootstrap.bfl._roq
    _testbit: { opcode: 513, largeOperand: false },
    // 783 obf: bootstrap.bfl._ros
    _modulo: { opcode: 820, largeOperand: false },
    // 783 obf: bootstrap.bfl._rot
    _pow: { opcode: 1001, largeOperand: false },
    // 783 obf: bootstrap.bfl._rov
    _invpow: { opcode: 913, largeOperand: false },
    // 783 obf: bootstrap.bfl._rox
    _and: { opcode: 1044, largeOperand: false },
    // 783 obf: bootstrap.bfl._roy
    _or: { opcode: 629, largeOperand: false },
    // 783 obf: bootstrap.bfl._roz
    _min: { opcode: 1026, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpa
    _max: { opcode: 6, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpc
    _scale: { opcode: 694, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpe
    _random_sound_pitch: { opcode: 1004, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpf
    _hsvtorgb: { opcode: 682, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpg
    _not: { opcode: 596, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpi
    _append_num: { opcode: 324, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpj
    _append: { opcode: 277, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpl
    _append_signnum: { opcode: 125, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpm
    _get_col_tag: { opcode: 90, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpn
    _lowercase: { opcode: 112, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpo
    _fromdate: { opcode: 537, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpq
    _text_gender: { opcode: 87, largeOperand: false },
    // 783 obf: bootstrap.bfl._rps
    _tostring: { opcode: 303, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpu
    _compare: { opcode: 944, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpw
    field_785: { opcode: 288, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpx
    field_786: { opcode: 269, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpy
    _text_switch: { opcode: 339, largeOperand: false },
    // 783 obf: bootstrap.bfl._rpz
    _escape: { opcode: 239, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqa
    _append_char: { opcode: 1118, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqc
    _char_isprintable: { opcode: 927, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqe
    _char_isalphanumeric: { opcode: 969, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqg
    _char_isalpha: { opcode: 17, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqh
    _char_isnumeric: { opcode: 345, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqi
    _string_length: { opcode: 271, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqk
    _substring: { opcode: 453, largeOperand: false },
    // 783 obf: bootstrap.bfl._rql
    field_787: { opcode: 488, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqn
    _string_indexof_char: { opcode: 342, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqp
    _string_indexof_string: { opcode: 999, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqr
    _char_tolowercase: { opcode: 613, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqs
    _char_touppercase: { opcode: 153, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqu
    _tostring_localised: { opcode: 943, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqw
    field_788: { opcode: 377, largeOperand: false },
    // 783 obf: bootstrap.bfl._rqy
    _string_distance: { opcode: 572, largeOperand: false },
    // 783 obf: bootstrap.bfl._rra
    _format_datetime_from_minutes: { opcode: 716, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrb
    _clanforumqfc_tostring: { opcode: 698, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrd
    _oc_name: { opcode: 611, largeOperand: false },
    // 783 obf: bootstrap.bfl._rre
    _oc_op: { opcode: 1070, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrf
    _oc_iop: { opcode: 942, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrg
    _oc_cost: { opcode: 696, largeOperand: false },
    // 783 obf: bootstrap.bfl._rri
    _oc_stackable: { opcode: 741, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrk
    _oc_category: { opcode: 633, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrm
    field_789: { opcode: 376, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrn
    field_790: { opcode: 728, largeOperand: false },
    // 783 obf: bootstrap.bfl._rro
    field_791: { opcode: 985, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrp
    field_792: { opcode: 232, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrq
    field_793: { opcode: 899, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrs
    _oc_members: { opcode: 1125, largeOperand: false },
    // 783 obf: bootstrap.bfl._rru
    _oc_param: { opcode: 952, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrv
    _oc_icursor: { opcode: 318, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrw
    _oc_multistacksize: { opcode: 722, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrx
    _oc_find: { opcode: 151, largeOperand: false },
    // 783 obf: bootstrap.bfl._rrz
    _oc_findnext: { opcode: 285, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsa
    _oc_minimenu_colour_overridden: { opcode: 121, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsb
    _oc_minimenu_colour: { opcode: 780, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsc
    _nc_param: { opcode: 580, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsd
    _lc_param: { opcode: 1028, largeOperand: false },
    // 783 obf: bootstrap.bfl._rse
    _struct_param: { opcode: 860, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsf
    _seq_param: { opcode: 737, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsg
    _bas_getanim_ready: { opcode: 935, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsi
    _chat_getfilter_public: { opcode: 558, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsk
    field_794: { opcode: 595, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsm
    field_795: { opcode: 12, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsn
    _chat_getfilter_private: { opcode: 880, largeOperand: false },
    // 783 obf: bootstrap.bfl._rso
    _chat_playername: { opcode: 3, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsq
    _chat_getfilter_trade: { opcode: 978, largeOperand: false },
    // 783 obf: bootstrap.bfl._rss
    _chat_gethistorylength: { opcode: 213, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsu
    _chat_getnextuid: { opcode: 130, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsw
    _chat_getprevuid: { opcode: 509, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsx
    _chat_playername_unfiltered: { opcode: 573, largeOperand: false },
    // 783 obf: bootstrap.bfl._rsz
    _chatcat_getdesc: { opcode: 407, largeOperand: false },
    // 783 obf: bootstrap.bfl._rta
    _chatcat_getsubcatcount: { opcode: 1048, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtc
    _chatcat_getsubcat: { opcode: 1009, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtd
    _chatcat_getphrasecount: { opcode: 934, largeOperand: false },
    // 783 obf: bootstrap.bfl._rte
    _chatcat_getphrase: { opcode: 76, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtf
    _chatphrase_gettext: { opcode: 415, largeOperand: false },
    // 783 obf: bootstrap.bfl._rth
    _chatphrase_getautoresponsecount: { opcode: 609, largeOperand: false },
    // 783 obf: bootstrap.bfl._rti
    _chatphrase_getautoresponse: { opcode: 1077, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtj
    _chatcat_getsubcatshortcut: { opcode: 520, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtl
    _chatcat_getphraseshortcut: { opcode: 1023, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtn
    _chatcat_findsubcatbyshortcut: { opcode: 470, largeOperand: false },
    // 783 obf: bootstrap.bfl._rto
    _chatcat_findphrasebyshortcut: { opcode: 142, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtq
    _chatphrase_getdynamiccommandcount: { opcode: 881, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtr
    _chatphrase_getdynamiccommand: { opcode: 980, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtt
    _chatphrase_getdynamiccommandparam_enum: { opcode: 1108, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtu
    _chatphrase_find: { opcode: 995, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtw
    _chatphrase_findnext: { opcode: 1040, largeOperand: false },
    // 783 obf: bootstrap.bfl._rty
    _keyheld_alt: { opcode: 486, largeOperand: false },
    // 783 obf: bootstrap.bfl._rtz
    _keyheld_ctrl: { opcode: 1042, largeOperand: false },
    // 783 obf: bootstrap.bfl._rub
    _keyheld_shift: { opcode: 359, largeOperand: false },
    // 783 obf: bootstrap.bfl._ruc
    _worldmap_3dview_active: { opcode: 840, largeOperand: false },
    // 783 obf: bootstrap.bfl._rue
    _worldmap_3dview_getcoordfine: { opcode: 298, largeOperand: false },
    // 783 obf: bootstrap.bfl._rug
    _worldmap_3dview_getloddistance: { opcode: 768, largeOperand: false },
    // 783 obf: bootstrap.bfl._ruh
    _worldmap_getcategorypriority: { opcode: 710, largeOperand: false },
    // 783 obf: bootstrap.bfl._ruj
    _worldmap_3dview_gettextfont: { opcode: 355, largeOperand: false },
    // 783 obf: bootstrap.bfl._ruk
    _worldmap_3dview_getscreenposition: { opcode: 396, largeOperand: false },
    // 783 obf: bootstrap.bfl._rul
    _worldmap_getdisabletextsize: { opcode: 738, largeOperand: false },
    // 783 obf: bootstrap.bfl._rum
    _worldmap_getdisabletype: { opcode: 98, largeOperand: false },
    // 783 obf: bootstrap.bfl._ruo
    _worldmap_getzoom: { opcode: 505, largeOperand: false },
    // 783 obf: bootstrap.bfl._ruq
    _worldmap_getmap: { opcode: 723, largeOperand: false },
    // 783 obf: bootstrap.bfl._rus
    _worldmap_getmapname: { opcode: 57, largeOperand: false },
    // 783 obf: bootstrap.bfl._ruu
    _worldmap_getsize: { opcode: 924, largeOperand: false },
    // 783 obf: bootstrap.bfl._ruw
    _worldmap_getdisplayposition: { opcode: 100, largeOperand: false },
    // 783 obf: bootstrap.bfl._ruy
    _worldmap_getconfigorigin: { opcode: 561, largeOperand: false },
    // 783 obf: bootstrap.bfl._rva
    _worldmap_getconfigsize: { opcode: 679, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvb
    _worldmap_getconfigbounds: { opcode: 1067, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvc
    _worldmap_listelement_start: { opcode: 839, largeOperand: false },
    // 783 obf: bootstrap.bfl._rve
    _worldmap_listelement_next: { opcode: 185, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvg
    _worldmap_coordinmap: { opcode: 21, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvh
    _worldmap_getconfigzoom: { opcode: 792, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvj
    _worldmap_isloaded: { opcode: 531, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvk
    _worldmap_getsourceposition: { opcode: 814, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvm
    _worldmap_getdisplaycoord: { opcode: 442, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvn
    _worldmap_getsourcecoord: { opcode: 829, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvp
    _worldmap_getdisableelements: { opcode: 426, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvq
    _worldmap_getdisableelementcategory: { opcode: 931, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvr
    _worldmap_getdisableelement: { opcode: 683, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvs
    _worldmap_getcurrentmap: { opcode: 703, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvu
    _worldmap_findnearestelement: { opcode: 188, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvv
    _fullscreen_enter: { opcode: 1019, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvx
    _fullscreen_modecount: { opcode: 451, largeOperand: false },
    // 783 obf: bootstrap.bfl._rvy
    _fullscreen_getmode: { opcode: 592, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwa
    _fullscreen_lastmode: { opcode: 1097, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwc
    _getwindowmode: { opcode: 658, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwd
    _getdefaultwindowmode: { opcode: 1017, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwf
    _spline_length: { opcode: 1126, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwg
    field_796: { opcode: 260, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwh
    _minimenuopen: { opcode: 272, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwj
    _getclipboard: { opcode: 27, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwk
    field_797: { opcode: 599, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwm
    field_798: { opcode: 720, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwn
    field_799: { opcode: 1129, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwp
    _is_gamescreen_state: { opcode: 238, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwr
    field_800: { opcode: 724, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwt
    field_801: { opcode: 997, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwu
    field_802: { opcode: 547, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwv
    _cam_getangle_xa: { opcode: 128, largeOperand: false },
    // 783 obf: bootstrap.bfl._rww
    _cam_getangle_ya: { opcode: 1058, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwx
    _cam_getfollowheight: { opcode: 912, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwy
    _cam2_getcontrolmode: { opcode: 988, largeOperand: false },
    // 783 obf: bootstrap.bfl._rwz
    _cam2_getlookatmode: { opcode: 177, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxa
    _cam2_getpositionmode: { opcode: 637, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxc
    _cam2_getpositionentity_angleoffsets: { opcode: 1003, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxd
    field_803: { opcode: 8, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxf
    _cam2_getpositionentity_lookatangleoffsets: { opcode: 767, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxg
    _cam2_getpositionentity_lookatangle: { opcode: 140, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxh
    _cam2_getpositionentity_lookatdistance: { opcode: 663, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxj
    _cam2_addeffect_ztilt: { opcode: 336, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxl
    _cam2_isenabled: { opcode: 308, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxn
    _cam2_legacycam_ready: { opcode: 250, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxp
    _cam_modeisfollowplayer: { opcode: 664, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxr
    _login_reply: { opcode: 1099, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxt
    _login_hoptime: { opcode: 196, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxu
    _login_ban_duration: { opcode: 60, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxw
    _create_reply: { opcode: 445, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxy
    _create_email_validate_reply: { opcode: 1, largeOperand: false },
    // 783 obf: bootstrap.bfl._rxz
    _create_name_validate_reply: { opcode: 214, largeOperand: false },
    // 783 obf: bootstrap.bfl._rya
    _create_suggest_name_reply: { opcode: 81, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryb
    _create_connect_reply: { opcode: 109, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryd
    _login_disallowresult: { opcode: 1090, largeOperand: false },
    // 783 obf: bootstrap.bfl._rye
    _lobby_entergamereply: { opcode: 293, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryg
    _lobby_enterlobbyreply: { opcode: 798, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryi
    field_804: { opcode: 297, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryk
    field_805: { opcode: 1071, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryl
    _create_under13: { opcode: 598, largeOperand: false },
    // 783 obf: bootstrap.bfl._rym
    _login_last_transfer_reply: { opcode: 1045, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryo
    _login_inprogress: { opcode: 751, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryp
    _login_queue_position: { opcode: 816, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryr
    _login_disallowtrigger: { opcode: 129, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryt
    _create_get_email: { opcode: 114, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryv
    _login_accountappeal: { opcode: 774, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryw
    _detailget_brightness: { opcode: 2, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryx
    field_806: { opcode: 740, largeOperand: false },
    // 783 obf: bootstrap.bfl._ryz
    _detailget_grounddecor_on: { opcode: 127, largeOperand: false },
    // 783 obf: bootstrap.bfl._rza
    _detailget_idleanims_many: { opcode: 16, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzc
    _detailget_flickering_on: { opcode: 187, largeOperand: false },
    // 783 obf: bootstrap.bfl._rze
    _detailget_spotshadows_on: { opcode: 205, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzg
    _detailget_hardshadows: { opcode: 292, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzh
    _detailget_shadowquality: { opcode: 896, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzi
    _detailget_lightdetail_high: { opcode: 469, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzk
    _detailget_waterdetail_high: { opcode: 275, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzl
    _detailget_fog_on: { opcode: 386, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzn
    _detailget_antialiasing: { opcode: 24, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzp
    _detailget_antialiasing_quality: { opcode: 443, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzq
    _detailget_stereo: { opcode: 1021, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzr
    _detailget_soundvol: { opcode: 82, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzs
    _detailget_musicvol: { opcode: 591, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzt
    _detailget_bgsoundvol: { opcode: 414, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzu
    _detailget_particles: { opcode: 1060, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzw
    _detailget_antialiasing_default: { opcode: 744, largeOperand: false },
    // 783 obf: bootstrap.bfl._rzy
    _detailget_buildarea: { opcode: 66, largeOperand: false },
    // 783 obf: bootstrap.bfl._saa
    _detailget_bloom: { opcode: 485, largeOperand: false },
    // 783 obf: bootstrap.bfl._sac
    _detailget_customcursors: { opcode: 110, largeOperand: false },
    // 783 obf: bootstrap.bfl._sad
    _detailget_idleanims: { opcode: 218, largeOperand: false },
    // 783 obf: bootstrap.bfl._saf
    _detailget_groundblending: { opcode: 56, largeOperand: false },
    // 783 obf: bootstrap.bfl._sag
    _detailget_toolkit: { opcode: 760, largeOperand: false },
    // 783 obf: bootstrap.bfl._sah
    _detailget_toolkit_default: { opcode: 1076, largeOperand: false },
    // 783 obf: bootstrap.bfl._saj
    _detailget_cpuusage: { opcode: 310, largeOperand: false },
    // 783 obf: bootstrap.bfl._sak
    _detailget_texturing: { opcode: 987, largeOperand: false },
    // 783 obf: bootstrap.bfl._sal
    _detailget_performance_metric: { opcode: 982, largeOperand: false },
    // 783 obf: bootstrap.bfl._sam
    _detailget_maxscreensize: { opcode: 921, largeOperand: false },
    // 783 obf: bootstrap.bfl._san
    _detailget_speechvol: { opcode: 707, largeOperand: false },
    // 783 obf: bootstrap.bfl._sap
    _detailget_loginvol: { opcode: 1111, largeOperand: false },
    // 783 obf: bootstrap.bfl._sar
    _detailget_safemode: { opcode: 497, largeOperand: false },
    // 783 obf: bootstrap.bfl._sas
    _detailget_loadingscreentype: { opcode: 1074, largeOperand: false },
    // 783 obf: bootstrap.bfl._sat
    _detailget_orthographic: { opcode: 955, largeOperand: false },
    // 783 obf: bootstrap.bfl._sav
    _detailget_canchoosesafemode: { opcode: 20, largeOperand: false },
    // 783 obf: bootstrap.bfl._sax
    _detailget_chosesafemode: { opcode: 1055, largeOperand: false },
    // 783 obf: bootstrap.bfl._say
    _detailget_skydetail: { opcode: 662, largeOperand: false },
    // 783 obf: bootstrap.bfl._saz
    _detailget_drawdistance: { opcode: 508, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbb
    _detailget_maxdiskcachesize: { opcode: 603, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbc
    _detailget_mindiskcachesize: { opcode: 888, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbd
    _detailget_recommendeddiskcachesize: { opcode: 171, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbe
    _detailget_diskcachesize: { opcode: 351, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbg
    _detailget_animdetail: { opcode: 150, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbi
    _viewport_geteffectivesize: { opcode: 468, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbk
    _viewport_getzoom: { opcode: 72, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbm
    _viewport_getfov: { opcode: 1115, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbn
    _date_minutes: { opcode: 758, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbp
    _date_runeday: { opcode: 1122, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbr
    _date_runeday_fromdate: { opcode: 440, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbs
    _date_year: { opcode: 1109, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbu
    _date_isleapyear: { opcode: 23, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbv
    _date_runeday_todate: { opcode: 1105, largeOperand: false },
    // 783 obf: bootstrap.bfl._sbw
    _date_minutes_fromruneday: { opcode: 1038, largeOperand: false },
    // 783 obf: bootstrap.bfl._sby
    field_807: { opcode: 528, largeOperand: false },
    // 783 obf: bootstrap.bfl._sca
    _worldlist_start: { opcode: 686, largeOperand: false },
    // 783 obf: bootstrap.bfl._scb
    _worldlist_next: { opcode: 975, largeOperand: false },
    // 783 obf: bootstrap.bfl._scc
    field_808: { opcode: 865, largeOperand: false },
    // 783 obf: bootstrap.bfl._scd
    _worldlist_specific: { opcode: 54, largeOperand: false },
    // 783 obf: bootstrap.bfl._scf
    _worldlist_specific_thisworld: { opcode: 970, largeOperand: false },
    // 783 obf: bootstrap.bfl._scg
    _if_gettop: { opcode: 389, largeOperand: false },
    // 783 obf: bootstrap.bfl._sci
    _if_debug_getopenifcount: { opcode: 692, largeOperand: false },
    // 783 obf: bootstrap.bfl._scj
    _if_debug_getopenifid: { opcode: 869, largeOperand: false },
    // 783 obf: bootstrap.bfl._scl
    _if_debug_getname: { opcode: 786, largeOperand: false },
    // 783 obf: bootstrap.bfl._scm
    _if_debug_getcomcount: { opcode: 1112, largeOperand: false },
    // 783 obf: bootstrap.bfl._scn
    _if_debug_getcomname: { opcode: 447, largeOperand: false },
    // 783 obf: bootstrap.bfl._sco
    _if_debug_getservertriggers: { opcode: 821, largeOperand: false },
    // 783 obf: bootstrap.bfl._scp
    _opcount: { opcode: 428, largeOperand: false },
    // 783 obf: bootstrap.bfl._scr
    _mec_text: { opcode: 625, largeOperand: false },
    // 783 obf: bootstrap.bfl._scs
    _mec_sprite: { opcode: 819, largeOperand: false },
    // 783 obf: bootstrap.bfl._scu
    _mec_textsize: { opcode: 765, largeOperand: false },
    // 783 obf: bootstrap.bfl._scv
    _mec_category: { opcode: 75, largeOperand: false },
    // 783 obf: bootstrap.bfl._scw
    _mec_param: { opcode: 1030, largeOperand: false },
    // 783 obf: bootstrap.bfl._scy
    _userdetail_quickchat: { opcode: 901, largeOperand: false },
    // 783 obf: bootstrap.bfl._sda
    _userdetail_lobby_membership: { opcode: 216, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdb
    _userdetail_lobby_recoveryday: { opcode: 1025, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdc
    _userdetail_lobby_unreadmessages: { opcode: 788, largeOperand: false },
    // 783 obf: bootstrap.bfl._sde
    _userdetail_lobby_lastloginday: { opcode: 63, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdf
    _userdetail_lobby_lastloginaddress: { opcode: 352, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdg
    _userdetail_lobby_emailstatus: { opcode: 868, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdh
    _userdetail_lobby_ccexpiry: { opcode: 593, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdj
    _userdetail_lobby_graceexpiry: { opcode: 1066, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdl
    _userdetail_lobby_dobrequested: { opcode: 518, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdm
    _userdetail_dob: { opcode: 832, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdo
    _userdetail_lobby_membersstats: { opcode: 726, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdq
    _userdetail_lobby_playage: { opcode: 179, largeOperand: false },
    // 783 obf: bootstrap.bfl._sds
    _userdetail_lobby_jcoins_balance: { opcode: 13, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdt
    _userdetail_lobby_loyalty_balance: { opcode: 517, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdu
    _autosetup_dosetup: { opcode: 809, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdw
    _autosetup_getlevel: { opcode: 536, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdy
    field_809: { opcode: 937, largeOperand: false },
    // 783 obf: bootstrap.bfl._sdz
    _video_advert_play: { opcode: 851, largeOperand: false },
    // 783 obf: bootstrap.bfl._sea
    _video_advert_has_finished: { opcode: 811, largeOperand: false },
    // 783 obf: bootstrap.bfl._seb
    field_810: { opcode: 849, largeOperand: false },
    // 783 obf: bootstrap.bfl._sec
    field_811: { opcode: 812, largeOperand: false },
    // 783 obf: bootstrap.bfl._see
    _detailcanmod_grounddecor: { opcode: 583, largeOperand: false },
    // 783 obf: bootstrap.bfl._sef
    _detailcanmod_spotshadows: { opcode: 1022, largeOperand: false },
    // 783 obf: bootstrap.bfl._seg
    _detailcanmod_hardshadows: { opcode: 227, largeOperand: false },
    // 783 obf: bootstrap.bfl._sei
    _detailcanmod_shadowquality: { opcode: 10, largeOperand: false },
    // 783 obf: bootstrap.bfl._sek
    _detailcanmod_waterdetail: { opcode: 782, largeOperand: false },
    // 783 obf: bootstrap.bfl._sel
    _detailcanmod_antialiasing: { opcode: 136, largeOperand: false },
    // 783 obf: bootstrap.bfl._sem
    _detailcanmod_antialiasing_quality: { opcode: 1075, largeOperand: false },
    // 783 obf: bootstrap.bfl._seo
    _detailcanmod_particles: { opcode: 574, largeOperand: false },
    // 783 obf: bootstrap.bfl._ses
    _detailcanmod_buildarea: { opcode: 490, largeOperand: false },
    // 783 obf: bootstrap.bfl._seu
    _detailcanmod_bloom: { opcode: 645, largeOperand: false },
    // 783 obf: bootstrap.bfl._sev
    _detailcanmod_groundblending: { opcode: 940, largeOperand: false },
    // 783 obf: bootstrap.bfl._sew
    _detailcanmod_texturing: { opcode: 930, largeOperand: false },
    // 783 obf: bootstrap.bfl._sex
    _detailcanmod_maxscreensize: { opcode: 565, largeOperand: false },
    // 783 obf: bootstrap.bfl._sey
    _detailcanmod_fog: { opcode: 750, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfa
    _detailcanmod_orthographic: { opcode: 1065, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfc
    _detailcanmod_toolkit_default: { opcode: 778, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfe
    _detailcanmod_skydetail: { opcode: 847, largeOperand: false },
    // 783 obf: bootstrap.bfl._sff
    _detailcanmod_animdetail: { opcode: 273, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfg
    _detailcanset_grounddecor: { opcode: 735, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfh
    _detailcanset_spotshadows: { opcode: 157, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfi
    _detailcanset_hardshadows: { opcode: 454, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfj
    _detailcanset_shadowquality: { opcode: 244, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfk
    _detailcanset_waterdetail: { opcode: 192, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfm
    _detailcanset_antialiasing: { opcode: 807, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfo
    _detailcanset_antialiasing_quality: { opcode: 846, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfq
    _detailcanset_particles: { opcode: 1113, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfr
    _detailcanset_buildarea: { opcode: 879, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfs
    _detailcanset_bloom: { opcode: 0, largeOperand: false },
    // 783 obf: bootstrap.bfl._sft
    _detailcanset_groundblending: { opcode: 656, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfu
    _detailcanset_texturing: { opcode: 457, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfw
    _detailcanset_maxscreensize: { opcode: 628, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfx
    _detailcanset_fog: { opcode: 49, largeOperand: false },
    // 783 obf: bootstrap.bfl._sfy
    _detailcanset_orthographic: { opcode: 193, largeOperand: false },
    // 783 obf: bootstrap.bfl._sga
    _detailcanset_toolkit_default: { opcode: 158, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgc
    _detailcanset_skydetail: { opcode: 1046, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgd
    _detailcanset_animdetail: { opcode: 525, largeOperand: false },
    // 783 obf: bootstrap.bfl._sge
    field_812: { opcode: 588, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgg
    _get_entity_say: { opcode: 424, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgh
    _get_displayname_withextras: { opcode: 103, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgi
    field_813: { opcode: 791, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgj
    _get_npc_name: { opcode: 648, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgl
    _get_npc_vislevel: { opcode: 841, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgn
    field_814: { opcode: 374, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgp
    _get_entity_screen_position: { opcode: 923, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgr
    _if_get_gamescreen: { opcode: 947, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgt
    _if_set_gamescreen_enabled: { opcode: 1015, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgu
    _get_entity_overlay_height: { opcode: 446, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgv
    _get_npc_stat: { opcode: 797, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgx
    _is_npc_active: { opcode: 452, largeOperand: false },
    // 783 obf: bootstrap.bfl._sgy
    _is_npc_visible: { opcode: 571, largeOperand: false },
    // 783 obf: bootstrap.bfl._sha
    _is_targeted_entity: { opcode: 729, largeOperand: false },
    // 783 obf: bootstrap.bfl._shb
    _npc_type: { opcode: 473, largeOperand: false },
    // 783 obf: bootstrap.bfl._shc
    _get_loc_screen_position: { opcode: 515, largeOperand: false },
    // 783 obf: bootstrap.bfl._shd
    _get_obj_screen_position: { opcode: 500, largeOperand: false },
    // 783 obf: bootstrap.bfl._she
    _get_loc_overlay_height: { opcode: 189, largeOperand: false },
    // 783 obf: bootstrap.bfl._shg
    _get_obj_overlay_height: { opcode: 770, largeOperand: false },
    // 783 obf: bootstrap.bfl._shh
    _get_loc_bounding_box: { opcode: 804, largeOperand: false },
    // 783 obf: bootstrap.bfl._shi
    _get_obj_bounding_box: { opcode: 111, largeOperand: false },
    // 783 obf: bootstrap.bfl._shj
    _get_entity_bounding_box: { opcode: 197, largeOperand: false },
    // 783 obf: bootstrap.bfl._shk
    _quest_getname: { opcode: 771, largeOperand: false },
    // 783 obf: bootstrap.bfl._shl
    _quest_getsortname: { opcode: 907, largeOperand: false },
    // 783 obf: bootstrap.bfl._shm
    _quest_type: { opcode: 1059, largeOperand: false },
    // 783 obf: bootstrap.bfl._sho
    _quest_getdifficulty: { opcode: 874, largeOperand: false },
    // 783 obf: bootstrap.bfl._shp
    _quest_getmembers: { opcode: 1086, largeOperand: false },
    // 783 obf: bootstrap.bfl._shr
    _quest_points: { opcode: 823, largeOperand: false },
    // 783 obf: bootstrap.bfl._shs
    _quest_questreq_count: { opcode: 397, largeOperand: false },
    // 783 obf: bootstrap.bfl._sht
    _quest_questreq: { opcode: 343, largeOperand: false },
    // 783 obf: bootstrap.bfl._shu
    _quest_questreq_met: { opcode: 749, largeOperand: false },
    // 783 obf: bootstrap.bfl._shv
    _quest_pointsreq: { opcode: 253, largeOperand: false },
    // 783 obf: bootstrap.bfl._shx
    _quest_pointsreq_met: { opcode: 53, largeOperand: false },
    // 783 obf: bootstrap.bfl._shy
    _quest_statreq_count: { opcode: 19, largeOperand: false },
    // 783 obf: bootstrap.bfl._sia
    _quest_statreq_stat: { opcode: 42, largeOperand: false },
    // 783 obf: bootstrap.bfl._sib
    _quest_statreq_level: { opcode: 99, largeOperand: false },
    // 783 obf: bootstrap.bfl._sic
    _quest_statreq_met: { opcode: 55, largeOperand: false },
    // 783 obf: bootstrap.bfl._sid
    _quest_varpreq_count: { opcode: 418, largeOperand: false },
    // 783 obf: bootstrap.bfl._sif
    _quest_varpreq_desc: { opcode: 876, largeOperand: false },
    // 783 obf: bootstrap.bfl._sih
    _quest_varpreq_met: { opcode: 551, largeOperand: false },
    // 783 obf: bootstrap.bfl._sij
    _quest_varbitreq_count: { opcode: 862, largeOperand: false },
    // 783 obf: bootstrap.bfl._sik
    _quest_varbitreq_desc: { opcode: 83, largeOperand: false },
    // 783 obf: bootstrap.bfl._sil
    _quest_varbitreq_met: { opcode: 337, largeOperand: false },
    // 783 obf: bootstrap.bfl._sim
    _quest_allreqmet: { opcode: 746, largeOperand: false },
    // 783 obf: bootstrap.bfl._sio
    _quest_started: { opcode: 779, largeOperand: false },
    // 783 obf: bootstrap.bfl._sip
    _quest_finished: { opcode: 217, largeOperand: false },
    // 783 obf: bootstrap.bfl._sir
    _quest_param: { opcode: 510, largeOperand: false },
    // 783 obf: bootstrap.bfl._sis
    _map_build_complete: { opcode: 827, largeOperand: false },
    // 783 obf: bootstrap.bfl._siu
    _sound_song_stop: { opcode: 1007, largeOperand: false },
    // 783 obf: bootstrap.bfl._siv
    _sound_group_start: { opcode: 1049, largeOperand: false },
    // 783 obf: bootstrap.bfl._six
    _sound_group_stop: { opcode: 542, largeOperand: false },
    // 783 obf: bootstrap.bfl._siy
    field_815: { opcode: 492, largeOperand: false },
    // 783 obf: bootstrap.bfl._siz
    _sound_mixbuss_add: { opcode: 539, largeOperand: false },
    // 783 obf: bootstrap.bfl._sja
    _sound_mixbuss_setlevel: { opcode: 890, largeOperand: false },
    // 783 obf: bootstrap.bfl._sjb
    _sound_distancefocusfilter_setparams: { opcode: 685, largeOperand: false },
    // 783 obf: bootstrap.bfl._sjd
    _preload_percent: { opcode: 444, largeOperand: false },
    // 783 obf: bootstrap.bfl._sje
    field_816: { opcode: 884, largeOperand: false },
    // 783 obf: bootstrap.bfl._sjg
    field_817: { opcode: 379, largeOperand: false },
    // 783 obf: bootstrap.bfl._sji
    field_818: { opcode: 137, largeOperand: false },
    // 783 obf: bootstrap.bfl._sjj
    _can_run_java_client: { opcode: 62, largeOperand: false },
    // 783 obf: bootstrap.bfl._sjk
    _fps_stats: { opcode: 886, largeOperand: false }
};
// 783 mapped synthetic binding
const entries: Record<string, ClientScriptOpCode> = commands;
// 783 mapped synthetic binding
let maxId = -1;
for (const key in entries) {
    const command = entries[key];
    if (command.opcode > maxId) {
        maxId = command.opcode;
    }
}

// 783 mapped synthetic binding
const byId = new Array<ClientScriptOpCode>(maxId);
// 783 mapped synthetic binding
const namesById = new Array<string>(maxId);
for (const key in entries) {
    const command = entries[key];
    byId[command.opcode] = command;
    namesById[command.opcode] = key;
}

// 783 mapped synthetic binding
// 783 obf: bootstrap.bfl
export const ClientScriptOpCode = commands as Record<keyof typeof commands, ClientScriptOpCode> & {
    field_819: number;
    field_820: ClientScriptOpCode[];
    field_821: string[];
};
// 783 obf: bootstrap.bfl._sjm
ClientScriptOpCode.field_819 = maxId;
// 783 obf: bootstrap.bfl._fmu
ClientScriptOpCode.field_820 = byId;
// 783 obf: bootstrap.bfl._fmw
ClientScriptOpCode.field_821 = namesById;

export type ClientScriptState<
    ObjectValue = string,
    LongValue = {
        // 783 obf: bootstrap._hlc
        high: number;
        // 783 obf: bootstrap._hle
        low: number;
    }
> = {
    // 783 mapped synthetic member
    readonly arraySize: Int32Array;
    // 783 mapped synthetic member
    readonly arrayData: Int32Array[];
    // 783 obf: bootstrap._uss
    readonly field_822: Int32Array;
    // 783 obf: bootstrap._tk
    field_823: number;
    // 783 obf: bootstrap._usu
    readonly field_824: ObjectValue[];
    // 783 obf: bootstrap._tn
    field_825: number;
    // 783 obf: bootstrap._usv
    readonly field_826: LongValue[];
    // 783 obf: bootstrap._usw
    field_827: number;
};
