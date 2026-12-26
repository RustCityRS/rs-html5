// 780 obf: bootstrap.bfm
export interface ClientScriptOpCode {
    // 780 obf: bootstrap.bfm._pwm
    readonly opcode: number;
    // 780 obf: bootstrap.bfm._pwn
    readonly largeOperand: boolean;

    // 780 obf: bootstrap._bce
    execute?(state: ClientScriptState): boolean | void;

    // 780 obf: bootstrap._ihz
    method_1551?(index: number, intOperands: Int32Array): void;
}

// 780 mapped synthetic binding
const commands = {
    // 780 obf: bootstrap.bfm._wj
    _push_constant_int: { opcode: 682, largeOperand: true },
    // 780 obf: bootstrap.bfm._pwp
    _push_var: { opcode: 130, largeOperand: true },
    // 780 obf: bootstrap.bfm._pwr
    _pop_var: { opcode: 869, largeOperand: true },
    // 780 obf: bootstrap.bfm._pwt
    _push_varbit: { opcode: 29, largeOperand: true },
    // 780 obf: bootstrap.bfm._pwu
    _pop_varbit: { opcode: 532, largeOperand: true },
    // 780 obf: bootstrap.bfm._pwv
    _push_constant_string: { opcode: 524, largeOperand: true },
    // 780 obf: bootstrap.bfm._pwx
    _branch: { opcode: 640, largeOperand: true },
    // 780 obf: bootstrap.bfm._pwz
    _branch_not: { opcode: 911, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxa
    _branch_equals: { opcode: 1104, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxc
    _branch_less_than: { opcode: 1099, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxe
    _branch_greater_than: { opcode: 699, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxg
    _branch_less_than_or_equals: { opcode: 914, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxi
    _branch_greater_than_or_equals: { opcode: 719, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxk
    _push_int_local: { opcode: 331, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxm
    _pop_int_local: { opcode: 656, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxo
    _push_string_local: { opcode: 448, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxq
    _pop_string_local: { opcode: 520, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxr
    _join_string: { opcode: 969, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxs
    _pop_int_discard: { opcode: 581, largeOperand: false },
    // 780 obf: bootstrap.bfm._pxt
    _pop_string_discard: { opcode: 853, largeOperand: false },
    // 780 obf: bootstrap.bfm._pxv
    _gosub_with_params: { opcode: 832, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxx
    field_1843: { opcode: 446, largeOperand: true },
    // 780 obf: bootstrap.bfm._pxz
    _push_array_int: { opcode: 929, largeOperand: true },
    // 780 obf: bootstrap.bfm._pya
    _pop_array_int: { opcode: 178, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyc
    _switch: { opcode: 131, largeOperand: true },
    // 780 obf: bootstrap.bfm._wk
    _push_long_constant: { opcode: 423, largeOperand: true },
    // 780 obf: bootstrap.bfm._pye
    _pop_long_discard: { opcode: 2, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyf
    _push_long_local: { opcode: 378, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyg
    _pop_long_local: { opcode: 900, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyi
    _long_branch_not: { opcode: 1046, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyk
    _long_branch_equals: { opcode: 168, largeOperand: true },
    // 780 obf: bootstrap.bfm._pym
    _long_branch_less_than: { opcode: 441, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyn
    _long_branch_greater_than: { opcode: 732, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyo
    _long_branch_less_than_or_equals: { opcode: 427, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyp
    _long_branch_greater_than_or_equals: { opcode: 971, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyr
    _branch_if_true: { opcode: 866, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyt
    _branch_if_false: { opcode: 654, largeOperand: true },
    // 780 obf: bootstrap.bfm._pyu
    _cc_create: { opcode: 855, largeOperand: false },
    // 780 obf: bootstrap.bfm._pyv
    _cc_delete: { opcode: 57, largeOperand: false },
    // 780 obf: bootstrap.bfm._pyw
    _cc_deleteall: { opcode: 587, largeOperand: false },
    // 780 obf: bootstrap.bfm._pyy
    field_1844: { opcode: 143, largeOperand: false },
    // 780 obf: bootstrap.bfm._pza
    _if_sendtofront: { opcode: 363, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzc
    _if_sendtoback: { opcode: 312, largeOperand: false },
    // 780 obf: bootstrap.bfm._pze
    _cc_sendtofront: { opcode: 1021, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzf
    _cc_sendtoback: { opcode: 1094, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzg
    _if_resume_pausebutton: { opcode: 452, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzi
    _cc_resume_pausebutton: { opcode: 137, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzj
    field_1845: { opcode: 924, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzl
    field_1846: { opcode: 398, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzm
    field_1847: { opcode: 1024, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzo
    field_1848: { opcode: 43, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzq
    field_1849: { opcode: 786, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzr
    field_1850: { opcode: 664, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzs
    _cc_sethide: { opcode: 1045, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzt
    field_1851: { opcode: 994, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzv
    _cc_setnoclickthrough: { opcode: 931, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzx
    _cc_setscrollpos: { opcode: 103, largeOperand: false },
    // 780 obf: bootstrap.bfm._pzy
    _cc_setcolour: { opcode: 1027, largeOperand: false },
    // 780 obf: bootstrap.bfm._qaa
    _cc_setfill: { opcode: 254, largeOperand: false },
    // 780 obf: bootstrap.bfm._qab
    _cc_settrans: { opcode: 721, largeOperand: false },
    // 780 obf: bootstrap.bfm._qac
    _cc_setlinewid: { opcode: 909, largeOperand: false },
    // 780 obf: bootstrap.bfm._qae
    _cc_setgraphic: { opcode: 1110, largeOperand: false },
    // 780 obf: bootstrap.bfm._qag
    _cc_set2dangle: { opcode: 568, largeOperand: false },
    // 780 obf: bootstrap.bfm._qah
    _cc_settiling: { opcode: 747, largeOperand: false },
    // 780 obf: bootstrap.bfm._qai
    _cc_setmodel: { opcode: 1109, largeOperand: false },
    // 780 obf: bootstrap.bfm._qak
    _cc_setmodelangle: { opcode: 997, largeOperand: false },
    // 780 obf: bootstrap.bfm._qam
    _cc_setmodelanim: { opcode: 174, largeOperand: false },
    // 780 obf: bootstrap.bfm._qao
    _cc_setmodelorthog: { opcode: 515, largeOperand: false },
    // 780 obf: bootstrap.bfm._qap
    _cc_setmodeltint: { opcode: 273, largeOperand: false },
    // 780 obf: bootstrap.bfm._qaq
    _cc_settext: { opcode: 574, largeOperand: false },
    // 780 obf: bootstrap.bfm._qas
    _cc_settextfont: { opcode: 77, largeOperand: false },
    // 780 obf: bootstrap.bfm._qau
    _cc_settextalign: { opcode: 815, largeOperand: false },
    // 780 obf: bootstrap.bfm._qba
    _cc_settextshadow: { opcode: 123, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbc
    _cc_settextantimacro: { opcode: 306, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbe
    _cc_setoutline: { opcode: 208, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbg
    _cc_setgraphicshadow: { opcode: 778, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbh
    _cc_setvflip: { opcode: 565, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbi
    _cc_sethflip: { opcode: 172, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbk
    _cc_setscrollsize: { opcode: 962, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbm
    _cc_setalpha: { opcode: 32, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbo
    _cc_setmodelzoom: { opcode: 126, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbq
    _cc_setlinedirection: { opcode: 906, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbr
    _cc_setmodelorigin: { opcode: 751, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbs
    _cc_setmaxlines: { opcode: 676, largeOperand: false },
    // 780 obf: bootstrap.bfm._qbu
    _cc_setparam_int: { opcode: 80, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcb
    _cc_setparam_string: { opcode: 935, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcc
    field_1852: { opcode: 115, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcd
    field_1853: { opcode: 477, largeOperand: false },
    // 780 obf: bootstrap.bfm._qce
    _cc_setrecol: { opcode: 865, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcf
    _cc_setretex: { opcode: 403, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcg
    _cc_setfontmono: { opcode: 1055, largeOperand: false },
    // 780 obf: bootstrap.bfm._qci
    _cc_setparam: { opcode: 329, largeOperand: false },
    // 780 obf: bootstrap.bfm._qck
    _cc_setclickmask: { opcode: 496, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcm
    _cc_setobject: { opcode: 394, largeOperand: false },
    // 780 obf: bootstrap.bfm._qco
    _cc_setnpchead: { opcode: 919, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcp
    _cc_setplayerhead_self: { opcode: 314, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcr
    _cc_setnpcmodel: { opcode: 775, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcs
    _cc_setplayermodel: { opcode: 762, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcu
    _cc_setobject_nonum: { opcode: 745, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcv
    field_1854: { opcode: 226, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcx
    field_1855: { opcode: 502, largeOperand: false },
    // 780 obf: bootstrap.bfm._qcz
    field_1856: { opcode: 142, largeOperand: false },
    // 780 obf: bootstrap.bfm._qda
    _cc_setobject_wearcol: { opcode: 824, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdc
    _cc_setobject_wearcol_nonum: { opcode: 449, largeOperand: false },
    // 780 obf: bootstrap.bfm._qde
    field_1857: { opcode: 298, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdg
    _cc_setplayermodel_self: { opcode: 980, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdh
    _cc_setobject_alwaysnum: { opcode: 625, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdi
    _cc_setobject_wearcol_alwaysnum: { opcode: 946, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdk
    _cc_setop: { opcode: 406, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdl
    _cc_setdraggable: { opcode: 1087, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdm
    _cc_setdragrenderbehaviour: { opcode: 1076, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdo
    _cc_setdragdeadzone: { opcode: 836, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdp
    _cc_setdragdeadtime: { opcode: 696, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdr
    _cc_setopbase: { opcode: 926, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdt
    _cc_settargetverb: { opcode: 594, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdu
    _cc_clearops: { opcode: 961, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdv
    _cc_settargetcursors: { opcode: 231, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdx
    _cc_setopcursor: { opcode: 727, largeOperand: false },
    // 780 obf: bootstrap.bfm._qdz
    _cc_setpausetext: { opcode: 837, largeOperand: false },
    // 780 obf: bootstrap.bfm._qeb
    _cc_settargetopcursor: { opcode: 860, largeOperand: false },
    // 780 obf: bootstrap.bfm._qed
    field_1858: { opcode: 416, largeOperand: false },
    // 780 obf: bootstrap.bfm._qee
    _cc_setoptchar: { opcode: 533, largeOperand: false },
    // 780 obf: bootstrap.bfm._qeg
    _cc_setopkey: { opcode: 940, largeOperand: false },
    // 780 obf: bootstrap.bfm._qeh
    _cc_setoptkey: { opcode: 300, largeOperand: false },
    // 780 obf: bootstrap.bfm._qej
    field_1859: { opcode: 606, largeOperand: false },
    // 780 obf: bootstrap.bfm._qek
    field_1860: { opcode: 665, largeOperand: false },
    // 780 obf: bootstrap.bfm._qel
    field_1861: { opcode: 295, largeOperand: false },
    // 780 obf: bootstrap.bfm._qen
    _cc_setoptkeyignoreheld: { opcode: 71, largeOperand: false },
    // 780 obf: bootstrap.bfm._qeo
    _cc_setmouseovercursor: { opcode: 595, largeOperand: false },
    // 780 obf: bootstrap.bfm._qeq
    _cc_setonclick: { opcode: 791, largeOperand: false },
    // 780 obf: bootstrap.bfm._qes
    _cc_setonhold: { opcode: 981, largeOperand: false },
    // 780 obf: bootstrap.bfm._qeu
    _cc_setonrelease: { opcode: 666, largeOperand: false },
    // 780 obf: bootstrap.bfm._qew
    _cc_setonmouseover: { opcode: 4, largeOperand: false },
    // 780 obf: bootstrap.bfm._qex
    _cc_setonmouseleave: { opcode: 559, largeOperand: false },
    // 780 obf: bootstrap.bfm._qey
    _cc_setondrag: { opcode: 942, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfa
    _cc_setontargetleave: { opcode: 692, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfb
    _cc_setonvartransmit: { opcode: 1006, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfd
    _cc_setontimer: { opcode: 840, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfe
    _cc_setonop: { opcode: 354, largeOperand: false },
    // 780 obf: bootstrap.bfm._qff
    _cc_setondragcomplete: { opcode: 530, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfh
    _cc_setonclickrepeat: { opcode: 1053, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfj
    _cc_setonmouserepeat: { opcode: 916, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfk
    _cc_setoninvtransmit: { opcode: 539, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfm
    _cc_setonstattransmit: { opcode: 249, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfo
    _cc_setontargetenter: { opcode: 908, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfp
    _cc_setonscrollwheel: { opcode: 798, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfr
    _cc_setonchattransmit: { opcode: 114, largeOperand: false },
    // 780 obf: bootstrap.bfm._qft
    field_1862: { opcode: 1057, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfu
    _cc_setonfriendtransmit: { opcode: 976, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfv
    _cc_setonclantransmit: { opcode: 1054, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfw
    _cc_setonmisctransmit: { opcode: 642, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfy
    _cc_setondialogabort: { opcode: 689, largeOperand: false },
    // 780 obf: bootstrap.bfm._qfz
    _cc_setonsubchange: { opcode: 998, largeOperand: false },
    // 780 obf: bootstrap.bfm._qga
    _cc_setonstocktransmit: { opcode: 629, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgb
    _cc_setoncamfinished: { opcode: 1123, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgd
    _cc_setonresize: { opcode: 970, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgf
    _cc_setonvarctransmit: { opcode: 811, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgh
    _cc_setonvarcstrtransmit: { opcode: 1011, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgj
    _cc_setonopt: { opcode: 493, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgl
    field_1863: { opcode: 678, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgm
    field_1864: { opcode: 161, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgo
    field_1865: { opcode: 222, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgp
    _cc_clearscripthooks: { opcode: 430, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgq
    _cc_callonresize: { opcode: 288, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgr
    field_1866: { opcode: 1050, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgs
    field_1867: { opcode: 816, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgu
    _if_sethide: { opcode: 839, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgw
    field_1868: { opcode: 989, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgx
    _if_setnoclickthrough: { opcode: 162, largeOperand: false },
    // 780 obf: bootstrap.bfm._qgz
    _if_setscrollpos: { opcode: 1031, largeOperand: false },
    // 780 obf: bootstrap.bfm._qha
    _if_setcolour: { opcode: 626, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhb
    _if_setfill: { opcode: 165, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhc
    _if_settrans: { opcode: 274, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhd
    _if_setlinewid: { opcode: 849, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhf
    _if_setgraphic: { opcode: 220, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhg
    _if_set2dangle: { opcode: 1106, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhi
    _if_settiling: { opcode: 358, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhj
    _if_setmodel: { opcode: 217, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhk
    _if_setmodelangle: { opcode: 458, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhl
    _if_setmodelanim: { opcode: 864, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhn
    _if_setmodelorthog: { opcode: 323, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhp
    _if_setmodeltint: { opcode: 450, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhr
    _if_settext: { opcode: 561, largeOperand: false },
    // 780 obf: bootstrap.bfm._qht
    _if_settextfont: { opcode: 9, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhv
    _if_settextalign: { opcode: 806, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhw
    _if_settextshadow: { opcode: 731, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhy
    _if_settextantimacro: { opcode: 709, largeOperand: false },
    // 780 obf: bootstrap.bfm._qhz
    _if_setoutline: { opcode: 576, largeOperand: false },
    // 780 obf: bootstrap.bfm._qib
    _if_setgraphicshadow: { opcode: 784, largeOperand: false },
    // 780 obf: bootstrap.bfm._qid
    _if_setvflip: { opcode: 373, largeOperand: false },
    // 780 obf: bootstrap.bfm._qif
    _if_sethflip: { opcode: 684, largeOperand: false },
    // 780 obf: bootstrap.bfm._qig
    _if_setscrollsize: { opcode: 1004, largeOperand: false },
    // 780 obf: bootstrap.bfm._qih
    _if_setalpha: { opcode: 859, largeOperand: false },
    // 780 obf: bootstrap.bfm._qij
    _if_setmodelzoom: { opcode: 439, largeOperand: false },
    // 780 obf: bootstrap.bfm._qil
    _if_setlinedirection: { opcode: 188, largeOperand: false },
    // 780 obf: bootstrap.bfm._qim
    _if_setmodelorigin: { opcode: 513, largeOperand: false },
    // 780 obf: bootstrap.bfm._qin
    _if_setmaxlines: { opcode: 746, largeOperand: false },
    // 780 obf: bootstrap.bfm._qio
    _if_setparam_int: { opcode: 1077, largeOperand: false },
    // 780 obf: bootstrap.bfm._qip
    _if_setparam_string: { opcode: 621, largeOperand: false },
    // 780 obf: bootstrap.bfm._qiq
    field_1869: { opcode: 171, largeOperand: false },
    // 780 obf: bootstrap.bfm._qis
    field_1870: { opcode: 422, largeOperand: false },
    // 780 obf: bootstrap.bfm._qit
    _if_setrecol: { opcode: 707, largeOperand: false },
    // 780 obf: bootstrap.bfm._qiu
    _if_setretex: { opcode: 829, largeOperand: false },
    // 780 obf: bootstrap.bfm._qiv
    _if_setfontmono: { opcode: 1015, largeOperand: false },
    // 780 obf: bootstrap.bfm._qix
    _if_setclickmask: { opcode: 593, largeOperand: false },
    // 780 obf: bootstrap.bfm._qiz
    _if_setobject: { opcode: 805, largeOperand: false },
    // 780 obf: bootstrap.bfm._qja
    _if_setnpchead: { opcode: 613, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjb
    _if_setplayerhead_self: { opcode: 737, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjd
    _if_setnpcmodel: { opcode: 772, largeOperand: false },
    // 780 obf: bootstrap.bfm._qje
    _if_setplayermodel: { opcode: 930, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjf
    _if_setobject_nonum: { opcode: 1059, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjg
    field_1871: { opcode: 649, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjh
    field_1872: { opcode: 925, largeOperand: false },
    // 780 obf: bootstrap.bfm._qji
    field_1873: { opcode: 309, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjj
    _if_setobject_wearcol: { opcode: 481, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjl
    _if_setobject_wearcol_nonum: { opcode: 321, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjm
    field_1874: { opcode: 25, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjo
    _if_setplayermodel_self: { opcode: 17, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjq
    _if_setobject_alwaysnum: { opcode: 64, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjs
    _if_setobject_wearcol_alwaysnum: { opcode: 210, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjt
    _if_setop: { opcode: 1062, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjv
    _if_setdraggable: { opcode: 204, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjx
    _if_setdragrenderbehaviour: { opcode: 60, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjy
    _if_setdragdeadzone: { opcode: 301, largeOperand: false },
    // 780 obf: bootstrap.bfm._qjz
    _if_setdragdeadtime: { opcode: 221, largeOperand: false },
    // 780 obf: bootstrap.bfm._qka
    _if_setopbase: { opcode: 948, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkc
    _if_settargetverb: { opcode: 412, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkd
    _if_clearops: { opcode: 468, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkf
    _if_settargetcursors: { opcode: 733, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkh
    _if_setopcursor: { opcode: 553, largeOperand: false },
    // 780 obf: bootstrap.bfm._qki
    _if_setpausetext: { opcode: 518, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkj
    _if_settargetopcursor: { opcode: 591, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkl
    field_1875: { opcode: 75, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkn
    _if_setoptchar: { opcode: 879, largeOperand: false },
    // 780 obf: bootstrap.bfm._qko
    _if_setopkey: { opcode: 238, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkp
    _if_setoptkey: { opcode: 783, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkq
    field_1876: { opcode: 580, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkr
    field_1877: { opcode: 488, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkt
    field_1878: { opcode: 660, largeOperand: false },
    // 780 obf: bootstrap.bfm._qku
    _if_setoptkeyignoreheld: { opcode: 498, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkw
    _if_setmouseovercursor: { opcode: 889, largeOperand: false },
    // 780 obf: bootstrap.bfm._qky
    _if_setonclick: { opcode: 455, largeOperand: false },
    // 780 obf: bootstrap.bfm._qkz
    _if_setonhold: { opcode: 154, largeOperand: false },
    // 780 obf: bootstrap.bfm._qla
    _if_setonrelease: { opcode: 950, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlb
    _if_setonmouseover: { opcode: 1, largeOperand: false },
    // 780 obf: bootstrap.bfm._qld
    _if_setonmouseleave: { opcode: 497, largeOperand: false },
    // 780 obf: bootstrap.bfm._qle
    _if_setondrag: { opcode: 804, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlg
    _if_setontargetleave: { opcode: 239, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlh
    _if_setonvartransmit: { opcode: 547, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlj
    _if_setontimer: { opcode: 1010, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlk
    _if_setonop: { opcode: 1124, largeOperand: false },
    // 780 obf: bootstrap.bfm._qll
    _if_setondragcomplete: { opcode: 634, largeOperand: false },
    // 780 obf: bootstrap.bfm._qln
    _if_setonclickrepeat: { opcode: 694, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlp
    _if_setonmouserepeat: { opcode: 478, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlq
    _if_setoninvtransmit: { opcode: 164, largeOperand: false },
    // 780 obf: bootstrap.bfm._qls
    _if_setonstattransmit: { opcode: 1038, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlt
    _if_setontargetenter: { opcode: 589, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlu
    _if_setonscrollwheel: { opcode: 686, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlw
    _if_setonchattransmit: { opcode: 658, largeOperand: false },
    // 780 obf: bootstrap.bfm._qly
    field_1879: { opcode: 59, largeOperand: false },
    // 780 obf: bootstrap.bfm._qlz
    _if_setonfriendtransmit: { opcode: 508, largeOperand: false },
    // 780 obf: bootstrap.bfm._qma
    _if_setonclantransmit: { opcode: 58, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmb
    _if_setonmisctransmit: { opcode: 903, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmd
    _if_setondialogabort: { opcode: 324, largeOperand: false },
    // 780 obf: bootstrap.bfm._qme
    _if_setonsubchange: { opcode: 861, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmg
    _if_setonstocktransmit: { opcode: 22, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmh
    _if_setoncamfinished: { opcode: 56, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmi
    _if_setonresize: { opcode: 228, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmk
    _if_setonvarctransmit: { opcode: 567, largeOperand: false },
    // 780 obf: bootstrap.bfm._qml
    _if_setonvarcstrtransmit: { opcode: 922, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmm
    _if_setonopt: { opcode: 693, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmo
    field_1880: { opcode: 92, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmq
    field_1881: { opcode: 445, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmr
    field_1882: { opcode: 128, largeOperand: false },
    // 780 obf: bootstrap.bfm._qms
    _if_clearscripthooks: { opcode: 31, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmt
    _if_callonresize: { opcode: 389, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmu
    _if_npc_setcustombodymodel: { opcode: 185, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmw
    _cc_npc_setcustombodymodel: { opcode: 987, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmx
    _if_npc_setcustomheadmodel: { opcode: 907, largeOperand: false },
    // 780 obf: bootstrap.bfm._qmz
    _cc_npc_setcustomheadmodel: { opcode: 499, largeOperand: false },
    // 780 obf: bootstrap.bfm._qna
    _if_npc_setcustomrecol: { opcode: 905, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnb
    _cc_npc_setcustomrecol: { opcode: 635, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnc
    _if_npc_setcustomretex: { opcode: 1061, largeOperand: false },
    // 780 obf: bootstrap.bfm._qne
    _cc_npc_setcustomretex: { opcode: 766, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnf
    _mes: { opcode: 216, largeOperand: false },
    // 780 obf: bootstrap.bfm._qng
    field_1883: { opcode: 377, largeOperand: false },
    // 780 obf: bootstrap.bfm._qni
    _return: { opcode: 117, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnj
    _if_close: { opcode: 801, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnk
    _resume_countdialog: { opcode: 1030, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnm
    _resume_namedialog: { opcode: 371, largeOperand: false },
    // 780 obf: bootstrap.bfm._qno
    _resume_stringdialog: { opcode: 190, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnp
    _opplayer: { opcode: 740, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnq
    _resume_objdialog: { opcode: 881, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnr
    _if_dragpickup: { opcode: 106, largeOperand: false },
    // 780 obf: bootstrap.bfm._qns
    _cc_dragpickup: { opcode: 1002, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnt
    _if_opensubclient: { opcode: 818, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnv
    _if_closesubclient: { opcode: 0, largeOperand: false },
    // 780 obf: bootstrap.bfm._qnx
    _opplayert: { opcode: 636, largeOperand: false },
    // 780 obf: bootstrap.bfm._qny
    _mes_typed: { opcode: 121, largeOperand: false },
    // 780 obf: bootstrap.bfm._qoa
    _setup_messagebox: { opcode: 42, largeOperand: false },
    // 780 obf: bootstrap.bfm._qoc
    _resume_hsldialog: { opcode: 344, largeOperand: false },
    // 780 obf: bootstrap.bfm._qod
    _resume_clanforumqfcdialog: { opcode: 311, largeOperand: false },
    // 780 obf: bootstrap.bfm._qoe
    field_1884: { opcode: 110, largeOperand: false },
    // 780 obf: bootstrap.bfm._qof
    _sound_song: { opcode: 294, largeOperand: false },
    // 780 obf: bootstrap.bfm._qog
    _sound_jingle: { opcode: 972, largeOperand: false },
    // 780 obf: bootstrap.bfm._qoi
    _sound_synth_volume: { opcode: 522, largeOperand: false },
    // 780 obf: bootstrap.bfm._qoj
    _sound_song_volume: { opcode: 769, largeOperand: false },
    // 780 obf: bootstrap.bfm._qok
    _sound_jingle_volume: { opcode: 411, largeOperand: false },
    // 780 obf: bootstrap.bfm._qom
    field_1885: { opcode: 459, largeOperand: false },
    // 780 obf: bootstrap.bfm._qon
    field_1886: { opcode: 718, largeOperand: false },
    // 780 obf: bootstrap.bfm._qoo
    _sound_synth_rate: { opcode: 1012, largeOperand: false },
    // 780 obf: bootstrap.bfm._qoq
    field_1887: { opcode: 205, largeOperand: false },
    // 780 obf: bootstrap.bfm._qos
    _email_validation_submit_code: { opcode: 230, largeOperand: false },
    // 780 obf: bootstrap.bfm._qou
    _email_validation_change_address: { opcode: 409, largeOperand: false },
    // 780 obf: bootstrap.bfm._qov
    _email_validation_add_new_address: { opcode: 291, largeOperand: false },
    // 780 obf: bootstrap.bfm._qow
    field_1888: { opcode: 413, largeOperand: false },
    // 780 obf: bootstrap.bfm._qoy
    _friend_setnotes: { opcode: 402, largeOperand: false },
    // 780 obf: bootstrap.bfm._qoz
    field_1889: { opcode: 882, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpb
    field_1890: { opcode: 243, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpc
    _ignore_add: { opcode: 200, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpd
    field_1891: { opcode: 370, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpe
    field_1892: { opcode: 1121, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpg
    _clan_kickuser: { opcode: 763, largeOperand: false },
    // 780 obf: bootstrap.bfm._qph
    _clan_joinchat: { opcode: 761, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpj
    _clan_leavechat: { opcode: 949, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpk
    _ignore_add_temp: { opcode: 359, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpl
    _affinedclansettings_addbanned_fromchannel: { opcode: 155, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpn
    field_1893: { opcode: 89, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpo
    _oc_findrestart: { opcode: 622, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpq
    _chat_setfilter: { opcode: 390, largeOperand: false },
    // 780 obf: bootstrap.bfm._qps
    field_1894: { opcode: 381, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpu
    field_1895: { opcode: 1040, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpv
    field_1896: { opcode: 109, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpw
    field_1897: { opcode: 555, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpx
    _activechatphrase_prepare: { opcode: 601, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpy
    field_1898: { opcode: 408, largeOperand: false },
    // 780 obf: bootstrap.bfm._qpz
    _activechatphrase_sendprivate: { opcode: 264, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqa
    field_1899: { opcode: 140, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqc
    _activechatphrase_setdynamicint: { opcode: 442, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqe
    _activechatphrase_setdynamicobj: { opcode: 927, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqf
    _chatphrase_findrestart: { opcode: 173, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqg
    field_1900: { opcode: 124, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqh
    field_1901: { opcode: 26, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqj
    _worldmap_3dview_enable: { opcode: 454, largeOperand: false },
    // 780 obf: bootstrap.bfm._qql
    _worldmap_3dview_disable: { opcode: 1032, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqn
    _worldmap_3dview_setloddistance: { opcode: 867, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqo
    _worldmap_setcategorypriority: { opcode: 463, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqq
    _worldmap_3dview_settextfont: { opcode: 225, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqs
    _worldmap_disabletextsize: { opcode: 365, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqu
    _worldmap_disabletype: { opcode: 611, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqv
    _worldmap_3dview_setlighting: { opcode: 1120, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqw
    _worldmap_setzoom: { opcode: 749, largeOperand: false },
    // 780 obf: bootstrap.bfm._qqy
    _worldmap_setmap: { opcode: 287, largeOperand: false },
    // 780 obf: bootstrap.bfm._qra
    _worldmap_jumptosourcecoord: { opcode: 891, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrb
    _worldmap_jumptodisplaycoord: { opcode: 198, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrc
    _worldmap_setmap_coord: { opcode: 847, largeOperand: false },
    // 780 obf: bootstrap.bfm._qre
    _worldmap_flashelement: { opcode: 602, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrf
    _worldmap_setmap_coord_override: { opcode: 697, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrg
    _worldmap_disableelements: { opcode: 322, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrh
    _worldmap_flashelementcategory: { opcode: 984, largeOperand: false },
    // 780 obf: bootstrap.bfm._qri
    _worldmap_disableelementcategory: { opcode: 352, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrj
    _worldmap_disableelement: { opcode: 1116, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrl
    _worldmap_closemap: { opcode: 873, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrm
    _fullscreen_exit: { opcode: 46, largeOperand: false },
    // 780 obf: bootstrap.bfm._qro
    _setwindowmode: { opcode: 259, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrp
    _setdefaultwindowmode: { opcode: 1111, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrq
    _openurl: { opcode: 713, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrr
    _urlencode: { opcode: 30, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrt
    field_1902: { opcode: 679, largeOperand: false },
    // 780 obf: bootstrap.bfm._qru
    _spline_new: { opcode: 489, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrv
    _spline_addpoint: { opcode: 139, largeOperand: false },
    // 780 obf: bootstrap.bfm._qrw
    _quit: { opcode: 917, largeOperand: false },
    // 780 obf: bootstrap.bfm._qry
    _openurl_nologin: { opcode: 543, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsa
    _writeconsole: { opcode: 1018, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsc
    _formatminimenu: { opcode: 1117, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsd
    _defaultminimenu: { opcode: 586, largeOperand: false },
    // 780 obf: bootstrap.bfm._qse
    _setdefaultcursors: { opcode: 858, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsf
    _sethardcodedopcursors: { opcode: 279, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsg
    _docheat: { opcode: 953, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsh
    _notify_accountcreated: { opcode: 236, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsi
    _notify_accountcreatestarted: { opcode: 894, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsk
    _setsubmenuminlength: { opcode: 939, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsl
    _openurl_shim: { opcode: 560, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsn
    field_1903: { opcode: 596, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsp
    _cam_moveto: { opcode: 845, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsq
    _cam_lookat: { opcode: 757, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsr
    _cam_movealong: { opcode: 1078, largeOperand: false },
    // 780 obf: bootstrap.bfm._qst
    _cam_reset: { opcode: 1014, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsv
    _cam_forceangle: { opcode: 538, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsx
    _cam_inc_x: { opcode: 1064, largeOperand: false },
    // 780 obf: bootstrap.bfm._qsy
    _cam_dec_x: { opcode: 15, largeOperand: false },
    // 780 obf: bootstrap.bfm._qta
    _cam_inc_y: { opcode: 1023, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtb
    _cam_dec_y: { opcode: 646, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtc
    _cam_setfollowheight: { opcode: 282, largeOperand: false },
    // 780 obf: bootstrap.bfm._qte
    _cam_followcoord: { opcode: 37, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtf
    _cam_smoothreset: { opcode: 885, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtg
    _cam_removeroof: { opcode: 735, largeOperand: false },
    // 780 obf: bootstrap.bfm._qth
    _cam2_setlookatmode: { opcode: 435, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtj
    _cam2_setpositionmode: { opcode: 967, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtk
    _cam2_setlookatacceleration: { opcode: 921, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtm
    _cam2_setpositionacceleration: { opcode: 810, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtn
    _cam2_setlookatmaxspeed: { opcode: 605, largeOperand: false },
    // 780 obf: bootstrap.bfm._qto
    _cam2_setpositionmaxspeed: { opcode: 388, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtp
    _cam2_setdepthplanes: { opcode: 780, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtq
    _cam2_setfieldofview: { opcode: 104, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtr
    _cam2_setlookatpoint_point: { opcode: 803, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtt
    _cam2_setpositionpoint_point: { opcode: 516, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtv
    field_1904: { opcode: 334, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtx
    _cam2_setlookatentity_npc: { opcode: 335, largeOperand: false },
    // 780 obf: bootstrap.bfm._qtz
    field_1905: { opcode: 901, largeOperand: false },
    // 780 obf: bootstrap.bfm._qua
    _cam2_setpositionentity_npc: { opcode: 1019, largeOperand: false },
    // 780 obf: bootstrap.bfm._qub
    _cam2_setfieldofviewscreen: { opcode: 492, largeOperand: false },
    // 780 obf: bootstrap.bfm._qud
    _cam2_setpositionspline_spline: { opcode: 289, largeOperand: false },
    // 780 obf: bootstrap.bfm._que
    _cam2_setlookatspline_spline: { opcode: 464, largeOperand: false },
    // 780 obf: bootstrap.bfm._quf
    _cam2_removeeffect: { opcode: 474, largeOperand: false },
    // 780 obf: bootstrap.bfm._quh
    _cam2_removealleffects: { opcode: 528, largeOperand: false },
    // 780 obf: bootstrap.bfm._quj
    _cam2_setlookatacceleration_axis: { opcode: 248, largeOperand: false },
    // 780 obf: bootstrap.bfm._quk
    _cam2_setpositionacceleration_axis: { opcode: 379, largeOperand: false },
    // 780 obf: bootstrap.bfm._qum
    _cam2_setlookatmaxspeed_axis: { opcode: 166, largeOperand: false },
    // 780 obf: bootstrap.bfm._qun
    _cam2_setpositionmaxspeed_axis: { opcode: 633, largeOperand: false },
    // 780 obf: bootstrap.bfm._quo
    _cam2_setcollisionmode: { opcode: 995, largeOperand: false },
    // 780 obf: bootstrap.bfm._qup
    _cam2_updateeffect_ztilt: { opcode: 271, largeOperand: false },
    // 780 obf: bootstrap.bfm._quq
    _cam2_settraildistance: { opcode: 637, largeOperand: false },
    // 780 obf: bootstrap.bfm._qur
    _cam2_setlinearmovementmode: { opcode: 113, largeOperand: false },
    // 780 obf: bootstrap.bfm._qus
    _cam2_setspringproperties: { opcode: 1075, largeOperand: false },
    // 780 obf: bootstrap.bfm._quu
    _cam2_setlookatangularinterpolation: { opcode: 94, largeOperand: false },
    // 780 obf: bootstrap.bfm._quv
    _cam2_setpositionangularinterpolation: { opcode: 462, largeOperand: false },
    // 780 obf: bootstrap.bfm._qux
    _cam2_setlookatspringproperties: { opcode: 21, largeOperand: false },
    // 780 obf: bootstrap.bfm._quy
    _cam2_setpositionspringproperties: { opcode: 608, largeOperand: false },
    // 780 obf: bootstrap.bfm._quz
    _cam2_enable: { opcode: 269, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvb
    _cam2_setsnapdistances: { opcode: 1113, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvd
    _cam2_resetsnapdistances: { opcode: 868, largeOperand: false },
    // 780 obf: bootstrap.bfm._qve
    field_1906: { opcode: 53, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvg
    _login_continue: { opcode: 982, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvi
    _login_resetreply: { opcode: 362, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvk
    _resend_uid_passport_request: { opcode: 800, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvl
    _create_availablerequest: { opcode: 744, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvm
    _create_name_availablerequest: { opcode: 34, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvn
    _create_suggest_name_request: { opcode: 82, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvo
    _create_createrequest: { opcode: 150, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvp
    _create_connectrequest: { opcode: 717, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvq
    _create_step_reached: { opcode: 19, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvr
    field_1907: { opcode: 471, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvt
    field_1908: { opcode: 1022, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvv
    _lobby_leavelobby: { opcode: 135, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvx
    _create_setunder13: { opcode: 101, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvy
    _login_cancel: { opcode: 975, largeOperand: false },
    // 780 obf: bootstrap.bfm._qvz
    field_1909: { opcode: 99, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwa
    field_1910: { opcode: 122, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwc
    _detail_brightness: { opcode: 1048, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwd
    field_1911: { opcode: 141, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwe
    _detail_grounddecor_on: { opcode: 863, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwf
    _detail_idleanims_many: { opcode: 1108, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwg
    _detail_flickering_on: { opcode: 151, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwi
    _detail_spotshadows_on: { opcode: 848, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwj
    _detail_hardshadows: { opcode: 400, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwl
    _detail_shadowquality: { opcode: 675, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwm
    _detail_lightdetail_high: { opcode: 830, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwo
    _detail_waterdetail_high: { opcode: 1118, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwp
    _detail_fog_on: { opcode: 383, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwr
    _detail_antialiasing: { opcode: 246, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwt
    _detail_antialiasing_quality: { opcode: 16, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwv
    _detail_stereo: { opcode: 487, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwx
    _detail_soundvol: { opcode: 517, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwy
    _detail_musicvol: { opcode: 313, largeOperand: false },
    // 780 obf: bootstrap.bfm._qwz
    _detail_bgsoundvol: { opcode: 1082, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxb
    _detail_removeroofs_option_override: { opcode: 960, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxc
    _detail_particles: { opcode: 486, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxe
    _detail_antialiasing_default: { opcode: 628, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxf
    _detail_buildarea: { opcode: 285, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxh
    _detail_bloom: { opcode: 102, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxj
    _detail_customcursors: { opcode: 550, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxk
    _detail_idleanims: { opcode: 846, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxm
    _detail_groundblending: { opcode: 562, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxn
    _detail_toolkit: { opcode: 338, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxo
    _detail_toolkit_default: { opcode: 479, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxp
    _detail_cpuusage: { opcode: 505, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxq
    _detail_texturing: { opcode: 310, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxs
    _detail_maxscreensize: { opcode: 1052, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxu
    _detail_speechvol: { opcode: 444, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxv
    _detail_loginvol: { opcode: 202, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxw
    _detail_loadingscreentype: { opcode: 36, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxy
    _detail_drawdistance: { opcode: 1098, largeOperand: false },
    // 780 obf: bootstrap.bfm._qxz
    _detail_skydetail: { opcode: 986, largeOperand: false },
    // 780 obf: bootstrap.bfm._qya
    _detail_animdetail: { opcode: 1005, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyc
    _detail_diskcachesize: { opcode: 218, largeOperand: false },
    // 780 obf: bootstrap.bfm._qye
    _viewport_setfov: { opcode: 535, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyg
    _viewport_setzoom: { opcode: 835, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyi
    _viewport_clampfov: { opcode: 23, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyk
    _worldlist_sort: { opcode: 615, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyl
    _worldlist_autoworld: { opcode: 898, largeOperand: false },
    // 780 obf: bootstrap.bfm._qym
    _worldlist_pingworlds: { opcode: 963, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyo
    field_1912: { opcode: 120, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyq
    field_1913: { opcode: 76, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyr
    field_1914: { opcode: 175, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyt
    field_1915: { opcode: 410, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyu
    field_1916: { opcode: 144, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyv
    field_1917: { opcode: 299, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyx
    field_1918: { opcode: 1090, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyy
    field_1919: { opcode: 494, largeOperand: false },
    // 780 obf: bootstrap.bfm._qyz
    field_1920: { opcode: 663, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzb
    field_1921: { opcode: 214, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzc
    field_1922: { opcode: 195, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzd
    _if_debug_target: { opcode: 72, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzf
    _force_interface_drag: { opcode: 447, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzg
    _cancel_interface_drag: { opcode: 1074, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzh
    _autosetup_sethigh: { opcode: 548, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzi
    _autosetup_setmedium: { opcode: 1039, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzk
    _autosetup_setlow: { opcode: 436, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzm
    _autosetup_setmin: { opcode: 546, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzn
    _autosetup_setcustom: { opcode: 382, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzo
    _autosetup_blackflaglast: { opcode: 782, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzq
    field_1923: { opcode: 361, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzr
    field_1924: { opcode: 892, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzt
    field_1925: { opcode: 1070, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzv
    _video_advert_force_remove: { opcode: 360, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzx
    _video_advert_allow_skip: { opcode: 456, largeOperand: false },
    // 780 obf: bootstrap.bfm._qzy
    field_1926: { opcode: 261, largeOperand: false },
    // 780 obf: bootstrap.bfm._raa
    field_1927: { opcode: 333, largeOperand: false },
    // 780 obf: bootstrap.bfm._rab
    field_1928: { opcode: 756, largeOperand: false },
    // 780 obf: bootstrap.bfm._rac
    field_1929: { opcode: 147, largeOperand: false },
    // 780 obf: bootstrap.bfm._rae
    _bug_report: { opcode: 614, largeOperand: false },
    // 780 obf: bootstrap.bfm._rag
    field_1930: { opcode: 266, largeOperand: false },
    // 780 obf: bootstrap.bfm._rah
    _cc_find: { opcode: 738, largeOperand: false },
    // 780 obf: bootstrap.bfm._raj
    _if_find: { opcode: 20, largeOperand: false },
    // 780 obf: bootstrap.bfm._ral
    _cc_getx: { opcode: 978, largeOperand: false },
    // 780 obf: bootstrap.bfm._ram
    _cc_gety: { opcode: 184, largeOperand: false },
    // 780 obf: bootstrap.bfm._ran
    _cc_getwidth: { opcode: 770, largeOperand: false },
    // 780 obf: bootstrap.bfm._rao
    _cc_getheight: { opcode: 1107, largeOperand: false },
    // 780 obf: bootstrap.bfm._raq
    _cc_gethide: { opcode: 789, largeOperand: false },
    // 780 obf: bootstrap.bfm._rar
    _cc_getlayer: { opcode: 788, largeOperand: false },
    // 780 obf: bootstrap.bfm._ras
    _cc_getparentlayer: { opcode: 947, largeOperand: false },
    // 780 obf: bootstrap.bfm._rau
    _cc_getcolour: { opcode: 807, largeOperand: false },
    // 780 obf: bootstrap.bfm._raw
    _cc_getscrollx: { opcode: 330, largeOperand: false },
    // 780 obf: bootstrap.bfm._ray
    _cc_getscrolly: { opcode: 902, largeOperand: false },
    // 780 obf: bootstrap.bfm._rba
    _cc_gettext: { opcode: 1067, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbb
    _cc_getscrollwidth: { opcode: 1071, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbd
    _cc_getscrollheight: { opcode: 11, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbe
    _cc_getmodelzoom: { opcode: 332, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbg
    _cc_getmodelangle_x: { opcode: 87, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbh
    _cc_getmodelangle_z: { opcode: 716, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbi
    _cc_getmodelangle_y: { opcode: 639, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbk
    _cc_gettrans: { opcode: 1035, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbm
    _cc_getmodelxof: { opcode: 797, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbn
    _cc_getmodelyof: { opcode: 41, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbp
    _cc_getgraphic: { opcode: 790, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbr
    _cc_param: { opcode: 108, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbs
    _cc_get2dangle: { opcode: 544, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbu
    _cc_getmodel: { opcode: 1065, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbv
    _cc_getfontgraphic: { opcode: 944, largeOperand: false },
    // 780 obf: bootstrap.bfm._rbw
    _cc_getgraphicdimensions: { opcode: 179, largeOperand: false },
    // 780 obf: bootstrap.bfm._rby
    field_1931: { opcode: 821, largeOperand: false },
    // 780 obf: bootstrap.bfm._rca
    field_1932: { opcode: 888, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcb
    field_1933: { opcode: 899, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcc
    _cc_getid: { opcode: 315, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcd
    _cc_gettargetmask: { opcode: 598, largeOperand: false },
    // 780 obf: bootstrap.bfm._rce
    _cc_getop: { opcode: 758, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcg
    _cc_getopbase: { opcode: 417, largeOperand: false },
    // 780 obf: bootstrap.bfm._rci
    _cc_getcharindexatpos: { opcode: 480, largeOperand: false },
    // 780 obf: bootstrap.bfm._rck
    _cc_getcharposatindex: { opcode: 578, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcm
    _if_getx: { opcode: 397, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcn
    _if_gety: { opcode: 876, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcp
    _if_getwidth: { opcode: 741, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcr
    _if_getheight: { opcode: 597, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcs
    _if_gethide: { opcode: 491, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcu
    _if_getlayer: { opcode: 526, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcv
    _if_getparentlayer: { opcode: 234, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcw
    _if_getcolour: { opcode: 258, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcx
    _if_getscrollx: { opcode: 711, largeOperand: false },
    // 780 obf: bootstrap.bfm._rcy
    _if_getscrolly: { opcode: 872, largeOperand: false },
    // 780 obf: bootstrap.bfm._rda
    _if_gettext: { opcode: 904, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdb
    _if_getscrollwidth: { opcode: 440, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdc
    _if_getscrollheight: { opcode: 44, largeOperand: false },
    // 780 obf: bootstrap.bfm._rde
    _if_getmodelzoom: { opcode: 841, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdf
    _if_getmodelangle_x: { opcode: 157, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdh
    _if_getmodelangle_z: { opcode: 825, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdj
    _if_getmodelangle_y: { opcode: 674, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdk
    _if_gettrans: { opcode: 47, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdm
    _if_getmodelxof: { opcode: 722, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdn
    _if_getmodelyof: { opcode: 74, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdo
    _if_getgraphic: { opcode: 739, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdp
    _if_get2dangle: { opcode: 66, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdr
    _if_getmodel: { opcode: 270, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdt
    _if_getfontgraphic: { opcode: 351, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdv
    _if_getgraphicdimensions: { opcode: 983, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdw
    field_1934: { opcode: 577, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdx
    field_1935: { opcode: 1072, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdy
    field_1936: { opcode: 457, largeOperand: false },
    // 780 obf: bootstrap.bfm._rdz
    _if_hassub: { opcode: 302, largeOperand: false },
    // 780 obf: bootstrap.bfm._reb
    _if_getnextsubid: { opcode: 729, largeOperand: false },
    // 780 obf: bootstrap.bfm._red
    _if_hassubmodal: { opcode: 6, largeOperand: false },
    // 780 obf: bootstrap.bfm._reh
    _if_hassuboverlay: { opcode: 355, largeOperand: false },
    // 780 obf: bootstrap.bfm._rej
    _if_gettargetmask: { opcode: 844, largeOperand: false },
    // 780 obf: bootstrap.bfm._rel
    _if_getop: { opcode: 819, largeOperand: false },
    // 780 obf: bootstrap.bfm._ren
    _if_getopbase: { opcode: 1033, largeOperand: false },
    // 780 obf: bootstrap.bfm._reo
    _if_getcharindexatpos: { opcode: 895, largeOperand: false },
    // 780 obf: bootstrap.bfm._rep
    _if_getcharposatindex: { opcode: 353, largeOperand: false },
    // 780 obf: bootstrap.bfm._rer
    _clientclock: { opcode: 10, largeOperand: false },
    // 780 obf: bootstrap.bfm._rev
    _inv_getobj: { opcode: 476, largeOperand: false },
    // 780 obf: bootstrap.bfm._rew
    _inv_getnum: { opcode: 843, largeOperand: false },
    // 780 obf: bootstrap.bfm._rey
    _inv_total: { opcode: 268, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfa
    _inv_totalcat: { opcode: 297, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfb
    _inv_size: { opcode: 349, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfc
    _inv_stockbase: { opcode: 245, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfd
    _stat: { opcode: 374, largeOperand: false },
    // 780 obf: bootstrap.bfm._rff
    _stat_base: { opcode: 219, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfg
    _stat_visible_xp: { opcode: 368, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfi
    _stat_base_actual: { opcode: 880, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfj
    _stat_visible_xp_actual: { opcode: 473, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfk
    _facing_fine: { opcode: 83, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfl
    _coord: { opcode: 871, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfn
    _coordx: { opcode: 267, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfp
    _coordy: { opcode: 97, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfr
    _coordz: { opcode: 856, largeOperand: false },
    // 780 obf: bootstrap.bfm._rft
    _coord_fine: { opcode: 399, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfv
    _coordx_fine: { opcode: 669, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfw
    _coordy_fine: { opcode: 545, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfx
    _coordz_fine: { opcode: 827, largeOperand: false },
    // 780 obf: bootstrap.bfm._rfz
    _coordlevel_fine: { opcode: 213, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgc
    _movecoord_fine: { opcode: 623, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgd
    _coord_gridtofine: { opcode: 485, largeOperand: false },
    // 780 obf: bootstrap.bfm._rge
    _coord_finetogrid: { opcode: 1085, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgg
    field_1937: { opcode: 973, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgi
    field_1938: { opcode: 554, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgj
    _map_members: { opcode: 500, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgl
    field_1939: { opcode: 1097, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgm
    _map_loadedpercent: { opcode: 419, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgn
    _invother_getobj: { opcode: 552, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgo
    _invother_getnum: { opcode: 1042, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgq
    _invother_total: { opcode: 647, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgs
    _staffmodlevel: { opcode: 1049, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgt
    _reboottimer: { opcode: 896, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgv
    _map_world: { opcode: 367, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgx
    _runenergy_visible: { opcode: 695, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgy
    _runweight_visible: { opcode: 251, largeOperand: false },
    // 780 obf: bootstrap.bfm._rgz
    field_1940: { opcode: 771, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhb
    field_1941: { opcode: 934, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhd
    _playermember: { opcode: 683, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhf
    _comlevel_active: { opcode: 14, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhh
    _gender: { opcode: 51, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhi
    _map_quickchat: { opcode: 965, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhk
    _inv_freespace: { opcode: 787, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhm
    _inv_totalparam: { opcode: 852, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhn
    _inv_totalparam_stack: { opcode: 670, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhp
    _map_lang: { opcode: 484, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhr
    _movecoord: { opcode: 822, largeOperand: false },
    // 780 obf: bootstrap.bfm._rht
    _affiliate: { opcode: 952, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhu
    _profile_cpu: { opcode: 951, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhv
    _playerdemo: { opcode: 706, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhw
    _applet_hasfocus: { opcode: 160, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhy
    _frombilling: { opcode: 573, largeOperand: false },
    // 780 obf: bootstrap.bfm._rhz
    _get_mousex: { opcode: 752, largeOperand: false },
    // 780 obf: bootstrap.bfm._rib
    _get_mousey: { opcode: 212, largeOperand: false },
    // 780 obf: bootstrap.bfm._rid
    _get_active_minimenu_entry: { opcode: 346, largeOperand: false },
    // 780 obf: bootstrap.bfm._rie
    _get_second_minimenu_entry: { opcode: 158, largeOperand: false },
    // 780 obf: bootstrap.bfm._rig
    _get_minimenu_length: { opcode: 996, largeOperand: false },
    // 780 obf: bootstrap.bfm._rii
    field_1942: { opcode: 229, largeOperand: false },
    // 780 obf: bootstrap.bfm._rik
    field_1943: { opcode: 521, largeOperand: false },
    // 780 obf: bootstrap.bfm._ril
    _get_currentcursor: { opcode: 993, largeOperand: false },
    // 780 obf: bootstrap.bfm._rim
    _get_selfyangle: { opcode: 461, largeOperand: false },
    // 780 obf: bootstrap.bfm._rio
    _map_isowner: { opcode: 244, largeOperand: false },
    // 780 obf: bootstrap.bfm._riq
    _get_mousebuttons: { opcode: 955, largeOperand: false },
    // 780 obf: bootstrap.bfm._rir
    _self_player_uid: { opcode: 39, largeOperand: false },
    // 780 obf: bootstrap.bfm._rit
    _get_minimenu_target: { opcode: 340, largeOperand: false },
    // 780 obf: bootstrap.bfm._riu
    field_1944: { opcode: 316, largeOperand: false },
    // 780 obf: bootstrap.bfm._riw
    field_1945: { opcode: 260, largeOperand: false },
    // 780 obf: bootstrap.bfm._riy
    field_1946: { opcode: 511, largeOperand: false },
    // 780 obf: bootstrap.bfm._rja
    field_1947: { opcode: 62, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjc
    _enum_getoutputcount: { opcode: 63, largeOperand: false },
    // 780 obf: bootstrap.bfm._rje
    field_1948: { opcode: 874, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjf
    field_1949: { opcode: 50, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjh
    field_1950: { opcode: 795, largeOperand: false },
    // 780 obf: bootstrap.bfm._rji
    field_1951: { opcode: 224, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjk
    _friend_count: { opcode: 991, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjm
    _friend_getname: { opcode: 380, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjo
    _friend_getworld: { opcode: 38, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjq
    _friend_getrank: { opcode: 785, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjr
    _friend_getnotes: { opcode: 708, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjs
    _friend_getworldflags: { opcode: 579, largeOperand: false },
    // 780 obf: bootstrap.bfm._rju
    _friend_test: { opcode: 356, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjw
    _friend_getworldname: { opcode: 467, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjx
    _clan_getchatdisplayname: { opcode: 328, largeOperand: false },
    // 780 obf: bootstrap.bfm._rjz
    _clan_getchatcount: { opcode: 1115, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkb
    _clan_getchatusername: { opcode: 495, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkd
    _clan_getchatuserworld: { opcode: 420, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkf
    _clan_getchatuserrank: { opcode: 556, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkh
    _clan_getchatminkick: { opcode: 893, largeOperand: false },
    // 780 obf: bootstrap.bfm._rki
    _clan_getchatrank: { opcode: 1095, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkj
    field_1952: { opcode: 968, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkl
    _ignore_getname: { opcode: 386, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkm
    _ignore_getnotes: { opcode: 690, largeOperand: false },
    // 780 obf: bootstrap.bfm._rko
    _ignore_test: { opcode: 372, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkq
    _clan_isself: { opcode: 945, largeOperand: false },
    // 780 obf: bootstrap.bfm._rks
    _clan_getchatownername: { opcode: 292, largeOperand: false },
    // 780 obf: bootstrap.bfm._rku
    _clan_getchatuserworldname: { opcode: 870, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkv
    _friend_platform: { opcode: 838, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkx
    _friend_getslotfromname: { opcode: 652, largeOperand: false },
    // 780 obf: bootstrap.bfm._rkz
    _ignore_getslotfromname: { opcode: 915, largeOperand: false },
    // 780 obf: bootstrap.bfm._rla
    _playercountry: { opcode: 710, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlc
    _ignore_is_temp: { opcode: 506, largeOperand: false },
    // 780 obf: bootstrap.bfm._rle
    _clan_getchatusername_unfiltered: { opcode: 884, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlf
    _ignore_getname_unfiltered: { opcode: 730, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlg
    _friend_is_referrer: { opcode: 575, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlh
    _friend_is_referred: { opcode: 531, largeOperand: false },
    // 780 obf: bootstrap.bfm._rli
    _activeclansettings_find_listened: { opcode: 862, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlj
    _activeclansettings_find_affined: { opcode: 974, largeOperand: false },
    // 780 obf: bootstrap.bfm._rll
    _activeclansettings_getclanname: { opcode: 376, largeOperand: false },
    // 780 obf: bootstrap.bfm._rln
    _activeclansettings_getallowunaffined: { opcode: 540, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlo
    _activeclansettings_getranktalk: { opcode: 159, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlp
    _activeclansettings_getrankkick: { opcode: 933, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlq
    _activeclansettings_getranklootshare: { opcode: 451, largeOperand: false },
    // 780 obf: bootstrap.bfm._rls
    _activeclansettings_getcoinshare: { opcode: 88, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlt
    _activeclansettings_getaffinedcount: { opcode: 776, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlv
    _activeclansettings_getaffineddisplayname: { opcode: 1044, largeOperand: false },
    // 780 obf: bootstrap.bfm._rlx
    _activeclansettings_getaffinedrank: { opcode: 938, largeOperand: false },
    // 780 obf: bootstrap.bfm._rly
    _activeclansettings_getbannedcount: { opcode: 339, largeOperand: false },
    // 780 obf: bootstrap.bfm._rma
    _activeclansettings_getbanneddisplayname: { opcode: 655, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmb
    _activeclansettings_getaffinedextrainfo: { opcode: 644, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmd
    _activeclansettings_getcurrentowner_slot: { opcode: 275, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmf
    _activeclansettings_getreplacementowner_slot: { opcode: 519, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmg
    _activeclansettings_getaffinedslot: { opcode: 685, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmh
    _activeclansettings_getsortedaffinedslot: { opcode: 599, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmj
    _activeclansettings_getaffinedjoinruneday: { opcode: 181, largeOperand: false },
    // 780 obf: bootstrap.bfm._rml
    _activeclanchannel_find_listened: { opcode: 799, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmm
    _activeclanchannel_find_affined: { opcode: 116, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmn
    _activeclanchannel_getclanname: { opcode: 1068, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmo
    _activeclanchannel_getrankkick: { opcode: 35, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmp
    _activeclanchannel_getranktalk: { opcode: 1092, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmq
    _activeclanchannel_getusercount: { opcode: 764, largeOperand: false },
    // 780 obf: bootstrap.bfm._rms
    _activeclanchannel_getuserdisplayname: { opcode: 90, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmu
    _activeclanchannel_getuserrank: { opcode: 527, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmv
    _activeclanchannel_getuserworld: { opcode: 1073, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmw
    _activeclanchannel_getuserslot: { opcode: 469, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmx
    _activeclanchannel_getsorteduserslot: { opcode: 910, largeOperand: false },
    // 780 obf: bootstrap.bfm._rmz
    _clanprofile_find: { opcode: 415, largeOperand: false },
    // 780 obf: bootstrap.bfm._rna
    field_1953: { opcode: 691, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnb
    field_1954: { opcode: 742, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnc
    field_1955: { opcode: 734, largeOperand: false },
    // 780 obf: bootstrap.bfm._rne
    field_1956: { opcode: 612, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnf
    field_1957: { opcode: 705, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnh
    field_1958: { opcode: 1093, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnj
    field_1959: { opcode: 831, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnl
    field_1960: { opcode: 937, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnm
    field_1961: { opcode: 27, largeOperand: false },
    // 780 obf: bootstrap.bfm._rno
    field_1962: { opcode: 196, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnp
    _add: { opcode: 774, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnr
    _sub: { opcode: 618, largeOperand: false },
    // 780 obf: bootstrap.bfm._rns
    _multiply: { opcode: 1103, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnt
    _divide: { opcode: 203, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnu
    _random: { opcode: 541, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnv
    _randominc: { opcode: 673, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnw
    _interpolate: { opcode: 570, largeOperand: false },
    // 780 obf: bootstrap.bfm._rnx
    _addpercent: { opcode: 966, largeOperand: false },
    // 780 obf: bootstrap.bfm._rny
    _setbit: { opcode: 688, largeOperand: false },
    // 780 obf: bootstrap.bfm._roa
    _clearbit: { opcode: 375, largeOperand: false },
    // 780 obf: bootstrap.bfm._rob
    _testbit: { opcode: 483, largeOperand: false },
    // 780 obf: bootstrap.bfm._roc
    _modulo: { opcode: 387, largeOperand: false },
    // 780 obf: bootstrap.bfm._rod
    _pow: { opcode: 119, largeOperand: false },
    // 780 obf: bootstrap.bfm._rof
    _invpow: { opcode: 317, largeOperand: false },
    // 780 obf: bootstrap.bfm._rog
    _and: { opcode: 308, largeOperand: false },
    // 780 obf: bootstrap.bfm._roh
    _or: { opcode: 384, largeOperand: false },
    // 780 obf: bootstrap.bfm._roj
    _min: { opcode: 1119, largeOperand: false },
    // 780 obf: bootstrap.bfm._rok
    _max: { opcode: 592, largeOperand: false },
    // 780 obf: bootstrap.bfm._rol
    _scale: { opcode: 765, largeOperand: false },
    // 780 obf: bootstrap.bfm._ron
    _random_sound_pitch: { opcode: 712, largeOperand: false },
    // 780 obf: bootstrap.bfm._rop
    _hsvtorgb: { opcode: 24, largeOperand: false },
    // 780 obf: bootstrap.bfm._ror
    _not: { opcode: 189, largeOperand: false },
    // 780 obf: bootstrap.bfm._rot
    _append_num: { opcode: 233, largeOperand: false },
    // 780 obf: bootstrap.bfm._rou
    _append: { opcode: 603, largeOperand: false },
    // 780 obf: bootstrap.bfm._rov
    _append_signnum: { opcode: 1069, largeOperand: false },
    // 780 obf: bootstrap.bfm._rox
    _get_col_tag: { opcode: 293, largeOperand: false },
    // 780 obf: bootstrap.bfm._roy
    _lowercase: { opcode: 920, largeOperand: false },
    // 780 obf: bootstrap.bfm._roz
    _fromdate: { opcode: 118, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpb
    _text_gender: { opcode: 504, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpd
    _tostring: { opcode: 1047, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpf
    _compare: { opcode: 73, largeOperand: false },
    // 780 obf: bootstrap.bfm._rph
    field_1963: { opcode: 1080, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpj
    field_1964: { opcode: 364, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpl
    _text_switch: { opcode: 8, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpn
    _escape: { opcode: 753, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpo
    _append_char: { opcode: 1063, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpp
    _char_isprintable: { opcode: 704, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpr
    _char_isalphanumeric: { opcode: 194, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpt
    _char_isalpha: { opcode: 341, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpu
    _char_isnumeric: { opcode: 240, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpw
    _string_length: { opcode: 342, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpy
    _substring: { opcode: 590, largeOperand: false },
    // 780 obf: bootstrap.bfm._rpz
    field_1965: { opcode: 999, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqa
    _string_indexof_char: { opcode: 13, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqc
    _string_indexof_string: { opcode: 549, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqd
    _char_tolowercase: { opcode: 624, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqe
    _char_touppercase: { opcode: 1016, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqf
    _tostring_localised: { opcode: 146, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqg
    field_1966: { opcode: 897, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqh
    _string_distance: { opcode: 183, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqi
    _format_datetime_from_minutes: { opcode: 325, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqk
    _clanforumqfc_tostring: { opcode: 125, largeOperand: false },
    // 780 obf: bootstrap.bfm._rql
    _oc_name: { opcode: 93, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqn
    _oc_op: { opcode: 237, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqp
    _oc_iop: { opcode: 857, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqr
    _oc_cost: { opcode: 653, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqs
    _oc_stackable: { opcode: 401, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqt
    _oc_category: { opcode: 428, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqu
    field_1967: { opcode: 512, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqw
    field_1968: { opcode: 834, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqy
    field_1969: { opcode: 337, largeOperand: false },
    // 780 obf: bootstrap.bfm._rqz
    field_1970: { opcode: 70, largeOperand: false },
    // 780 obf: bootstrap.bfm._rra
    field_1971: { opcode: 826, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrb
    _oc_members: { opcode: 350, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrc
    _oc_param: { opcode: 724, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrd
    _oc_icursor: { opcode: 277, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrf
    _oc_multistacksize: { opcode: 878, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrg
    _oc_find: { opcode: 61, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrh
    _oc_findnext: { opcode: 470, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrj
    _oc_minimenu_colour_overridden: { opcode: 792, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrl
    _oc_minimenu_colour: { opcode: 680, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrn
    _nc_param: { opcode: 391, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrp
    _lc_param: { opcode: 588, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrr
    _struct_param: { opcode: 703, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrs
    _seq_param: { opcode: 627, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrt
    _bas_getanim_ready: { opcode: 418, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrv
    _chat_getfilter_public: { opcode: 886, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrw
    field_1972: { opcode: 566, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrx
    field_1973: { opcode: 69, largeOperand: false },
    // 780 obf: bootstrap.bfm._rry
    _chat_getfilter_private: { opcode: 687, largeOperand: false },
    // 780 obf: bootstrap.bfm._rrz
    _chat_playername: { opcode: 54, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsa
    _chat_getfilter_trade: { opcode: 98, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsb
    _chat_gethistorylength: { opcode: 743, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsd
    _chat_getnextuid: { opcode: 296, largeOperand: false },
    // 780 obf: bootstrap.bfm._rse
    _chat_getprevuid: { opcode: 781, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsg
    _chat_playername_unfiltered: { opcode: 701, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsh
    _chatcat_getdesc: { opcode: 1037, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsi
    _chatcat_getsubcatcount: { opcode: 278, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsj
    _chatcat_getsubcat: { opcode: 809, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsk
    _chatcat_getphrasecount: { opcode: 645, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsm
    _chatcat_getphrase: { opcode: 177, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsn
    _chatphrase_gettext: { opcode: 336, largeOperand: false },
    // 780 obf: bootstrap.bfm._rso
    _chatphrase_getautoresponsecount: { opcode: 1041, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsq
    _chatphrase_getautoresponse: { opcode: 793, largeOperand: false },
    // 780 obf: bootstrap.bfm._rss
    _chatcat_getsubcatshortcut: { opcode: 49, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsu
    _chatcat_getphraseshortcut: { opcode: 129, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsw
    _chatcat_findsubcatbyshortcut: { opcode: 283, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsy
    _chatcat_findphrasebyshortcut: { opcode: 318, largeOperand: false },
    // 780 obf: bootstrap.bfm._rsz
    _chatphrase_getdynamiccommandcount: { opcode: 138, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtb
    _chatphrase_getdynamiccommand: { opcode: 392, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtc
    _chatphrase_getdynamiccommandparam_enum: { opcode: 992, largeOperand: false },
    // 780 obf: bootstrap.bfm._rte
    _chatphrase_find: { opcode: 977, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtf
    _chatphrase_findnext: { opcode: 91, largeOperand: false },
    // 780 obf: bootstrap.bfm._rth
    _keyheld_alt: { opcode: 823, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtj
    _keyheld_ctrl: { opcode: 265, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtl
    _keyheld_shift: { opcode: 875, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtm
    _worldmap_3dview_active: { opcode: 1096, largeOperand: false },
    // 780 obf: bootstrap.bfm._rto
    _worldmap_3dview_getcoordfine: { opcode: 1105, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtp
    _worldmap_3dview_getloddistance: { opcode: 438, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtr
    _worldmap_getcategorypriority: { opcode: 767, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtt
    _worldmap_3dview_gettextfont: { opcode: 777, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtu
    _worldmap_3dview_getscreenposition: { opcode: 396, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtv
    _worldmap_getdisabletextsize: { opcode: 242, largeOperand: false },
    // 780 obf: bootstrap.bfm._rtw
    _worldmap_getdisabletype: { opcode: 585, largeOperand: false },
    // 780 obf: bootstrap.bfm._rty
    _worldmap_getzoom: { opcode: 833, largeOperand: false },
    // 780 obf: bootstrap.bfm._rua
    _worldmap_getmap: { opcode: 542, largeOperand: false },
    // 780 obf: bootstrap.bfm._ruc
    _worldmap_getmapname: { opcode: 1081, largeOperand: false },
    // 780 obf: bootstrap.bfm._rue
    _worldmap_getsize: { opcode: 619, largeOperand: false },
    // 780 obf: bootstrap.bfm._ruf
    _worldmap_getdisplayposition: { opcode: 814, largeOperand: false },
    // 780 obf: bootstrap.bfm._ruh
    _worldmap_getconfigorigin: { opcode: 957, largeOperand: false },
    // 780 obf: bootstrap.bfm._rui
    _worldmap_getconfigsize: { opcode: 648, largeOperand: false },
    // 780 obf: bootstrap.bfm._ruj
    _worldmap_getconfigbounds: { opcode: 191, largeOperand: false },
    // 780 obf: bootstrap.bfm._rul
    _worldmap_listelement_start: { opcode: 1089, largeOperand: false },
    // 780 obf: bootstrap.bfm._rum
    _worldmap_listelement_next: { opcode: 434, largeOperand: false },
    // 780 obf: bootstrap.bfm._ruo
    _worldmap_coordinmap: { opcode: 617, largeOperand: false },
    // 780 obf: bootstrap.bfm._ruq
    _worldmap_getconfigzoom: { opcode: 850, largeOperand: false },
    // 780 obf: bootstrap.bfm._rur
    _worldmap_isloaded: { opcode: 1100, largeOperand: false },
    // 780 obf: bootstrap.bfm._rus
    _worldmap_getsourceposition: { opcode: 714, largeOperand: false },
    // 780 obf: bootstrap.bfm._ruu
    _worldmap_getdisplaycoord: { opcode: 153, largeOperand: false },
    // 780 obf: bootstrap.bfm._ruv
    _worldmap_getsourcecoord: { opcode: 215, largeOperand: false },
    // 780 obf: bootstrap.bfm._rux
    _worldmap_getdisableelements: { opcode: 134, largeOperand: false },
    // 780 obf: bootstrap.bfm._ruy
    _worldmap_getdisableelementcategory: { opcode: 610, largeOperand: false },
    // 780 obf: bootstrap.bfm._ruz
    _worldmap_getdisableelement: { opcode: 1112, largeOperand: false },
    // 780 obf: bootstrap.bfm._rva
    _worldmap_getcurrentmap: { opcode: 773, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvb
    _worldmap_findnearestelement: { opcode: 256, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvd
    _fullscreen_enter: { opcode: 48, largeOperand: false },
    // 780 obf: bootstrap.bfm._rve
    _fullscreen_modecount: { opcode: 802, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvg
    _fullscreen_getmode: { opcode: 985, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvh
    _fullscreen_lastmode: { opcode: 345, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvi
    _getwindowmode: { opcode: 276, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvk
    _getdefaultwindowmode: { opcode: 326, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvl
    _spline_length: { opcode: 3, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvm
    field_1974: { opcode: 943, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvo
    _minimenuopen: { opcode: 18, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvq
    _getclipboard: { opcode: 180, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvr
    field_1975: { opcode: 582, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvs
    field_1976: { opcode: 366, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvt
    field_1977: { opcode: 1066, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvu
    _is_gamescreen_state: { opcode: 923, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvv
    field_1978: { opcode: 247, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvw
    field_1979: { opcode: 414, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvx
    field_1980: { opcode: 525, largeOperand: false },
    // 780 obf: bootstrap.bfm._rvz
    _cam_getangle_xa: { opcode: 223, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwa
    _cam_getangle_ya: { opcode: 284, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwc
    _cam_getfollowheight: { opcode: 167, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwe
    _cam2_getcontrolmode: { opcode: 941, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwf
    _cam2_getlookatmode: { opcode: 537, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwh
    _cam2_getpositionmode: { opcode: 241, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwj
    _cam2_getpositionentity_angleoffsets: { opcode: 700, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwk
    field_1981: { opcode: 199, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwl
    _cam2_getpositionentity_lookatangleoffsets: { opcode: 290, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwm
    _cam2_getpositionentity_lookatangle: { opcode: 127, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwo
    _cam2_getpositionentity_lookatdistance: { opcode: 1009, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwp
    _cam2_addeffect_ztilt: { opcode: 55, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwq
    _cam2_isenabled: { opcode: 1036, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwr
    _cam2_legacycam_ready: { opcode: 600, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwt
    _cam_modeisfollowplayer: { opcode: 583, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwu
    _login_reply: { opcode: 558, largeOperand: false },
    // 780 obf: bootstrap.bfm._rww
    _login_hoptime: { opcode: 661, largeOperand: false },
    // 780 obf: bootstrap.bfm._rwy
    _login_ban_duration: { opcode: 96, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxa
    _create_reply: { opcode: 523, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxc
    _create_email_validate_reply: { opcode: 232, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxd
    _create_name_validate_reply: { opcode: 507, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxe
    _create_suggest_name_reply: { opcode: 327, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxg
    _create_connect_reply: { opcode: 503, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxi
    _login_disallowresult: { opcode: 68, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxj
    _lobby_entergamereply: { opcode: 490, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxk
    _lobby_enterlobbyreply: { opcode: 510, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxm
    field_1982: { opcode: 569, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxn
    field_1983: { opcode: 426, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxo
    _create_under13: { opcode: 750, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxp
    _login_last_transfer_reply: { opcode: 176, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxq
    _login_inprogress: { opcode: 320, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxs
    _login_queue_position: { opcode: 632, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxt
    _login_disallowtrigger: { opcode: 443, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxv
    _create_get_email: { opcode: 40, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxx
    _login_accountappeal: { opcode: 303, largeOperand: false },
    // 780 obf: bootstrap.bfm._rxz
    _detailget_brightness: { opcode: 728, largeOperand: false },
    // 780 obf: bootstrap.bfm._rya
    field_1984: { opcode: 883, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryb
    _detailget_grounddecor_on: { opcode: 912, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryc
    _detailget_idleanims_many: { opcode: 235, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryd
    _detailget_flickering_on: { opcode: 207, largeOperand: false },
    // 780 obf: bootstrap.bfm._rye
    _detailget_spotshadows_on: { opcode: 186, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryf
    _detailget_hardshadows: { opcode: 571, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryh
    _detailget_shadowquality: { opcode: 1013, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryi
    _detailget_lightdetail_high: { opcode: 100, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryk
    _detailget_waterdetail_high: { opcode: 33, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryl
    _detailget_fog_on: { opcode: 1043, largeOperand: false },
    // 780 obf: bootstrap.bfm._rym
    _detailget_antialiasing: { opcode: 584, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryn
    _detailget_antialiasing_quality: { opcode: 263, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryp
    _detailget_stereo: { opcode: 145, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryr
    _detailget_soundvol: { opcode: 755, largeOperand: false },
    // 780 obf: bootstrap.bfm._rys
    _detailget_musicvol: { opcode: 702, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryu
    _detailget_bgsoundvol: { opcode: 842, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryw
    _detailget_particles: { opcode: 616, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryx
    _detailget_antialiasing_default: { opcode: 482, largeOperand: false },
    // 780 obf: bootstrap.bfm._ryz
    _detailget_buildarea: { opcode: 343, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzb
    _detailget_bloom: { opcode: 726, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzd
    _detailget_customcursors: { opcode: 932, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzf
    _detailget_idleanims: { opcode: 641, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzg
    _detailget_groundblending: { opcode: 959, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzh
    _detailget_toolkit: { opcode: 52, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzi
    _detailget_toolkit_default: { opcode: 1029, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzk
    _detailget_cpuusage: { opcode: 668, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzm
    _detailget_texturing: { opcode: 1102, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzo
    _detailget_performance_metric: { opcode: 385, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzp
    _detailget_maxscreensize: { opcode: 651, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzr
    _detailget_speechvol: { opcode: 1088, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzs
    _detailget_loginvol: { opcode: 111, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzu
    _detailget_safemode: { opcode: 163, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzv
    _detailget_loadingscreentype: { opcode: 631, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzw
    _detailget_orthographic: { opcode: 1086, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzx
    _detailget_canchoosesafemode: { opcode: 671, largeOperand: false },
    // 780 obf: bootstrap.bfm._rzz
    _detailget_chosesafemode: { opcode: 754, largeOperand: false },
    // 780 obf: bootstrap.bfm._sab
    _detailget_skydetail: { opcode: 253, largeOperand: false },
    // 780 obf: bootstrap.bfm._sad
    _detailget_drawdistance: { opcode: 918, largeOperand: false },
    // 780 obf: bootstrap.bfm._sae
    _detailget_maxdiskcachesize: { opcode: 1058, largeOperand: false },
    // 780 obf: bootstrap.bfm._sag
    _detailget_mindiskcachesize: { opcode: 148, largeOperand: false },
    // 780 obf: bootstrap.bfm._sah
    _detailget_recommendeddiskcachesize: { opcode: 812, largeOperand: false },
    // 780 obf: bootstrap.bfm._saj
    _detailget_diskcachesize: { opcode: 650, largeOperand: false },
    // 780 obf: bootstrap.bfm._sak
    _detailget_animdetail: { opcode: 1079, largeOperand: false },
    // 780 obf: bootstrap.bfm._sal
    _viewport_geteffectivesize: { opcode: 677, largeOperand: false },
    // 780 obf: bootstrap.bfm._sam
    _viewport_getzoom: { opcode: 1020, largeOperand: false },
    // 780 obf: bootstrap.bfm._sao
    _viewport_getfov: { opcode: 877, largeOperand: false },
    // 780 obf: bootstrap.bfm._sap
    _date_minutes: { opcode: 169, largeOperand: false },
    // 780 obf: bootstrap.bfm._sar
    _date_runeday: { opcode: 990, largeOperand: false },
    // 780 obf: bootstrap.bfm._sat
    _date_runeday_fromdate: { opcode: 529, largeOperand: false },
    // 780 obf: bootstrap.bfm._sav
    _date_year: { opcode: 201, largeOperand: false },
    // 780 obf: bootstrap.bfm._sax
    _date_isleapyear: { opcode: 255, largeOperand: false },
    // 780 obf: bootstrap.bfm._say
    _date_runeday_todate: { opcode: 828, largeOperand: false },
    // 780 obf: bootstrap.bfm._sba
    _date_minutes_fromruneday: { opcode: 572, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbc
    field_1985: { opcode: 211, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbe
    _worldlist_start: { opcode: 1122, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbf
    _worldlist_next: { opcode: 659, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbg
    field_1986: { opcode: 86, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbi
    _worldlist_specific: { opcode: 425, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbk
    _worldlist_specific_thisworld: { opcode: 928, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbm
    _if_gettop: { opcode: 964, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbo
    _if_debug_getopenifcount: { opcode: 182, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbq
    _if_debug_getopenifid: { opcode: 357, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbr
    _if_debug_getname: { opcode: 79, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbs
    _if_debug_getcomcount: { opcode: 206, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbu
    _if_debug_getcomname: { opcode: 607, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbv
    _if_debug_getservertriggers: { opcode: 1001, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbw
    _opcount: { opcode: 369, largeOperand: false },
    // 780 obf: bootstrap.bfm._sby
    _mec_text: { opcode: 534, largeOperand: false },
    // 780 obf: bootstrap.bfm._sbz
    _mec_sprite: { opcode: 432, largeOperand: false },
    // 780 obf: bootstrap.bfm._sca
    _mec_textsize: { opcode: 887, largeOperand: false },
    // 780 obf: bootstrap.bfm._scb
    _mec_category: { opcode: 405, largeOperand: false },
    // 780 obf: bootstrap.bfm._scd
    _mec_param: { opcode: 667, largeOperand: false },
    // 780 obf: bootstrap.bfm._sce
    _userdetail_quickchat: { opcode: 429, largeOperand: false },
    // 780 obf: bootstrap.bfm._scf
    _userdetail_lobby_membership: { opcode: 1091, largeOperand: false },
    // 780 obf: bootstrap.bfm._scg
    _userdetail_lobby_recoveryday: { opcode: 1051, largeOperand: false },
    // 780 obf: bootstrap.bfm._sci
    _userdetail_lobby_unreadmessages: { opcode: 736, largeOperand: false },
    // 780 obf: bootstrap.bfm._scj
    _userdetail_lobby_lastloginday: { opcode: 465, largeOperand: false },
    // 780 obf: bootstrap.bfm._scl
    _userdetail_lobby_lastloginaddress: { opcode: 67, largeOperand: false },
    // 780 obf: bootstrap.bfm._scn
    _userdetail_lobby_emailstatus: { opcode: 133, largeOperand: false },
    // 780 obf: bootstrap.bfm._sco
    _userdetail_lobby_ccexpiry: { opcode: 132, largeOperand: false },
    // 780 obf: bootstrap.bfm._scp
    _userdetail_lobby_graceexpiry: { opcode: 286, largeOperand: false },
    // 780 obf: bootstrap.bfm._scr
    _userdetail_lobby_dobrequested: { opcode: 748, largeOperand: false },
    // 780 obf: bootstrap.bfm._sct
    _userdetail_dob: { opcode: 988, largeOperand: false },
    // 780 obf: bootstrap.bfm._scu
    _userdetail_lobby_membersstats: { opcode: 501, largeOperand: false },
    // 780 obf: bootstrap.bfm._scv
    _userdetail_lobby_playage: { opcode: 1026, largeOperand: false },
    // 780 obf: bootstrap.bfm._scw
    _userdetail_lobby_jcoins_balance: { opcode: 1114, largeOperand: false },
    // 780 obf: bootstrap.bfm._scy
    _userdetail_lobby_loyalty_balance: { opcode: 209, largeOperand: false },
    // 780 obf: bootstrap.bfm._sda
    _autosetup_dosetup: { opcode: 536, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdb
    _autosetup_getlevel: { opcode: 250, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdc
    field_1987: { opcode: 460, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdd
    _video_advert_play: { opcode: 149, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdf
    _video_advert_has_finished: { opcode: 156, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdg
    field_1988: { opcode: 620, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdh
    field_1989: { opcode: 78, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdi
    _detailcanmod_grounddecor: { opcode: 794, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdk
    _detailcanmod_spotshadows: { opcode: 715, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdl
    _detailcanmod_hardshadows: { opcode: 475, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdm
    _detailcanmod_shadowquality: { opcode: 779, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdo
    _detailcanmod_waterdetail: { opcode: 657, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdq
    _detailcanmod_antialiasing: { opcode: 720, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdr
    _detailcanmod_antialiasing_quality: { opcode: 437, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdt
    _detailcanmod_particles: { opcode: 170, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdv
    _detailcanmod_buildarea: { opcode: 760, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdw
    _detailcanmod_bloom: { opcode: 227, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdx
    _detailcanmod_groundblending: { opcode: 808, largeOperand: false },
    // 780 obf: bootstrap.bfm._sdy
    _detailcanmod_texturing: { opcode: 152, largeOperand: false },
    // 780 obf: bootstrap.bfm._sea
    _detailcanmod_maxscreensize: { opcode: 472, largeOperand: false },
    // 780 obf: bootstrap.bfm._seb
    _detailcanmod_fog: { opcode: 421, largeOperand: false },
    // 780 obf: bootstrap.bfm._sec
    _detailcanmod_orthographic: { opcode: 192, largeOperand: false },
    // 780 obf: bootstrap.bfm._see
    _detailcanmod_toolkit_default: { opcode: 564, largeOperand: false },
    // 780 obf: bootstrap.bfm._seg
    _detailcanmod_skydetail: { opcode: 954, largeOperand: false },
    // 780 obf: bootstrap.bfm._seh
    _detailcanmod_animdetail: { opcode: 630, largeOperand: false },
    // 780 obf: bootstrap.bfm._sej
    _detailcanset_grounddecor: { opcode: 759, largeOperand: false },
    // 780 obf: bootstrap.bfm._sek
    _detailcanset_spotshadows: { opcode: 958, largeOperand: false },
    // 780 obf: bootstrap.bfm._sel
    _detailcanset_hardshadows: { opcode: 319, largeOperand: false },
    // 780 obf: bootstrap.bfm._sen
    _detailcanset_shadowquality: { opcode: 304, largeOperand: false },
    // 780 obf: bootstrap.bfm._seo
    _detailcanset_waterdetail: { opcode: 107, largeOperand: false },
    // 780 obf: bootstrap.bfm._sep
    _detailcanset_antialiasing: { opcode: 604, largeOperand: false },
    // 780 obf: bootstrap.bfm._ser
    _detailcanset_antialiasing_quality: { opcode: 257, largeOperand: false },
    // 780 obf: bootstrap.bfm._ses
    _detailcanset_particles: { opcode: 347, largeOperand: false },
    // 780 obf: bootstrap.bfm._seu
    _detailcanset_buildarea: { opcode: 431, largeOperand: false },
    // 780 obf: bootstrap.bfm._sew
    _detailcanset_bloom: { opcode: 453, largeOperand: false },
    // 780 obf: bootstrap.bfm._sex
    _detailcanset_groundblending: { opcode: 563, largeOperand: false },
    // 780 obf: bootstrap.bfm._sez
    _detailcanset_texturing: { opcode: 81, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfb
    _detailcanset_maxscreensize: { opcode: 280, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfd
    _detailcanset_fog: { opcode: 404, largeOperand: false },
    // 780 obf: bootstrap.bfm._sff
    _detailcanset_orthographic: { opcode: 136, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfg
    _detailcanset_toolkit_default: { opcode: 466, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfh
    _detailcanset_skydetail: { opcode: 407, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfj
    _detailcanset_animdetail: { opcode: 28, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfl
    field_1990: { opcode: 817, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfm
    _get_entity_say: { opcode: 725, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfo
    _get_displayname_withextras: { opcode: 281, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfq
    field_1991: { opcode: 662, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfr
    _get_npc_name: { opcode: 12, largeOperand: false },
    // 780 obf: bootstrap.bfm._sft
    _get_npc_vislevel: { opcode: 105, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfu
    field_1992: { opcode: 854, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfv
    _get_entity_screen_position: { opcode: 197, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfx
    _if_get_gamescreen: { opcode: 643, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfy
    _if_set_gamescreen_enabled: { opcode: 813, largeOperand: false },
    // 780 obf: bootstrap.bfm._sfz
    _get_entity_overlay_height: { opcode: 305, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgb
    _get_npc_stat: { opcode: 393, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgd
    _is_npc_active: { opcode: 1083, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgf
    _is_npc_visible: { opcode: 1007, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgh
    _is_targeted_entity: { opcode: 45, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgj
    _npc_type: { opcode: 348, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgk
    _get_loc_screen_position: { opcode: 112, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgm
    _get_obj_screen_position: { opcode: 851, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgo
    _get_loc_overlay_height: { opcode: 1017, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgp
    _get_obj_overlay_height: { opcode: 433, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgr
    _get_loc_bounding_box: { opcode: 262, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgs
    _get_obj_bounding_box: { opcode: 551, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgt
    _get_entity_bounding_box: { opcode: 672, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgv
    _quest_getname: { opcode: 187, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgw
    _quest_getsortname: { opcode: 509, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgy
    _quest_type: { opcode: 1025, largeOperand: false },
    // 780 obf: bootstrap.bfm._sgz
    _quest_getdifficulty: { opcode: 723, largeOperand: false },
    // 780 obf: bootstrap.bfm._shb
    _quest_getmembers: { opcode: 820, largeOperand: false },
    // 780 obf: bootstrap.bfm._shd
    _quest_points: { opcode: 936, largeOperand: false },
    // 780 obf: bootstrap.bfm._she
    _quest_questreq_count: { opcode: 514, largeOperand: false },
    // 780 obf: bootstrap.bfm._shg
    _quest_questreq: { opcode: 272, largeOperand: false },
    // 780 obf: bootstrap.bfm._shh
    _quest_questreq_met: { opcode: 956, largeOperand: false },
    // 780 obf: bootstrap.bfm._shi
    _quest_pointsreq: { opcode: 698, largeOperand: false },
    // 780 obf: bootstrap.bfm._shk
    _quest_pointsreq_met: { opcode: 557, largeOperand: false },
    // 780 obf: bootstrap.bfm._shm
    _quest_statreq_count: { opcode: 768, largeOperand: false },
    // 780 obf: bootstrap.bfm._shn
    _quest_statreq_stat: { opcode: 681, largeOperand: false },
    // 780 obf: bootstrap.bfm._shp
    _quest_statreq_level: { opcode: 252, largeOperand: false },
    // 780 obf: bootstrap.bfm._shr
    _quest_statreq_met: { opcode: 84, largeOperand: false },
    // 780 obf: bootstrap.bfm._shs
    _quest_varpreq_count: { opcode: 307, largeOperand: false },
    // 780 obf: bootstrap.bfm._shu
    _quest_varpreq_desc: { opcode: 7, largeOperand: false },
    // 780 obf: bootstrap.bfm._shv
    _quest_varpreq_met: { opcode: 1000, largeOperand: false },
    // 780 obf: bootstrap.bfm._shw
    _quest_varbitreq_count: { opcode: 1101, largeOperand: false },
    // 780 obf: bootstrap.bfm._shx
    _quest_varbitreq_desc: { opcode: 424, largeOperand: false },
    // 780 obf: bootstrap.bfm._shy
    _quest_varbitreq_met: { opcode: 1028, largeOperand: false },
    // 780 obf: bootstrap.bfm._shz
    _quest_allreqmet: { opcode: 796, largeOperand: false },
    // 780 obf: bootstrap.bfm._sib
    _quest_started: { opcode: 193, largeOperand: false },
    // 780 obf: bootstrap.bfm._sid
    _quest_finished: { opcode: 638, largeOperand: false },
    // 780 obf: bootstrap.bfm._sif
    _quest_param: { opcode: 913, largeOperand: false },
    // 780 obf: bootstrap.bfm._sig
    _map_build_complete: { opcode: 609, largeOperand: false },
    // 780 obf: bootstrap.bfm._sii
    _sound_song_stop: { opcode: 5, largeOperand: false },
    // 780 obf: bootstrap.bfm._sik
    _sound_group_start: { opcode: 1003, largeOperand: false },
    // 780 obf: bootstrap.bfm._sim
    _sound_group_stop: { opcode: 85, largeOperand: false },
    // 780 obf: bootstrap.bfm._sip
    field_1993: { opcode: 1060, largeOperand: false },
    // 780 obf: bootstrap.bfm._sir
    _sound_mixbuss_add: { opcode: 1034, largeOperand: false },
    // 780 obf: bootstrap.bfm._sis
    _sound_mixbuss_setlevel: { opcode: 1056, largeOperand: false },
    // 780 obf: bootstrap.bfm._siu
    _sound_distancefocusfilter_setparams: { opcode: 395, largeOperand: false },
    // 780 obf: bootstrap.bfm._siw
    _preload_percent: { opcode: 979, largeOperand: false },
    // 780 obf: bootstrap.bfm._six
    field_1994: { opcode: 65, largeOperand: false },
    // 780 obf: bootstrap.bfm._siz
    field_1995: { opcode: 95, largeOperand: false },
    // 780 obf: bootstrap.bfm._sja
    field_1996: { opcode: 1008, largeOperand: false },
    // 780 obf: bootstrap.bfm._sjc
    _can_run_java_client: { opcode: 1084, largeOperand: false },
    // 780 obf: bootstrap.bfm._sje
    _fps_stats: { opcode: 890, largeOperand: false }
};
// 780 mapped synthetic binding
const entries: Record<string, ClientScriptOpCode> = commands;
// 780 mapped synthetic binding
let maxId = -1;
for (const key in entries) {
    const command = entries[key];
    if (command.opcode > maxId) {
        maxId = command.opcode;
    }
}

// 780 mapped synthetic binding
const byId = new Array<ClientScriptOpCode>(maxId);
// 780 mapped synthetic binding
const namesById = new Array<string>(maxId);
for (const key in entries) {
    const command = entries[key];
    byId[command.opcode] = command;
    namesById[command.opcode] = key;
}

// 780 mapped synthetic binding
// 780 obf: bootstrap.bfm
export const ClientScriptOpCode = commands as Record<keyof typeof commands, ClientScriptOpCode> & {
    field_1997: number;
    field_1492: ClientScriptOpCode[];
    field_1493: string[];
};
// 780 obf: bootstrap.bfm._sjf
ClientScriptOpCode.field_1997 = maxId;
// 780 obf: bootstrap.bfm._fmy
ClientScriptOpCode.field_1492 = byId;
// 780 obf: bootstrap.bfm._fmz
ClientScriptOpCode.field_1493 = namesById;

export type ClientScriptState<
    ObjectValue = string,
    LongValue = {
        // 780 obf: bootstrap._hlo
        high: number;
        // 780 obf: bootstrap._hlp
        low: number;
    }
> = {
    // 780 mapped synthetic member
    readonly arraySize: Int32Array;
    // 780 mapped synthetic member
    readonly arrayData: Int32Array[];
    // 780 obf: bootstrap._uri
    readonly field_1998: Int32Array;
    // 780 obf: bootstrap._tg
    field_1999: number;
    // 780 obf: bootstrap._urk
    readonly field_2000: ObjectValue[];
    // 780 obf: bootstrap._ti
    field_2001: number;
    // 780 obf: bootstrap._urn
    readonly field_2002: LongValue[];
    // 780 obf: bootstrap._urp
    field_2003: number;
};
