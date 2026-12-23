// 858 bootstrap.bmi (module 502)
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { AssetBuilder2 } from '../assetbuilder/AssetBuilder2';
import type { MapDefaults } from '../config/defaults/MapDefaults';
import type { EffectState } from '../../../graphics/runetek7/effects/EffectState';
import type { CoordGrid } from '../../shared/movement/CoordGrid';
import type { ClientPreferences } from '../clientoptions/ClientOptions';
import type { CoordFine } from '../../shared/movement/CoordFine';
import { WorldMapAreas } from './worldmap/WorldMapAreas';
import { WebGLSupportQuery } from '../../../hal/render/WebGLSupportQuery';
import { FileSystemFileAPI } from '../../../hal/file/FileSystemFileAPI';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { WebSQLFileAPI } from '../../../hal/file/WebSQLFileAPI';
import { DiskCache } from '../../../js5/caching/DiskCache';
import { World, type SceneCamera, type SceneViewport, type SceneInsets } from './World';
import { BuildMode } from './BuildMode';
import { WorldMapAreaMetadata } from './worldmap/WorldMapAreaMetadata';
import { MapConstants } from '../../../constants/MapConstants';
import { Js5Archive } from '../config/Js5Archive';
import { Packet } from '../../../bytepacking/Packet';
import { LinkedList } from '../../../datastructure/LinkedList';

type SceneCache = Record<string, SceneCacheEntry | undefined>;

const H = new Float32Array(3);

export class SceneManager {
    static getOptions() {
        return options;
    }

    static setMapDefaults(S: MapDefaults) {
        mapDefaults = S;
    }

    static init(
        _js5ResourceProvider: typeof Js5ResourceProvider,
        _renderContext: typeof RT7Core,
        _configProvider: typeof ConfigProvider,
        _assetBuilder: typeof AssetBuilder,
        X: AssetBuilder2,
        _buildTimeEpoch: number,
        _options: ClientPreferences
    ) {
        js5ResourceProvider = _js5ResourceProvider;
        rt7Core = _renderContext;
        configProvider = _configProvider;
        assetBuilder = _assetBuilder;
        M = X;
        buildTimeEpoch = _buildTimeEpoch;
        options = _options;
        WorldMapAreas.init(js5ResourceProvider);
        let sceneCacheFs: FileSystemFileAPI | WebSQLFileAPI;
        if (WebGLSupportQuery.isFileSystemSupported()) {
            sceneCacheFs = new FileSystemFileAPI(
                js5ResourceProvider.getCacheName() + '-scenecache',
                GameShell.getSettings().getMaxDiskCacheSizeMB()
            );
        } else if (WebGLSupportQuery.isWebSQLSupported()) {
            sceneCacheFs = new WebSQLFileAPI(
                js5ResourceProvider.getCacheName() + '-scenecache',
                GameShell.getSettings().getMaxDiskCacheSizeMB()
            );
        } else {
            throw new Error('1152 ');
        }
        sceneCache = new DiskCache(sceneCacheFs);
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

    static member8270(areaID: number, S: EffectState, U: boolean, Y: boolean) {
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
        worlds[X] = new World({
            sceneManager: SceneManager,
            rt7Core,
            js5ResourceProvider,
            configProvider,
            assetBuilder: assetBuilder,
            worldMapArea: area,
            zoneMappings: T,
            effectState: S,
            rebuildType: BuildMode.NORMAL,
            mapDefaults,
            member8271: Y
        });
        setActiveWorldIndex(X);
        return true;
    }

    static member8272(T: string, S: EffectState, V: boolean, Y: boolean) {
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
        worlds[X] = new World({
            sceneManager: SceneManager,
            rt7Core,
            js5ResourceProvider,
            configProvider,
            assetBuilder: assetBuilder,
            assetBuilder2: M,
            worldMapArea: W,
            zoneMappings: U,
            effectState: S,
            rebuildType: BuildMode.NORMAL,
            mapDefaults,
            member8271: Y
        });
        setActiveWorldIndex(X);
        return true;
    }

    static createWorldFromWorldArea(centreCoord: CoordGrid, effectState: EffectState, resetAllWorlds?: boolean, Y?: boolean) {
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
        worlds[worldIndex] = new World({
            sceneManager: SceneManager,
            rt7Core,
            js5ResourceProvider,
            configProvider,
            assetBuilder: assetBuilder,
            assetBuilder2: M,
            worldMapArea: area,
            zoneMappings: U,
            effectState: effectState,
            rebuildType: BuildMode.NORMAL,
            mapDefaults,
            member8271: Y
        });
        setActiveWorldIndex(worldIndex);
        return true;
    }

    static rebuildRegion(S: CoordGrid, V: number, Z: number, U: number[][][], W: EffectState, X: BuildMode, Y?: boolean) {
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
        worlds[T] = new World({
            sceneManager: SceneManager,
            rt7Core,
            js5ResourceProvider,
            configProvider,
            assetBuilder: assetBuilder,
            assetBuilder2: M,
            worldMapArea: aa,
            zoneMappings: U,
            effectState: W,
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

    static setActiveWorldIndex(_activeWorldIndex: number) {
        activeWorldIndex = _activeWorldIndex;
    }

    static setActiveWorldByAreaID(areaID: number, worldMapOnly: boolean) {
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

    static setActiveWorldByCoord(coord: CoordGrid, worldMapOnly = false) {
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

    static mainDraw(gameCycle: number, X: number, U: SceneCamera, W: CoordFine, Y: number, S: SceneViewport, V: SceneInsets) {
        if (activeWorldIndex === -1) {
            return 0;
        }
        return worlds[activeWorldIndex].mainDraw(gameCycle, X, U, W, Y, S, V);
    }

    static member7278(T: number, W: number, S: CoordGrid, V: EffectState) {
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

    static load(T: number, U: number, S: CoordGrid) {
        if (activeWorldIndex === -1) {
            return 0;
        }
        H[0] = S.x * MapConstants.FINE_PER_TILE;
        H[1] = 0;
        H[2] = S.z * MapConstants.FINE_PER_TILE;
        return worlds[activeWorldIndex].loadSceneAt(T, U, H);
    }

    static member4479(T: string, V: ArrayBuffer) {
        if (!P || v[T] !== undefined || Js5Archive.requiredDiskCacheSize === 0) {
            return;
        }
        t.setPos(0);
        t.p1(k);
        t.p4(buildTimeEpoch);
        t.p4(options.textureAtlas.member3734());
        for (let S = 0; S < A.length; S++) {
            const U = js5ResourceProvider.getIndex(A[S]);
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

    static member4474(S: string, U: (name: string, data: Packet) => void, T: (name: string) => void) {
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
            (W: string, X: ArrayBuffer) => {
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

    static member4475(S: string) {
        r.unlink(v[S]);
        v[S] = undefined;
        sceneCache.deleteFile(S, o, n);
    }
}
let js5ResourceProvider: typeof Js5ResourceProvider;
let rt7Core: typeof RT7Core;
let configProvider: typeof ConfigProvider;
let assetBuilder: typeof AssetBuilder;
let M: AssetBuilder2;
let buildTimeEpoch: number;
let options: ClientPreferences;
let mapDefaults: MapDefaults | undefined = undefined;
let worlds: World[] = new Array(0);
let activeWorldIndex = -1;
let preservedActiveWorldIndex: number | undefined = undefined;
let F: CoordGrid | undefined = undefined;
let sceneCache: DiskCache;
const resetWorlds = SceneManager.destroyWorlds;
const createWorldFromWorldArea = SceneManager.createWorldFromWorldArea;
const setActiveWorldIndex = SceneManager.setActiveWorldIndex;

const k = 2;
const A = [
    Js5Archive.JS5_CONFIG_LOC,
    Js5Archive.JS5_MAPS,
    Js5Archive.JS5_MODELS,
    Js5Archive.JS5_MATERIALS,
    Js5Archive.JS5_CONFIG_BILLBOARD,
    Js5Archive.JS5_CONFIG_PARTICLE
];
const K = 1 + 4 + 4 + A.length * 8;
const t = new Packet(K);
let P = false;
let v: SceneCache | undefined = undefined;
interface SceneCacheEntry {
    name: string;
    size: number;
    member3781?: Date;
}

const r = new LinkedList<SceneCacheEntry>();
let m = 0;
let a = 0;
const e = 1000;

function E() {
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
}
function u() {
    if (m > Js5Archive.requiredDiskCacheSize) {
        const S = r.getPrevious();
        r.unlink(S);
        v[S.name] = undefined;
        sceneCache.deleteFile(S.name, undefined, undefined);
        m -= S.size;
    }
}
function O(U: SceneCache) {
    v = U;
    for (const T in v) {
        const V = v[T];
        let W = false;
        if (V.member3781 !== undefined) {
            for (let S = r.getFirst(); S !== null; S = r.getNext()) {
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
}
function j() {
    P = true;
}
function b(S: string) {}
function g(S: string) {}
function d(aa: string, X: ArrayBuffer) {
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
        const W = js5ResourceProvider.getIndex(A[Y]);
        if (W === null) {
            h(aa);
            return undefined;
        }
        const S = ab.g4();
        const T = ab.g4s();
        if (S !== W.getIndexVersion() || T !== W.getIndexChecksum()) {
            h(aa);
            return undefined;
        }
    }
    return ab;
}
const h = SceneManager.member4475;

function o(S: string) {}
function n(S: string) {}
