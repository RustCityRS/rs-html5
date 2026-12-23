// 858 bootstrap.cu (module 581)
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { ClientPreferences } from '../../game/runetek5/clientoptions/ClientOptions';
import type { BuildMode } from '../../game/runetek5/scene/BuildMode';
import type { EnvironmentOverride } from '../../game/runetek5/scene/EnvironmentOverride';
import type { SceneInsets, SceneViewport } from '../../game/runetek5/scene/World';
import type { PathingEntity } from '../scene/entities/PathingEntity';
import type { Client } from '../../../Client';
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
    static init(gameClient: typeof Client) {
        client = gameClient;
        effects = new EffectState({
            rt7Core: client.rt7Core,
            js5ResourceProvider: client.js5ResourceProvider
        });
        effects.member1018();
        effects.enableEffect(EffectId.member500);
        effects.enableEffect(EffectId.member501);
        effects.enableEffect(EffectId.SKYBOX);
        effects.enableEffect(EffectId.member503);
        effects.enableEffect(EffectId.LEVELS);
        preferences = client.getOptions();
        preferences.applyPreferences(client.rt7Core, effects);
    }

    static changeMainState(Z: number, Y: number) {
        worldOrigin = {
            x: 0,
            z: 0
        };
        if (Y === ClientState.GAME && Z !== ClientState.member7085) {
            i = new Camera({
                followMode: true
            });
            D = new Camera();
        }
        if (Z === ClientState.GAME) {
            client.sceneManager.destroyWorlds();
            buildPercentage = 0;
        }
    }

    static member8962() {
        const Y = new CoordGrid(0, worldOrigin.x + mapSize / 2, worldOrigin.z + mapSize / 2);
        client.sceneManager.createWorldFromWorldArea(Y, effects);
        buildPercentage = 0;
    }

    static member5985() {
        return effects;
    }

    static member8948() {
        return h;
    }

    static member8949() {
        h = !h;
        if (h) {
            const Y = vec3.create();
            MainLogicManager.getActiveCamera().getCameraPosition(Y);
            H.setPosition(Y);
            H.setNear(MainLogicManager.getActiveCamera().getNear());
            H.setDistanceForLOD(MainLogicManager.getActiveCamera().getDistanceForLOD() * 4);
        }
    }

    static member8950() {
        return H;
    }

    static member8951() {
        return S;
    }

    static getScriptedCamera() {
        return D;
    }

    static getFollowCamera() {
        return i;
    }

    static getActiveCamera() {
        if (S) {
            return D;
        }
        return i;
    }

    static member8955(Y: boolean) {
        if (Y === S) {
            return;
        }
        if (!Y) {
            MainLogicManager.member7727(false);
        }
        S = Y;
        if (S) {
            i.resetCycle();
        } else {
            D.resetCycle();
        }
    }

    static member3930(Y: boolean) {
        A = Y;
    }

    static member8956() {
        return C;
    }

    static member7727(Y: boolean) {
        const player = client.getUserDetails().getPlayer();
        if (player !== undefined) {
            i.followEntity(player, false);
            i.clearEffects();
        } else {
            i = new Camera({
                followMode: true
            });
        }
        S = Y;
        if (S) {
            D.setClientControlled(true);
        }
    }

    static member8957() {
        if (S) {
            return;
        }
        if (!i.ready() || !D.ready()) {
            return;
        }
        i.getCameraPosition(K);
        i.getLookatPosition(u);
        D.startTransition(K, u, client.gameStateManager.getGameCycle());
        S = true;
        D.setClientControlled(true);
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

    static member8958(Y: number) {
        x = Y;
    }

    static member8670(Y: CoordGrid) {
        preloadCoord = Y;
    }

    static member8959() {
        return preloadCoord !== undefined;
    }

    static member8671() {
        return Math.floor(buildPercentage);
    }

    static setWorldBuild(Y: BuildMode, Z: { x: number; z: number }) {
        buildMode = Y;
        worldOrigin = Z;
        a = true;
        client.objStackManager.setMode(buildMode);
        client.changeLocationRequestManager.setMode(buildMode);
        client.objStackManager.member8380();
        client.changeLocationRequestManager.member8380();
    }

    static member8963(Y: CoordFine) {
        const player = client.getUserDetails().getPlayer();
        if (player !== undefined) {
            Y.level = player.getLevel();
        } else {
            Y.level = 0;
        }
        if (!MainLogicManager.getActiveCamera().ready()) {
            return null;
        }
        MainLogicManager.getActiveCamera().getLookatAnchor(Y.position);
        return Y;
    }

    static getOrbitYaw(Y?: Float32Array | Float64Array | number[]) {
        return MainLogicManager.getActiveCamera().getOrbitYaw(Y);
    }

    static member8964() {
        const Y = MainLogicManager.getOrbitYaw();
        if (Y === null) {
            return null;
        }
        quat4.fromAngleAxis(g, Y, E);
        quat4.multiplyVec3(E, P, K);
        MainLogicManager.getActiveCamera().getRotationQuat(E);
        quat4.multiplyVec3(E, K);
        quat4.fromAngleAxis(g, -Y, E);
        quat4.multiplyVec3(E, K);
        if (K[2] >= 0) {
            K[2] = -K[2];
            K[1] = -K[1];
        }
        return AngleUtils.member4432(K[1], K[2]);
    }

    static mainLogic(ac: number) {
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
                i.followEntity(player);
            }
        }
        let heightMap = undefined;
        let ae = undefined;
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld !== null) {
            heightMap = activeWorld.getHeightMap();
            ae = activeWorld.getLinkMap();
        }
        const ad = MainLogicManager.getActiveCamera();
        const aa = client.interfaceManager.member7537();
        let ag: number, ab: number;
        if (aa !== undefined) {
            ag = aa.getCurrentWidth();
            ab = aa.getCurrentHeight();
        } else {
            ag = client.rt7Core.getCanvasWidth();
            ab = client.rt7Core.getCanvasHeight();
        }
        ad.update(ac, heightMap, ae, ab, ag);
        if (ad.consumeSplineFinished()) {
            client.transmissionManager.setCamFinishedTransmitted();
        }
    }

    static mainDraw(gameCycle: number, ah: number, ao: SceneViewport, ak: SceneInsets) {
        let aa: number;
        let Z: number;
        let tileLink: number;
        let am: number;

        preloadCoord = undefined;
        client.playerList.mainDraw();
        client.npcList.mainDraw();
        client.objStackManager.mainDraw();
        client.projectileList.mainDraw();
        client.spotAnimationList.mainDraw();
        t();
        client.hintArrowList.mainDraw();
        client.hintTrailList.mainDraw();
        const activeCamera = MainLogicManager.getActiveCamera();
        if (!activeCamera.ready()) {
            return;
        }
        activeCamera.getLookatAnchor(coordFine.position);
        const drawCamera = h ? H : activeCamera;
        let ai: number = MapConstants.LEVELS;
        const player = client.getUserDetails().getPlayer();
        const al = preferences.getEffectiveRemoveRoofs();
        if (player !== undefined) {
            const ac = player.member4081();
            const level = player.getLevel();
            coordFine.level = level;
            if (ac < MapConstants.LEVELS - 1) {
                const activeWorld = client.sceneManager.getActiveWorld();
                if (al === RemoveRoofsOption.member3765 || A) {
                    ai = ac;
                } else if (al === RemoveRoofsOption.member3763 && activeWorld !== null) {
                    const ab = activeWorld.getLinkMap();
                    if (!h) {
                        activeCamera.getCameraPosition(K);
                        activeCamera.getLookatPosition(u);
                        aa = K[0] >> MapConstants.TILE_BITS;
                        Z = K[2] >> MapConstants.TILE_BITS;
                        const ar = u[0] >> MapConstants.TILE_BITS;
                        const ap = u[2] >> MapConstants.TILE_BITS;
                        tileLink = ab.getTileLink(level, ar, ap);
                        if ((tileLink & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                            ai = ac;
                        } else {
                            tileLink = ab.getTileLink(level, aa, Z);
                            if ((tileLink & LinkMapConstants.FORCE_HIGH_DETAIL) !== 0) {
                                if (activeWorld.getHeightMap().member4086(3, K[0], K[2], false) > K[1]) {
                                    ai = ac;
                                }
                            } else if ((tileLink & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                                activeCamera.getViewDirection(e);
                                am = Math.acos(vec3.dot(e, U));
                                if (am > B) {
                                    ai = ac;
                                }
                            }
                        }
                        if (
                            ai > ac &&
                            (activeCamera.getCameraState() === CameraState.SCRIPTED || activeCamera.getCameraState() === CameraState.FOLLOW)
                        ) {
                            activeCamera.getViewDirection(e);
                            am = Math.acos(vec3.dot(e, U));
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
                        drawCamera.getCameraPosition(K);
                        aa = Math.floor(K[0] / MapConstants.FINE_PER_TILE);
                        Z = Math.floor(K[2] / MapConstants.FINE_PER_TILE);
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

    static load(Y: number, Z: number) {
        const player = client.getUserDetails().getPlayer();
        if (player !== undefined) {
            player.member7719(coordGrid, false);
            buildPercentage = client.sceneManager.load(Y, Z, coordGrid);
        }
    }

    static member7278(Y: number, Z: number) {
        if (preloadCoord !== undefined) {
            buildPercentage = client.sceneManager.member7278(Y, Z, preloadCoord, effects);
            if (buildPercentage >= 100) {
                preloadCoord = undefined;
            }
        }
    }

    static member8967(ab: number, aa: number) {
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

    static member8968(ab: EnvironmentOverride | undefined, aa: number) {
        const Z = MainLogicManager.getActiveCamera();
        if (!Z.ready()) {
            return false;
        }
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld === null) {
            return false;
        }
        activeWorld.setEnvironmentOverride(coordFine, ab, aa, Z.getNear(), Z.getDistanceForLOD());
        return true;
    }
}
const F = 128;
let client: typeof Client;
let preferences: ClientPreferences;
const E = quat4.create();
const K = new Float32Array(3);
const u = new Float32Array(3);
const e = new Float32Array(3);
const coordGrid = new CoordGrid();
const P = new Float32Array([0, 0, -1]);
const g = new Float32Array([0, 1, 0]);
const U = new Float32Array([0, -1, 0]);
const T = new Float32Array(3);
const I = 2 * F + 1;
const G = new Int32Array(I * I);
const y = new Int32Array(I * I);
const s = new Int32Array(1000);
let m = 0;
let effects: EffectState;
let h = false;
const H = new ViewCamera();
let S = false;
let D = new Camera();
let i = new Camera({
    followMode: true
});
let A = false;
const B = Math.PI / 8;
const C = SplineManager;
let buildMode: BuildMode | null = null;
let worldOrigin = {
    x: 0,
    z: 0
};
const mapSize = 168;
let a = false;
let x = DrawOrder.member7816;
const coordFine = new CoordFine();
let preloadCoord: CoordGrid | undefined;
let buildPercentage = 0;

function t() {
    let Z: PlayerEntity | NPCEntity | undefined;

    let worldPosition = undefined;
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        Z = userDetails.getPlayer();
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
        for (Z = client.playerList.getFirst(); Z !== undefined; Z = client.playerList.getNext()) {
            j(Z, ac, worldPosition);
        }
        for (Z = client.npcList.getFirst(); Z !== undefined; Z = client.npcList.getNext()) {
            j(Z, ac, worldPosition);
        }
        for (Z = client.playerList.getFirst(); Z !== undefined; Z = client.playerList.getNext()) {
            Q(Z, ac, worldPosition);
        }
        for (Z = client.npcList.getFirst(); Z !== undefined; Z = client.npcList.getNext()) {
            Q(Z, ac, worldPosition);
        }
    }
}
function M(Y: number, Z: Float32Array) {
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
}
function j(ag: PathingEntity, Z: number, ab: Float32Array) {
    if (ag.getLevel() !== Z) {
        return;
    }
    if (ag.getDrawPriority() === ag.member7667) {
        return;
    }
    const an = ag.getSize();
    const worldPosition = ag.getWorldPosition();
    if (M(an, worldPosition)) {
        return;
    }
    if (ag.getSkipPriorityCheck()) {
        return;
    }
    vec3.subtract(worldPosition, ab, T);
    T[0] -= MapConstants.FINE_HALF_TILE;
    T[2] -= MapConstants.FINE_HALF_TILE;
    if (an === 1) {
        const Y = (T[0] >> MapConstants.TILE_BITS) + F;
        const am = (T[2] >> MapConstants.TILE_BITS) + F;
        if (Y < 0 || Y > I || am < 0 || am > I) {
            ag.setDrawPriority(ag.member7667);
            return;
        }
        const ac = Y + am * I;
        if (ag.getDrawPriority() > G[ac]) {
            G[ac] = ag.getDrawPriority();
            y[ac] = 1;
            s[m++] = ac;
        } else if (ag.getDrawPriority() === G[ac]) {
            y[ac]++;
        }
    } else {
        const ai = (an - 1) * MapConstants.FINE_HALF_TILE + 60;
        const al = ((T[0] - ai) >> MapConstants.TILE_BITS) + F;
        const ak = ((T[2] - ai) >> MapConstants.TILE_BITS) + F;
        const ah = ((T[0] + ai) >> MapConstants.TILE_BITS) + F;
        const ae = ((T[2] + ai) >> MapConstants.TILE_BITS) + F;
        if (al < 0 || ah > I || ak < 0 || ae > I) {
            ag.setDrawPriority(ag.member7667);
            return;
        }
        for (let aj = al; aj <= ah; aj++) {
            for (let aa = ak; aa <= ae; aa++) {
                const ad = aj + aa * I;
                if (ag.getDrawPriority() > G[ad]) {
                    G[ad] = ag.getDrawPriority();
                    y[ad] = 1;
                    s[m++] = ad;
                } else if (ag.getDrawPriority() === G[ad]) {
                    y[ad]++;
                }
            }
        }
    }
}
function Q(ag: PathingEntity, Z: number, ab: Float32Array) {
    if (ag.getLevel() !== Z) {
        return;
    }
    if (ag.getDrawPriority() === ag.member7667) {
        ag.setHiddenByPriority(false);
        return;
    }
    const an = ag.getSize();
    const worldPosition = ag.getWorldPosition();
    if (M(an, worldPosition)) {
        return;
    }
    if (ag.getSkipPriorityCheck()) {
        return;
    }
    vec3.subtract(worldPosition, ab, T);
    T[0] -= MapConstants.FINE_HALF_TILE;
    T[2] -= MapConstants.FINE_HALF_TILE;
    if (an === 1) {
        const Y = (T[0] >> MapConstants.TILE_BITS) + F;
        const am = (T[2] >> MapConstants.TILE_BITS) + F;
        const ac = Y + am * I;
        if (ag.getDrawPriority() != G[ac]) {
            ag.setHiddenByPriority(true);
            return;
        }
        if (y[ac] > 1) {
            y[ac]--;
            ag.setHiddenByPriority(true);
            return;
        }
    } else {
        const ai = (an - 1) * MapConstants.FINE_HALF_TILE + (MapConstants.FINE_HALF_TILE - 4);
        const al = ((T[0] - ai) >> MapConstants.TILE_BITS) + F;
        const ak = ((T[2] - ai) >> MapConstants.TILE_BITS) + F;
        const ah = ((T[0] + ai) >> MapConstants.TILE_BITS) + F;
        const ae = ((T[2] + ai) >> MapConstants.TILE_BITS) + F;
        if (!v(ag.getDrawPriority(), al, ak, ah, ae)) {
            for (let aj = al; aj <= ah; aj++) {
                for (let aa = ak; aa <= ae; aa++) {
                    const ad = aj + aa * I;
                    if (ag.getDrawPriority() === G[ad]) {
                        y[ad]--;
                    }
                }
            }
            ag.setHiddenByPriority(true);
            return;
        }
    }
    ag.setHiddenByPriority(false);
}
function v(aa: number, Z: number, af: number, ae: number, ac: number) {
    for (let Y = Z; Y <= ae; Y++) {
        for (let ad = af; ad <= ac; ad++) {
            const ab = Y + ad * I;
            if (aa === G[ab] && y[ab] <= 1) {
                return true;
            }
        }
    }
    return false;
}
