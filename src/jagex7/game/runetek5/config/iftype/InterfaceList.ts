// 858 bootstrap.bfp (module 546)
import type { Component } from './Component';
import type { ComponentPool } from '../../../../client/interface/ComponentPool';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { ComponentType } from './ComponentType';
import { Layer } from './components/Layer';
import { Line } from './components/Line';
import { IfModel } from './components/IfModel';
import { Rectangle } from './components/Rectangle';
import { Sprite, type ComponentTexture } from './components/Sprite';
import { Text } from './components/Text';
import { Priority } from '../../../../constants/Priority';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { InterfaceDefinition } from './InterfaceDefinition';

export class InterfaceList {
    private readonly js5ResourceProvider: typeof Js5ResourceProvider;

    private readonly n: number = 0;

    private readonly configProvider: typeof ConfigProvider;

    private readonly lruCache: LRUCache<{ texture: Texture2D }>;
    private readonly o: LRUCache<ComponentTexture>;

    private k: (InterfaceDefinition | undefined)[] | null = null;

    constructor(resources: typeof Js5ResourceProvider, configProvider: typeof ConfigProvider) {
        this.lruCache = new LRUCache<{ texture: Texture2D }>({
            cacheSize: 400,
            cacheAddListener(u) {
                u.texture.incRefCount();
            },
            cacheRemoveListener(u) {
                u.texture.decRefCount();
            }
        });
        this.o = new LRUCache<ComponentTexture>({
            cacheSize: 256,
            cacheAddListener(u) {
                u.texture.incRefCount();
            },
            cacheRemoveListener(u) {
                u.texture.decRefCount();
            }
        });
        this.js5ResourceProvider = resources;
        this.configProvider = configProvider;
    }

    getResourceProvider() {
        return this.js5ResourceProvider;
    }

    getCapacity() {
        return this.n;
    }

    getVarTypeProvider() {
        return this.configProvider;
    }

    getLruCache() {
        return this.lruCache;
    }

    member6964() {
        return this.o;
    }

    constructGameComponent(v: number, u: number) {
        let x = undefined;
        if (v === ComponentType.LAYER) {
            x = Layer;
        } else if (v === ComponentType.LINE) {
            x = Line;
        } else if (v === ComponentType.MODEL) {
            x = IfModel;
        } else if (v === ComponentType.RECTANGLE) {
            x = Rectangle;
        } else if (v === ComponentType.SPRITE) {
            x = Sprite;
        } else if (v === ComponentType.TEXT) {
            x = Text;
        } else {
            throw new Error('1327 ' + v + '1327 ' + u);
        }
        return x;
    }

    member8680(v: number, u: number): ((component: Component) => void) | undefined {
        return undefined;
    }

    getInterface(D: number, L?: boolean, x?: (scriptId: number) => void) {
        let u: string;

        if (this.k === null) {
            this.r();
        }
        if (this.k === null) {
            return null;
        }
        if (this.k[D] === undefined) {
            if (this.js5ResourceProvider.groupReady(Js5Archive.JS5_INTERFACES, D, Priority.HIGHEST)) {
                const groupFileArrayLength = this.js5ResourceProvider.getIndex(Js5Archive.JS5_INTERFACES).getGroupFileArrayLength(D);
                const v = new Array<Component>(groupFileArrayLength);
                const C = new Array<Component[] | undefined>(groupFileArrayLength);
                for (let F = 0; F < groupFileArrayLength; F++) {
                    const packet = this.js5ResourceProvider.getFile(
                        Js5Archive.JS5_INTERFACES,
                        D,
                        F,
                        Js5FetchPriority.COPY,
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
                        u = packet.gjstr();
                    }
                    const I = packet.g2();
                    const H = this.constructGameComponent(G, I);
                    const J = new H(this, D, F, undefined, undefined, G, E, packet, u, x, I);
                    const y = this.member8680(G, I);
                    if (y !== undefined) {
                        y(J);
                    }
                    const layerID = J.getLayerID();
                    if (C[layerID] === undefined) {
                        C[layerID] = [];
                    }
                    C[layerID][C[layerID].length] = J;
                    v[F] = J;
                }
                for (let F = 0; F < groupFileArrayLength; F++) {
                    if (C[F] !== undefined) {
                        const parent = v[F];
                        if (parent instanceof Layer) {
                            parent.member7458(C[F]);
                        }
                    }
                }
                this.k[D] = new InterfaceDefinition({
                    itf: D,
                    member8675: v,
                    disableClientPredictionsRollback: L,
                    member8677: C[-1]
                });
                return this.k[D];
            } else {
                return null;
            }
        } else {
            return this.k[D];
        }
    }

    getComponent(v: number, u: number) {
        if (u === -1) {
            return this.getStaticComponent(v);
        } else {
            return this.resolveComponent(v, u);
        }
    }

    getStaticComponent(u: number) {
        const v = u >> 16;
        const x = this.getInterface(v, false);
        if (x === null) {
            return null;
        } else {
            return x.getStaticComponent(u & 65535);
        }
    }

    resolveComponent(x: number, u: number) {
        const y = this.getStaticComponent(x);
        if (!(y instanceof Layer)) {
            return null;
        } else {
            const v = y.member7328();
            if (v === null || u >= v.length) {
                return undefined;
            } else {
                return v[u];
            }
        }
    }

    member7768(v: number, u?: typeof ComponentPool) {
        if (this.k[v] === undefined) {
            return;
        }
        this.k[v].destroy(u);
        delete this.k[v];
    }

    private r() {
        if (!this.js5ResourceProvider.indexReady(Js5Archive.JS5_INTERFACES)) {
            return;
        }
        this.k = new Array(this.js5ResourceProvider.getIndex(Js5Archive.JS5_INTERFACES).getHighestGroupId());
    }
}
