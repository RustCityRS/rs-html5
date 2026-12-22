// 858 bootstrap.bfp (module 546)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { ComponentType } from './ComponentType';
import { Layer } from './components/Layer';
import { Line } from './components/Line';
import { IfModel } from './components/IfModel';
import { Rectangle } from './components/Rectangle';
import { Sprite } from './components/Sprite';
import { Text } from './components/Text';
import { Priority } from '../../../../constants/Priority';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { InterfaceDefinition } from './InterfaceDefinition';
export function InterfaceList(client) {
    const e = {} as {
        getResourceProvider: () => any;
        getCapacity: () => number;
        getVarTypeProvider: () => any;
        member8678: () => any;
        member6964: () => any;
        constructGameComponent: (v?: any, u?: any) => any;
        member8680: (v?: any, u?: any) => any;
        getInterface: (D?: any, L?: any, x?: any) => any;
        member6988: (v?: any, u?: any) => any;
        getStaticComponent: (u?: any) => any;
        member7517: (x?: any, u?: any) => any;
        member7768: (v?: any, u?: any) => void;
    };
    let js5ResourceProvider = null;
    e.getResourceProvider = function () {
        return js5ResourceProvider;
    };
    const n = 0;
    e.getCapacity = function () {
        return n;
    };
    let configProvider = null;
    e.getVarTypeProvider = function () {
        return configProvider;
    };
    const lruCache = new LRUCache({
        cacheSize: 400,
        cacheAddListener: function (u) {
            u.texture.incRefCount();
        },
        cacheRemoveListener: function (u) {
            u.texture.decRefCount();
        }
    });
    e.member8678 = function () {
        return lruCache;
    };
    const o = new LRUCache({
        cacheSize: 256,
        cacheAddListener: function (u) {
            u.texture.incRefCount();
        },
        cacheRemoveListener: function (u) {
            u.texture.decRefCount();
        }
    });
    e.member6964 = function () {
        return o;
    };
    const m = new LRUCache({
        cacheSize: 8
    });
    const j = new LRUCache({
        cacheSize: 4
    });
    let k = null;
    if (client.js5ResourceProvider !== null && client.configProvider !== undefined) {
        js5ResourceProvider = client.js5ResourceProvider;
        configProvider = client.configProvider;
    } else {
        throw new Error('1326 ');
    }
    const r = function () {
        if (!js5ResourceProvider.indexReady(Js5Archive.JS5_INTERFACES)) {
            return;
        }
        k = new Array(js5ResourceProvider.getIndex(Js5Archive.JS5_INTERFACES).getHighestGroupId());
    };
    e.constructGameComponent = function (v, u) {
        let x = undefined;
        switch (v) {
            case ComponentType.LAYER:
                x = Layer;
                break;
            case ComponentType.LINE:
                x = Line;
                break;
            case ComponentType.MODEL:
                x = IfModel;
                break;
            case ComponentType.RECTANGLE:
                x = Rectangle;
                break;
            case ComponentType.SPRITE:
                x = Sprite;
                break;
            case ComponentType.TEXT:
                x = Text;
                break;
            default:
                throw new Error('1327 ' + v + '1327 ' + u);
                break;
        }
        return x;
    };
    e.member8680 = function (v, u) {
        return undefined;
    };
    e.getInterface = function (D, L, x) {
        if (k === null) {
            r();
        }
        if (k === null) {
            return null;
        }
        if (k[D] === undefined) {
            if (js5ResourceProvider.groupReady(Js5Archive.JS5_INTERFACES, D, Priority.HIGHEST)) {
                const groupFileArrayLength = js5ResourceProvider.getIndex(Js5Archive.JS5_INTERFACES).getGroupFileArrayLength(D);
                const v = new Array(groupFileArrayLength);
                const B = {} as Record<string, any>;
                const C = new Array(groupFileArrayLength);
                for (var F = 0; F < groupFileArrayLength; F++) {
                    const packet = js5ResourceProvider.getFile(
                        Js5Archive.JS5_INTERFACES,
                        D,
                        F,
                        Js5FetchPriority.member841,
                        Priority.HIGHEST
                    );
                    if (packet === undefined) {
                        continue;
                    }
                    let E = packet.g1();
                    if (E === 255) {
                        E = -1;
                    }
                    let G = packet.g1();
                    if ((G & 128) != 0) {
                        G &= 127;
                        var u = packet.gjstr();
                    }
                    const I = packet.g2();
                    const H = e.constructGameComponent(G, I);
                    const J = new H(e, D, F, undefined, undefined, G, E, packet, u, x, I);
                    const y = e.member8680(G, I);
                    if (y !== undefined) {
                        y(J);
                    }
                    const layerID = J.getLayerID();
                    if (C[layerID] === undefined) {
                        C[layerID] = new Array(0);
                    }
                    C[layerID][C[layerID].length] = J;
                    v[F] = J;
                }
                for (var F = 0; F < groupFileArrayLength; F++) {
                    if (C[F] !== undefined) {
                        v[F].member7458(C[F]);
                    }
                }
                k[D] = InterfaceDefinition({
                    itf: D,
                    member8675: v,
                    disableClientPredictionsRollback: L,
                    member8677: C[-1]
                });
                return k[D];
            } else {
                return null;
            }
        } else {
            return k[D];
        }
    };
    const h = e.getInterface;
    e.member6988 = function (v, u) {
        if (u === -1) {
            return i(v);
        } else {
            return g(v, u);
        }
    };
    const b = e.member6988;
    e.getStaticComponent = function (u) {
        const v = u >> 16;
        const x = h(v, false);
        if (x === null) {
            return null;
        } else {
            return x.getStaticComponent(u & 65535);
        }
    };
    var i = e.getStaticComponent;
    e.member7517 = function (x, u) {
        const y = i(x);
        if (y === null) {
            return null;
        } else {
            const v = y.member7328();
            if (v === null || u >= v.length) {
                return undefined;
            } else {
                return v[u];
            }
        }
    };
    var g = e.member7517;
    e.member7768 = function (v, u) {
        if (k[v] === undefined) {
            return;
        }
        k[v].destroy(u);
        delete k[v];
    };
    const d = e.member7768;
    client = undefined;
    return e;
}
