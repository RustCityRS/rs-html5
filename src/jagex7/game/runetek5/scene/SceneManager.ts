// 858 bootstrap.bmi (module 502)
import { WorldMapAreas } from './worldmap/WorldMapAreas';
import { WebGLSupportQuery } from '../../../hal/render/WebGLSupportQuery';
import { FileSystemFileAPI } from '../../../hal/file/FileSystemFileAPI';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { WebSQLFileAPI } from '../../../hal/file/WebSQLFileAPI';
import { DiskCache } from '../../../js5/caching/DiskCache';
import { World } from './World';
import { BuildMode } from './BuildMode';
import { WorldMapAreaMetadata } from './worldmap/WorldMapAreaMetadata';
import { MapConstants } from '../../../constants/MapConstants';
import { Js5Archive } from '../config/Js5Archive';
import { Packet } from '../../../bytepacking/Packet';
import { LinkedList } from '../../../datastructure/LinkedList';
const H = new Float32Array(3);
export class SceneManager {
    static getOptions() {
        return options;
    }
    static setMapDefaults(S) {
        mapDefaults = S;
    }
    static init(_js5ResourceProvider, _renderContext, _configProvider, _assetBuilder, X, _buildTimeEpoch, _options) {
        js5ResourceProvider = _js5ResourceProvider;
        rt7Core = _renderContext;
        configProvider = _configProvider;
        assetBuilder = _assetBuilder;
        M = X;
        buildTimeEpoch = _buildTimeEpoch;
        options = _options;
        WorldMapAreas.init(js5ResourceProvider);
        let sceneCacheFs;
        if (WebGLSupportQuery.isFileSystemSupported()) {
            sceneCacheFs = FileSystemFileAPI(
                js5ResourceProvider.getCacheName() + '-scenecache',
                GameShell.getSettings().getMaxDiskCacheSizeMB()
            );
        } else if (WebGLSupportQuery.isWebSQLSupported()) {
            sceneCacheFs = WebSQLFileAPI(
                js5ResourceProvider.getCacheName() + '-scenecache',
                GameShell.getSettings().getMaxDiskCacheSizeMB()
            );
        } else {
            throw new Error('1152 ');
        }
        sceneCache = DiskCache(sceneCacheFs);
    }
    static destroyWorlds() {
        for (let worldIndex = 0; worldIndex < worlds.length; worldIndex++) {
            worlds[worldIndex].destroy();
        }
        worlds = new Array(0);
        activeWorldIndex = -1;
        preservedActiveWorldIndex = undefined;
    }
    static destroyWorldMapWorlds() {
        for (let i = 0; i < worlds.length; i++) {
            if (worlds[i].isWorldMapWorld()) {
                worlds[i].destroy();
                worlds.splice(i, 1);
                if (activeWorldIndex >= i) {
                    activeWorldIndex--;
                }
                if (preservedActiveWorldIndex !== undefined && preservedActiveWorldIndex >= i) {
                    preservedActiveWorldIndex--;
                }
                i--;
            }
        }
    }
    static saveActiveWorldIndex() {
        preservedActiveWorldIndex = activeWorldIndex;
    }
    static restoreActiveWorldIndex() {
        activeWorldIndex = preservedActiveWorldIndex;
        preservedActiveWorldIndex = undefined;
    }
    static member8270(areaID, S, U, Y) {
        if (U === undefined) {
            U = true;
        }
        if (Y === undefined) {
            Y = false;
        }
        const area = WorldMapAreas.getAreaByID(areaID);
        if (area === undefined) {
            throw new Error('1153 ' + areaID + '1153 ');
        }
        if (area === null) {
            return false;
        }
        if (U) {
            resetWorlds();
        }
        let T = undefined;
        if (Y) {
            T = area.member6083();
        }
        const X = worlds.length;
        worlds[X] = World({
            sceneManager: SceneManager,
            rt7Core,
            js5ResourceProvider,
            configProvider,
            assetBuilder: assetBuilder,
            member8247: area,
            member6037: T,
            member953: S,
            rebuildType: BuildMode.NORMAL,
            mapDefaults,
            member8271: Y
        });
        setActiveWorldIndex(X);
        return true;
    }
    static member8272(T, S, V, Y) {
        if (V === undefined) {
            V = true;
        }
        if (Y === undefined) {
            Y = false;
        }
        const W = WorldMapAreas.getAreaByDebugName(T);
        if (W === null) {
            return false;
        }
        if (W === undefined) {
            throw new Error('1154 ' + T + '1154 ');
        }
        if (V) {
            resetWorlds();
        }
        let U = undefined;
        if (Y) {
            U = W.member6083();
        }
        const X = worlds.length;
        worlds[X] = World({
            sceneManager: SceneManager,
            rt7Core,
            js5ResourceProvider,
            configProvider,
            assetBuilder: assetBuilder,
            assetBuilder2: M,
            member8247: W,
            member6037: U,
            member953: S,
            rebuildType: BuildMode.NORMAL,
            mapDefaults,
            member8271: Y
        });
        setActiveWorldIndex(X);
        return true;
    }
    static createWorldFromWorldArea(centreCoord, effectState, resetAllWorlds?: any, Y?: any) {
        if (resetAllWorlds === undefined) {
            resetAllWorlds = true;
        }
        if (Y === undefined) {
            Y = false;
        }
        let area = WorldMapAreas.getAreaByCoord(centreCoord);
        if (area === null) {
            return false;
        }
        if (area === undefined) {
            area = new WorldMapAreaMetadata({
                member6071: centreCoord.x,
                member6072: centreCoord.z,
                member6073: MapConstants.TILES_PER_SQUARE * 2
            });
        }
        if (resetAllWorlds) {
            resetWorlds();
        }
        let U = undefined;
        if (Y) {
            U = area.member6083();
        }
        const worldIndex = worlds.length;
        worlds[worldIndex] = World({
            sceneManager: SceneManager,
            rt7Core,
            js5ResourceProvider,
            configProvider,
            assetBuilder: assetBuilder,
            assetBuilder2: M,
            member8247: area,
            member6037: U,
            member953: effectState,
            rebuildType: BuildMode.NORMAL,
            mapDefaults,
            member8271: Y
        });
        setActiveWorldIndex(worldIndex);
        return true;
    }
    static rebuildRegion(S, V, Z, U, W, X, Y) {
        if (Y === undefined) {
            Y = true;
        }
        const aa = new WorldMapAreaMetadata({
            member6071: S.x + (V * MapConstants.TILES_PER_ZONE) / 2,
            member6072: S.z + (Z * MapConstants.TILES_PER_ZONE) / 2,
            member6073: Math.max(V, Z) * MapConstants.TILES_PER_ZONE
        });
        if (Y) {
            resetWorlds();
        }
        const T = worlds.length;
        worlds[T] = World({
            sceneManager: SceneManager,
            rt7Core,
            js5ResourceProvider,
            configProvider,
            assetBuilder: assetBuilder,
            assetBuilder2: M,
            member8247: aa,
            member6037: U,
            member953: W,
            rebuildType: X,
            mapDefaults
        });
        setActiveWorldIndex(T);
        return true;
    }
    static getWorlds() {
        return worlds;
    }
    static getActiveWorld() {
        if (activeWorldIndex === -1) {
            return null;
        } else {
            return worlds[activeWorldIndex];
        }
    }
    static setActiveWorldIndex(_activeWorldIndex) {
        activeWorldIndex = _activeWorldIndex;
    }
    static setActiveWorldByAreaID(areaID, worldMapOnly) {
        if (worldMapOnly === undefined) {
            worldMapOnly = false;
        }
        for (let wolrdIndex = 0; wolrdIndex < worlds.length; wolrdIndex++) {
            if (worlds[wolrdIndex].getCurrentWorldMapArea().getConfigID() === areaID) {
                if (worldMapOnly === false || worlds[wolrdIndex].isWorldMapWorld()) {
                    setActiveWorldIndex(wolrdIndex);
                    return true;
                }
            }
        }
        return false;
    }
    static setActiveWorldByCoord(coord, worldMapOnly) {
        if (worldMapOnly === undefined) {
            worldMapOnly = false;
        }
        for (let worldIndex = 0; worldIndex < worlds.length; worldIndex++) {
            if (worlds[worldIndex].getCurrentWorldMapArea().containsCoord(coord)) {
                if (worldMapOnly === false || worlds[worldIndex].isWorldMapWorld()) {
                    setActiveWorldIndex(worldIndex);
                    return true;
                }
            }
        }
        return false;
    }
    static mainLogic() {
        E();
        if (activeWorldIndex === -1) {
            return;
        }
        worlds[activeWorldIndex].mainLogic();
    }
    static mainDraw(gameCycle, X, U, W, Y, S, V) {
        if (activeWorldIndex === -1) {
            return 0;
        }
        return worlds[activeWorldIndex].mainDraw(gameCycle, X, U, W, Y, S, V);
    }
    static member7278(T, W, S, V) {
        if (F === undefined || F !== S) {
            if (activeWorldIndex === -1) {
                createWorldFromWorldArea(S, V);
            } else {
                const U = WorldMapAreas.getAreaByCoord(S);
                if (U !== worlds[activeWorldIndex].getCurrentWorldMapArea()) {
                    createWorldFromWorldArea(S, V);
                }
            }
            if (activeWorldIndex === -1) {
                return 0;
            }
            F = S;
        }
        return SceneManager.load(T, W, S);
    }
    static load(T, U, S) {
        if (activeWorldIndex === -1) {
            return 0;
        }
        H[0] = S.x * MapConstants.FINE_PER_TILE;
        H[1] = 0;
        H[2] = S.z * MapConstants.FINE_PER_TILE;
        return worlds[activeWorldIndex].member7278(T, U, H);
    }
    static member4479(T, V) {
        if (!P || v[T] !== undefined || Js5Archive.requiredDiskCacheSize === 0) {
            return;
        }
        t.setPos(0);
        t.p1(k);
        t.p4(buildTimeEpoch);
        t.p4(options.textureAtlas.member3734());
        for (let S = 0; S < A.length; S++) {
            var U = js5ResourceProvider.getIndex(A[S]);
            if (U === null) {
                return;
            }
            t.p4(U.getIndexVersion());
            t.p4(U.getIndexChecksum());
        }
        sceneCache.writeFile(T, t.getData(), false, undefined, undefined);
        sceneCache.writeFile(T, V, true, g, b);
        v[T] = {
            name: T,
            member3781: new Date(),
            size: V.byteLength
        };
        m += V.byteLength;
        r.addFirst(v[T]);
        u();
    }
    static member4474(S, U, T) {
        if (!P) {
            T(S);
            return;
        }
        if (v[S] === undefined) {
            T(S);
            return;
        }
        sceneCache.readFile(
            S,
            function (W, X) {
                const V = d(W, X);
                if (V === undefined) {
                    T(W);
                } else {
                    U(W, V);
                }
            },
            T
        );
    }
    static member4475(S) {
        r.unlink[v[S]];
        v[S] = undefined;
        sceneCache.deleteFile(S, o, n);
    }
}
var js5ResourceProvider;
var rt7Core;
var configProvider;
var assetBuilder;
var M;
var buildTimeEpoch;
var options;
var mapDefaults = undefined;
var worlds = new Array(0);
var activeWorldIndex = -1;
var preservedActiveWorldIndex = undefined;
var F = undefined;
var sceneCache;
var resetWorlds = SceneManager.destroyWorlds;
var createWorldFromWorldArea = SceneManager.createWorldFromWorldArea;
var setActiveWorldIndex = SceneManager.setActiveWorldIndex;
const C = false;
const s = false;
var k = 2;
var A = [
    Js5Archive.JS5_CONFIG_LOC,
    Js5Archive.JS5_MAPS,
    Js5Archive.JS5_MODELS,
    Js5Archive.JS5_MATERIALS,
    Js5Archive.JS5_CONFIG_BILLBOARD,
    Js5Archive.JS5_CONFIG_PARTICLE
];
const K = 1 + 4 + 4 + A.length * 8;
var t = new Packet(K);
var P = false;
var v = undefined;
var r = new LinkedList();
let m = 0;
let a = 0;
const e = 1000;
var E = function () {
    if (P) {
        const S = Date.now();
        if (S - a > e) {
            u();
            a = S;
        }
        return;
    }
    if (!sceneCache.ready()) {
        return;
    }
    if (v === undefined) {
        sceneCache.listFiles(O, j);
        v = {};
    }
};
var u = function () {
    if (m > Js5Archive.requiredDiskCacheSize) {
        const S = r.getPrevious();
        r.unlink(S);
        v[S.name] = undefined;
        sceneCache.deleteFile(S.name);
        m -= S.size;
    }
};
var O = function (U) {
    v = U;
    for (var T in v) {
        var V = v[T];
        var W = false;
        if (V.member3781 !== undefined) {
            for (var S = r.getFirst(); S !== null; S = r.getNext()) {
                if (S.member3781 !== undefined && V.member3781.getTime() > S.member3781.getTime()) {
                    r.addBefore(V, S);
                    m += V.size;
                    W = true;
                    break;
                }
            }
        }
        if (!W) {
            r.addLast(V);
            m += V.size;
        }
    }
    u();
    P = true;
};
var j = function () {
    P = true;
};
var b = function (S) {};
var g = function (S) {};
var d = function (aa, X) {
    const ab = new Packet(undefined, X);
    const V = ab.g1();
    if (V !== k) {
        h(aa);
        return undefined;
    }
    const Z = ab.g4();
    if (Z !== buildTimeEpoch) {
        h(aa);
        return undefined;
    }
    const U = ab.g4();
    if (U !== options.textureAtlas.member3734()) {
        h(aa);
        return undefined;
    }
    for (let Y = 0; Y < A.length; Y++) {
        var W = js5ResourceProvider.getIndex(A[Y]);
        if (W === null) {
            h(aa);
            return undefined;
        }
        var S = ab.g4();
        var T = ab.g4s();
        if (S !== W.getIndexVersion() || T !== W.getIndexChecksum()) {
            h(aa);
            return undefined;
        }
    }
    return ab;
};
var h = SceneManager.member4475;
var o = function (S) {};
var n = function (S) {};
