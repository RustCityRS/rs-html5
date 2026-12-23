// 858 bootstrap.bed (module 709)
const MEMBERSONLY_FLAG = 1 << 0;
const QUICKCHAT_FLAG = 1 << 1;
const PVP_FLAG = 1 << 2;
const LOOTSHARE_FLAG = 1 << 3;
const DEDICATEDACTIVITY_FLAG = 1 << 4;
const BOUNTY_FLAG = 1 << 5;
const e = 1 << 6;

const d = 1 << 8;
const a = 1 << 9;
const x = 1 << 10;
const DUNGEONEERING_FLAG = 1 << 11;
const INSTANCE_SHARD_FLAG = 1 << 12;
const y = 1 << 13;
const k = 1 << 14;
const j = 1 << 15;
const h = 1 << 16;
const c = 1 << 17;
const o = 1 << 18;
const v = 1 << 19;

export class GWCWorld {
    readonly type: number;
    readonly location: { countryCode: number; name: string };
    readonly flags: number;
    readonly locationCode: number;
    readonly locationName: string;
    readonly worldid: number;
    readonly activity: string;
    readonly host: string;

    population: number;

    constructor(
        type: number,
        location: { countryCode: number; name: string },
        flags: number,
        locationCode: number,
        locationName: string,
        worldid: number,
        activity: string,
        host: string,
        population: number
    ) {
        this.type = type;
        this.location = location;
        this.flags = flags;
        this.locationCode = locationCode;
        this.locationName = locationName;
        this.worldid = worldid;
        this.activity = activity;
        this.host = host;
        this.population = population;
    }

    getType() {
        return this.type;
    }

    getLocation() {
        return this.location;
    }

    getFlags() {
        return this.flags;
    }

    member9952() {
        return this.locationCode;
    }

    member9953() {
        return this.locationName;
    }

    getWorldid() {
        return this.worldid;
    }

    getActivity() {
        return this.activity;
    }

    getHost() {
        return this.host;
    }

    getPopulation() {
        return this.population;
    }

    getPing() {
        return -1;
    }

    setPopulation(population: number) {
        this.population = population;
    }

    getLocationCode() {
        if (this.locationCode !== 0) {
            return this.locationCode;
        }
        return this.getLocation().countryCode;
    }

    getLocationName() {
        if (this.locationCode !== 0) {
            return this.locationName;
        }
        return this.getLocation().name;
    }

    isMembers() {
        return (this.flags & MEMBERSONLY_FLAG) != 0;
    }

    isQuickchat() {
        return (this.flags & QUICKCHAT_FLAG) != 0;
    }

    isPVP() {
        return (this.flags & PVP_FLAG) != 0;
    }

    isLootshare() {
        return (this.flags & LOOTSHARE_FLAG) != 0;
    }

    member9958() {
        return (this.flags & DEDICATEDACTIVITY_FLAG) != 0;
    }

    member9959() {
        return (this.flags & BOUNTY_FLAG) != 0;
    }

    member9960() {
        return (this.flags & e) != 0;
    }

    member9961() {
        return (this.flags & d) != 0;
    }

    member9962() {
        return (this.flags & a) != 0;
    }

    member9963() {
        return (this.flags & x) != 0;
    }

    member9964() {
        return (this.flags & DUNGEONEERING_FLAG) != 0;
    }

    member9965() {
        return (this.flags & INSTANCE_SHARD_FLAG) != 0;
    }

    member9966() {
        return (this.flags & y) != 0;
    }

    member9967() {
        return (this.flags & k) != 0;
    }

    member9968() {
        return (this.flags & j) != 0;
    }

    member9969() {
        return (this.flags & h) != 0;
    }

    member9970() {
        return (this.flags & c) != 0;
    }

    member9971() {
        return (this.flags & o) != 0;
    }

    member9972() {
        return (this.flags & v) != 0;
    }
}
