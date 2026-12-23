// 858 bootstrap.bhb (module 237)
export class ObjWearModels {
    wear1 = -1;
    wear2 = -1;
    wear3 = -1;
    head1 = -1;
    head2 = -1;

    readonly offset = new Float32Array(3);

    clone(): ObjWearModels {
        // Appearance overrides replace model IDs. The offset belongs to the base item.
        return Object.assign(new ObjWearModels(), this);
    }

    equals(other: ObjWearModels): boolean {
        return (
            this.wear1 === other.wear1 &&
            this.wear2 === other.wear2 &&
            this.wear3 === other.wear3 &&
            this.head1 === other.head1 &&
            this.head2 === other.head2 &&
            this.offset[0] === other.offset[0] &&
            this.offset[1] === other.offset[1] &&
            this.offset[2] === other.offset[2]
        );
    }
}
