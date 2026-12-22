// 858 bootstrap.io (module 487)
import { PlayerEntity } from '../scene/entities/PlayerEntity';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
export function UserDetails(j) {
    const v = {} as {
        member7909: () => number;
        setStaffModLevel: (K?: any) => void;
        member8055: () => number;
        setPlayerModLevel: (K?: any) => void;
        member8057: () => boolean;
        member8058: () => boolean;
        setUnder13$0: (K?: any) => void;
        member8060: () => number;
        setDOB: (K?: any) => void;
        member8062: () => boolean;
        member8063: (K?: any) => void;
        member8064: () => boolean;
        setQuickChat: (K?: any) => void;
        member8066: () => boolean;
        setSiteMembers: (K?: any) => void;
        getLobbyRecoveryDay: () => number;
        setLobbyRecoveryDay: (K?: any) => void;
        getLobbyUnreadMessages: () => number;
        setLobbyUnreadMessages: (K?: any) => void;
        member8072: () => number;
        setLobbyEmailStatus: (K?: any) => void;
        isPlayerMember: () => boolean;
        setPlayerMember: (K?: any) => void;
        getActiveSubscription: () => boolean;
        setActiveSubscription: (K?: any) => void;
        getSubscriptionExpiry: () => any;
        setSubscriptionExpiry: (K?: any) => void;
        member8080: () => number;
        setLobbyCCExpiry: (K?: any) => void;
        getLobbyGraceExpiry: () => number;
        setLobbyGraceExpiry: (K?: any) => void;
        member8084: () => void;
        setLobbyJCoinsBalance: (K?: any) => void;
        member8086: () => number;
        setLobbyLoyaltyBalance: (K?: any) => void;
        getSlotID: () => number;
        setSlotID: (K?: any) => void;
        member8089: () => void;
        member8090: () => void;
        getPlayer: () => any;
        getLobbyLastLoginDay: () => number;
        setLobbyLastLoginDay: (K?: any) => void;
        member8093: (K?: any) => void;
        member8094: () => number;
        getDisplayName: () => any;
        member2984: (K?: any) => void;
        member8096: () => number;
        member8097: (K?: any) => void;
        member8098: () => number;
        member8099: (K?: any) => void;
        getGender: () => number;
        setGender: (K?: any) => void;
        member8102: () => number;
        member8103: (K?: any) => void;
        member7928: () => number;
        member8104: (K?: any) => void;
        member7729: (K?: any) => void;
        member7726: () => boolean;
        member8105: (K?: any) => void;
        member8106: () => boolean;
    };
    let C;
    let o = -1;
    v.member7909 = function () {
        return o;
    };
    v.setStaffModLevel = function (K) {
        o = K;
    };
    let g = -1;
    v.member8055 = function () {
        return g;
    };
    v.setPlayerModLevel = function (K) {
        g = K;
    };
    v.member8057 = function () {
        return g >= 5 && g <= 9;
    };
    let m = false;
    v.member8058 = function () {
        return m;
    };
    v.setUnder13$0 = function (K) {
        m = K;
    };
    let B = -1;
    v.member8060 = function () {
        return B;
    };
    v.setDOB = function (K) {
        B = K;
    };
    let k = false;
    v.member8062 = function () {
        return k;
    };
    v.member8063 = function (K) {
        k = K;
    };
    let r = false;
    v.member8064 = function () {
        return r;
    };
    v.setQuickChat = function (K) {
        r = K;
    };
    let J = false;
    v.member8066 = function () {
        return J;
    };
    v.setSiteMembers = function (K) {
        J = K;
    };
    let E = -1;
    v.getLobbyRecoveryDay = function () {
        return E;
    };
    v.setLobbyRecoveryDay = function (K) {
        E = K;
    };
    let n = -1;
    v.getLobbyUnreadMessages = function () {
        return n;
    };
    v.setLobbyUnreadMessages = function (K) {
        n = K;
    };
    let D = -1;
    v.member8072 = function () {
        return D;
    };
    v.setLobbyEmailStatus = function (K) {
        D = K;
    };
    let s = false;
    v.isPlayerMember = function () {
        return s;
    };
    v.setPlayerMember = function (K) {
        s = K;
    };
    let q = false;
    v.getActiveSubscription = function () {
        return q;
    };
    v.setActiveSubscription = function (K) {
        q = K;
    };
    let i = undefined;
    v.getSubscriptionExpiry = function () {
        if (i === undefined) {
            return 0;
        } else {
            return i.low + i.high * Math.pow(2, 32);
        }
    };
    v.setSubscriptionExpiry = function (K) {
        i = K;
    };
    let I = -1;
    v.member8080 = function () {
        return I;
    };
    v.setLobbyCCExpiry = function (K) {
        I = K;
    };
    let H = -1;
    v.getLobbyGraceExpiry = function () {
        return H;
    };
    v.setLobbyGraceExpiry = function (K) {
        H = K;
    };
    let d = -1;
    v.member8084 = function () {
        d;
    };
    v.setLobbyJCoinsBalance = function (K) {
        d = K;
    };
    let b = -1;
    v.member8086 = function () {
        return b;
    };
    v.setLobbyLoyaltyBalance = function (K) {
        b = K;
    };
    let F = -1;
    v.getSlotID = function () {
        return F;
    };
    v.setSlotID = function (K) {
        F = K;
    };
    let playerEntity;
    v.member8089 = function () {
        playerEntity = new PlayerEntity({
            node: new GraphNode(),
            parent: null,
            world: null,
            level: 0,
            client: C,
            slotID: F
        });
    };
    v.member8090 = function () {
        playerEntity = undefined;
    };
    v.getPlayer = function () {
        if (playerEntity !== undefined) {
            return playerEntity;
        }
        return C.playerList.getPlayer(F);
    };
    let h = -1;
    v.getLobbyLastLoginDay = function () {
        return h;
    };
    v.setLobbyLastLoginDay = function (K) {
        h = K;
    };
    let a = -1;
    v.member8093 = function (K) {
        a = K;
    };
    v.member8094 = function () {
        return a;
    };
    let t = '';
    v.getDisplayName = function () {
        const player = C.playerList.getPlayer(F);
        if (player !== undefined) {
            return player.member7670();
        }
        return t;
    };
    v.member2984 = function (K) {
        t = K;
        C.clientError.member2984(t);
    };
    let A = -1;
    v.member8096 = function () {
        return A;
    };
    v.member8097 = function (K) {
        A = K;
    };
    let y = 0;
    v.member8098 = function () {
        return y;
    };
    v.member8099 = function (K) {
        y = K;
    };
    let G = -1;
    v.getGender = function () {
        return G;
    };
    v.setGender = function (K) {
        G = K;
    };
    let z = -1;
    v.member8102 = function () {
        return z;
    };
    v.member8103 = function (K) {
        z = K;
    };
    let e = -1;
    v.member7928 = function () {
        return e;
    };
    v.member8104 = function (K) {
        e = K;
    };
    if (j.client !== undefined) {
        C = j.client;
    } else {
        throw new Error('1151 ');
    }
    let c = false;
    v.member7729 = function (K) {
        c = K;
    };
    v.member7726 = function () {
        return c;
    };
    let x = true;
    v.member8105 = function (K) {
        x = K;
    };
    v.member8106 = function () {
        return x;
    };
    j = undefined;
    return v;
}
