// 858 bootstrap.lk (module 543)
export function GraphicsDefaults(q) {
    const ab = {} as {
        member7595: () => number;
        member8650: (t?: any) => any;
        member8651: (t?: any) => any;
        member7606: () => number;
        member7598: () => number;
        member8652: () => number;
        getLoginInterface: () => number;
        getLobbyInterface: () => number;
        member8655: () => boolean;
        getSpotShadowTexture: () => number;
        getSpotShadowTextureAlpha: () => number;
        member7803: () => any;
        member7804: () => any;
        member7806: () => any;
        member7807: () => any;
        member8656: () => number;
        member7905: () => number;
        member7778: () => boolean;
        member8657: (t?: any) => void;
        member7728: () => boolean;
        member6955: () => number;
        member6956: () => number;
        member6957: () => number;
        member8658: () => number;
        getP11FullGroup: () => number;
        getP12FullGroup: () => number;
        getB12FullGroup: () => number;
        getHintHeadIconsGroup: () => number;
        getHintMapMarkersGroup: () => number;
        getMapFlagGroup: () => number;
        getCrossGroup: () => number;
        getMapDotsGroup: () => number;
        getModIconsGroup: () => number;
        getFloorShadowsGroup: () => number;
        getCompassGroup: () => number;
        getOtherLevelGroup: () => number;
        getHintMapEdgeGroup: () => number;
        getMapFlagOffsetX: () => any;
        getMapFlagOffsetY: () => any;
    };
    const DEFAULT_MAXHITMARKS = 4;
    let maxhitmarks = DEFAULT_MAXHITMARKS;
    ab.member7595 = function () {
        return maxhitmarks;
    };
    let hitmarkpos_x = null;
    let hitmarkpos_y = null;
    ab.member8650 = function (t) {
        if (t === undefined || t < 0 || t >= maxhitmarks) {
            return 0;
        }
        return hitmarkpos_x[t];
    };
    ab.member8651 = function (t) {
        if (t === undefined || t < 0 || t >= maxhitmarks) {
            return 0;
        }
        return hitmarkpos_y[t];
    };
    const M = 4;
    let B = M;
    ab.member7606 = function () {
        return B;
    };
    const s = 4;
    let a = s;
    ab.member7598 = function () {
        return a;
    };
    const C = 7;
    let ai = C;
    ab.member8652 = function () {
        return ai;
    };
    let n = -1;
    let login_interface = -1;
    ab.getLoginInterface = function () {
        return login_interface;
    };
    let lobby_interface = -1;
    ab.getLobbyInterface = function () {
        return lobby_interface;
    };
    let ao = true;
    ab.member8655 = function () {
        return ao;
    };
    let spotshadow_texture = -1;
    ab.getSpotShadowTexture = function () {
        return spotshadow_texture;
    };
    let spotshadow_alpha = 0;
    ab.getSpotShadowTextureAlpha = function () {
        return spotshadow_alpha;
    };
    let U;
    ab.member7803 = function () {
        return U;
    };
    let N;
    ab.member7804 = function () {
        return N;
    };
    let af;
    ab.member7806 = function () {
        return af;
    };
    let h;
    ab.member7807 = function () {
        return h;
    };
    let npcShouldDisplayChat = true;
    let npcChatTimeout = 2;
    ab.member8656 = function () {
        return npcChatTimeout;
    };
    let playerShouldDisplayChat = true;
    let playerChatTimeout = 3;
    ab.member7905 = function () {
        return playerChatTimeout;
    };
    let ae = false;
    ab.member7778 = function () {
        return ae;
    };
    ab.member8657 = function (t) {
        ae = t;
    };
    let L = false;
    ab.member7728 = function () {
        return L;
    };
    let ad = 16776960;
    ab.member6955 = function () {
        return ad;
    };
    let k = 16777215;
    ab.member6956 = function () {
        return k;
    };
    let ag = 65408;
    ab.member6957 = function () {
        return ag;
    };
    let Q = 100;
    ab.member8658 = function () {
        return Q;
    };
    let aj = -1;
    let j = -1;
    let p11_full = -1;
    ab.getP11FullGroup = function () {
        return p11_full;
    };
    let p12_full = -1;
    ab.getP12FullGroup = function () {
        return p12_full;
    };
    let b12_full = -1;
    ab.getB12FullGroup = function () {
        return b12_full;
    };
    let hint_headicons = -1;
    ab.getHintHeadIconsGroup = function () {
        return hint_headicons;
    };
    let hint_mapmarkers = -1;
    ab.getHintMapMarkersGroup = function () {
        return hint_mapmarkers;
    };
    let mapflag = -1;
    ab.getMapFlagGroup = function () {
        return mapflag;
    };
    let cross = -1;
    ab.getCrossGroup = function () {
        return cross;
    };
    let mapdots = -1;
    ab.getMapDotsGroup = function () {
        return mapdots;
    };
    let name_icons = -1;
    ab.getModIconsGroup = function () {
        return name_icons;
    };
    let floorshadows = -1;
    ab.getFloorShadowsGroup = function () {
        return floorshadows;
    };
    let compass = -1;
    ab.getCompassGroup = function () {
        return compass;
    };
    let otherlevel = -1;
    ab.getOtherLevelGroup = function () {
        return otherlevel;
    };
    let hint_mapedge = -1;
    ab.getHintMapEdgeGroup = function () {
        return hint_mapedge;
    };
    let map_flag_offset_x;
    ab.getMapFlagOffsetX = function () {
        return map_flag_offset_x;
    };
    let map_flag_offset_y;
    ab.getMapFlagOffsetY = function () {
        return map_flag_offset_y;
    };
    if (q.data !== undefined) {
        const packet = q.data;
        let Y = false;
        while (true) {
            const X = packet.g1();
            if (X === 0) {
                break;
            } else if (X === 1) {
                if (hitmarkpos_x === null) {
                    maxhitmarks = DEFAULT_MAXHITMARKS;
                    hitmarkpos_x = new Array(DEFAULT_MAXHITMARKS);
                    hitmarkpos_y = new Array(DEFAULT_MAXHITMARKS);
                }
                for (var am = 0; am < hitmarkpos_x.length; am++) {
                    hitmarkpos_x[am] = packet.g2s();
                    hitmarkpos_y[am] = packet.g2s();
                }
                Y = true;
            } else if (X === 2) {
                n = packet.gSmart2or4null();
            } else if (X === 3) {
                maxhitmarks = packet.g1();
                hitmarkpos_x = new Array(maxhitmarks);
                hitmarkpos_y = new Array(maxhitmarks);
            } else if (X === 4) {
                ao = false;
            } else if (X === 5) {
                login_interface = packet.g3();
            } else if (X === 6) {
                lobby_interface = packet.g3();
            } else if (X === 7) {
                U = new Array(10);
                N = new Array(10);
                for (var R = 0; R < 10; R++) {
                    U[R] = new Array(4);
                    N[R] = new Array(4);
                    for (var x = 0; x < 4; x++) {
                        let c = packet.g2();
                        if (c === 65535) {
                            c = -1;
                        }
                        U[R][x] = c;
                        var z = packet.g2();
                        N[R][x] = new Array(z);
                        for (let m = 0; m < z; m++) {
                            let E = packet.g2();
                            if (E === 65535) {
                                E = -1;
                            }
                            N[R][x][m] = E;
                        }
                    }
                }
            } else if (X === 8) {
                npcShouldDisplayChat = false;
            } else if (X === 9) {
                npcChatTimeout = packet.g1();
            } else if (X === 10) {
                playerShouldDisplayChat = false;
            } else if (X === 11) {
                playerChatTimeout = packet.g1();
            } else if (X === 12) {
                aj = packet.g2();
                j = packet.g2();
            } else if (X === 13) {
                a = packet.g1();
            } else if (X === 14) {
                B = packet.g1();
            } else if (X === 15) {
                ai = packet.g1();
            } else if (X === 16) {
                L = true;
            } else if (X === 17) {
                ad = packet.g4();
            } else if (X === 18) {
                k = packet.g4();
            } else if (X === 19) {
                ag = packet.g4();
            } else if (X === 20) {
                spotshadow_texture = packet.g2();
                spotshadow_alpha = packet.g1();
            } else if (X === 21) {
                Q = packet.g1();
            } else if (X === 22) {
                p11_full = packet.gSmart2or4null();
                p12_full = packet.gSmart2or4null();
                b12_full = packet.gSmart2or4null();
                hint_headicons = packet.gSmart2or4null();
                hint_mapmarkers = packet.gSmart2or4null();
                mapflag = packet.gSmart2or4null();
                map_flag_offset_x = packet.g1s();
                map_flag_offset_y = packet.g1s();
                cross = packet.gSmart2or4null();
                mapdots = packet.gSmart2or4null();
                name_icons = packet.gSmart2or4null();
                floorshadows = packet.gSmart2or4null();
                compass = packet.gSmart2or4null();
                otherlevel = packet.gSmart2or4null();
                hint_mapedge = packet.gSmart2or4null();
            } else if (X === 23) {
                af = new Array(10);
                h = new Array(10);
                for (var R = 0; R < 10; R++) {
                    af[R] = new Array(4);
                    h[R] = new Array(4);
                    for (var x = 0; x < 4; x++) {
                        let D = packet.g2();
                        if (D === 65535) {
                            D = -1;
                        }
                        af[R][x] = D;
                        var z = packet.g2();
                        h[R][x] = new Array(z);
                        for (let J = 0; J < z; J++) {
                            let V = packet.g2();
                            if (V === 65535) {
                                V = -1;
                            }
                            h[R][x][J] = V;
                        }
                    }
                }
            } else {
                throw new Error('1554 ' + X);
            }
        }
        if (!Y) {
            if (hitmarkpos_x == null) {
                maxhitmarks = DEFAULT_MAXHITMARKS;
                hitmarkpos_x = new Array(DEFAULT_MAXHITMARKS);
                hitmarkpos_y = new Array(DEFAULT_MAXHITMARKS);
            }
            for (var am = 0; am < hitmarkpos_x.length; am++) {
                hitmarkpos_x[am] = 0;
                hitmarkpos_y[am] = am * 20;
            }
        }
    } else {
        throw new Error('1555 ');
    }
    q = undefined;
    return ab;
}
