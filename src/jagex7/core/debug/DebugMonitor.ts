// 783 obf: bootstrap.bib.j
let method_3941: () => void;

// 783 obf: bootstrap.bib.i
const field_4207 = 'debugMonitor.';
// 783 obf: bootstrap.bib.u
const field_4208 = field_4207 + 'open';
// 783 obf: bootstrap.bib.r
const field_4209 = field_4207 + 'top';
// 783 obf: bootstrap.bib.v
const field_4210 = field_4207 + 'left';
// 783 obf: bootstrap.bib.q
const field_4211 = field_4207 + 'width';
// 783 obf: bootstrap.bib.s
const field_4212 = field_4207 + 'height';
// 783 obf: bootstrap.bib.t
let field_4213: {
    // 783 obf: bootstrap.url
    url: unknown;
    // 783 obf: bootstrap._ukd
    field_521: unknown;
};
// 783 obf: bootstrap.bib.f
let field_4214: string;
let field_4215: string;
let field_4216: string;
let field_4217: string;
// 783 obf: bootstrap.bib.e
let field_4218:
    | {
          // 783 obf: bootstrap.document
          document: unknown;
          // 783 obf: bootstrap.screenTop
          screenTop: string;
          // 783 obf: bootstrap.screenLeft
          screenLeft: string;
          // 783 obf: bootstrap.innerWidth
          innerWidth: string;
          // 783 obf: bootstrap.innerHeight
          innerHeight: string;

          // 783 obf: bootstrap.close
          close: () => void;
      }
    | undefined;
// 783 obf: bootstrap.bib.x
const field_4219: ((arg0: unknown) => unknown)[] = [];

// 783 obf: bootstrap.bib.m
const method_3942 = (): void => {
    for (let var1 = 0; var1 < field_4219.length; var1++) {
        field_4219[var1](DebugMonitor.document);
    }
};

// 783 obf: bootstrap.bib.d
const method_3943 = (): void => {
    DebugMonitor.document = field_4218!.document;
    method_3942();
};

// 783 obf: bootstrap.bib.o
const method_3944 = (): void => {
    method_3941();
    field_4218 = undefined;
    DebugMonitor.document = document;
    method_3942();
};

// 783 obf: bootstrap.bib.g
const method_3945 = (arg0: {
    // 783 obf: bootstrap.data
    data: string;
}): void => {
    if (arg0.data === 'loaded') {
        method_3943();
    } else if (arg0.data === 'beforeUnload') {
        method_3944();
    }
};

// 783 obf: bootstrap.bib.n
// 783 obf: bootstrap.bib
export class DebugMonitor {
    private constructor() {}

    // 783 obf: bootstrap.bib.document
    static document: unknown = document;

    // 783 obf: bootstrap.bib._bk
    static method_341(arg0: {
        // 783 obf: bootstrap.url
        url: string;
        // 783 obf: bootstrap._ukd
        field_521: string;
    }): void {
        field_4213 = arg0;
    }

    // 783 obf: bootstrap.bib.open
    static open(): void {
        if (field_4213 === undefined) {
            throw new Error('906 ');
        }
        (field_4218 as
            | {
                  // 783 obf: bootstrap.document
                  document: unknown;
                  // 783 obf: bootstrap.screenTop
                  screenTop: string;
                  // 783 obf: bootstrap.screenLeft
                  screenLeft: string;
                  // 783 obf: bootstrap.innerWidth
                  innerWidth: string;
                  // 783 obf: bootstrap.innerHeight
                  innerHeight: string;

                  // 783 obf: bootstrap.close
                  close: () => void;
              }
            | Window
            | null
            | undefined) = (
            window.open as ((arg0: string | URL | undefined, arg1: unknown, arg2: string) => Window | null) & typeof window.open
        )(field_4213.url as string | URL | undefined, field_4213.url, field_4213.field_521 + method_3946());
    }

    // 783 obf: bootstrap.bib.close
    static close(): void {
        if (field_4218 !== undefined) {
            field_4218.close();
        }
    }

    // 783 obf: bootstrap.bib._bo
    static method_342(): void {
        if (field_4218 === undefined) {
            DebugMonitor.open();
        } else {
            DebugMonitor.close();
        }
    }

    // 783 obf: bootstrap.bib.isOpen
    static isOpen(): boolean {
        return field_4218 !== undefined;
    }

    // 783 obf: bootstrap.bib._bq
    static method_343(arg0: number): void {
        localStorage[arg0 + field_4208] = DebugMonitor.isOpen();
        if (DebugMonitor.isOpen()) {
            method_3941();
            localStorage[arg0 + field_4209] = field_4214;
            localStorage[arg0 + field_4210] = field_4215;
            localStorage[arg0 + field_4211] = field_4216;
            localStorage[arg0 + field_4212] = field_4217;
        }
    }

    // 783 obf: bootstrap.bib._bs
    static method_344(arg0: number): void {
        const var1 = localStorage[arg0 + field_4208] === 'true';
        (field_4214 as string | number | undefined) = method_3947(arg0 + field_4209);
        (field_4215 as string | number | undefined) = method_3947(arg0 + field_4210);
        (field_4216 as string | number | undefined) = method_3947(arg0 + field_4211);
        (field_4217 as string | number | undefined) = method_3947(arg0 + field_4212);
        if (var1) {
            DebugMonitor.open();
        }
    }

    // 783 obf: bootstrap.bib._bt
    static method_345(arg0: (arg0: unknown) => void): void {
        arg0(DebugMonitor.document);
        field_4219.push(arg0);
    }
}

if (window.addEventListener) {
    window.addEventListener('message', method_3945);
}

// 783 obf: bootstrap.bib.j
method_3941 = (): void => {
    field_4214 = field_4218!.screenTop;
    field_4215 = field_4218!.screenLeft;
    field_4216 = field_4218!.innerWidth;
    field_4217 = field_4218!.innerHeight;
};

// 783 obf: bootstrap.bib.b
const method_3946 = (): string => {
    let var1 = '';
    if (field_4214 !== undefined) {
        var1 += ',top=' + field_4214;
    }
    if (field_4215 !== undefined) {
        var1 += ',left=' + field_4215;
    }
    if (field_4216 !== undefined) {
        var1 += ',width=' + field_4216;
    }
    if (field_4217 !== undefined) {
        var1 += ',height=' + field_4217;
    }
    return var1;
};

// 783 obf: bootstrap.bib.a
const method_3947 = (arg0: string) => {
    const var1: string | undefined = localStorage[arg0];
    if (var1 === undefined || var1 === 'undefined') {
        return undefined;
    }
    return parseInt(var1);
};
