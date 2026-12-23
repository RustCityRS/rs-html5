// 858 bootstrap.vn (module 516)
import { MapConstants } from '../../constants/MapConstants';
import { IndexedList } from '../../datastructure/IndexedList';
import { BuildMode } from '../../game/runetek5/scene/BuildMode';
import type { CoordFine } from '../../game/shared/movement/CoordFine';

interface SceneRequest {
    getServerLocationFine(): CoordFine;
    build(): void;
    destroy(): void;
}

interface SceneRequestClient {
    mainLogicManager: {
        getWorldOrigin(): { x: number; z: number };
        getMapSize(): number;
    };
}

type RequestMatch<T, Multiple extends boolean> = Multiple extends true ? T[] : T | null;

export class SceneRequestList<T extends SceneRequest = SceneRequest, Multiple extends boolean = false> {
    private readonly requests = new IndexedList<T>();
    private readonly client: SceneRequestClient;
    private readonly multiple: boolean | undefined;

    private mode = BuildMode.NORMAL;
    private minX: number;
    private maxX: number;
    private minZ: number;
    private maxZ: number;

    constructor(options: { client: SceneRequestClient; member8383?: Multiple }) {
        this.client = options.client;
        this.multiple = this.client !== undefined && options.member8383;
        if (this.client !== undefined) {
            this.member8380();
        }
    }

    getMode() {
        return this.mode;
    }

    setMode(value: BuildMode) {
        this.mode = value;
    }

    changeMainState(_previous: number, _next: number) {
        for (let request = this.requests.getFirst(); request !== undefined; request = this.requests.getNext()) {
            request.destroy();
        }
        this.requests.reset();
        this.minX = this.maxX = this.minZ = this.maxZ = 0;
    }

    member8377(request: T) {
        if (!this.multiple && this.find(request.getServerLocationFine(), false) !== null) {
            throw new Error('1567 ');
        }
        this.requests.member2038(request);
    }

    member8378(coord: CoordFine) {
        return this.find(coord, false);
    }

    member8379(coord: CoordFine) {
        return this.find(coord, true);
    }

    member8382(min: CoordFine, max: CoordFine) {
        for (let request = this.requests.getFirst(); request !== undefined; request = this.requests.getNext()) {
            const coord = request.getServerLocationFine();
            if (coord.level < min.level || coord.level > max.level) {
                continue;
            }
            if (coord.position[0] < min.position[0] || coord.position[2] < min.position[2]) {
                continue;
            }
            if (coord.position[0] > max.position[0] || coord.position[2] > max.position[2]) {
                continue;
            }

            this.requests.remove();
            request.destroy();
        }
    }

    mainLogic() {}

    mainDraw() {
        for (let request = this.requests.getFirst(); request !== undefined; request = this.requests.getNext()) {
            if (this.member8375(request.getServerLocationFine())) {
                request.build();
            }
        }
    }

    toString() {
        let result = '[\n';
        for (let request = this.requests.getFirst(); request !== undefined; request = this.requests.getNext()) {
            result += request.toString() + '\n';
        }
        return result + ']\n';
    }

    getFirst() {
        return this.requests.getFirst();
    }

    getNext() {
        return this.requests.getNext();
    }

    remove() {
        return this.requests.remove();
    }

    member8375(coord: CoordFine): boolean {
        const position = coord.position;
        return position[0] >= this.minX && position[0] <= this.maxX && position[2] >= this.minZ && position[2] <= this.maxZ;
    }

    member8380(): void {
        if (this.mode === BuildMode.member4426) {
            return;
        }

        const origin = this.client.mainLogicManager.getWorldOrigin();
        const size = this.client.mainLogicManager.getMapSize();
        this.minX = origin.x * MapConstants.FINE_PER_TILE;
        this.maxX = (origin.x + size) * MapConstants.FINE_PER_TILE;
        this.minZ = origin.z * MapConstants.FINE_PER_TILE;
        this.maxZ = (origin.z + size) * MapConstants.FINE_PER_TILE;
        for (let request = this.requests.getFirst(); request !== undefined; request = this.requests.getNext()) {
            if (!this.member8375(request.getServerLocationFine())) {
                this.requests.remove();
                request.destroy();
            }
        }
    }

    private find(coord: CoordFine, remove: boolean): RequestMatch<T, Multiple>;

    private find(coord: CoordFine, remove: boolean): T | T[] | null {
        const matches: T[] | null = this.multiple ? [] : null;
        for (let request = this.requests.getFirst(); request !== undefined; request = this.requests.getNext()) {
            if (!coord.equals(request.getServerLocationFine())) {
                continue;
            }
            if (remove) {
                this.requests.remove();
                request.destroy();
            }
            if (matches === null) {
                return request;
            }
            matches.push(request);
        }
        return matches;
    }
}
