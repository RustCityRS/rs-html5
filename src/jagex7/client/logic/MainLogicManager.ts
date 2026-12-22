// 858 bootstrap.cu (module 581)
import { quat4 } from '../../glMatrix/quat4';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { vec3 } from '../../glMatrix/vec3';
import { ViewCamera } from '../../graphics/view/ViewCamera';
import { Camera } from '../../game/runetek5/camera/Camera';
import { SplineManager } from '../../game/runetek5/camera/spline/SplineManager';
import { DrawOrder } from '../../graphics/runetek7/renderer/DrawOrder';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { EffectState } from '../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../graphics/runetek7/effects/EffectId';
import { ClientState } from '../ClientState';
import { AngleUtils } from '../../math/AngleUtils';
import { MapConstants } from '../../constants/MapConstants';
import { RemoveRoofsOption } from '../../game/runetek5/clientoptions/options/RemoveRoofsOption';
import { LinkMapConstants } from '../../game/runetek5/scene/LinkMapConstants';
import { CameraState } from '../../game/runetek5/camera/CameraState';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
export class MainLogicManager {
    declare static init: typeof W;
    declare static changeMainState: typeof o;
    declare static member8962: typeof N;
    static member5985() {
        return V;
    }
    static member8948() {
        return h;
    }
    static member8949() {
        h = !h;
        if (h) {
            const Y = vec3.create();
            c().member3621(Y);
            H.setPosition(Y);
            H.member3627(c().getNear());
            H.member3629(c().getDistanceForLOD() * 4);
        }
    }
    static member8950() {
        return H;
    }
    static member8951() {
        return S;
    }
    static member8952() {
        return D;
    }
    static member8953() {
        return i;
    }
    static member8954() {
        if (S) {
            return D;
        }
        return i;
    }
    static member8955(Y) {
        if (Y === S) {
            return;
        }
        if (!Y) {
            b(false);
        }
        S = Y;
        if (S) {
            i.member8903();
        } else {
            D.member8903();
        }
    }
    static member3930(Y) {
        A = Y;
    }
    static member8956() {
        return C;
    }
    static member7727(Y) {
        const player = client.getUserDetails().getPlayer();
        if (player !== undefined) {
            i.member8935(player, false);
            i.member8888();
        } else {
            i = Camera({
                member8941: true
            });
        }
        S = Y;
        if (S) {
            D.member8877(true);
        }
    }
    static member8957() {
        if (S) {
            return;
        }
        if (!i.ready() || !D.ready()) {
            return;
        }
        i.member3621(K);
        i.member8907(u);
        D.member8939(K, u, client.gameStateManager.getGameCycle());
        S = true;
        D.member8877(true);
    }
    static member4472() {
        return buildMode;
    }
    static getWorldOrigin() {
        return worldOrigin;
    }
    static getMapSize() {
        return mapSize;
    }
    static member7927() {
        return x;
    }
    static member8958(Y) {
        x = Y;
    }
    static member8670(Y) {
        k = Y;
    }
    static member8959() {
        return k !== undefined;
    }
    static member8671() {
        return Math.floor(buildPercentage);
    }
    static setWorldBuild(Y, Z) {
        buildMode = Y;
        worldOrigin = Z;
        a = true;
        client.objStackManager.member8374(buildMode);
        client.changeLocationRequestManager.member8374(buildMode);
        client.objStackManager.member8380();
        client.changeLocationRequestManager.member8380();
    }
    static member8963(Y) {
        const player = client.getUserDetails().getPlayer();
        if (player !== undefined) {
            Y.level = player.getLevel();
        } else {
            Y.level = 0;
        }
        if (!c().ready()) {
            return null;
        }
        c().member8908(Y.position);
        return Y;
    }
    static member8822(Y?: any) {
        return c().member8822(Y);
    }
    static member8964() {
        const Y = r();
        if (Y === null) {
            return null;
        }
        quat4.fromAngleAxis(g, Y, E);
        quat4.multiplyVec3(E, P, K);
        c().member8809(E);
        quat4.multiplyVec3(E, K);
        quat4.fromAngleAxis(g, -Y, E);
        quat4.multiplyVec3(E, K);
        if (K[2] >= 0) {
            K[2] = -K[2];
            K[1] = -K[1];
        }
        return AngleUtils.member4432(K[1], K[2]);
    }
    static mainLogic(ac) {
        client.sceneManager.mainLogic();
        client.playerList.mainLogic();
        client.npcList.mainLogic();
        client.projectileList.mainLogic();
        client.objStackManager.mainLogic();
        client.changeLocationRequestManager.mainLogic();
        client.hintArrowList.mainLogic();
        if (client.getUserDetails() !== undefined) {
            const player = client.getUserDetails().getPlayer();
            if (!i.ready() && player !== undefined) {
                i.member8935(player);
            }
        }
        let heightMap = undefined;
        let ae = undefined;
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld !== null) {
            heightMap = activeWorld.getHeightMap();
            ae = activeWorld.member4082();
        }
        const ad = c();
        const aa = client.interfaceManager.member7537();
        let ag, ab;
        if (aa !== undefined) {
            ag = aa.getCurrentWidth();
            ab = aa.getCurrentHeight();
        } else {
            ag = client.rt7Core.getCanvasWidth();
            ab = client.rt7Core.getCanvasHeight();
        }
        ad.update(ac, heightMap, ae, ab, ag);
        if (ad.member8885()) {
            client.transmissionManager.member8965();
        }
    }
    static mainDraw(gameCycle, ah, ao, ak) {
        k = undefined;
        client.playerList.mainDraw();
        client.npcList.mainDraw();
        client.objStackManager.mainDraw();
        client.projectileList.mainDraw();
        client.spotAnimationList.mainDraw();
        t();
        client.hintArrowList.mainDraw();
        client.hintTrailList.mainDraw();
        const activeCamera = c();
        if (!activeCamera.ready()) {
            return;
        }
        activeCamera.member8908(coordFine.position);
        const drawCamera = h ? H : activeCamera;
        let ai = MapConstants.LEVELS;
        const player = client.getUserDetails().getPlayer();
        const al = L.getEffectiveRemoveRoofs();
        if (player !== undefined) {
            const ac = player.member4081();
            const level = player.getLevel();
            coordFine.level = level;
            if (ac < MapConstants.LEVELS - 1) {
                const activeWorld = client.sceneManager.getActiveWorld();
                if (al === RemoveRoofsOption.member3765 || A) {
                    ai = ac;
                } else if (al === RemoveRoofsOption.member3763 && activeWorld !== null) {
                    const ab = activeWorld.member4082();
                    if (!h) {
                        activeCamera.member3621(K);
                        activeCamera.member8907(u);
                        var aa = K[0] >> MapConstants.TILE_BITS;
                        var Z = K[2] >> MapConstants.TILE_BITS;
                        const ar = u[0] >> MapConstants.TILE_BITS;
                        const ap = u[2] >> MapConstants.TILE_BITS;
                        var tileLink = ab.getTileLink(level, ar, ap);
                        if ((tileLink & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                            ai = ac;
                        } else {
                            tileLink = ab.getTileLink(level, aa, Z);
                            if ((tileLink & LinkMapConstants.FORCE_HIGH_DETAIL) !== 0) {
                                if (activeWorld.getHeightMap().member4086(3, K[0], K[2], false) > K[1]) {
                                    ai = ac;
                                }
                            } else if ((tileLink & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                                activeCamera.member3620(e);
                                var am = Math.acos(vec3.dot(e, U));
                                if (am > B) {
                                    ai = ac;
                                }
                            }
                        }
                        if (
                            ai > ac &&
                            (activeCamera.member8874() === CameraState.member8868 || activeCamera.member8874() === CameraState.member8863)
                        ) {
                            activeCamera.member3620(e);
                            var am = Math.acos(vec3.dot(e, U));
                            if (am > B) {
                                const an = {
                                    member4197: ac
                                };
                                if (activeWorld.getSceneRootNode().intersectLine(K, u, -1, -1, an)) {
                                    ai = ac;
                                }
                            }
                        }
                    } else {
                        drawCamera.member3621(K);
                        var aa = Math.floor(K[0] / MapConstants.FINE_PER_TILE);
                        var Z = Math.floor(K[2] / MapConstants.FINE_PER_TILE);
                        tileLink = ab.getTileLink(level, aa, Z);
                        if ((tileLink & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                            ai = ac;
                        }
                    }
                }
            }
        }
        buildPercentage = client.sceneManager.mainDraw(gameCycle, ah, drawCamera, coordFine, ai, ao, ak);
        if (a && buildPercentage === 100) {
            const connection = client.connectionManager.getWorldConnection();
            if (connection.isConnected()) {
                const ae = connection.createGameMessage(ClientProt.MAP_BUILD_COMPLETE);
                connection.sendClientMessage(ae);
            }
            a = false;
        }
    }
    static load(Y, Z) {
        const player = client.getUserDetails().getPlayer();
        if (player !== undefined) {
            player.member7719(coordGrid, false);
            buildPercentage = client.sceneManager.load(Y, Z, coordGrid, V);
        }
    }
    static member7278(Y, Z) {
        if (k !== undefined) {
            buildPercentage = client.sceneManager.member7278(Y, Z, k, V);
            if (buildPercentage >= 100) {
                k = undefined;
            }
        }
    }
    static member8967(ab, aa) {
        const userDetails = client.getUserDetails();
        let ad = 0;
        if (userDetails !== undefined) {
            const player = userDetails.getPlayer();
            if (player !== undefined) {
                ad = player.member4081();
            }
        }
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld !== null) {
            return activeWorld.getHeightMap().member4086(ad, ab, aa, true);
        } else {
            return 0;
        }
    }
    static member8968(ab, aa) {
        const Z = c();
        if (!Z.ready()) {
            return false;
        }
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld === null) {
            return false;
        }
        activeWorld.member8255(coordFine, ab, aa, Z.getNear(), Z.getDistanceForLOD());
        return true;
    }
}
const F = 128;
var client;
var L;
var E = quat4.create();
var K = new Float32Array(3);
var u = new Float32Array(3);
var e = new Float32Array(3);
var coordGrid = new CoordGrid();
var P = new Float32Array([0, 0, -1]);
var g = new Float32Array([0, 1, 0]);
var U = new Float32Array([0, -1, 0]);
const T = new Float32Array(3);
const I = 2 * F + 1;
const G = new Int32Array(I * I);
const y = new Int32Array(I * I);
const s = new Int32Array(1000);
let m = 0;
var V;
var h = false;
var H = ViewCamera();
var S = false;
var D = Camera();
var i = Camera({
    member8941: true
});
var c = MainLogicManager.member8954;
var A = false;
var B = Math.PI / 8;
var C = SplineManager;
var b = MainLogicManager.member7727;
var buildMode = null;
var worldOrigin = {
    x: 0,
    z: 0
};
var mapSize = 168;
var a = false;
var x = DrawOrder.member7816;
var coordFine = new CoordFine();
var k = undefined;
var buildPercentage = 0;
const W = function (Y) {
    client = Y;
    V = EffectState({
        rt7Core: client.rt7Core,
        js5ResourceProvider: client.js5ResourceProvider
    });
    V.member1018();
    V.enableEffect(EffectId.member500);
    V.enableEffect(EffectId.member501);
    V.enableEffect(EffectId.SKYBOX);
    V.enableEffect(EffectId.member503);
    V.enableEffect(EffectId.LEVELS);
    L = client.getOptions();
    L.applyPreferences(client.rt7Core, V);
};
MainLogicManager.init = W;
const o = function (Z, Y) {
    worldOrigin = {
        x: 0,
        z: 0
    };
    if (Y === ClientState.GAME && Z !== ClientState.member7085) {
        i = Camera({
            member8941: true
        });
        D = Camera();
    }
    if (Z === ClientState.GAME) {
        client.sceneManager.destroyWorlds();
        buildPercentage = 0;
    }
};
MainLogicManager.changeMainState = o;
const N = function () {
    const Y = new CoordGrid(0, worldOrigin.x + mapSize / 2, worldOrigin.z + mapSize / 2);
    client.sceneManager.createWorldFromWorldArea(Y, V);
    buildPercentage = 0;
};
MainLogicManager.member8962 = N;
var r = MainLogicManager.member8822;
var t = function () {
    let worldPosition = undefined;
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        var Z = userDetails.getPlayer();
        if (Z !== undefined) {
            worldPosition = Z.getWorldPosition();
        }
    }
    if (worldPosition === undefined) {
        return;
    }
    for (let ac = 0; ac <= 3; ac++) {
        for (let Y = 0; Y < m; Y++) {
            G[s[Y]] = 0;
        }
        m = 0;
        for (var Z = client.playerList.getFirst(); Z !== undefined; Z = client.playerList.getNext()) {
            j(Z, ac, worldPosition);
        }
        for (var Z = client.npcList.getFirst(); Z !== undefined; Z = client.npcList.getNext()) {
            j(Z, ac, worldPosition);
        }
        for (var Z = client.playerList.getFirst(); Z !== undefined; Z = client.playerList.getNext()) {
            Q(Z, ac, worldPosition);
        }
        for (var Z = client.npcList.getFirst(); Z !== undefined; Z = client.npcList.getNext()) {
            Q(Z, ac, worldPosition);
        }
    }
};
const M = function (Y, Z) {
    if ((Y & 1) === 0) {
        if ((Z[0] & MapConstants.FINE_TILE_MASK) !== 0 || (Z[2] & MapConstants.FINE_TILE_MASK) !== 0) {
            return true;
        }
    } else if (
        (Z[0] & MapConstants.FINE_TILE_MASK) !== MapConstants.FINE_HALF_TILE ||
        (Z[2] & MapConstants.FINE_TILE_MASK) !== MapConstants.FINE_HALF_TILE
    ) {
        return true;
    }
    return false;
};
var j = function (ag, Z, ab) {
    if (ag.getLevel() !== Z) {
        return;
    }
    if (ag.member7695() === ag.member7667) {
        return;
    }
    const an = ag.member7678();
    const worldPosition = ag.getWorldPosition();
    if (M(an, worldPosition)) {
        return;
    }
    if (ag.member7684()) {
        return;
    }
    vec3.subtract(worldPosition, ab, T);
    T[0] -= MapConstants.FINE_HALF_TILE;
    T[2] -= MapConstants.FINE_HALF_TILE;
    if (an === 1) {
        const Y = (T[0] >> MapConstants.TILE_BITS) + F;
        const am = (T[2] >> MapConstants.TILE_BITS) + F;
        if (Y < 0 || Y > I || am < 0 || am > I) {
            ag.member7696(ag.member7667);
            return;
        }
        const ac = Y + am * I;
        if (ag.member7695() > G[ac]) {
            G[ac] = ag.member7695();
            y[ac] = 1;
            s[m++] = ac;
        } else if (ag.member7695() === G[ac]) {
            y[ac]++;
        }
    } else {
        const ai = (an - 1) * MapConstants.FINE_HALF_TILE + 60;
        const al = ((T[0] - ai) >> MapConstants.TILE_BITS) + F;
        const ak = ((T[2] - ai) >> MapConstants.TILE_BITS) + F;
        const ah = ((T[0] + ai) >> MapConstants.TILE_BITS) + F;
        const ae = ((T[2] + ai) >> MapConstants.TILE_BITS) + F;
        if (al < 0 || ah > I || ak < 0 || ae > I) {
            ag.member7696(ag.member7667);
            return;
        }
        for (let aj = al; aj <= ah; aj++) {
            for (let aa = ak; aa <= ae; aa++) {
                const ad = aj + aa * I;
                if (ag.member7695() > G[ad]) {
                    G[ad] = ag.member7695();
                    y[ad] = 1;
                    s[m++] = ad;
                } else if (ag.member7695() === G[ad]) {
                    y[ad]++;
                }
            }
        }
    }
};
var Q = function (ag, Z, ab) {
    if (ag.getLevel() !== Z) {
        return;
    }
    if (ag.member7695() === ag.member7667) {
        ag.member7699(false);
        return;
    }
    const an = ag.member7678();
    const worldPosition = ag.getWorldPosition();
    if (M(an, worldPosition)) {
        return;
    }
    if (ag.member7684()) {
        return;
    }
    vec3.subtract(worldPosition, ab, T);
    T[0] -= MapConstants.FINE_HALF_TILE;
    T[2] -= MapConstants.FINE_HALF_TILE;
    if (an === 1) {
        const Y = (T[0] >> MapConstants.TILE_BITS) + F;
        const am = (T[2] >> MapConstants.TILE_BITS) + F;
        const ac = Y + am * I;
        if (ag.member7695() != G[ac]) {
            ag.member7699(true);
            return;
        }
        if (y[ac] > 1) {
            y[ac]--;
            ag.member7699(true);
            return;
        }
    } else {
        const ai = (an - 1) * MapConstants.FINE_HALF_TILE + (MapConstants.FINE_HALF_TILE - 4);
        const al = ((T[0] - ai) >> MapConstants.TILE_BITS) + F;
        const ak = ((T[2] - ai) >> MapConstants.TILE_BITS) + F;
        const ah = ((T[0] + ai) >> MapConstants.TILE_BITS) + F;
        const ae = ((T[2] + ai) >> MapConstants.TILE_BITS) + F;
        if (!v(ag.member7695(), al, ak, ah, ae)) {
            for (let aj = al; aj <= ah; aj++) {
                for (let aa = ak; aa <= ae; aa++) {
                    const ad = aj + aa * I;
                    if (ag.member7695() === G[ad]) {
                        y[ad]--;
                    }
                }
            }
            ag.member7699(true);
            return;
        }
    }
    ag.member7699(false);
};
var v = function (aa, Z, af, ae, ac) {
    for (let Y = Z; Y <= ae; Y++) {
        for (let ad = af; ad <= ac; ad++) {
            const ab = Y + ad * I;
            if (aa === G[ab] && y[ab] <= 1) {
                return true;
            }
        }
    }
    return false;
};
