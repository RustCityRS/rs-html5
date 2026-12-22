// 858 bootstrap.bwy (module 518)
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';
const c = 500;
const a = 100;
const b = 6;
export const ClanSettings = function (H) {
    const R = {} as {
        member8396: number;
        member8397: number;
        member8398: number;
        member8399: number;
        member8400: number;
        member8401: number;
        member8402: number;
        member8403: number;
        member8404: number;
        member8405: number;
        member8406: number;
        member8407: number;
        member8408: () => number;
        member8409: () => void;
        getClanName: () => any;
        member8410: () => number;
        member8411: () => number;
        getAllowUnaffined: () => any;
        getRankTalk: () => any;
        getRankKick: () => any;
        getRankLootShare: () => any;
        getCoinShare: () => any;
        getAffinedCount: () => number;
        getAffinedDisplayName: (U?: any) => any;
        getAffinedRank: (U?: any) => any;
        getSortedAffinedSlot: (V?: any) => any;
        getAffinedExtraInfo: (V?: any, X?: any, W?: any) => number;
        getAffinedJoinRuneDay: (U?: any) => any;
        getAffinedMuted: (U?: any) => any;
        getCurrentOwnerSlot: () => number;
        getReplacementOwner: () => number;
        getBannedCount: () => number;
        getBannedDisplayName: (U?: any) => any;
        getAffinedSlot: typeof E;
        member8430: typeof D;
        member8431: typeof B;
        member8432: typeof z;
        member8433: typeof v;
        member8434: typeof u;
        member8435: typeof s;
        member8436: typeof q;
        member8438: typeof n;
        member8439: typeof T;
        member8440: typeof m;
        member8441: typeof j;
        getVarValue: typeof h;
        getVarBitValue: typeof e;
    };
    R.member8396 = 127;
    R.member8397 = 126;
    R.member8398 = 125;
    R.member8399 = 100;
    R.member8400 = 6;
    R.member8401 = 5;
    R.member8402 = 4;
    R.member8403 = 3;
    R.member8404 = 2;
    R.member8405 = 1;
    R.member8406 = 0;
    R.member8407 = -1;
    let C = 0;
    R.member8408 = function () {
        return C;
    };
    R.member8409 = function () {
        C++;
    };
    let clanName = undefined;
    R.getClanName = function () {
        return clanName;
    };
    let I = 0;
    R.member8410 = function () {
        return I;
    };
    let o = 0;
    R.member8411 = function () {
        return o;
    };
    let allowUnaffined;
    R.getAllowUnaffined = function () {
        return allowUnaffined;
    };
    let rankTalk;
    R.getRankTalk = function () {
        return rankTalk;
    };
    let rankKick;
    R.getRankKick = function () {
        return rankKick;
    };
    let rankLootShare;
    R.getRankLootShare = function () {
        return rankLootShare;
    };
    let rankCoinShare;
    R.getCoinShare = function () {
        return rankCoinShare;
    };
    let affinedCount = 0;
    R.getAffinedCount = function () {
        return affinedCount;
    };
    let affinedDisplayName = [];
    R.getAffinedDisplayName = function (U) {
        return affinedDisplayName[U];
    };
    let affinedRank = [];
    R.getAffinedRank = function (U) {
        return affinedRank[U];
    };
    let N = undefined;
    R.getSortedAffinedSlot = function (V) {
        if (N === undefined) {
            N = new Array(affinedCount);
            for (let U = 0; U < affinedCount; U++) {
                N[U] = {
                    name: affinedDisplayName[U],
                    member8421: U
                };
                if (N[U].name !== undefined) {
                    N[U].name = N[U].name.toLowerCase();
                }
            }
            N.sort(function (X, W) {
                return X.name.localeCompare(W.name);
            });
        }
        return N[V].member8421;
    };
    let affinedExtraInfo = [];
    R.getAffinedExtraInfo = function (V, X, W) {
        const U = W === 31 ? -1 : (1 << (W + 1)) - 1;
        return (affinedExtraInfo[V] & U) >>> X;
    };
    let affinedJoinRuneDay = [];
    R.getAffinedJoinRuneDay = function (U) {
        return affinedJoinRuneDay[U];
    };
    let affinedMuted = [];
    R.getAffinedMuted = function (U) {
        return affinedMuted[U];
    };
    let currentOwnerSlot = -1;
    R.getCurrentOwnerSlot = function () {
        return currentOwnerSlot;
    };
    let replacementOwner = -1;
    R.getReplacementOwner = function () {
        return replacementOwner;
    };
    let bannedCount = 0;
    R.getBannedCount = function () {
        return bannedCount;
    };
    let bannedDisplayName = [];
    R.getBannedDisplayName = function (U) {
        return bannedDisplayName[U];
    };
    let M = [];
    const E = function (V) {
        if (V === undefined || V === '') {
            return -1;
        }
        for (let U = 0; U < affinedCount; U++) {
            if (affinedDisplayName[U] === V) {
                return U;
            }
        }
        return -1;
    };
    R.getAffinedSlot = E;
    const D = function (U, V) {
        if (U === undefined || U === '') {
            throw new Error();
        }
        affinedDisplayName[affinedCount] = U;
        if (currentOwnerSlot === -1) {
            currentOwnerSlot = affinedCount;
            affinedRank[affinedCount] = ChatRank.OWNER;
        } else {
            affinedRank[affinedCount] = ChatRank.member8394;
        }
        affinedExtraInfo[affinedCount] = 0;
        affinedJoinRuneDay[affinedCount] = V;
        affinedMuted[affinedCount] = false;
        affinedCount++;
        N = undefined;
    };
    R.member8430 = D;
    const B = function (U) {
        if (U < 0 || U >= affinedCount) {
            throw new Error();
        }
        affinedCount--;
        N = undefined;
        affinedDisplayName.splice(U, 1);
        affinedRank.splice(U, 1);
        affinedExtraInfo.splice(U, 1);
        affinedJoinRuneDay.splice(U, 1);
        affinedMuted.splice(U, 1);
        Q();
    };
    R.member8431 = B;
    const z = function (U) {
        if (U === undefined || U === '') {
            throw new Error();
        }
        bannedDisplayName[bannedCount] = U;
        bannedCount++;
    };
    R.member8432 = z;
    const v = function (U) {
        if (U < 0 || U >= bannedCount) {
            throw new Error();
        }
        bannedCount--;
        bannedDisplayName.splice(U, 1);
    };
    R.member8433 = v;
    const u = function (U, V) {
        if (U < 0 || U >= affinedCount) {
            throw new Error();
        }
        affinedRank[U] = V;
        Q();
    };
    R.member8434 = u;
    const s = function (V, Z, Y, W) {
        if (V < 0 || V >= affinedCount) {
            throw new Error();
        }
        const ab = (1 << Y) - 1;
        const X = W === 31 ? 4294967295 : (1 << (W + 1)) - 1;
        const U = X ^ ab;
        Z <<= Y;
        Z &= U;
        let aa = affinedExtraInfo[V];
        if ((aa & U) === Z) {
            return;
        }
        aa &= ~U;
        affinedExtraInfo[V] = aa | Z;
    };
    R.member8435 = s;
    const q = function (U, V) {
        if (U < 0 || U >= affinedCount) {
            throw new Error();
        }
        affinedMuted[U] = V;
    };
    R.member8436 = q;
    const n = function (V, U) {
        clanName = V;
        o = U;
    };
    R.member8438 = n;
    const T = function (X, W, U, Y, V) {
        allowUnaffined = X;
        rankTalk = W;
        rankKick = U;
        rankLootShare = Y;
        rankCoinShare = V;
    };
    R.member8439 = T;
    const m = function (V, U) {
        M[V] = U;
    };
    R.member8440 = m;
    const j = function (ab, Z, Y, W) {
        const aa = (1 << Y) - 1;
        const X = W === 31 ? 4294967295 : (1 << (W + 1)) - 1;
        const U = X ^ aa;
        Z <<= Y;
        Z &= U;
        let V = M[ab];
        if (V === undefined) {
            V = 0;
        }
        V &= ~U;
        M[ab] = V | Z;
    };
    R.member8441 = j;
    var Q = function () {
        if (affinedCount === 0) {
            currentOwnerSlot = -1;
            replacementOwner = -1;
            return;
        }
        currentOwnerSlot = -1;
        replacementOwner = -1;
        let V = 0;
        let U = affinedRank[0];
        for (let W = 1; W < affinedCount; W++) {
            if (affinedRank[W] > U) {
                if (U === ChatRank.member8386) {
                    replacementOwner = V;
                }
                V = W;
                U = affinedRank[W];
            } else if (replacementOwner === -1 && affinedRank[W] === ChatRank.member8386) {
                replacementOwner = W;
            }
        }
        currentOwnerSlot = V;
        if (currentOwnerSlot !== -1) {
            affinedRank[currentOwnerSlot] = ChatRank.OWNER;
        }
    };
    const d = function (packet) {
        const aa = packet.g1();
        if (aa < 1 || aa > b) {
            throw new Error();
        }
        const Z = packet.g1();
        if ((Z & 1) !== 0) {
            throw new Error();
        }
        if ((Z & 2) === 0) {
            throw new Error();
        }
        C = packet.g4();
        I = packet.g4();
        if (aa <= 3 && I !== 0) {
            I += 11745 * 24 * 60;
        }
        affinedCount = packet.g2();
        bannedCount = packet.g1();
        clanName = packet.gjstr();
        if (aa >= 4) {
            o = packet.g4();
        } else {
            o = 0;
        }
        allowUnaffined = packet.g1() === 1;
        rankTalk = packet.g1s();
        rankKick = packet.g1s();
        rankLootShare = packet.g1s();
        rankCoinShare = packet.g1s();
        if (affinedCount > 0) {
            affinedDisplayName = new Array(affinedCount);
            affinedRank = new Array(affinedCount);
            affinedExtraInfo = new Array(affinedCount);
            affinedJoinRuneDay = new Array(affinedCount);
            affinedMuted = new Array(affinedCount);
            for (var X = 0; X < affinedCount; X++) {
                affinedDisplayName[X] = packet.gjstr();
                if (affinedDisplayName[X] === '') {
                    affinedDisplayName[X] = undefined;
                }
                affinedRank[X] = packet.g1s();
                if (aa >= 2) {
                    affinedExtraInfo[X] = packet.g4();
                } else {
                    affinedExtraInfo[X] = 0;
                }
                if (aa >= 5) {
                    affinedJoinRuneDay[X] = packet.g2();
                } else {
                    affinedJoinRuneDay[X] = 0;
                }
                if (aa >= 6) {
                    affinedMuted[X] = packet.g1() === 1;
                } else {
                    affinedMuted[X] = false;
                }
            }
            Q();
        }
        if (bannedCount > 0) {
            bannedDisplayName = new Array(bannedCount);
            for (var X = 0; X < bannedCount; X++) {
                bannedDisplayName[X] = packet.gjstr();
                if (bannedDisplayName[X] === '') {
                    bannedDisplayName[X] = undefined;
                }
            }
        }
        if (aa >= 3) {
            let W = packet.g2();
            if (W > 0) {
                M = [];
                while (W-- > 0) {
                    const U = packet.g4();
                    const V = U & 1073741823;
                    const ab = U >>> 30;
                    var ac;
                    if (ab === 0) {
                        ac = packet.g4();
                    } else if (ab === 1) {
                        ac = packet.g8();
                    } else if (ab === 2) {
                        ac = packet.gjstr();
                    }
                    M[V] = ac;
                }
            }
        }
    };
    if (H !== undefined) {
        d(H);
    } else {
        throw new Error('1739 ');
    }
    const h = function (U) {
        if (M[U.getID()] === undefined) {
            return U.getDefaultValue();
        }
        return M[U.getID()];
    };
    R.getVarValue = h;
    const e = function (U) {
        return U.member2922(h(U.getBaseVar()));
    };
    R.getVarBitValue = e;
    return R;
};
