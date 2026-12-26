import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { Js5ArchiveSettings } from '../../../js5/Js5ArchiveSettings';
import type { VolumeOption } from '../clientoptions/options/VolumeOption';
import type { LocType } from '../config/loctype/LocType';
import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import { SoundManager } from '../../../audio/SoundManager';
import { MapConstants } from '../../../constants/MapConstants';
import { DebugMonitor } from '../../../core/debug/DebugMonitor';
import { LRUCache } from '../../../datastructure/LRUCache';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AudioChannelSettings } from '../../../hal/audio/AudioChannelSettings';
import { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5Archive } from '../config/Js5Archive';
import { BussType } from './BussType';
import { SoundShape } from './SoundShape';
import { SoundType } from './SoundType';
import { SubBussType } from './SubBussType';

// 858 obf: bootstrap.xt.ab

// 858 obf: bootstrap.xt.ab

// 858 obf: bootstrap.xt.d
type SoundSystemDInstance = {
    // 858 obf: bootstrap.xt.d._kpd
    field_1091:
        | {
              method_932: (arg0: unknown) => void;
              method_930: (arg0: unknown) => void;
              method_923: (arg0: boolean) => void;
              setPosition: (arg0: number[]) => void;
              method_754: (arg0: number, arg1: number) => void;
              method_748: (
                  arg0: (
                      position: number[],
                      velocity: unknown,
                      parameters: {
                          field_804: unknown;
                          setPosition: (arg0: unknown, arg1: unknown) => unknown;
                          setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                          field_1088: number;
                          maxDistance: number;
                          level: number;
                          field_805: unknown;
                          field_807: number;
                          field_806: number;
                          method_751: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          field_808: unknown;
                          method_750: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          field_1090: unknown[];
                          field_813: number;
                          field_1091: { method_928: unknown };
                          method_749: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      }
                  ) => void,
                  arg1: {
                      // 858 obf: bootstrap.xt.ab._kpd
                      field_1091: unknown;
                      // 858 obf: bootstrap.xt.ab._kpk
                      field_1092: number;
                      // 858 obf: bootstrap.xt.ab._kpl
                      field_1093: number;
                      // 858 obf: bootstrap.xt.ab._kpm
                      field_1094: number;
                      // 858 obf: bootstrap.xt.ab.level
                      level: number;
                      // 858 obf: bootstrap.xt.ab.width
                      width: number;
                      // 858 obf: bootstrap.xt.ab.length
                      length: number;
                      // 858 obf: bootstrap.xt.ab._jl
                      field_1088: number;
                      // 858 obf: bootstrap.xt.ab.maxDistance
                      maxDistance: number;
                      // 858 obf: bootstrap.xt.ab._kpo
                      field_809: boolean;
                      // 858 obf: bootstrap.xt.ab._kpq
                      field_1090: unknown[];
                      // 858 obf: bootstrap.xt.ab._kpr
                      field_1095: boolean;
                  }
              ) => void;
              method_737: (arg0: number) => void;
              method_929: (arg0: number) => void;
              method_925: (arg0: boolean, arg1: number) => void;
              method_927: (arg0: SoundSystemDInstance) => void;
          }
        | undefined;
    // 858 obf: bootstrap.xt.d._kpe
    field_1096: typeof SoundSystem;
    // 858 obf: bootstrap.xt.d.type
    type: number;
    // 858 obf: bootstrap.xt.d._jl
    field_1088: number;
    // 858 obf: bootstrap.xt.d.maxDistance
    maxDistance: number;
};

// 858 obf: bootstrap.xt.d

// 858 obf: bootstrap.xt.E
let field_3589: number;
// 858 obf: bootstrap.xt.c
let field_3590: number;
// 858 obf: bootstrap.xt.A
let field_3591: number;
// 858 obf: bootstrap.xt.ag
let field_3592: number;
// 858 obf: bootstrap.xt.Y
let field_3593: boolean;
// 858 obf: bootstrap.xt.aa
let field_3594:
    | {
          // 858 obf: bootstrap.level
          level: number;
          // 858 obf: bootstrap._gwe
          field_851: number[];
      }
    | undefined;
// 858 obf: bootstrap.xt.ab
let method_3413: {
    // 858 obf: bootstrap.xt.ab.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: {
            // 858 obf: bootstrap._fwk
            field_1085: number;
            // 858 obf: bootstrap._fwo
            field_1087: number;
            // 858 obf: bootstrap._jl
            field_1088: number;
            // 858 obf: bootstrap.maxDistance
            maxDistance: number;
        }
    ): {
        // 858 obf: bootstrap.xt.ab._kpd
        field_1091: unknown;
        // 858 obf: bootstrap.xt.ab._kpk
        field_1092: number;
        // 858 obf: bootstrap.xt.ab._kpl
        field_1093: number;
        // 858 obf: bootstrap.xt.ab._kpm
        field_1094: number;
        // 858 obf: bootstrap.xt.ab.level
        level: number;
        // 858 obf: bootstrap.xt.ab.width
        width: number;
        // 858 obf: bootstrap.xt.ab.length
        length: number;
        // 858 obf: bootstrap.xt.ab._jl
        field_1088: number;
        // 858 obf: bootstrap.xt.ab.maxDistance
        maxDistance: number;
        // 858 obf: bootstrap.xt.ab._kpo
        field_809: boolean;
        // 858 obf: bootstrap.xt.ab._kpq
        field_1090: unknown[];
        // 858 obf: bootstrap.xt.ab._kpr
        field_1095: boolean;
    };

    // 858 obf: bootstrap.xt.ab.<init>
    (
        this: {
            // 858 obf: bootstrap.xt.ab._kpd
            field_1091: unknown;
            // 858 obf: bootstrap.xt.ab._kpk
            field_1092: number;
            // 858 obf: bootstrap.xt.ab._kpl
            field_1093: number;
            // 858 obf: bootstrap.xt.ab._kpm
            field_1094: number;
            // 858 obf: bootstrap.xt.ab.level
            level: number;
            // 858 obf: bootstrap.xt.ab.width
            width: number;
            // 858 obf: bootstrap.xt.ab.length
            length: number;
            // 858 obf: bootstrap.xt.ab._jl
            field_1088: number;
            // 858 obf: bootstrap.xt.ab.maxDistance
            maxDistance: number;
            // 858 obf: bootstrap.xt.ab._kpo
            field_809: boolean;
            // 858 obf: bootstrap.xt.ab._kpq
            field_1090: unknown[];
            // 858 obf: bootstrap.xt.ab._kpr
            field_1095: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: {
            // 858 obf: bootstrap._fwk
            field_1085: number;
            // 858 obf: bootstrap._fwo
            field_1087: number;
            // 858 obf: bootstrap._jl
            field_1088: number;
            // 858 obf: bootstrap.maxDistance
            maxDistance: number;
        }
    ): void;
    // 858 mapped synthetic member
    prototype: object;
};
// 858 obf: bootstrap.xt.U
let method_3414: (
    arg0:
        | {
              // 858 obf: bootstrap._qhd
              method_930: (arg0: {
                  method_1060: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1061: (
                      arg0: unknown,
                      arg1: {
                          field_1089: unknown;
                          method_937: (arg0: unknown, arg1: unknown) => unknown;
                          method_930: unknown;
                          method_928: () => unknown;
                          method_938: () => unknown;
                          start: () => unknown;
                          method_921: () => unknown;
                          method_741: () => unknown;
                          method_935: () => unknown;
                          method_939: () => unknown;
                          method_940: () => unknown;
                          updateData: () => unknown;
                          method_933: () => unknown;
                          method_743: () => unknown;
                          method_936: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  startGroup: (arg0: unknown) => undefined;
                  stopGroup: (arg0: unknown) => undefined;
                  method_1062: (arg0: unknown) => undefined;
                  method_1063: () => void;
                  method_1064: (arg0: boolean) => void;
                  method_1065: () => void;
                  method_1066: () => void;
                  method_1067: () => void;
                  method_1068: () => void;
                  method_1069: () => void;
                  method_1070: () => void;
                  method_1071: () => void;
                  method_7: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          // 858 obf: bootstrap._eby
                          field_1062: VolumeOption;
                          // 858 obf: bootstrap._ecd
                          field_1065: VolumeOption;
                          // 858 obf: bootstrap._ecf
                          field_1066: VolumeOption;
                          // 858 obf: bootstrap._ebz
                          field_1063: VolumeOption;
                          // 858 obf: bootstrap._ecb
                          field_1064: VolumeOption;
                      },
                      arg3: unknown,
                      arg4: unknown
                  ) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  setMixBussLevel: (arg0: unknown, arg1: number) => void;
                  method_1072: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_728: (arg0?: unknown) => void;
                  service: (
                      arg0: {
                          ready: () => unknown;
                          method_916: (arg0: unknown) => unknown;
                          method_915: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: { level: number; field_851: unknown[] }
                  ) => undefined;
                  playSong: (arg0: number, arg1?: boolean) => void;
                  method_1073: (arg0?: { method_928: () => unknown; method_741: () => unknown }) => undefined;
                  method_1074: (arg0?: {
                      method_928: () => unknown;
                      getPosition: () => unknown;
                      field_1089: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1075: (arg0: number) => void;
                  method_1076: (arg0: boolean) => void;
                  stopSong: (arg0: boolean) => undefined;
                  method_1077: (arg0?: number[]) => undefined;
                  method_1078: (arg0: number) => undefined;
                  method_1079: (
                      arg0: number,
                      arg1: boolean,
                      arg2: number,
                      arg3: boolean,
                      arg4: number,
                      arg5: number,
                      arg6: number,
                      arg7: number,
                      arg8: number
                  ) => undefined;
                  preloadSong: (arg0: number, arg1: number) => undefined;
                  playJingle: (arg0: number, arg1?: number) => undefined;
                  createSound: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5: unknown,
                      arg6: number,
                      arg7: {
                          // 858 obf: bootstrap._fwk
                          field_1085: number;
                          // 858 obf: bootstrap._fwo
                          field_1087: number;
                          // 858 obf: bootstrap._jl
                          field_1088: number;
                          // 858 obf: bootstrap.maxDistance
                          maxDistance: number;
                      },
                      arg8: number[],
                      arg9: number,
                      arg10?: number
                  ) => undefined;
                  playSound: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5?: number,
                      arg6?: {
                          // 858 obf: bootstrap._fwk
                          field_1085: number;
                          // 858 obf: bootstrap._fwo
                          field_1087: number;
                          // 858 obf: bootstrap._jl
                          field_1088: number;
                          // 858 obf: bootstrap.maxDistance
                          maxDistance: number;
                      },
                      arg7?: number[],
                      arg8?: number,
                      arg9?: number,
                      arg10?: number
                  ) => undefined;
                  method_1080: (arg0: unknown) => undefined;
                  method_1081: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                  locationSound: (config: LocType, level: number) => undefined;
              }) => void;

              // 858 obf: bootstrap._qgy
              method_928: () => { type: number };
              // 858 obf: bootstrap._knh
              field_1089: unknown;

              // 858 obf: bootstrap._qhw
              method_938: () => unknown;

              // 858 obf: bootstrap.start
              start: () => void;

              // 858 obf: bootstrap._bux
              method_921: () => number;

              // 858 obf: bootstrap._qhm
              method_741: () => void;

              // 858 obf: bootstrap._qhp
              method_935: () => void;

              // 858 obf: bootstrap._qhx
              method_939: () => void;

              // 858 obf: bootstrap._qhz
              method_940: () => void;

              // 858 obf: bootstrap._bvf
              updateData: () => void;

              // 858 obf: bootstrap._qhi
              method_933: () => unknown;

              // 858 obf: bootstrap._qgm
              method_743: () => { method_943: () => unknown };

              // 858 obf: bootstrap._qhq
              method_936: () => void;
          }
        | undefined
) => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.xt.N
let field_3596 = false;
// 858 obf: bootstrap.xt.Q
let field_3597 = true;
// 858 obf: bootstrap.xt.F
let field_3598 = false;
// 858 obf: bootstrap.xt.I
let field_3599 = false;
// 858 obf: bootstrap.xt.C
let field_3600 = false;
// 858 obf: bootstrap.xt.q
let field_3601 = false;
// 858 obf: bootstrap.xt.r
let field_3602 = false;
// 858 obf: bootstrap.xt.j
let field_3603 = false;
// 858 obf: bootstrap.xt.ad
let field_3604 = false;
// 858 obf: bootstrap.xt.ai
let field_3605 = false;
// 858 obf: bootstrap.xt.S
let field_3606 = false;
// 858 obf: bootstrap.xt.m
let method_3415: (arg0: unknown) => void;
// 858 obf: bootstrap.xt.n
let method_3416: (arg0: number) => void;
// 858 obf: bootstrap.xt.V
const field_3607: unknown[] = [];
// 858 obf: bootstrap.xt.o
let field_3608 = false;
// 858 obf: bootstrap.xt.s
let field_3609: { method_921: () => number } | undefined;
// 858 mapped synthetic binding
let currentSong: typeof field_3611;
// 858 obf: bootstrap.xt.ae
let field_3610: number;
// 858 obf: bootstrap.xt.E
field_3589 = 4e3;
// 858 obf: bootstrap.xt.c
field_3590 = 2;
// 858 obf: bootstrap.xt.A
field_3591 = 7 * MapConstants.FINE_PER_TILE;
// 858 obf: bootstrap.xt.ag
field_3592 = 15 * MapConstants.FINE_PER_TILE;
// 858 obf: bootstrap.xt.Y
field_3593 = false;
// 858 obf: bootstrap.xt.O
let field_3611:
    | {
          method_921: () => number;
          method_743: () => { method_943: () => number };
          method_932: (arg0: number) => void;
          start: () => void;
          method_741: () => void;
      }
    | null
    | undefined = null;
// 858 obf: bootstrap.xt.G
let field_3612 = false;

// 858 obf: bootstrap.xt.af
let field_3613 = 32;
// 858 obf: bootstrap.xt.L
let field_3614 = 0;
// 858 obf: bootstrap.xt.k
const field_3615: (
    | {
          method_928: () => { type: number };
          field_1089: unknown;
          method_938: () => unknown;
          start: () => void;
          method_921: () => number;
          method_741: () => void;
          method_935: () => void;
          method_939: () => void;
          method_940: () => void;
          updateData: () => void;
          method_933: () => unknown;
          method_743: () => { method_943: () => unknown };
          method_936: () => void;
      }
    | undefined
)[] = [];
// 858 obf: bootstrap.xt.D
const field_3616: { method_921: () => number; method_742: (arg0: { method_942: () => { method_921: unknown } }) => void }[] = [];
// 858 obf: bootstrap.xt.h
const field_3617: ({ field_1097: { updateData: () => void; method_943: () => number } | undefined; field_1098: boolean } | undefined)[] =
    [];
// 858 obf: bootstrap.xt.P
let field_3618: Float32Array | undefined = undefined;
// 858 obf: bootstrap.xt.Z
let field_3619: {
    // 858 obf: bootstrap._eby
    field_1062: VolumeOption;
    // 858 obf: bootstrap._ecd
    field_1065: VolumeOption;
    // 858 obf: bootstrap._ecf
    field_1066: VolumeOption;
    // 858 obf: bootstrap._ebz
    field_1063: VolumeOption;
    // 858 obf: bootstrap._ecb
    field_1064: VolumeOption;
};
// 858 obf: bootstrap.xt.b
let field_3620: Float32Array;
// 858 obf: bootstrap.xt.aa
field_3594 = undefined;
// 858 obf: bootstrap.xt.z
let field_3621: Float32Array;
// 858 obf: bootstrap.xt.R
let field_3622: Float32Array;
// 858 obf: bootstrap.xt.H
let field_3623: LRUCache;
// 858 obf: bootstrap.xt.x
let field_3624 = -1;
// 858 obf: bootstrap.xt.J
let field_3625 = true;

// 858 obf: bootstrap.xt.v
const method_3417 = (): void => {
    SoundManager.addBuss(BussType.SFX, undefined, 0.5, {
        field_800: field_3619.field_1062,
        method_710: field_3619.field_1062.getValue,
        field_801: 255
    });
    SoundManager.addBuss(BussType.MUSIC, undefined, 1, {
        field_800: field_3619.field_1065,
        method_710: field_3619.field_1065.getValue,
        field_801: 255
    });
    SoundManager.addBuss(BussType.MUSIC_LOGIN, undefined, 1, {
        field_800: field_3619.field_1066,
        method_710: field_3619.field_1066.getValue,
        field_801: 255
    });
    SoundManager.addBuss(BussType.AMBIENT, undefined, 0.8, {
        field_800: field_3619.field_1063,
        method_710: field_3619.field_1063.getValue,
        field_801: 255
    });
    SoundManager.addBuss(BussType.VOICEOVER, undefined, 1, {
        field_800: field_3619.field_1064,
        method_710: field_3619.field_1064.getValue,
        field_801: 255
    });
    SoundManager.addBuss(SubBussType.MUSIC_SUB, BussType.MUSIC, 1);
    SoundManager.addBuss(SubBussType.DIALOG_SUB, BussType.VOICEOVER, 1);
    SoundManager.addBuss(SubBussType.SFX_SUB, BussType.SFX, 1);
    SoundManager.addBuss(SubBussType.PLAYER_ANIMATION_SUB, BussType.SFX, 1);
    SoundManager.addBuss(SubBussType.NPC_ANIMATION_SUB, BussType.SFX, 1);
    SoundManager.addBuss(SubBussType.LOCATION_ANIMATION_SUB, BussType.SFX, 1);
    SoundManager.addBuss(SubBussType.GENERAL_ANIMATION_SUB, BussType.SFX, 1);
    SoundManager.addBuss(SubBussType.LOCATIONS_SUB, BussType.AMBIENT, 1);
    SoundManager.addBuss(SubBussType.LOCATION_GENERIC_SUB, SubBussType.LOCATIONS_SUB, 1);
    SoundManager.addBuss(SubBussType.LOCATION_RANDOM_SUB, SubBussType.LOCATIONS_SUB, 1);
    (SoundManager.method_729(SubBussType.MUSIC_SUB) as { method_716: (arg0: number) => void }).method_716(0.75);
    (SoundManager.method_729(SubBussType.DIALOG_SUB) as { method_716: (arg0: number) => void }).method_716(0.5);
};

// 858 obf: bootstrap.xt.y
function method_3418(
    listener:
        | {
              // 858 obf: bootstrap._gwe
              field_851: number[];
          }
        | undefined,
    position: number[],
    range: number
) {
    return (
        listener &&
        position &&
        Math.hypot(listener.field_851[0] - position[0], listener.field_851[2] - position[2]) <= range * MapConstants.FINE_PER_TILE
    );
}

// 858 obf: bootstrap.xt.B
const method_3419 = (arg0: { method_942: () => { method_921: () => number } }) => {
    for (let var1 = 0; var1 < field_3616.length; var1++) {
        const var2 = field_3616[var1];
        if (var2.method_921() === SoundInstanceState.RELEASED) {
            var2.method_742(arg0);
            return var2;
        }
    }
    if (field_3616.length >= field_3613) {
        return undefined;
    }
    const var3 = arg0.method_942();
    field_3616.push(var3 as { method_921: () => number; method_742: (arg0: { method_942: () => { method_921: unknown } }) => void });
    return var3;
};

// 858 obf: bootstrap.xt.K
const method_3420 = (arg0: number, arg1: boolean) => {
    const var1 = field_3623.find(arg0);
    if (var1 === null) {
        for (let var2 = 0; var2 < field_3617.length; var2++) {
            if (field_3617[var2]!.field_1097!.method_943() === arg0 && field_3617[var2]!.field_1098 === arg1) {
                return field_3617[var2];
            }
        }
    }
    return var1 ?? undefined;
};
// 858 obf: bootstrap.xt.ac
// 858 obf: bootstrap.xt
export class SoundSystem {
    private constructor() {}

    // 858 obf: bootstrap.xt._knd
    static method_1060(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        field_3593 = arg0;
        field_3589 = arg1;
        field_3590 = arg2;
        field_3591 = arg3;
        field_3592 = arg4;
    }

    // 858 obf: bootstrap.xt._knf
    static method_1061(
        arg0: number,
        arg1: {
            // 858 obf: bootstrap._knh
            field_1089: unknown;

            // 858 obf: bootstrap._qhu
            method_937: (arg0: number, arg1: boolean) => void;

            // 858 obf: bootstrap._qhd
            method_930: (arg0: {
                method_1060: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                method_1061: (arg0: unknown, arg1: unknown, arg2: number) => undefined;
                startGroup: (arg0: unknown) => undefined;
                stopGroup: (arg0: unknown) => undefined;
                method_1062: (arg0: unknown) => undefined;
                method_1063: () => void;
                method_1064: (arg0: boolean) => void;
                method_1065: () => void;
                method_1066: () => void;
                method_1067: () => void;
                method_1068: () => void;
                method_1069: () => void;
                method_1070: () => void;
                method_1071: () => void;
                method_7: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        // 858 obf: bootstrap._eby
                        field_1062: VolumeOption;
                        // 858 obf: bootstrap._ecd
                        field_1065: VolumeOption;
                        // 858 obf: bootstrap._ecf
                        field_1066: VolumeOption;
                        // 858 obf: bootstrap._ebz
                        field_1063: VolumeOption;
                        // 858 obf: bootstrap._ecb
                        field_1064: VolumeOption;
                    },
                    arg3: unknown,
                    arg4: unknown
                ) => void;
                addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                setMixBussLevel: (arg0: unknown, arg1: number) => void;
                method_1072: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_728: (arg0?: unknown) => void;
                service: (
                    arg0: {
                        ready: () => unknown;
                        method_916: (arg0: unknown) => unknown;
                        method_915: (arg0: unknown) => unknown;
                        getViewMatrix: (arg0: unknown) => unknown;
                    },
                    arg1: { level: number; field_851: unknown[] }
                ) => undefined;
                playSong: (arg0: number, arg1?: boolean) => void;
                method_1073: (arg0?: { method_928: () => unknown; method_741: () => unknown }) => undefined;
                method_1074: (arg0?: {
                    method_928: () => unknown;
                    getPosition: () => unknown;
                    field_1089: unknown;
                    start: () => unknown;
                }) => undefined;
                method_1075: (arg0: number) => void;
                method_1076: (arg0: boolean) => void;
                stopSong: (arg0: boolean) => undefined;
                method_1077: (arg0?: number[]) => undefined;
                method_1078: (arg0: number) => undefined;
                method_1079: (
                    arg0: number,
                    arg1: boolean,
                    arg2: number,
                    arg3: boolean,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: number
                ) => undefined;
                preloadSong: (arg0: number, arg1: number) => undefined;
                playJingle: (arg0: number, arg1?: number) => undefined;
                createSound: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: number,
                    arg7: {
                        // 858 obf: bootstrap._fwk
                        field_1085: number;
                        // 858 obf: bootstrap._fwo
                        field_1087: number;
                        // 858 obf: bootstrap._jl
                        field_1088: number;
                        // 858 obf: bootstrap.maxDistance
                        maxDistance: number;
                    },
                    arg8: number[],
                    arg9: number,
                    arg10?: number
                ) => undefined;
                playSound: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: unknown,
                    arg5?: number,
                    arg6?: {
                        // 858 obf: bootstrap._fwk
                        field_1085: number;
                        // 858 obf: bootstrap._fwo
                        field_1087: number;
                        // 858 obf: bootstrap._jl
                        field_1088: number;
                        // 858 obf: bootstrap.maxDistance
                        maxDistance: number;
                    },
                    arg7?: number[],
                    arg8?: number,
                    arg9?: number,
                    arg10?: number
                ) => undefined;
                method_1080: (
                    arg0:
                        | {
                              method_930: unknown;
                              method_928: () => unknown;
                              field_1089: unknown;
                              method_938: () => unknown;
                              start: () => unknown;
                              method_921: () => unknown;
                              method_741: () => unknown;
                              method_935: () => unknown;
                              method_939: () => unknown;
                              method_940: () => unknown;
                              updateData: () => unknown;
                              method_933: () => unknown;
                              method_743: () => unknown;
                              method_936: () => unknown;
                          }
                        | undefined
                ) => undefined;
                method_1081: (arg0: unknown, arg1?: boolean) => undefined;
                mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                locationSound: (config: LocType, level: number) => undefined;
            }) => void;

            // 858 obf: bootstrap._qgy
            method_928: () => { type: number };

            // 858 obf: bootstrap._qhw
            method_938: () => unknown;

            // 858 obf: bootstrap.start
            start: () => void;

            // 858 obf: bootstrap._bux
            method_921: () => number;

            // 858 obf: bootstrap._qhm
            method_741: () => void;

            // 858 obf: bootstrap._qhp
            method_935: () => void;

            // 858 obf: bootstrap._qhx
            method_939: () => void;

            // 858 obf: bootstrap._qhz
            method_940: () => void;

            // 858 obf: bootstrap._bvf
            updateData: () => void;

            // 858 obf: bootstrap._qhi
            method_933: () => unknown;

            // 858 obf: bootstrap._qgm
            method_743: () => { method_943: () => unknown };

            // 858 obf: bootstrap._qhq
            method_936: () => void;
        },
        arg2: number
    ): undefined {
        if (!field_3606) {
            return;
        }
        if (arg1 !== undefined && arg1 !== null) {
            arg1.field_1089 = arg0;
            if (arg2 !== 0) {
                arg1.method_937(arg2, true);
            }
            (method_3414 as ((arg0: typeof arg1) => void) & typeof method_3414)(arg1);
        }
    }

    // 858 obf: bootstrap.xt._kni
    static startGroup(arg0: number): undefined {
        if (!field_3606) {
            return;
        }
        for (let var1 = 0; var1 < field_3615.length; var1++) {
            const var2 = field_3615[var1];
            if (var2!.field_1089 !== undefined && var2!.field_1089 == arg0) {
                if (!var2!.method_938()) {
                    var2!.start();
                }
            }
        }
    }

    // 858 obf: bootstrap.xt._knk
    static stopGroup(arg0: number): undefined {
        if (!field_3606) {
            return;
        }
        for (let var1 = 0; var1 < field_3615.length; var1++) {
            const var2 = field_3615[var1];
            if (var2!.field_1089 !== undefined && var2!.field_1089 == arg0 && var2!.method_921() !== SoundInstanceState.field_803 && var2!.method_921() !== SoundInstanceState.STOPPED) {
                var2!.method_741();
            }
        }
    }

    // 858 obf: bootstrap.xt._knm
    static method_1062(arg0: number): undefined {
        if (!field_3606) {
            return;
        }
        for (let var1 = 0; var1 < field_3615.length; var1++) {
            const var2 = field_3615[var1];
            if (var2!.field_1089 !== undefined && var2!.field_1089 == arg0) {
                var2!.method_935();
            }
        }
    }

    // 858 obf: bootstrap.xt._kno
    static method_1063(): void {
        field_3596 = !field_3596;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_status'
        ).textContent = field_3596 ? 'ENABLED' : 'DISABLED';
        (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
            'tab_audio_debug_status'
        ).style.color = field_3596 ? 'green' : 'red';
    }

    // 858 obf: bootstrap.xt._knp
    static method_1064(arg0: boolean): void {
        field_3597 = arg0;
    }

    // 858 obf: bootstrap.xt._knq
    static method_1065(): void {
        field_3599 = !field_3599;
        field_3598 = !field_3598;
        field_3603 = !field_3603;
    }

    // 858 obf: bootstrap.xt._knr
    static method_1066(): void {
        field_3600 = !field_3600;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_locations_button'
        ).textContent = field_3600 ? 'Hide Audio Locations' : 'Show Audio Locations';
    }

    // 858 obf: bootstrap.xt._kns
    static method_1067(): void {
        field_3602 = !field_3602;
    }

    // 858 obf: bootstrap.xt._knu
    static method_1068(): void {
        field_3601 = !field_3601;
    }

    // 858 obf: bootstrap.xt._knv
    static method_1069(): void {
        field_3603 = !field_3603;
    }

    // 858 obf: bootstrap.xt._knx
    static method_1070(): void {
        field_3604 = !field_3604;
    }

    // 858 obf: bootstrap.xt._kny
    static method_1071(): void {
        field_3605 = !field_3605;
        (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
            'tab_audio_debug_instances_freeze'
        ).textContent = field_3605 ? 'Unfreeze Instances View' : 'Freeze Instances View';
    }

    // 858 obf: bootstrap.xt._bf
    static method_7(
        arg0: number,
        arg1: number,
        arg2: {
            // 858 obf: bootstrap._eby
            field_1062: VolumeOption;
            // 858 obf: bootstrap._ecd
            field_1065: VolumeOption;
            // 858 obf: bootstrap._ecf
            field_1066: VolumeOption;
            // 858 obf: bootstrap._ebz
            field_1063: VolumeOption;
            // 858 obf: bootstrap._ecb
            field_1064: VolumeOption;
        },
        arg3: (arg0: number) => void,
        arg4: (arg0: unknown) => void
    ): void {
        const var1 = BrowserRuntime.method_16(document, 'audioContext');
        field_3613 = arg0;
        field_3619 = arg2;
        field_3614 = field_3613;
        field_3620 = vec3.create();
        field_3621 = vec3.create();
        field_3622 = mat4.create();
        const var2 = AudioChannelSettings();
        var2.method_658();
        field_3606 = SoundManager.method_1055(var2);
        if (field_3606) {
            method_3417();
            field_3623 = new LRUCache({ cacheSize: arg1 });
        }
        method_3416 = arg3;
        method_3415 = arg4;
    }

    // 858 obf: bootstrap.xt._ehp
    static addBuss(arg0: number, arg1: number, arg2: number): undefined {
        if (SoundManager.method_729(arg0) !== undefined) {
            return;
        }
        const var1 = (1 / 65535) * arg2;
        SoundManager.addBuss(arg0, arg1 == 255 ? -1 : arg1, var1);
    }

    // 858 obf: bootstrap.xt._knz
    static setMixBussLevel(arg0: number, arg1: number): void {
        const var1 = SoundManager.method_729(arg0);
        if (var1 !== undefined) {
            const var2 = (1 / 65535) * arg1;
            (var1 as typeof var1 & { method_716: (arg0: number) => void }).method_716(var2);
        }
    }

    // 858 obf: bootstrap.xt._kob
    static method_1072(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = SoundManager.method_729(arg0);
        if (var1 !== undefined) {
            (var1 as typeof var1 & { method_722: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => void }).method_722(
                arg1,
                arg2,
                arg3,
                (globalThis as typeof globalThis & { _filterGain: number })._filterGain
            );
        }
    }

    // 858 obf: bootstrap.xt._kod
    static method_728(arg0?: unknown): void {}

    // 858 obf: bootstrap.xt._pk
    static service(
        arg0: {
            // 858 obf: bootstrap._jn
            ready: () => unknown;

            // 858 obf: bootstrap._ktg
            method_916: (arg0: Float32Array) => void;

            // 858 obf: bootstrap._kte
            method_915: (arg0: Float32Array) => void;

            // 858 obf: bootstrap._ktp
            getViewMatrix: (arg0: Float32Array) => void;
        },
        arg1: {
            // 858 obf: bootstrap.level
            level: number;
            // 858 obf: bootstrap._gwe
            field_851: number[];
        }
    ): undefined {
        if (!field_3606) {
            return;
        }
        field_3594 = arg1;
        SoundManager.method_787();
        if (arg0.ready()) {
            arg0.method_916(field_3620);
            arg0.method_915(field_3621);
            arg0.getViewMatrix(field_3622);
            field_3618 = field_3620;
            SoundManager.method_789(field_3620, field_3621);
        }
        for (let var1 = 0; var1 < field_3617.length; var1++) {
            field_3617[var1]!.field_1097!.updateData();
        }
        if (field_3611 !== null && field_3612 === false) {
            if (field_3611!.method_921() === SoundInstanceState.READY) {
                if (method_3416 !== undefined) {
                    method_3416(field_3611!.method_743().method_943());
                }
                field_3612 = true;
            }
        }
        for (let var2 = 0; var2 < field_3615.length; var2++) {
            const var3 = field_3615[var2];
            var3!.method_939();
            var3!.method_940();
            var3!.updateData();
            if (var3!.method_921() === SoundInstanceState.field_803 || var3!.method_921() === SoundInstanceState.STOPPED) {
                const wasJingle = var3 === field_3609;
                if (wasJingle) {
                    field_3609 = undefined;
                    field_3608 = false;
                } else if (var3 === currentSong) {
                    currentSong = undefined;
                    if (var3!.method_933() === SubBussType.MUSIC_SUB) {
                        method_3415?.(var3!.method_743().method_943());
                    }
                }
                var3!.method_936();
                field_3615.splice(var2--, 1);
                if (wasJingle && field_3610 >= 0) {
                    SoundSystem.playSong(field_3610);
                    field_3610 = -1;
                }
            }
        }
        let var4 = field_3613;
        for (let var5 = 0; var5 < field_3616.length; var5++) {
            const var6 = field_3616[var5].method_921();
            if (var6 !== SoundInstanceState.RELEASED) {
                --var4;
            }
        }
    }

    // 858 obf: bootstrap.xt._koj
    static method_1073(arg0?: {
        // 858 obf: bootstrap._qgy
        method_928: () => { type: number };

        // 858 obf: bootstrap._qhm
        method_741: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_928();
        if (var1.type === SoundType.field_962) {
            arg0.method_741();
        } else {
            arg0.method_741();
        }
    }

    // 858 obf: bootstrap.xt._kok
    static method_1074(arg0?: {
        // 858 obf: bootstrap._qgy
        method_928: () => { is3D: unknown; maxDistance: number };

        // 858 obf: bootstrap._bdo
        getPosition: () => unknown;
        // 858 obf: bootstrap._knh
        field_1089: unknown;

        // 858 obf: bootstrap.start
        start: () => void;
    }): undefined {
        if (arg0 === undefined) {
            return;
        }
        const var1 = arg0.method_928();
        if (var1.is3D) {
            if (method_3418(field_3594, arg0.getPosition() as number[], var1.maxDistance)) {
                if (arg0.field_1089 == undefined) {
                    arg0.start();
                }
            }
        }
    }

    // 858 obf: bootstrap.xt._kom
    static method_1075(arg0: number): void {
        field_3624 = arg0;
    }

    // 858 obf: bootstrap.xt._koo
    static method_1076(arg0: boolean): void {
        field_3625 = arg0;
        if (!field_3625) {
            SoundSystem.stopSong(true);
        }
    }

    // 858 obf: bootstrap.xt._kpa
    static playSong: (arg0: number, arg1?: boolean) => void;

    // 858 obf: bootstrap.xt._kph
    static stopSong: (arg0: boolean) => undefined;

    // 858 obf: bootstrap.xt._koq
    static method_1077: (arg0?: number[]) => void;

    // 858 obf: bootstrap.xt._kor
    static method_1078: (arg0: number) => void;

    // 858 obf: bootstrap.xt._kpc
    static method_1079: (
        arg0: number,
        arg1: boolean,
        arg2: number,
        arg3: boolean,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number
    ) => undefined;

    // 858 obf: bootstrap.xt._kpf
    static preloadSong: (arg0: number, arg1: number) => undefined;

    // 858 obf: bootstrap.xt._kpj
    static playJingle: (arg0: number, arg1?: number) => undefined;

    // 858 obf: bootstrap.xt._kpt
    static createSound: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: {
            // 858 obf: bootstrap._fwk
            field_1085: number;
            // 858 obf: bootstrap._fwo
            field_1087: number;
            // 858 obf: bootstrap._jl
            field_1088: number;
            // 858 obf: bootstrap.maxDistance
            maxDistance: number;
        },
        arg8: number[],
        arg9: number,
        arg10?: number
    ) => { method_921: () => number } | undefined;

    // 858 obf: bootstrap.xt._kpw
    static playSound: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5?: number,
        arg6?: {
            // 858 obf: bootstrap._fwk
            field_1085: number;
            // 858 obf: bootstrap._fwo
            field_1087: number;
            // 858 obf: bootstrap._jl
            field_1088: number;
            // 858 obf: bootstrap.maxDistance
            maxDistance: number;
        },
        arg7?: number[],
        arg8?: number,
        arg9?: number,
        arg10?: number
    ) => undefined;

    // 858 obf: bootstrap.xt._kqf
    static method_1080: (
        arg0:
            | {
                  // 858 obf: bootstrap._qhd
                  method_930: (arg0: {
                      method_1060: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                      method_1061: (
                          arg0: unknown,
                          arg1: {
                              field_1089: unknown;
                              method_937: (arg0: unknown, arg1: unknown) => unknown;
                              method_930: unknown;
                              method_928: () => unknown;
                              method_938: () => unknown;
                              start: () => unknown;
                              method_921: () => unknown;
                              method_741: () => unknown;
                              method_935: () => unknown;
                              method_939: () => unknown;
                              method_940: () => unknown;
                              updateData: () => unknown;
                              method_933: () => unknown;
                              method_743: () => unknown;
                              method_936: () => unknown;
                          },
                          arg2: number
                      ) => undefined;
                      startGroup: (arg0: unknown) => undefined;
                      stopGroup: (arg0: unknown) => undefined;
                      method_1062: (arg0: unknown) => undefined;
                      method_1063: () => void;
                      method_1064: (arg0: boolean) => void;
                      method_1065: () => void;
                      method_1066: () => void;
                      method_1067: () => void;
                      method_1068: () => void;
                      method_1069: () => void;
                      method_1070: () => void;
                      method_1071: () => void;
                      method_7: (
                          arg0: number,
                          arg1: number,
                          arg2: {
                              // 858 obf: bootstrap._eby
                              field_1062: VolumeOption;
                              // 858 obf: bootstrap._ecd
                              field_1065: VolumeOption;
                              // 858 obf: bootstrap._ecf
                              field_1066: VolumeOption;
                              // 858 obf: bootstrap._ebz
                              field_1063: VolumeOption;
                              // 858 obf: bootstrap._ecb
                              field_1064: VolumeOption;
                          },
                          arg3: unknown,
                          arg4: unknown
                      ) => void;
                      addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                      setMixBussLevel: (arg0: unknown, arg1: number) => void;
                      method_1072: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                      method_728: (arg0?: unknown) => void;
                      service: (
                          arg0: {
                              ready: () => unknown;
                              method_916: (arg0: unknown) => unknown;
                              method_915: (arg0: unknown) => unknown;
                              getViewMatrix: (arg0: unknown) => unknown;
                          },
                          arg1: { level: number; field_851: unknown[] }
                      ) => undefined;
                      playSong: (arg0: number, arg1?: boolean) => void;
                      method_1073: (arg0?: { method_928: () => unknown; method_741: () => unknown }) => undefined;
                      method_1074: (arg0?: {
                          method_928: () => unknown;
                          getPosition: () => unknown;
                          field_1089: unknown;
                          start: () => unknown;
                      }) => undefined;
                      method_1075: (arg0: number) => void;
                      method_1076: (arg0: boolean) => void;
                      stopSong: (arg0: boolean) => undefined;
                      method_1077: (arg0?: number[]) => undefined;
                      method_1078: (arg0: number) => undefined;
                      method_1079: (
                          arg0: number,
                          arg1: boolean,
                          arg2: number,
                          arg3: boolean,
                          arg4: number,
                          arg5: number,
                          arg6: number,
                          arg7: number,
                          arg8: number
                      ) => undefined;
                      preloadSong: (arg0: number, arg1: number) => undefined;
                      playJingle: (arg0: number, arg1?: number) => undefined;
                      createSound: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4: unknown,
                          arg5: unknown,
                          arg6: number,
                          arg7: {
                              // 858 obf: bootstrap._fwk
                              field_1085: number;
                              // 858 obf: bootstrap._fwo
                              field_1087: number;
                              // 858 obf: bootstrap._jl
                              field_1088: number;
                              // 858 obf: bootstrap.maxDistance
                              maxDistance: number;
                          },
                          arg8: number[],
                          arg9: number,
                          arg10?: number
                      ) => undefined;
                      playSound: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4: unknown,
                          arg5?: number,
                          arg6?: {
                              // 858 obf: bootstrap._fwk
                              field_1085: number;
                              // 858 obf: bootstrap._fwo
                              field_1087: number;
                              // 858 obf: bootstrap._jl
                              field_1088: number;
                              // 858 obf: bootstrap.maxDistance
                              maxDistance: number;
                          },
                          arg7?: number[],
                          arg8?: number,
                          arg9?: number,
                          arg10?: number
                      ) => undefined;
                      method_1080: (arg0: unknown) => undefined;
                      method_1081: (arg0: unknown, arg1?: boolean) => undefined;
                      mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                      locationSound: (config: LocType, level: number) => undefined;
                  }) => void;

                  // 858 obf: bootstrap._qgy
                  method_928: () => { type: number };
                  // 858 obf: bootstrap._knh
                  field_1089: unknown;

                  // 858 obf: bootstrap._qhw
                  method_938: () => unknown;

                  // 858 obf: bootstrap.start
                  start: () => void;

                  // 858 obf: bootstrap._bux
                  method_921: () => number;

                  // 858 obf: bootstrap._qhm
                  method_741: () => void;

                  // 858 obf: bootstrap._qhp
                  method_935: () => void;

                  // 858 obf: bootstrap._qhx
                  method_939: () => void;

                  // 858 obf: bootstrap._qhz
                  method_940: () => void;

                  // 858 obf: bootstrap._bvf
                  updateData: () => void;

                  // 858 obf: bootstrap._qhi
                  method_933: () => unknown;

                  // 858 obf: bootstrap._qgm
                  method_743: () => { method_943: () => unknown };

                  // 858 obf: bootstrap._qhq
                  method_936: () => void;
              }
            | undefined
    ) => void;

    // 858 obf: bootstrap.xt._kqh
    static method_1081: (arg0: number, arg1?: boolean) => undefined;

    // 858 obf: bootstrap.xt._il
    static mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;

    // 858 mapped synthetic member
    static locationSound: (
        config: {
            // 858 obf: bootstrap._xsl
            getBackgroundSound: () => number;

            // 858 obf: bootstrap._xtc
            getBackgroundSoundRandom: () => { some: (arg0: (id: number) => void) => unknown };

            // 858 obf: bootstrap._unw
            getBackgroundSoundSize: () => number;

            // 858 obf: bootstrap._unu
            getBackgroundSoundRange: () => number;

            // 858 obf: bootstrap._uob
            getBackgroundSoundMinRate: () => number;

            // 858 obf: bootstrap._uod
            getBackgroundSoundMaxRate: () => number;

            // 858 obf: bootstrap._uny
            getBackgroundSoundVolume: () => number;

            // 858 obf: bootstrap._xtd
            method_1082: () => number;

            // 858 obf: bootstrap._xsp
            method_1083: () => number;

            // 858 obf: bootstrap._xte
            method_1084: () => unknown;

            // 858 obf: bootstrap._xtg
            method_1085: () => unknown;

            // 858 obf: bootstrap._xth
            method_1086: () => unknown;

            // 858 obf: bootstrap._xti
            method_1087: () => unknown;

            // 858 obf: bootstrap._xsr
            method_1088: () => unknown;

            // 858 obf: bootstrap._xst
            method_1089: () => unknown;

            // 858 obf: bootstrap._xsv
            method_1090: () => unknown;

            // 858 obf: bootstrap._xsx
            method_1091: () => unknown;
        },
        level: number
    ) => unknown;
}

// 858 obf: bootstrap.xt.u
const method_3421 = (arg0?: number[]) => {
    if (!field_3606) {
        return;
    }
    if (arg0 === null || arg0 === undefined) {
        return;
    }
    for (let var1 = 0; var1 < arg0.length; var1++) {
        method_3422(arg0[var1]);
    }
};
// 858 obf: bootstrap.xt._koq
SoundSystem.method_1077 = method_3421;

// 858 obf: bootstrap.xt.t
const method_3422 = (arg0: number) => {
    if (!field_3606) {
        return;
    }
    if (arg0 < 0) {
        return;
    }
    method_3423(arg0, false);
};
// 858 obf: bootstrap.xt._kor
SoundSystem.method_1078 = method_3422;

// 858 obf: bootstrap.xt.e
const method_3423 = (arg0: number, arg1: boolean) => {
    if (arg1 && !field_3625) {
        return undefined;
    }
    let var1 = method_3420(arg0, arg1);
    if (var1 === undefined) {
        let var2: Js5ArchiveSettings;
        if (arg1) {
            var2 = Js5Archive.JS5_AUDIOSTREAMS;
        } else {
            var2 = Js5Archive.JS5_VORBIS;
        }
        var1 = SoundManager.method_1058(Js5ResourceProvider, var2, arg0, method_3424, arg1) as
            { field_1097: { updateData: () => void; method_943: () => number } | undefined; field_1098: boolean } | undefined;
        var1 = {
            field_1097: var1,
            field_1098: arg1
        };
        (field_3617.push as ((arg0: typeof var1) => number) & typeof field_3617.push)(var1);
    }
    return var1;
};

// 858 obf: bootstrap.xt.ah
const method_3424 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
    for (let var1 = 0; var1 < field_3617.length; var1++) {
        if (field_3617[var1]!.field_1097 === arg0) {
            field_3617.splice(var1, 1);
            break;
        }
    }
    if (arg1 !== undefined) {
        (
            field_3623.put as ((arg0: { field_1097: unknown; field_1098: unknown }, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                typeof field_3623.put
        )(
            {
                field_1097: arg0,
                field_1098: arg3
            },
            arg1,
            arg2
        );
    }
};

// 858 obf: bootstrap.xt.W
const method_3425 = (arg0: number) => {
    const var1: ({ method_741: (arg0: number) => void; method_934: (arg0: number) => void } | undefined)[] = [];
    for (let var2 = 0; var2 < field_3615.length; var2++) {
        const var3 = field_3615[var2]!.method_928();
        if (var3 !== undefined && var3.type === arg0) {
            (var1.push as ((arg0: unknown) => number) & typeof var1.push)(field_3615[var2]);
        }
    }
    return var1;
};

// 858 obf: bootstrap.xt._kpa
SoundSystem.playSong = (arg0: number, arg1?: boolean): void => {
    SoundSystem.method_1079(arg0, arg1!, 255, false, 0, 0, 0, 0, 0);
};

// 858 obf: bootstrap.xt._kpc
Object.defineProperty(SoundSystem, 'method_1079', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: number,
        arg1: boolean,
        arg2: number,
        arg3: boolean,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number
    ) => {
        if (!field_3606) {
            return;
        }
        if (!field_3597) {
            return;
        }
        if (field_3608) {
            field_3610 = arg0;
            return;
        }
        if (arg0 === -1) {
            SoundSystem.stopSong(false);
            return;
        }
        const buss = arg1 === undefined || arg1 === false ? SubBussType.MUSIC_SUB : BussType.MUSIC_LOGIN;
        if (currentSong?.method_743().method_943() === arg0 && (currentSong as typeof currentSong & { method_933: () => number }).method_933() === buss && currentSong.method_921() < SoundInstanceState.FADING_OUT) {
            return;
        }
        const var1 = method_3425(SoundType.field_970);
        for (let var2 = 0; var2 < var1.length; var2++) {
            if (var1[var2] !== field_3611) {
                var1[var2]!.method_741(2);
            }
        }
        if (field_3611 != null && field_3611.method_743().method_943() === arg0) {
            field_3611.method_932(buss);
            field_3611.start();
            currentSong = field_3611;
            field_3611 = null;
            return;
        }
        const var3 = method_3423(arg0, true);
        if (var3 === undefined) {
            return;
        }
        const var4 = (var3 as typeof var3 & { field_1097: unknown }).field_1097;
        const var5 = (method_3419 as ((arg0: typeof var4) => { method_921: () => number } | undefined) & typeof method_3419)(var4);
        if (var5 === undefined) {
            return;
        }
        (var5 as typeof var5 & { method_932: (arg0: number) => void }).method_932(buss);
        (var5 as typeof var5 & { method_737: (arg0: number) => void }).method_737(arg2 / 255);
        (var5 as typeof var5 & { method_925: (arg0: boolean, arg1: number) => void }).method_925(false, 0);
        const var6 = {
            field_1091: var5,
            field_1096: SoundSystem,
            type: SoundType.field_970
        };
        (
            var5 as typeof var5 & {
                method_927: (arg0: { field_1091: { method_921: () => number }; field_1096: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_927(var6);
        if (arg3) {
            (var5 as typeof var5 & { method_923: (arg0: boolean) => void }).method_923(true);
            const var7 = vec3.create();
            var7[0] = arg5;
            var7[2] = arg6;
            (var5 as typeof var5 & { setPosition: () => void }).setPosition();
            const var8 = arg7 * MapConstants.FINE_PER_TILE;
            const var9 = arg8 * MapConstants.FINE_PER_TILE;
            (var5 as typeof var5 & { method_754: (arg0: number, arg1: number) => void }).method_754(var8, var9);
            const var10 = new method_3413(var5, var7, arg4, undefined);
            (
                var5 as typeof var5 & {
                    method_748: (
                        arg0: (
                            position: number[],
                            velocity: unknown,
                            parameters: {
                                // 858 obf: bootstrap._utb
                                field_804: unknown;

                                // 858 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: number[]) => void;

                                // 858 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;
                                // 858 obf: bootstrap._jl
                                field_1088: number;
                                // 858 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 858 obf: bootstrap.level
                                level: number;
                                // 858 obf: bootstrap._utc
                                field_805: unknown;
                                // 858 obf: bootstrap._ute
                                field_807: number;
                                // 858 obf: bootstrap._utd
                                field_806: number;

                                // 858 obf: bootstrap._kaj
                                method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 858 obf: bootstrap._utg
                                field_808: unknown;

                                // 858 obf: bootstrap._kai
                                method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 858 obf: bootstrap._kpq
                                field_1090: number[];
                                // 858 obf: bootstrap._jzn
                                field_813: number;
                                // 858 obf: bootstrap._kpd
                                field_1091: { method_928: () => { type: number } };

                                // 858 obf: bootstrap._kau
                                method_749: (
                                    arg0: unknown,
                                    arg1: number[],
                                    arg2: {
                                        field_804: unknown;
                                        setPosition: (arg0: unknown, arg1: number[]) => void;
                                        setVelocity: (arg0: unknown, arg1: unknown) => void;
                                        field_1088: number;
                                        maxDistance: number;
                                        level: number;
                                        field_805: unknown;
                                        field_807: number;
                                        field_806: number;
                                        method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                        field_808: unknown;
                                        method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                        field_1090: number[];
                                        field_813: number;
                                        field_1091: { method_928: () => { type: unknown } };
                                        method_749: unknown;
                                    },
                                    arg3: number | undefined
                                ) => void;
                            }
                        ) => void,
                        arg1: {
                            // 858 obf: bootstrap.xt.ab._kpd
                            field_1091: unknown;
                            // 858 obf: bootstrap.xt.ab._kpk
                            field_1092: number;
                            // 858 obf: bootstrap.xt.ab._kpl
                            field_1093: number;
                            // 858 obf: bootstrap.xt.ab._kpm
                            field_1094: number;
                            // 858 obf: bootstrap.xt.ab.level
                            level: number;
                            // 858 obf: bootstrap.xt.ab.width
                            width: number;
                            // 858 obf: bootstrap.xt.ab.length
                            length: number;
                            // 858 obf: bootstrap.xt.ab._jl
                            field_1088: number;
                            // 858 obf: bootstrap.xt.ab.maxDistance
                            maxDistance: number;
                            // 858 obf: bootstrap.xt.ab._kpo
                            field_809: boolean;
                            // 858 obf: bootstrap.xt.ab._kpq
                            field_1090: unknown[];
                            // 858 obf: bootstrap.xt.ab._kpr
                            field_1095: boolean;
                        }
                    ) => void;
                }
            ).method_748(method_3428, var10);
        }
        (var5 as typeof var5 & { start: () => void }).start();
        (currentSong as
            | {
                  method_921: () => number;
                  method_743: () => { method_943: () => unknown } | { method_943: () => number };
                  method_932: (arg0: unknown) => void;
                  start: () => void;
                  method_741: () => void;
              }
            | { method_921: () => number }
            | null
            | undefined) = var5;
        (method_3414 as ((arg0: typeof var5) => void) & typeof method_3414)(var5);
        if (method_3416 !== undefined) {
            method_3416(arg0);
        }
    }
});

// 858 obf: bootstrap.xt._kpf
Object.defineProperty(SoundSystem, 'preloadSong', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number, arg1: number) => {
        if (!field_3606) {
            return;
        }
        if (!field_3597) {
            return;
        }
        const var1 = method_3423(arg0, true);
        if (var1 === undefined) {
            return;
        }
        const var2 = (var1 as typeof var1 & { field_1097: unknown }).field_1097;
        const var3 = (method_3419 as ((arg0: typeof var2) => { method_921: () => number } | undefined) & typeof method_3419)(var2);
        if (var3 === undefined) {
            return;
        }
        (var3 as typeof var3 & { method_932: (arg0: number) => void }).method_932(SubBussType.MUSIC_SUB);
        (var3 as typeof var3 & { method_737: (arg0: number) => void }).method_737(arg1 / 255);
        (var3 as typeof var3 & { method_925: (arg0: boolean, arg1: number) => void }).method_925(false, 0);
        const var4 = {
            field_1091: var3,
            field_1096: SoundSystem,
            type: SoundType.field_970
        };
        (
            var3 as typeof var3 & {
                method_927: (arg0: { field_1091: { method_921: () => number }; field_1096: typeof SoundSystem; type: 10 }) => void;
            }
        ).method_927(var4);
        (var3 as typeof var3 & { method_935: () => void }).method_935();
        if (field_3611 !== null) {
            field_3611!.method_741();
        }
        (field_3611 as
            | {
                  method_921: () => number;
                  method_743: () => { method_943: () => unknown } | { method_943: () => number };
                  method_932: (arg0: unknown) => void;
                  start: () => void;
                  method_741: () => void;
              }
            | { method_921: () => number }
            | null
            | undefined) = var3;
        field_3612 = false;
        (method_3414 as ((arg0: typeof var3) => void) & typeof method_3414)(var3);
    }
});

// 858 obf: bootstrap.xt._kph
Object.defineProperty(SoundSystem, 'stopSong', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: boolean) => {
        if (!field_3606 || !field_3597) {
            return;
        }
        for (const track of method_3425(SoundType.field_970)) {
            const id = (track as typeof track & { method_743: () => { method_943: () => unknown } }).method_743().method_943();
            track!.method_741(2);
            if (arg0) {
                method_3415?.(id);
            }
        }
        currentSong = undefined;
        field_3611 = null;
        field_3610 = -1;
    }
});

// 858 obf: bootstrap.xt._kpj
Object.defineProperty(SoundSystem, 'playJingle', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (arg0: number, arg1?: number) => {
        if (!field_3606) {
            return;
        }
        if (field_3608) {
            return;
        }
        if (arg1 === undefined) {
            arg1 = 255;
        }
        if (arg1 != 0 && arg0 >= 0) {
            const var1 = method_3425(SoundType.field_970);
            if (var1 !== undefined && var1.length > 0) {
                for (let var2 = 0; var2 < var1.length; var2++) {
                    var1[var2]!.method_934(150);
                }
            }
            field_3610 = currentSong?.method_743().method_943() ?? -1;
            const var3 = method_3423(arg0, true);
            if (var3 === undefined) {
                return;
            }
            const var4 = (var3 as typeof var3 & { field_1097: unknown }).field_1097;
            const var5 = (method_3419 as ((arg0: typeof var4) => { method_921: () => number } | undefined) & typeof method_3419)(var4);
            if (var5 === undefined) {
                return;
            }
            (var5 as typeof var5 & { method_932: (arg0: number) => void }).method_932(SubBussType.MUSIC_SUB);
            (var5 as typeof var5 & { method_737: (arg0: number) => void }).method_737(1);
            (var5 as typeof var5 & { method_925: (arg0: boolean, arg1: number) => void }).method_925(false, 0);
            const var6 = {
                field_1091: var5,
                field_1096: SoundSystem,
                type: SoundType.field_970
            };
            (
                var5 as typeof var5 & {
                    method_927: (arg0: { field_1091: { method_921: () => number }; field_1096: typeof SoundSystem; type: 10 }) => void;
                }
            ).method_927(var6);
            (var5 as typeof var5 & { start: () => void }).start();
            field_3608 = true;
            field_3609 = var5;
            (method_3414 as ((arg0: typeof var5) => void) & typeof method_3414)(var5);
        }
    }
});

// 858 obf: bootstrap.xt.ab
method_3413 = function method_3429(
    this: {
        // 858 obf: bootstrap.xt.ab._kpd
        field_1091: unknown;
        // 858 obf: bootstrap.xt.ab._kpk
        field_1092: number;
        // 858 obf: bootstrap.xt.ab._kpl
        field_1093: number;
        // 858 obf: bootstrap.xt.ab._kpm
        field_1094: number;
        // 858 obf: bootstrap.xt.ab.level
        level: number;
        // 858 obf: bootstrap.xt.ab.width
        width: number;
        // 858 obf: bootstrap.xt.ab.length
        length: number;
        // 858 obf: bootstrap.xt.ab._jl
        field_1088: number;
        // 858 obf: bootstrap.xt.ab.maxDistance
        maxDistance: number;
        // 858 obf: bootstrap.xt.ab._kpo
        field_809: boolean;
        // 858 obf: bootstrap.xt.ab._kpq
        field_1090: unknown[];
        // 858 obf: bootstrap.xt.ab._kpr
        field_1095: boolean;
    },
    arg0: unknown,
    arg1: Float32Array,
    arg2: number,
    arg3?: {
        // 858 obf: bootstrap._fwk
        field_1085: number;
        // 858 obf: bootstrap._fwo
        field_1087: number;
        // 858 obf: bootstrap._jl
        field_1088: number;
        // 858 obf: bootstrap.maxDistance
        maxDistance: number;
    }
): void {
    this.field_1091 = arg0;
    this.field_1092 = arg1[0];
    this.field_1093 = arg1[1];
    this.field_1094 = arg1[2];
    this.level = arg2;
    this.width = arg3 !== undefined ? arg3.field_1085 : 0;
    this.length = arg3 !== undefined ? arg3.field_1087 : 0;
    this.field_1088 = arg3 !== undefined ? arg3.field_1088 : 0;
    this.maxDistance = arg3 !== undefined ? arg3.maxDistance : 0;
    this.field_809 = true;
    this.field_1090 = [];
    this.field_1095 = true;
} as {
    // 858 obf: bootstrap.xt.ab.<init>
    new (
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: {
            // 858 obf: bootstrap._fwk
            field_1085: number;
            // 858 obf: bootstrap._fwo
            field_1087: number;
            // 858 obf: bootstrap._jl
            field_1088: number;
            // 858 obf: bootstrap.maxDistance
            maxDistance: number;
        }
    ): {
        // 858 obf: bootstrap.xt.ab._kpd
        field_1091: unknown;
        // 858 obf: bootstrap.xt.ab._kpk
        field_1092: number;
        // 858 obf: bootstrap.xt.ab._kpl
        field_1093: number;
        // 858 obf: bootstrap.xt.ab._kpm
        field_1094: number;
        // 858 obf: bootstrap.xt.ab.level
        level: number;
        // 858 obf: bootstrap.xt.ab.width
        width: number;
        // 858 obf: bootstrap.xt.ab.length
        length: number;
        // 858 obf: bootstrap.xt.ab._jl
        field_1088: number;
        // 858 obf: bootstrap.xt.ab.maxDistance
        maxDistance: number;
        // 858 obf: bootstrap.xt.ab._kpo
        field_809: boolean;
        // 858 obf: bootstrap.xt.ab._kpq
        field_1090: unknown[];
        // 858 obf: bootstrap.xt.ab._kpr
        field_1095: boolean;
    };

    // 858 obf: bootstrap.xt.ab.<init>
    (
        this: {
            // 858 obf: bootstrap.xt.ab._kpd
            field_1091: unknown;
            // 858 obf: bootstrap.xt.ab._kpk
            field_1092: number;
            // 858 obf: bootstrap.xt.ab._kpl
            field_1093: number;
            // 858 obf: bootstrap.xt.ab._kpm
            field_1094: number;
            // 858 obf: bootstrap.xt.ab.level
            level: number;
            // 858 obf: bootstrap.xt.ab.width
            width: number;
            // 858 obf: bootstrap.xt.ab.length
            length: number;
            // 858 obf: bootstrap.xt.ab._jl
            field_1088: number;
            // 858 obf: bootstrap.xt.ab.maxDistance
            maxDistance: number;
            // 858 obf: bootstrap.xt.ab._kpo
            field_809: boolean;
            // 858 obf: bootstrap.xt.ab._kpq
            field_1090: unknown[];
            // 858 obf: bootstrap.xt.ab._kpr
            field_1095: boolean;
        },
        arg0: unknown,
        arg1: Float32Array,
        arg2: number,
        arg3?: {
            // 858 obf: bootstrap._fwk
            field_1085: number;
            // 858 obf: bootstrap._fwo
            field_1087: number;
            // 858 obf: bootstrap._jl
            field_1088: number;
            // 858 obf: bootstrap.maxDistance
            maxDistance: number;
        }
    ): void;
    // 858 mapped synthetic member
    prototype: object;
};

// 858 obf: bootstrap.xt.d
const method_3426 = function initializeSoundSystemDInstance(
    this: SoundSystemDInstance,
    arg0:
        | {
              method_932: (arg0: unknown) => void;
              method_930: (arg0: unknown) => void;
              method_923: (arg0: boolean) => void;
              setPosition: (arg0: number[]) => void;
              method_754: (arg0: number, arg1: number) => void;
              method_748: (
                  arg0: (
                      position: number[],
                      velocity: unknown,
                      parameters: {
                          field_804: unknown;
                          setPosition: (arg0: unknown, arg1: unknown) => unknown;
                          setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                          field_1088: number;
                          maxDistance: number;
                          level: number;
                          field_805: unknown;
                          field_807: number;
                          field_806: number;
                          method_751: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          field_808: unknown;
                          method_750: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          field_1090: unknown[];
                          field_813: number;
                          field_1091: { method_928: unknown };
                          method_749: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      }
                  ) => void,
                  arg1: {
                      // 858 obf: bootstrap.xt.ab._kpd
                      field_1091: unknown;
                      // 858 obf: bootstrap.xt.ab._kpk
                      field_1092: number;
                      // 858 obf: bootstrap.xt.ab._kpl
                      field_1093: number;
                      // 858 obf: bootstrap.xt.ab._kpm
                      field_1094: number;
                      // 858 obf: bootstrap.xt.ab.level
                      level: number;
                      // 858 obf: bootstrap.xt.ab.width
                      width: number;
                      // 858 obf: bootstrap.xt.ab.length
                      length: number;
                      // 858 obf: bootstrap.xt.ab._jl
                      field_1088: number;
                      // 858 obf: bootstrap.xt.ab.maxDistance
                      maxDistance: number;
                      // 858 obf: bootstrap.xt.ab._kpo
                      field_809: boolean;
                      // 858 obf: bootstrap.xt.ab._kpq
                      field_1090: unknown[];
                      // 858 obf: bootstrap.xt.ab._kpr
                      field_1095: boolean;
                  }
              ) => void;
              method_737: (arg0: number) => void;
              method_929: (arg0: number) => void;
              method_925: (arg0: boolean, arg1: number) => void;
              method_927: (arg0: SoundSystemDInstance) => void;
          }
        | undefined,
    arg1: number,
    arg2?: {
        // 858 obf: bootstrap._jl
        field_1088: number;
        // 858 obf: bootstrap.maxDistance
        maxDistance: number;
    }
): void {
    this.field_1091 = arg0;
    this.field_1096 = SoundSystem;
    this.type = arg1;
    this.field_1088 = arg2 !== undefined ? arg2.field_1088 : 0;
    this.maxDistance = arg2 !== undefined ? arg2.maxDistance : 0;
} as {
    // 858 obf: bootstrap.xt.d.<init>
    new (
        arg0:
            | {
                  method_932: (arg0: unknown) => void;
                  method_930: (arg0: unknown) => void;
                  method_923: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_754: (arg0: number, arg1: number) => void;
                  method_748: (
                      arg0: (
                          position: number[],
                          velocity: unknown,
                          parameters: {
                              field_804: unknown;
                              setPosition: (arg0: unknown, arg1: unknown) => unknown;
                              setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                              field_1088: number;
                              maxDistance: number;
                              level: number;
                              field_805: unknown;
                              field_807: number;
                              field_806: number;
                              method_751: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                              field_808: unknown;
                              method_750: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                              field_1090: unknown[];
                              field_813: number;
                              field_1091: { method_928: unknown };
                              method_749: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          }
                      ) => void,
                      arg1: {
                          // 858 obf: bootstrap.xt.ab._kpd
                          field_1091: unknown;
                          // 858 obf: bootstrap.xt.ab._kpk
                          field_1092: number;
                          // 858 obf: bootstrap.xt.ab._kpl
                          field_1093: number;
                          // 858 obf: bootstrap.xt.ab._kpm
                          field_1094: number;
                          // 858 obf: bootstrap.xt.ab.level
                          level: number;
                          // 858 obf: bootstrap.xt.ab.width
                          width: number;
                          // 858 obf: bootstrap.xt.ab.length
                          length: number;
                          // 858 obf: bootstrap.xt.ab._jl
                          field_1088: number;
                          // 858 obf: bootstrap.xt.ab.maxDistance
                          maxDistance: number;
                          // 858 obf: bootstrap.xt.ab._kpo
                          field_809: boolean;
                          // 858 obf: bootstrap.xt.ab._kpq
                          field_1090: unknown[];
                          // 858 obf: bootstrap.xt.ab._kpr
                          field_1095: boolean;
                      }
                  ) => void;
                  method_737: (arg0: number) => void;
                  method_929: (arg0: number) => void;
                  method_925: (arg0: boolean, arg1: number) => void;
                  method_927: (arg0: SoundSystemDInstance) => void;
              }
            | undefined,
        arg1: number,
        arg2?: {
            // 858 obf: bootstrap._jl
            field_1088: number;
            // 858 obf: bootstrap.maxDistance
            maxDistance: number;
        }
    ): SoundSystemDInstance;

    // 858 obf: bootstrap.xt.d.<init>
    (
        this: SoundSystemDInstance,
        arg0:
            | {
                  method_932: (arg0: unknown) => void;
                  method_930: (arg0: unknown) => void;
                  method_923: (arg0: boolean) => void;
                  setPosition: (arg0: number[]) => void;
                  method_754: (arg0: number, arg1: number) => void;
                  method_748: (
                      arg0: (
                          position: number[],
                          velocity: unknown,
                          parameters: {
                              field_804: unknown;
                              setPosition: (arg0: unknown, arg1: unknown) => unknown;
                              setVelocity: (arg0: unknown, arg1: unknown) => unknown;
                              field_1088: number;
                              maxDistance: number;
                              level: number;
                              field_805: unknown;
                              field_807: number;
                              field_806: number;
                              method_751: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                              field_808: unknown;
                              method_750: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                              field_1090: unknown[];
                              field_813: number;
                              field_1091: { method_928: unknown };
                              method_749: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          }
                      ) => void,
                      arg1: {
                          // 858 obf: bootstrap.xt.ab._kpd
                          field_1091: unknown;
                          // 858 obf: bootstrap.xt.ab._kpk
                          field_1092: number;
                          // 858 obf: bootstrap.xt.ab._kpl
                          field_1093: number;
                          // 858 obf: bootstrap.xt.ab._kpm
                          field_1094: number;
                          // 858 obf: bootstrap.xt.ab.level
                          level: number;
                          // 858 obf: bootstrap.xt.ab.width
                          width: number;
                          // 858 obf: bootstrap.xt.ab.length
                          length: number;
                          // 858 obf: bootstrap.xt.ab._jl
                          field_1088: number;
                          // 858 obf: bootstrap.xt.ab.maxDistance
                          maxDistance: number;
                          // 858 obf: bootstrap.xt.ab._kpo
                          field_809: boolean;
                          // 858 obf: bootstrap.xt.ab._kpq
                          field_1090: unknown[];
                          // 858 obf: bootstrap.xt.ab._kpr
                          field_1095: boolean;
                      }
                  ) => void;
                  method_737: (arg0: number) => void;
                  method_929: (arg0: number) => void;
                  method_925: (arg0: boolean, arg1: number) => void;
                  method_927: (arg0: SoundSystemDInstance) => void;
              }
            | undefined,
        arg1: number,
        arg2?: {
            // 858 obf: bootstrap._jl
            field_1088: number;
            // 858 obf: bootstrap.maxDistance
            maxDistance: number;
        }
    ): void;
    // 858 mapped synthetic member
    prototype: object;
};

// 858 obf: bootstrap.xt._kpt
SoundSystem.createSound = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: number,
    arg7: {
        // 858 obf: bootstrap._fwk
        field_1085: number;
        // 858 obf: bootstrap._fwo
        field_1087: number;
        // 858 obf: bootstrap._jl
        field_1088: number;
        // 858 obf: bootstrap.maxDistance
        maxDistance: number;
    },
    arg8: number[],
    arg9: number,
    arg10?: number
) => {
    if (!field_3606) {
        return undefined;
    }
    if (arg1 < 0 || arg1 === 65535) {
        return undefined;
    }
    arg9 = Math.max(0, arg9 ?? 0);
    arg3 = Math.max(0, Math.min(arg3, 255));
    if (arg6 === undefined) {
        arg6 = SoundShape.field_1040;
    }
    if (arg6 !== SoundShape.field_1040) {
        if (!arg7 || field_3594?.level !== arg9 || !method_3418(field_3594, arg8, arg7.maxDistance)) {
            return undefined;
        }
    }
    if (arg4 === undefined) {
        arg4 = SubBussType.SFX_SUB;
    }
    const var1 = method_3423(arg1, false);
    if (var1 === undefined) {
        return undefined;
    }
    const var2 = (var1 as typeof var1 & { field_1097: unknown }).field_1097;
    const var3 = (method_3419 as ((arg0: typeof var2) => { method_921: () => number } | undefined) & typeof method_3419)(var2);
    if (var3 === undefined) {
        return undefined;
    }
    (var3 as typeof var3 & { method_932: (arg0: number) => void }).method_932(arg4);
    (var3 as typeof var3 & { method_930: (arg0: unknown) => void }).method_930(arg5);
    if (arg6 !== SoundShape.field_1040) {
        (var3 as typeof var3 & { method_923: (arg0: boolean) => void }).method_923(true);
        (var3 as typeof var3 & { setPosition: (arg0: number[]) => void }).setPosition(arg8);
        const var4 = arg7 !== undefined ? arg7.field_1088 * MapConstants.FINE_PER_TILE : 0;
        const var5 = arg7 !== undefined ? arg7.maxDistance * MapConstants.FINE_PER_TILE : 0;
        (var3 as typeof var3 & { method_754: (arg0: number, arg1: number) => void }).method_754(var4, var5);
        if (arg6 === SoundShape.field_1036) {
            const var6: {
                // 858 obf: bootstrap.xt.ab._kpd
                field_1091: unknown;
                // 858 obf: bootstrap.xt.ab._kpk
                field_1092: number;
                // 858 obf: bootstrap.xt.ab._kpl
                field_1093: number;
                // 858 obf: bootstrap.xt.ab._kpm
                field_1094: number;
                // 858 obf: bootstrap.xt.ab.level
                level: number;
                // 858 obf: bootstrap.xt.ab.width
                width: number;
                // 858 obf: bootstrap.xt.ab.length
                length: number;
                // 858 obf: bootstrap.xt.ab._jl
                field_1088: number;
                // 858 obf: bootstrap.xt.ab.maxDistance
                maxDistance: number;
                // 858 obf: bootstrap.xt.ab._kpo
                field_809: boolean;
                // 858 obf: bootstrap.xt.ab._kpq
                field_1090: unknown[];
                // 858 obf: bootstrap.xt.ab._kpr
                field_1095: boolean;
            } = new (
                method_3413 as (new (
                    arg0: typeof var3,
                    arg1: typeof arg8,
                    arg2: number,
                    arg3: typeof arg7
                ) => {
                    // 858 obf: bootstrap.xt.ab._kpd
                    field_1091: unknown;
                    // 858 obf: bootstrap.xt.ab._kpk
                    field_1092: number;
                    // 858 obf: bootstrap.xt.ab._kpl
                    field_1093: number;
                    // 858 obf: bootstrap.xt.ab._kpm
                    field_1094: number;
                    // 858 obf: bootstrap.xt.ab.level
                    level: number;
                    // 858 obf: bootstrap.xt.ab.width
                    width: number;
                    // 858 obf: bootstrap.xt.ab.length
                    length: number;
                    // 858 obf: bootstrap.xt.ab._jl
                    field_1088: number;
                    // 858 obf: bootstrap.xt.ab.maxDistance
                    maxDistance: number;
                    // 858 obf: bootstrap.xt.ab._kpo
                    field_809: boolean;
                    // 858 obf: bootstrap.xt.ab._kpq
                    field_1090: unknown[];
                    // 858 obf: bootstrap.xt.ab._kpr
                    field_1095: boolean;
                }) &
                    typeof method_3413
            )(var3, arg8, arg9, arg7);
            (
                var3 as typeof var3 & {
                    method_748: (
                        arg0: (
                            position: number[],
                            velocity: unknown,
                            parameters: {
                                // 858 obf: bootstrap._utb
                                field_804: unknown;

                                // 858 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: number[]) => void;

                                // 858 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;
                                // 858 obf: bootstrap._jl
                                field_1088: number;
                                // 858 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 858 obf: bootstrap.level
                                level: number;
                                // 858 obf: bootstrap._utc
                                field_805: unknown;
                                // 858 obf: bootstrap._ute
                                field_807: number;
                                // 858 obf: bootstrap._utd
                                field_806: number;

                                // 858 obf: bootstrap._kaj
                                method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 858 obf: bootstrap._utg
                                field_808: unknown;

                                // 858 obf: bootstrap._kai
                                method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 858 obf: bootstrap._kpq
                                field_1090: number[];
                                // 858 obf: bootstrap._jzn
                                field_813: number;
                                // 858 obf: bootstrap._kpd
                                field_1091: { method_928: () => { type: number } };

                                // 858 obf: bootstrap._kau
                                method_749: (
                                    arg0: unknown,
                                    arg1: number[],
                                    arg2: {
                                        field_804: unknown;
                                        setPosition: (arg0: unknown, arg1: number[]) => void;
                                        setVelocity: (arg0: unknown, arg1: unknown) => void;
                                        field_1088: number;
                                        maxDistance: number;
                                        level: number;
                                        field_805: unknown;
                                        field_807: number;
                                        field_806: number;
                                        method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                        field_808: unknown;
                                        method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                        field_1090: number[];
                                        field_813: number;
                                        field_1091: { method_928: () => { type: unknown } };
                                        method_749: unknown;
                                    },
                                    arg3: number | undefined
                                ) => void;
                            }
                        ) => void,
                        arg1: {
                            // 858 obf: bootstrap.xt.ab._kpd
                            field_1091: unknown;
                            // 858 obf: bootstrap.xt.ab._kpk
                            field_1092: number;
                            // 858 obf: bootstrap.xt.ab._kpl
                            field_1093: number;
                            // 858 obf: bootstrap.xt.ab._kpm
                            field_1094: number;
                            // 858 obf: bootstrap.xt.ab.level
                            level: number;
                            // 858 obf: bootstrap.xt.ab.width
                            width: number;
                            // 858 obf: bootstrap.xt.ab.length
                            length: number;
                            // 858 obf: bootstrap.xt.ab._jl
                            field_1088: number;
                            // 858 obf: bootstrap.xt.ab.maxDistance
                            maxDistance: number;
                            // 858 obf: bootstrap.xt.ab._kpo
                            field_809: boolean;
                            // 858 obf: bootstrap.xt.ab._kpq
                            field_1090: unknown[];
                            // 858 obf: bootstrap.xt.ab._kpr
                            field_1095: boolean;
                        }
                    ) => void;
                }
            ).method_748(method_3428, var6);
        } else if (arg6 === SoundShape.field_1037) {
            const var7: {
                // 858 obf: bootstrap.xt.ab._kpd
                field_1091: unknown;
                // 858 obf: bootstrap.xt.ab._kpk
                field_1092: number;
                // 858 obf: bootstrap.xt.ab._kpl
                field_1093: number;
                // 858 obf: bootstrap.xt.ab._kpm
                field_1094: number;
                // 858 obf: bootstrap.xt.ab.level
                level: number;
                // 858 obf: bootstrap.xt.ab.width
                width: number;
                // 858 obf: bootstrap.xt.ab.length
                length: number;
                // 858 obf: bootstrap.xt.ab._jl
                field_1088: number;
                // 858 obf: bootstrap.xt.ab.maxDistance
                maxDistance: number;
                // 858 obf: bootstrap.xt.ab._kpo
                field_809: boolean;
                // 858 obf: bootstrap.xt.ab._kpq
                field_1090: unknown[];
                // 858 obf: bootstrap.xt.ab._kpr
                field_1095: boolean;
            } = new (
                method_3413 as (new (
                    arg0: typeof var3,
                    arg1: typeof arg8,
                    arg2: number,
                    arg3: typeof arg7
                ) => {
                    // 858 obf: bootstrap.xt.ab._kpd
                    field_1091: unknown;
                    // 858 obf: bootstrap.xt.ab._kpk
                    field_1092: number;
                    // 858 obf: bootstrap.xt.ab._kpl
                    field_1093: number;
                    // 858 obf: bootstrap.xt.ab._kpm
                    field_1094: number;
                    // 858 obf: bootstrap.xt.ab.level
                    level: number;
                    // 858 obf: bootstrap.xt.ab.width
                    width: number;
                    // 858 obf: bootstrap.xt.ab.length
                    length: number;
                    // 858 obf: bootstrap.xt.ab._jl
                    field_1088: number;
                    // 858 obf: bootstrap.xt.ab.maxDistance
                    maxDistance: number;
                    // 858 obf: bootstrap.xt.ab._kpo
                    field_809: boolean;
                    // 858 obf: bootstrap.xt.ab._kpq
                    field_1090: unknown[];
                    // 858 obf: bootstrap.xt.ab._kpr
                    field_1095: boolean;
                }) &
                    typeof method_3413
            )(var3, arg8, arg9, arg7);
            var7.field_1095 = false;
            (
                var3 as typeof var3 & {
                    method_748: (
                        arg0: (
                            position: number[],
                            velocity: unknown,
                            parameters: {
                                // 858 obf: bootstrap._utb
                                field_804: unknown;

                                // 858 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: number[]) => void;

                                // 858 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;
                                // 858 obf: bootstrap._jl
                                field_1088: number;
                                // 858 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 858 obf: bootstrap.level
                                level: number;
                                // 858 obf: bootstrap._utc
                                field_805: unknown;
                                // 858 obf: bootstrap._ute
                                field_807: number;
                                // 858 obf: bootstrap._utd
                                field_806: number;

                                // 858 obf: bootstrap._kaj
                                method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 858 obf: bootstrap._utg
                                field_808: unknown;

                                // 858 obf: bootstrap._kai
                                method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 858 obf: bootstrap._kpq
                                field_1090: number[];
                                // 858 obf: bootstrap._jzn
                                field_813: number;
                                // 858 obf: bootstrap._kpd
                                field_1091: { method_928: () => { type: number } };

                                // 858 obf: bootstrap._kau
                                method_749: (
                                    arg0: unknown,
                                    arg1: number[],
                                    arg2: {
                                        field_804: unknown;
                                        setPosition: (arg0: unknown, arg1: number[]) => void;
                                        setVelocity: (arg0: unknown, arg1: unknown) => void;
                                        field_1088: number;
                                        maxDistance: number;
                                        level: number;
                                        field_805: unknown;
                                        field_807: number;
                                        field_806: number;
                                        method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                        field_808: unknown;
                                        method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                        field_1090: number[];
                                        field_813: number;
                                        field_1091: { method_928: () => { type: unknown } };
                                        method_749: unknown;
                                    },
                                    arg3: number | undefined
                                ) => void;
                            }
                        ) => void,
                        arg1: {
                            // 858 obf: bootstrap.xt.ab._kpd
                            field_1091: unknown;
                            // 858 obf: bootstrap.xt.ab._kpk
                            field_1092: number;
                            // 858 obf: bootstrap.xt.ab._kpl
                            field_1093: number;
                            // 858 obf: bootstrap.xt.ab._kpm
                            field_1094: number;
                            // 858 obf: bootstrap.xt.ab.level
                            level: number;
                            // 858 obf: bootstrap.xt.ab.width
                            width: number;
                            // 858 obf: bootstrap.xt.ab.length
                            length: number;
                            // 858 obf: bootstrap.xt.ab._jl
                            field_1088: number;
                            // 858 obf: bootstrap.xt.ab.maxDistance
                            maxDistance: number;
                            // 858 obf: bootstrap.xt.ab._kpo
                            field_809: boolean;
                            // 858 obf: bootstrap.xt.ab._kpq
                            field_1090: unknown[];
                            // 858 obf: bootstrap.xt.ab._kpr
                            field_1095: boolean;
                        }
                    ) => void;
                }
            ).method_748(method_3427, var7);
        } else if (arg6 === SoundShape.field_1038) {
            const var8: {
                // 858 obf: bootstrap.xt.ab._kpd
                field_1091: unknown;
                // 858 obf: bootstrap.xt.ab._kpk
                field_1092: number;
                // 858 obf: bootstrap.xt.ab._kpl
                field_1093: number;
                // 858 obf: bootstrap.xt.ab._kpm
                field_1094: number;
                // 858 obf: bootstrap.xt.ab.level
                level: number;
                // 858 obf: bootstrap.xt.ab.width
                width: number;
                // 858 obf: bootstrap.xt.ab.length
                length: number;
                // 858 obf: bootstrap.xt.ab._jl
                field_1088: number;
                // 858 obf: bootstrap.xt.ab.maxDistance
                maxDistance: number;
                // 858 obf: bootstrap.xt.ab._kpo
                field_809: boolean;
                // 858 obf: bootstrap.xt.ab._kpq
                field_1090: unknown[];
                // 858 obf: bootstrap.xt.ab._kpr
                field_1095: boolean;
            } = new (
                method_3413 as (new (
                    arg0: typeof var3,
                    arg1: typeof arg8,
                    arg2: number,
                    arg3: typeof arg7
                ) => {
                    // 858 obf: bootstrap.xt.ab._kpd
                    field_1091: unknown;
                    // 858 obf: bootstrap.xt.ab._kpk
                    field_1092: number;
                    // 858 obf: bootstrap.xt.ab._kpl
                    field_1093: number;
                    // 858 obf: bootstrap.xt.ab._kpm
                    field_1094: number;
                    // 858 obf: bootstrap.xt.ab.level
                    level: number;
                    // 858 obf: bootstrap.xt.ab.width
                    width: number;
                    // 858 obf: bootstrap.xt.ab.length
                    length: number;
                    // 858 obf: bootstrap.xt.ab._jl
                    field_1088: number;
                    // 858 obf: bootstrap.xt.ab.maxDistance
                    maxDistance: number;
                    // 858 obf: bootstrap.xt.ab._kpo
                    field_809: boolean;
                    // 858 obf: bootstrap.xt.ab._kpq
                    field_1090: unknown[];
                    // 858 obf: bootstrap.xt.ab._kpr
                    field_1095: boolean;
                }) &
                    typeof method_3413
            )(var3, arg8, arg9, arg7);
            var8.field_809 = false;
            (
                var3 as typeof var3 & {
                    method_748: (
                        arg0: (
                            position: number[],
                            velocity: unknown,
                            parameters: {
                                // 858 obf: bootstrap._utb
                                field_804: unknown;

                                // 858 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: number[]) => void;

                                // 858 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;
                                // 858 obf: bootstrap._jl
                                field_1088: number;
                                // 858 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 858 obf: bootstrap.level
                                level: number;
                                // 858 obf: bootstrap._utc
                                field_805: unknown;
                                // 858 obf: bootstrap._ute
                                field_807: number;
                                // 858 obf: bootstrap._utd
                                field_806: number;

                                // 858 obf: bootstrap._kaj
                                method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 858 obf: bootstrap._utg
                                field_808: unknown;

                                // 858 obf: bootstrap._kai
                                method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 858 obf: bootstrap._kpq
                                field_1090: number[];
                                // 858 obf: bootstrap._jzn
                                field_813: number;
                                // 858 obf: bootstrap._kpd
                                field_1091: { method_928: () => { type: number } };

                                // 858 obf: bootstrap._kau
                                method_749: (
                                    arg0: unknown,
                                    arg1: number[],
                                    arg2: {
                                        field_804: unknown;
                                        setPosition: (arg0: unknown, arg1: number[]) => void;
                                        setVelocity: (arg0: unknown, arg1: unknown) => void;
                                        field_1088: number;
                                        maxDistance: number;
                                        level: number;
                                        field_805: unknown;
                                        field_807: number;
                                        field_806: number;
                                        method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                        field_808: unknown;
                                        method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                        field_1090: number[];
                                        field_813: number;
                                        field_1091: { method_928: () => { type: unknown } };
                                        method_749: unknown;
                                    },
                                    arg3: number | undefined
                                ) => void;
                            }
                        ) => void,
                        arg1: {
                            // 858 obf: bootstrap.xt.ab._kpd
                            field_1091: unknown;
                            // 858 obf: bootstrap.xt.ab._kpk
                            field_1092: number;
                            // 858 obf: bootstrap.xt.ab._kpl
                            field_1093: number;
                            // 858 obf: bootstrap.xt.ab._kpm
                            field_1094: number;
                            // 858 obf: bootstrap.xt.ab.level
                            level: number;
                            // 858 obf: bootstrap.xt.ab.width
                            width: number;
                            // 858 obf: bootstrap.xt.ab.length
                            length: number;
                            // 858 obf: bootstrap.xt.ab._jl
                            field_1088: number;
                            // 858 obf: bootstrap.xt.ab.maxDistance
                            maxDistance: number;
                            // 858 obf: bootstrap.xt.ab._kpo
                            field_809: boolean;
                            // 858 obf: bootstrap.xt.ab._kpq
                            field_1090: unknown[];
                            // 858 obf: bootstrap.xt.ab._kpr
                            field_1095: boolean;
                        }
                    ) => void;
                }
            ).method_748(method_3428, var8);
        } else if (arg6 === SoundShape.field_1039) {
            const var9: {
                // 858 obf: bootstrap.xt.ab._kpd
                field_1091: unknown;
                // 858 obf: bootstrap.xt.ab._kpk
                field_1092: number;
                // 858 obf: bootstrap.xt.ab._kpl
                field_1093: number;
                // 858 obf: bootstrap.xt.ab._kpm
                field_1094: number;
                // 858 obf: bootstrap.xt.ab.level
                level: number;
                // 858 obf: bootstrap.xt.ab.width
                width: number;
                // 858 obf: bootstrap.xt.ab.length
                length: number;
                // 858 obf: bootstrap.xt.ab._jl
                field_1088: number;
                // 858 obf: bootstrap.xt.ab.maxDistance
                maxDistance: number;
                // 858 obf: bootstrap.xt.ab._kpo
                field_809: boolean;
                // 858 obf: bootstrap.xt.ab._kpq
                field_1090: unknown[];
                // 858 obf: bootstrap.xt.ab._kpr
                field_1095: boolean;
            } = new (
                method_3413 as (new (
                    arg0: typeof var3,
                    arg1: typeof arg8,
                    arg2: number,
                    arg3: typeof arg7
                ) => {
                    // 858 obf: bootstrap.xt.ab._kpd
                    field_1091: unknown;
                    // 858 obf: bootstrap.xt.ab._kpk
                    field_1092: number;
                    // 858 obf: bootstrap.xt.ab._kpl
                    field_1093: number;
                    // 858 obf: bootstrap.xt.ab._kpm
                    field_1094: number;
                    // 858 obf: bootstrap.xt.ab.level
                    level: number;
                    // 858 obf: bootstrap.xt.ab.width
                    width: number;
                    // 858 obf: bootstrap.xt.ab.length
                    length: number;
                    // 858 obf: bootstrap.xt.ab._jl
                    field_1088: number;
                    // 858 obf: bootstrap.xt.ab.maxDistance
                    maxDistance: number;
                    // 858 obf: bootstrap.xt.ab._kpo
                    field_809: boolean;
                    // 858 obf: bootstrap.xt.ab._kpq
                    field_1090: unknown[];
                    // 858 obf: bootstrap.xt.ab._kpr
                    field_1095: boolean;
                }) &
                    typeof method_3413
            )(var3, arg8, arg9, arg7);
            var9.field_1095 = false;
            var9.field_809 = false;
            (
                var3 as typeof var3 & {
                    method_748: (
                        arg0: (
                            position: number[],
                            velocity: unknown,
                            parameters: {
                                // 858 obf: bootstrap._utb
                                field_804: unknown;

                                // 858 obf: bootstrap.setPosition
                                setPosition: (arg0: unknown, arg1: number[]) => void;

                                // 858 obf: bootstrap.setVelocity
                                setVelocity: (arg0: unknown, arg1: unknown) => void;
                                // 858 obf: bootstrap._jl
                                field_1088: number;
                                // 858 obf: bootstrap.maxDistance
                                maxDistance: number;
                                // 858 obf: bootstrap.level
                                level: number;
                                // 858 obf: bootstrap._utc
                                field_805: unknown;
                                // 858 obf: bootstrap._ute
                                field_807: number;
                                // 858 obf: bootstrap._utd
                                field_806: number;

                                // 858 obf: bootstrap._kaj
                                method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                // 858 obf: bootstrap._utg
                                field_808: unknown;

                                // 858 obf: bootstrap._kai
                                method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                // 858 obf: bootstrap._kpq
                                field_1090: number[];
                                // 858 obf: bootstrap._jzn
                                field_813: number;
                                // 858 obf: bootstrap._kpd
                                field_1091: { method_928: () => { type: number } };

                                // 858 obf: bootstrap._kau
                                method_749: (
                                    arg0: unknown,
                                    arg1: number[],
                                    arg2: {
                                        field_804: unknown;
                                        setPosition: (arg0: unknown, arg1: number[]) => void;
                                        setVelocity: (arg0: unknown, arg1: unknown) => void;
                                        field_1088: number;
                                        maxDistance: number;
                                        level: number;
                                        field_805: unknown;
                                        field_807: number;
                                        field_806: number;
                                        method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                                        field_808: unknown;
                                        method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                                        field_1090: number[];
                                        field_813: number;
                                        field_1091: { method_928: () => { type: unknown } };
                                        method_749: unknown;
                                    },
                                    arg3: number | undefined
                                ) => void;
                            }
                        ) => void,
                        arg1: {
                            // 858 obf: bootstrap.xt.ab._kpd
                            field_1091: unknown;
                            // 858 obf: bootstrap.xt.ab._kpk
                            field_1092: number;
                            // 858 obf: bootstrap.xt.ab._kpl
                            field_1093: number;
                            // 858 obf: bootstrap.xt.ab._kpm
                            field_1094: number;
                            // 858 obf: bootstrap.xt.ab.level
                            level: number;
                            // 858 obf: bootstrap.xt.ab.width
                            width: number;
                            // 858 obf: bootstrap.xt.ab.length
                            length: number;
                            // 858 obf: bootstrap.xt.ab._jl
                            field_1088: number;
                            // 858 obf: bootstrap.xt.ab.maxDistance
                            maxDistance: number;
                            // 858 obf: bootstrap.xt.ab._kpo
                            field_809: boolean;
                            // 858 obf: bootstrap.xt.ab._kpq
                            field_1090: unknown[];
                            // 858 obf: bootstrap.xt.ab._kpr
                            field_1095: boolean;
                        }
                    ) => void;
                }
            ).method_748(method_3427, var9);
        }
    }
    (var3 as typeof var3 & { method_737: (arg0: number) => void }).method_737(arg3 / 255);
    (var3 as typeof var3 & { method_929: (arg0: number) => void }).method_929(Number.isFinite(arg10) && arg10! > 0 ? arg10! / 255 : 1);
    (var3 as typeof var3 & { method_925: (arg0: boolean, arg1: number) => void }).method_925(
        arg2 > 1 || arg2 < 0,
        arg2 > 0 ? arg2 - 1 : arg2
    );
    (var3 as typeof var3 & { method_927: (arg0: SoundSystemDInstance) => void }).method_927(
        new (method_3426 as (new (arg0: typeof var3, arg1: number, arg2: typeof arg7) => SoundSystemDInstance) & typeof method_3426)(
            var3,
            arg0,
            arg7
        )
    );
    return var3;
};

// 858 obf: bootstrap.xt._kpw
SoundSystem.playSound = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5?: number,
    arg6?: {
        // 858 obf: bootstrap._fwk
        field_1085: number;
        // 858 obf: bootstrap._fwo
        field_1087: number;
        // 858 obf: bootstrap._jl
        field_1088: number;
        // 858 obf: bootstrap.maxDistance
        maxDistance: number;
    },
    arg7?: number[],
    arg8?: number,
    arg9?: number,
    arg10?: number
) => {
    if (!field_3606) {
        return undefined;
    }
    const var1 = (
        SoundSystem.createSound as ((
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4_2: typeof arg4,
            arg5: typeof SoundSystem,
            arg6_2: number,
            arg7_2: typeof arg6,
            arg8_2: typeof arg7,
            arg9_2: typeof arg8,
            arg10: typeof arg9
        ) => { method_921: () => number } | undefined) &
            typeof SoundSystem.createSound
    )(arg0, arg1, arg2, arg3, arg4, SoundSystem, arg5!, arg6, arg7, arg8, arg9);
    if (var1 !== null && var1 !== undefined) {
        if (arg10 === 0) {
            (var1 as typeof var1 & { start: () => void }).start();
        } else {
            (var1 as typeof var1 & { method_937: (arg0: number | undefined, arg1: boolean) => void }).method_937(arg10, false);
        }
        (method_3414 as ((arg0: typeof var1) => void) & typeof method_3414)(var1);
    }
};

// 858 mapped synthetic binding
function spatialGain(
    position: number[],
    velocity: unknown,
    parameters: {
        // 858 obf: bootstrap._utb
        field_804: unknown;

        // 858 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: number[]) => void;

        // 858 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;
        // 858 obf: bootstrap._jl
        field_1088: number;
        // 858 obf: bootstrap.maxDistance
        maxDistance: number;
        // 858 obf: bootstrap.level
        level: number;
        // 858 obf: bootstrap._utc
        field_805: unknown;
        // 858 obf: bootstrap._ute
        field_807: number;
        // 858 obf: bootstrap._utd
        field_806: number;

        // 858 obf: bootstrap._kaj
        method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 858 obf: bootstrap._utg
        field_808: unknown;

        // 858 obf: bootstrap._kai
        method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
        // 858 obf: bootstrap._kpq
        field_1090: number[];
        // 858 obf: bootstrap._jzn
        field_813: number;
        // 858 obf: bootstrap._kpd
        field_1091: { method_928: () => { type: number } };

        // 858 obf: bootstrap._kau
        method_749: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
    },
    rectangle: boolean
): void {
    const nodes = parameters.field_804;
    parameters.setPosition(nodes, position);
    parameters.setVelocity(nodes, velocity);
    let gain = 0;
    const inner = parameters.field_1088 * MapConstants.FINE_PER_TILE;
    const outer = parameters.maxDistance * MapConstants.FINE_PER_TILE;
    if (field_3594 && field_3594.level === parameters.level && outer > 0) {
        const var1 = Math.abs(field_3594.field_851[0] - position[0]);
        const var2 = Math.abs(field_3594.field_851[2] - position[2]);
        const distance = Math.hypot(var1, var2);
        if (rectangle) {
            const edge = (inner + outer) / 2 - Math.max(var1, var2);
            if (edge > 0) {
                gain = outer > inner ? Math.min(1, edge / (outer - inner)) : 1;
            }
        } else if (distance < outer) {
            gain = distance <= inner ? 1 : (outer - distance) / (outer - inner);
        }
        if (parameters.field_805) {
            const fraction = rectangle ? 1 - gain : Math.min(1, distance / outer);
            const frequency = parameters.field_807 + (parameters.field_806 - parameters.field_807) * fraction;
            parameters.method_751(nodes, frequency, parameters.field_808, 0);
        }
        if (field_3593 && !rectangle) {
            const fade = distance <= field_3591 ? 0 : field_3592 > 0 ? Math.min(1, (distance - field_3591) / field_3592) : 1;
            parameters.method_750(nodes, 22000 + (field_3589 - 22000) * fade, fade > 0 ? field_3590 : 0, 0);
        }
    }
    const gains = parameters.field_1090;
    for (let channel = 0; channel < parameters.field_813; channel++) {
        gains[channel] = gain;
    }
    const ambient = parameters.field_1091.method_928()?.type === SoundType.field_962;
    parameters.method_749(nodes, gains, parameters, ambient ? 0.25 : undefined);
}

// 858 obf: bootstrap.xt.i
function method_3427(
    position: number[],
    velocity: unknown,
    parameters: {
        // 858 obf: bootstrap._utb
        field_804: unknown;

        // 858 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: number[]) => void;

        // 858 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;
        // 858 obf: bootstrap._jl
        field_1088: number;
        // 858 obf: bootstrap.maxDistance
        maxDistance: number;
        // 858 obf: bootstrap.level
        level: number;
        // 858 obf: bootstrap._utc
        field_805: unknown;
        // 858 obf: bootstrap._ute
        field_807: number;
        // 858 obf: bootstrap._utd
        field_806: number;

        // 858 obf: bootstrap._kaj
        method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 858 obf: bootstrap._utg
        field_808: unknown;

        // 858 obf: bootstrap._kai
        method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
        // 858 obf: bootstrap._kpq
        field_1090: number[];
        // 858 obf: bootstrap._jzn
        field_813: number;
        // 858 obf: bootstrap._kpd
        field_1091: { method_928: () => { type: number } };

        // 858 obf: bootstrap._kau
        method_749: (
            arg0: unknown,
            arg1: number[],
            arg2: {
                field_804: unknown;
                setPosition: (arg0: unknown, arg1: number[]) => void;
                setVelocity: (arg0: unknown, arg1: unknown) => void;
                field_1088: number;
                maxDistance: number;
                level: number;
                field_805: unknown;
                field_807: number;
                field_806: number;
                method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                field_808: unknown;
                method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                field_1090: number[];
                field_813: number;
                field_1091: { method_928: () => { type: unknown } };
                method_749: unknown;
            },
            arg3: number | undefined
        ) => void;
    }
): void {
    spatialGain(
        position,
        velocity,
        parameters as {
            // 858 obf: bootstrap._utb
            field_804: unknown;

            // 858 obf: bootstrap.setPosition
            setPosition: (arg0: unknown, arg1: number[]) => void;

            // 858 obf: bootstrap.setVelocity
            setVelocity: (arg0: unknown, arg1: unknown) => void;
            // 858 obf: bootstrap._jl
            field_1088: number;
            // 858 obf: bootstrap.maxDistance
            maxDistance: number;
            // 858 obf: bootstrap.level
            level: number;
            // 858 obf: bootstrap._utc
            field_805: unknown;
            // 858 obf: bootstrap._ute
            field_807: number;
            // 858 obf: bootstrap._utd
            field_806: number;

            // 858 obf: bootstrap._kaj
            method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
            // 858 obf: bootstrap._utg
            field_808: unknown;

            // 858 obf: bootstrap._kai
            method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
            // 858 obf: bootstrap._kpq
            field_1090: number[];
            // 858 obf: bootstrap._jzn
            field_813: number;
            // 858 obf: bootstrap._kpd
            field_1091: { method_928: () => { type: number } };

            // 858 obf: bootstrap._kau
            method_749: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
        },
        true
    );
}

// 858 obf: bootstrap.xt.a
function method_3428(
    position: number[],
    velocity: unknown,
    parameters: {
        // 858 obf: bootstrap._utb
        field_804: unknown;

        // 858 obf: bootstrap.setPosition
        setPosition: (arg0: unknown, arg1: number[]) => void;

        // 858 obf: bootstrap.setVelocity
        setVelocity: (arg0: unknown, arg1: unknown) => void;
        // 858 obf: bootstrap._jl
        field_1088: number;
        // 858 obf: bootstrap.maxDistance
        maxDistance: number;
        // 858 obf: bootstrap.level
        level: number;
        // 858 obf: bootstrap._utc
        field_805: unknown;
        // 858 obf: bootstrap._ute
        field_807: number;
        // 858 obf: bootstrap._utd
        field_806: number;

        // 858 obf: bootstrap._kaj
        method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
        // 858 obf: bootstrap._utg
        field_808: unknown;

        // 858 obf: bootstrap._kai
        method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
        // 858 obf: bootstrap._kpq
        field_1090: number[];
        // 858 obf: bootstrap._jzn
        field_813: number;
        // 858 obf: bootstrap._kpd
        field_1091: { method_928: () => { type: number } };

        // 858 obf: bootstrap._kau
        method_749: (
            arg0: unknown,
            arg1: number[],
            arg2: {
                field_804: unknown;
                setPosition: (arg0: unknown, arg1: number[]) => void;
                setVelocity: (arg0: unknown, arg1: unknown) => void;
                field_1088: number;
                maxDistance: number;
                level: number;
                field_805: unknown;
                field_807: number;
                field_806: number;
                method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                field_808: unknown;
                method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                field_1090: number[];
                field_813: number;
                field_1091: { method_928: () => { type: unknown } };
                method_749: unknown;
            },
            arg3: number | undefined
        ) => void;
    }
): void {
    spatialGain(
        position,
        velocity,
        parameters as {
            // 858 obf: bootstrap._utb
            field_804: unknown;

            // 858 obf: bootstrap.setPosition
            setPosition: (arg0: unknown, arg1: number[]) => void;

            // 858 obf: bootstrap.setVelocity
            setVelocity: (arg0: unknown, arg1: unknown) => void;
            // 858 obf: bootstrap._jl
            field_1088: number;
            // 858 obf: bootstrap.maxDistance
            maxDistance: number;
            // 858 obf: bootstrap.level
            level: number;
            // 858 obf: bootstrap._utc
            field_805: unknown;
            // 858 obf: bootstrap._ute
            field_807: number;
            // 858 obf: bootstrap._utd
            field_806: number;

            // 858 obf: bootstrap._kaj
            method_751: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
            // 858 obf: bootstrap._utg
            field_808: unknown;

            // 858 obf: bootstrap._kai
            method_750: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
            // 858 obf: bootstrap._kpq
            field_1090: number[];
            // 858 obf: bootstrap._jzn
            field_813: number;
            // 858 obf: bootstrap._kpd
            field_1091: { method_928: () => { type: number } };

            // 858 obf: bootstrap._kau
            method_749: (arg0: unknown, arg1: number[], arg2: unknown, arg3: number | undefined) => void;
        },
        false
    );
}

// 858 obf: bootstrap.xt.U
method_3414 = (
    arg0:
        | {
              // 858 obf: bootstrap._qhd
              method_930: (arg0: {
                  method_1060: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;
                  method_1061: (
                      arg0: unknown,
                      arg1: {
                          field_1089: unknown;
                          method_937: (arg0: unknown, arg1: unknown) => unknown;
                          method_930: unknown;
                          method_928: () => unknown;
                          method_938: () => unknown;
                          start: () => unknown;
                          method_921: () => unknown;
                          method_741: () => unknown;
                          method_935: () => unknown;
                          method_939: () => unknown;
                          method_940: () => unknown;
                          updateData: () => unknown;
                          method_933: () => unknown;
                          method_743: () => unknown;
                          method_936: () => unknown;
                      },
                      arg2: number
                  ) => undefined;
                  startGroup: (arg0: unknown) => undefined;
                  stopGroup: (arg0: unknown) => undefined;
                  method_1062: (arg0: unknown) => undefined;
                  method_1063: () => void;
                  method_1064: (arg0: boolean) => void;
                  method_1065: () => void;
                  method_1066: () => void;
                  method_1067: () => void;
                  method_1068: () => void;
                  method_1069: () => void;
                  method_1070: () => void;
                  method_1071: () => void;
                  method_7: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          // 858 obf: bootstrap._eby
                          field_1062: VolumeOption;
                          // 858 obf: bootstrap._ecd
                          field_1065: VolumeOption;
                          // 858 obf: bootstrap._ecf
                          field_1066: VolumeOption;
                          // 858 obf: bootstrap._ebz
                          field_1063: VolumeOption;
                          // 858 obf: bootstrap._ecb
                          field_1064: VolumeOption;
                      },
                      arg3: unknown,
                      arg4: unknown
                  ) => void;
                  addBuss: (arg0: unknown, arg1: number, arg2: number) => undefined;
                  setMixBussLevel: (arg0: unknown, arg1: number) => void;
                  method_1072: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                  method_728: (arg0?: unknown) => void;
                  service: (
                      arg0: {
                          ready: () => unknown;
                          method_916: (arg0: unknown) => unknown;
                          method_915: (arg0: unknown) => unknown;
                          getViewMatrix: (arg0: unknown) => unknown;
                      },
                      arg1: { level: number; field_851: unknown[] }
                  ) => undefined;
                  playSong: (arg0: number, arg1?: boolean) => void;
                  method_1073: (arg0?: { method_928: () => unknown; method_741: () => unknown }) => undefined;
                  method_1074: (arg0?: {
                      method_928: () => unknown;
                      getPosition: () => unknown;
                      field_1089: unknown;
                      start: () => unknown;
                  }) => undefined;
                  method_1075: (arg0: number) => void;
                  method_1076: (arg0: boolean) => void;
                  stopSong: (arg0: boolean) => undefined;
                  method_1077: (arg0?: number[]) => undefined;
                  method_1078: (arg0: number) => undefined;
                  method_1079: (
                      arg0: number,
                      arg1: boolean,
                      arg2: number,
                      arg3: boolean,
                      arg4: number,
                      arg5: number,
                      arg6: number,
                      arg7: number,
                      arg8: number
                  ) => undefined;
                  preloadSong: (arg0: number, arg1: number) => undefined;
                  playJingle: (arg0: number, arg1?: number) => undefined;
                  createSound: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5: unknown,
                      arg6: number,
                      arg7: {
                          // 858 obf: bootstrap._fwk
                          field_1085: number;
                          // 858 obf: bootstrap._fwo
                          field_1087: number;
                          // 858 obf: bootstrap._jl
                          field_1088: number;
                          // 858 obf: bootstrap.maxDistance
                          maxDistance: number;
                      },
                      arg8: number[],
                      arg9: number,
                      arg10?: number
                  ) => undefined;
                  playSound: (
                      arg0: number,
                      arg1: number,
                      arg2: number,
                      arg3: number,
                      arg4: unknown,
                      arg5?: number,
                      arg6?: {
                          // 858 obf: bootstrap._fwk
                          field_1085: number;
                          // 858 obf: bootstrap._fwo
                          field_1087: number;
                          // 858 obf: bootstrap._jl
                          field_1088: number;
                          // 858 obf: bootstrap.maxDistance
                          maxDistance: number;
                      },
                      arg7?: number[],
                      arg8?: number,
                      arg9?: number,
                      arg10?: number
                  ) => undefined;
                  method_1080: (arg0: unknown) => undefined;
                  method_1081: (arg0: unknown, arg1?: boolean) => undefined;
                  mainDraw: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;
                  locationSound: (config: LocType, level: number) => undefined;
              }) => void;

              // 858 obf: bootstrap._qgy
              method_928: () => { type: number };
              // 858 obf: bootstrap._knh
              field_1089: unknown;

              // 858 obf: bootstrap._qhw
              method_938: () => unknown;

              // 858 obf: bootstrap.start
              start: () => void;

              // 858 obf: bootstrap._bux
              method_921: () => number;

              // 858 obf: bootstrap._qhm
              method_741: () => void;

              // 858 obf: bootstrap._qhp
              method_935: () => void;

              // 858 obf: bootstrap._qhx
              method_939: () => void;

              // 858 obf: bootstrap._qhz
              method_940: () => void;

              // 858 obf: bootstrap._bvf
              updateData: () => void;

              // 858 obf: bootstrap._qhi
              method_933: () => unknown;

              // 858 obf: bootstrap._qgm
              method_743: () => { method_943: () => unknown };

              // 858 obf: bootstrap._qhq
              method_936: () => void;
          }
        | undefined
) => {
    if (!field_3606) {
        return;
    }
    (arg0!.method_930 as (arg0: typeof SoundSystem) => void)(SoundSystem);
    field_3615.push(arg0);
};
// 858 obf: bootstrap.xt._kqf
SoundSystem.method_1080 = method_3414;

// 858 obf: bootstrap.xt._kqh
SoundSystem.method_1081 = (arg0: number, arg1?: boolean) => {
    if (!field_3606) {
        return;
    }
    let var1:
        | typeof field_3616
        | (
              | {
                    method_928: () => { type: number };
                    field_1089: unknown;
                    method_938: () => unknown;
                    start: () => void;
                    method_921: () => number;
                    method_741: () => void;
                    method_935: () => void;
                    method_939: () => void;
                    method_940: () => void;
                    updateData: () => void;
                    method_933: () => unknown;
                    method_743: () => { method_943: () => unknown };
                    method_936: () => void;
                }
              | undefined
          )[];
    if (arg1 === undefined || arg1 === false) {
        var1 = field_3615;
    } else {
        var1 = field_3616;
    }
    for (let var2 = 0; var2 < var1.length; var2++) {
        const var3 = var1[var2];
        const var4 = var3!.method_921();
        const var5 = (
            var3 as { method_921: () => number; method_742: (arg0: { method_942: () => { method_921: unknown } }) => void } & {
                method_933: () => unknown;
            }
        ).method_933();
        const var6 = SoundManager.method_1059(var5, arg0);
        if (var6 && var4 === SoundInstanceState.PLAYING) {
            (
                var3 as { method_921: () => number; method_742: (arg0: { method_942: () => { method_921: unknown } }) => void } & {
                    method_741: (arg0: number) => void;
                }
            ).method_741(0.15);
        }
    }
};

// 858 obf: bootstrap.xt._il
SoundSystem.mainDraw = (arg0?: unknown, arg1?: unknown, arg2?: unknown): void => {};

// 858 mapped synthetic member
SoundSystem.locationSound = (
    {
        locationSound(
            config: {
                // 858 obf: bootstrap._xsl
                getBackgroundSound: () => number;

                // 858 obf: bootstrap._xtc
                getBackgroundSoundRandom: () => { some: (arg0: (id: number) => void) => unknown };

                // 858 obf: bootstrap._unw
                getBackgroundSoundSize: () => number;

                // 858 obf: bootstrap._unu
                getBackgroundSoundRange: () => number;

                // 858 obf: bootstrap._uob
                getBackgroundSoundMinRate: () => number;

                // 858 obf: bootstrap._uod
                getBackgroundSoundMaxRate: () => number;

                // 858 obf: bootstrap._uny
                getBackgroundSoundVolume: () => number;

                // 858 obf: bootstrap._xtd
                method_1082: () => number;

                // 858 obf: bootstrap._xsp
                method_1083: () => number;

                // 858 obf: bootstrap._xte
                method_1084: () => unknown;

                // 858 obf: bootstrap._xtg
                method_1085: () => unknown;

                // 858 obf: bootstrap._xth
                method_1086: () => unknown;

                // 858 obf: bootstrap._xti
                method_1087: () => unknown;

                // 858 obf: bootstrap._xsr
                method_1088: () => unknown;

                // 858 obf: bootstrap._xst
                method_1089: () => unknown;

                // 858 obf: bootstrap._xsv
                method_1090: () => unknown;

                // 858 obf: bootstrap._xsx
                method_1091: () => unknown;
            },
            level: number
        ) {
            const loop = config.getBackgroundSound();
            const ids = config.getBackgroundSoundRandom();
            const valid = (id: number) => id >= 0 && id !== 65535;
            if (!valid(loop) && !ids?.some(valid)) {
                return undefined;
            }
            const randomIds = (
                (Array.from as ((arg0: { some: (arg0: (id: number) => void) => unknown }) => unknown[]) & typeof Array.from)(ids ?? [])
                    .filter as (arg0: typeof valid) => unknown[]
            )(valid);
            const bounds = {
                field_1088: config.getBackgroundSoundSize(),
                maxDistance: config.getBackgroundSoundRange() + config.getBackgroundSoundSize()
            };
            let next = 0;
            function start(
                owner: {
                    method_1092: (
                        arg0:
                            | { method_747: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void; start: () => void }
                            | undefined,
                        arg1: unknown
                    ) => void;
                },
                position: number[],
                id: number,
                slot: number,
                random: boolean
            ): boolean {
                let rate: number | undefined;
                if (random) {
                    const min = config.getBackgroundSoundMinRate();
                    rate = min + Math.floor(Math.random() * Math.max(0, config.getBackgroundSoundMaxRate() - min));
                }
                const sound = SoundSystem.createSound(
                    random ? SoundType.field_963 : SoundType.field_962,
                    id,
                    random ? 0 : -1,
                    config.getBackgroundSoundVolume(),
                    random ? SubBussType.LOCATION_RANDOM_SUB : SubBussType.LOCATION_GENERIC_SUB,
                    owner,
                    random ? config.method_1082() : config.method_1083(),
                    bounds as { maxDistance: number; field_1088: number; field_1085: number; field_1087: number },
                    position,
                    level,
                    rate
                );
                if (!sound) {
                    return false;
                }
                if (random) {
                    (
                        sound as typeof sound & { method_747: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    ).method_747(Boolean(config.method_1084()), config.method_1085(), config.method_1086(), config.method_1087());
                } else {
                    (
                        sound as typeof sound & { method_747: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    ).method_747(Boolean(config.method_1088()), config.method_1089(), config.method_1090(), config.method_1091());
                }
                (sound as typeof sound & { start: () => void }).start();
                (owner.method_1092 as ((arg0: typeof sound, arg1: typeof slot) => void) & typeof owner.method_1092)(sound, slot);
                return true;
            }
            return {
                config,
                level,

                // 858 obf: bootstrap._jp
                update(owner: unknown, index: number, now: number) {
                    const slot = index * 2;
                    if (valid(loop) && !(owner as { method_1093: (arg0: number) => unknown }).method_1093(slot)) {
                        (
                            start as ((arg0: typeof owner, arg1: number[], arg2: number, arg3: number, arg4: boolean) => boolean) &
                                typeof start
                        )(owner, (this as { position: number[] }).position, loop, slot, false);
                    }
                    if (randomIds.length && now >= next && !(owner as { method_1093: (arg0: number) => unknown }).method_1093(slot + 1)) {
                        const id = randomIds[Math.floor(Math.random() * randomIds.length)];
                        if ((start as ((arg0: typeof owner, arg1: number[], arg2: number, arg3: number, arg4: boolean) => boolean) & typeof start)(owner, (this as { position: number[] }).position, id as number, slot + 1, true)) {
                            const min = (
                                config as typeof config & { getBackgroundSoundMinDelay: () => number }
                            ).getBackgroundSoundMinDelay();
                            next =
                                now +
                                Math.floor(
                                    min +
                                        Math.random() *
                                            ((
                                                config as typeof config & { getBackgroundSoundMaxDelay: () => number }
                                            ).getBackgroundSoundMaxDelay() -
                                                min)
                                );
                        }
                    }
                }
            };
        }
    } satisfies Partial<typeof SoundSystem> & ThisType<typeof SoundSystem>
).locationSound;
