// 858 bootstrap.sl (module 391)
import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
import { Js5Archive } from '../../../config/Js5Archive';
import { MapFileType } from '../../../map/MapFileType';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
export class BuildTerrainMain extends AssetJob {
    declare squareX: any;
    declare squareZ: any;
    declare requestedLod: any;
    declare member1644: any;
    declare member1566: any;
    declare buildWorld: any;
    declare member1640: any;
    declare member4544: any;
    constructor(e, squareX, squareZ, lod, terrain, h, buildWorld) {
        if (e === undefined || squareX === undefined || squareZ === undefined || lod === undefined) {
            throw new Error('1391 ');
        }
        super(AssetJobType.BUILD_TERRAIN, AssetWorkerMessage.BUILD_TERRAIN, e);
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.requestedLod = lod;
        this.member1644 = terrain;
        this.member1566 = h;
        this.buildWorld = buildWorld;
        this.member1640 = null;
        this.member4544 = null;
    }
    runFirst(resourceProvider, configProvider) {
        if (this.member1644 === undefined) {
            if (this.member1640 === null) {
                const h = this.fetchTerrainData(resourceProvider, this.squareX, this.squareZ);
                if (h === null) {
                    return null;
                } else if (h === undefined) {
                    return undefined;
                } else {
                    this.member1640 = [h.getData()];
                }
            }
        } else {
            if (this.member1644.squareList.length < 1) {
                return undefined;
            }
            if (this.member1640 === null) {
                const d = new Array(this.member1644.squareList.length);
                let i = true;
                for (let g = 0; g < this.member1644.squareList.length; g++) {
                    const e = this.fetchTerrainData(
                        resourceProvider,
                        this.member1644.squareList[g].squareX,
                        this.member1644.squareList[g].squareZ
                    );
                    if (e === null) {
                        i = false;
                    } else if (e !== undefined) {
                        d[g] = e.getData();
                    } else {
                        d[g] = new ArrayBuffer(0);
                    }
                }
                if (i) {
                    this.member1640 = d;
                } else {
                    return null;
                }
            }
        }
        const b = {
            squareX: this.squareX,
            squareZ: this.squareZ,
            member1644: this.member1644,
            member1640: this.member1640,
            requestedLod: this.requestedLod,
            member1566: this.member1566,
            buildWorld: this.buildWorld
        };
        const c = this.member1640;
        return {
            member2865: b,
            member2866: c
        };
    }
    fetchTerrainData(resourceProvider, squareX, squareY) {
        const groupID = squareX | (squareY << 7);
        const fileReady = resourceProvider.fileReady(Js5Archive.JS5_MAPS, groupID, MapFileType.FLOOR_NXT);
        if (fileReady === undefined) {
            return undefined;
        } else if (fileReady === false) {
            return null;
        } else {
            return resourceProvider.getFile(Js5Archive.JS5_MAPS, groupID, MapFileType.FLOOR_NXT, Js5FetchPriority.member841);
        }
    }
    member2867(b) {
        this.member4544 = b;
    }
    member2868() {
        return this.member4544;
    }
}
