/** Writable storage for vectors, matrices and quaternions. */
export interface NumericArray {
    readonly length: number;
    [index: number]: number;
}
