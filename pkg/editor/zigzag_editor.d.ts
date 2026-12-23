/* tslint:disable */
/* eslint-disable */

export class Studio {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Add SVG artwork, centered at (`cx`, `cy`) mm; `width` mm wide if > 0.
     * Returns the new objects' indices.
     */
    add_svg(svg: string, cx: number, cy: number, width: number): Uint32Array;
    /**
     * Add lettering centered at (`cx`, `cy`) mm. Returns its index.
     */
    add_text(text: string, font: string, size_mm: number, kind: string, color: string, cx: number, cy: number): number;
    /**
     * The desktop's Auto-Fix All: every issue given its first fix, one
     * after another as the list changes, till none has one left that
     * helps. One undo step. JSON `{made, left}`: fixes made, issues left.
     */
    auto_fix_issues(): string;
    /**
     * Something copied here to paste.
     */
    can_paste(): boolean;
    can_redo(): boolean;
    can_undo(): boolean;
    /**
     * Start over with an empty document (one undo step).
     */
    clear(): void;
    /**
     * Edit Colors: the desktop's Recolor Artwork presets (zigzag::recolor)
     * for the design as it is, each snapped to real threads of chart
     * `chart` (an id from `thread_charts`). JSON: `{threads, schemes}`,
     * `threads` the design's threads now (#rrggbb, in the order objects
     * are listed), each scheme `{name, threads}` with what they'd become,
     * in the same order. Schemes that change nothing are left out.
     */
    color_schemes(chart: string): string;
    /**
     * Copy what's selected, kept here to paste; given back as SVG for
     * the system's clipboard ("" if nothing's selected).
     */
    copy(): string;
    /**
     * Copy Style: remember how object `index` is sewn (its stitch
     * settings and thread).
     */
    copy_style(index: number): boolean;
    delete(indices: Uint32Array | number[]): void;
    /**
     * Copy objects, moved by (`dx`, `dy`) mm. Returns the copies' indices.
     */
    duplicate(indices: Uint32Array | number[], dx: number, dy: number): Uint32Array;
    /**
     * The design as a machine file: `pes`, `dst`, `exp`, `jef`, `vp3` or `pec`.
     */
    export(ext: string): Uint8Array;
    /**
     * Make the first fix of the issue at `index` (one undo step, taken
     * back if it leaves things worse): what was done, as a JSON list
     * (empty: nothing was).
     */
    fix_issue(index: number): string;
    has_style(): boolean;
    /**
     * The topmost object at (`x`, `y`) mm, within `tol` mm of a line; -1 if none.
     */
    hit(x: number, y: number, tol: number): number;
    /**
     * For each issue `plan` lists (in its order), what its first fix
     * would do, in a sentence; "" for one with no fix of its own.
     */
    issue_fixes(): string;
    constructor();
    /**
     * Open a file's bytes as the document: an SVG, a machine file
     * (PES, PEC, DST, EXP, JEF, VP3, ZHS) or an image to trace.
     */
    open(bytes: Uint8Array | number[], file_name: string): void;
    /**
     * For each outline line: object index, first point, point count, closed (1/0).
     */
    outline_index(): Uint32Array;
    /**
     * Every object's outline, flattened: x, y pairs in mm.
     * [`Studio::outline_index`] says which points are whose.
     */
    outlines(): Float32Array;
    /**
     * Paste what was copied, a step down and right of the last paste:
     * the new objects' indices (they're selected).
     */
    paste(): Uint32Array;
    /**
     * Paste Style: sew objects `indices` as the copied one is (the
     * core's `Editor::paste_style`). How many took it.
     */
    paste_style(indices: Uint32Array | number[]): number;
    /**
     * Plan the stitches (if the document changed) and summarize them as JSON.
     */
    plan(): string;
    /**
     * The stitches as a plan file (`formats::plan`), the form the server
     * keeps beside a saved design: share pages play it and write machine
     * files from it.
     */
    plan_file(): Uint8Array;
    /**
     * Sew in other threads: each object in thread `from[i]` is made
     * `to[i]` (JSON arrays of #rrggbb, as `color_schemes` gives them), all
     * at once, as one undo step.
     */
    recolor(from: string, to: string): void;
    redo(): boolean;
    /**
     * Fonts were added (`add_font`): lettering set in them is set again.
     */
    reload_fonts(): void;
    /**
     * Put back a design kept from before (`to_svg`'s text) as if it had
     * been open all along: there's nothing to undo back to.
     */
    restore(svg: string, name: string): void;
    /**
     * Changes with edits, Undo and Redo. Read-only commands leave it alone.
     */
    revision(): number;
    /**
     * One of the core's commands, as the agent and the iPad call them
     * (`name`, arguments as JSON; objects by index): `{text, error}`,
     * `text` the tool's answer (often JSON itself). Pictures it gives
     * are left out.
     */
    run_tool(name: string, args: string): string;
    /**
     * Select objects (indices), as the page has them selected: the
     * commands that work on "what's selected" (Copy, Paste Style) go by
     * it. The agent tools are given their objects instead.
     */
    select(indices: Uint32Array | number[]): void;
    /**
     * Change objects' settings. `json` holds any of: `kind`, `color`,
     * `angle`, `spacing`, `len`, `pull`, `underlay`, `repeats`, `width`,
     * `trim`, `stop`, `hidden`, `locked`; a `null` puts a setting back to
     * the fabric's own.
     */
    set_params(indices: Uint32Array | number[], json: string): void;
    /**
     * Change the document's settings: any of `name`, `fabric`, `hoop`
     * (`[w, h]` mm), `cloth`, `remove_overlaps`, `group_colors`.
     */
    set_settings(json: string): void;
    /**
     * Change a lettering object's text, font or size (`{text, font, size}`, each optional).
     */
    set_text(index: number, json: string): void;
    /**
     * The document's settings, as JSON.
     */
    settings(): string;
    /**
     * The objects, in layer order (first is at the bottom), as JSON.
     */
    shapes(): string;
    /**
     * Which object each needle point is for (as [`Studio::stitch_points`]
     * lists them); `u32::MAX` where that isn't known.
     */
    stitch_owners(): Uint32Array;
    /**
     * The planned needle points in sewing order: x, y pairs in mm.
     */
    stitch_points(): Float32Array;
    /**
     * For each run of stitches: color block, first point, point count, cut before (1/0).
     */
    stitch_runs(): Uint32Array;
    /**
     * The document as an SVG, its stitch settings saved in it.
     */
    to_svg(): string;
    /**
     * Move, scale or turn objects: an affine in mm (`[a b c d e f]`,
     * x' = a·x + c·y + e).
     */
    transform(indices: Uint32Array | number[], a: number, b: number, c: number, d: number, e: number, f: number): void;
    undo(): boolean;
}

/**
 * Add a font (TTF/OTF bytes) lettering can use. Returns the faces added.
 */
export function add_font(data: Uint8Array | number[]): number;

/**
 * The fabric presets, as JSON: `[{id, name}]`.
 */
export function fabrics(): string;

/**
 * The font families lettering can use, as a JSON list.
 */
export function font_families(): string;

export function start(): void;

/**
 * One chart's threads, a line each: number, name, rrggbb (tab between).
 */
export function thread_chart(id: string): string;

/**
 * The makers' thread charts, as JSON: `[{id, title, count}]`. The three
 * the formats carry (Madeira Polyneon, Brother, Janome), then the library's.
 */
export function thread_charts(): string;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_studio_free: (a: number, b: number) => void;
    readonly add_font: (a: number, b: number) => number;
    readonly fabrics: () => [number, number];
    readonly font_families: () => [number, number];
    readonly start: () => void;
    readonly studio_add_svg: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
    readonly studio_add_text: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number) => [number, number, number];
    readonly studio_auto_fix_issues: (a: number) => [number, number];
    readonly studio_can_paste: (a: number) => number;
    readonly studio_can_redo: (a: number) => number;
    readonly studio_can_undo: (a: number) => number;
    readonly studio_clear: (a: number) => void;
    readonly studio_color_schemes: (a: number, b: number, c: number) => [number, number];
    readonly studio_copy: (a: number) => [number, number];
    readonly studio_copy_style: (a: number, b: number) => number;
    readonly studio_delete: (a: number, b: number, c: number) => [number, number];
    readonly studio_duplicate: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly studio_export: (a: number, b: number, c: number) => [number, number, number, number];
    readonly studio_fix_issue: (a: number, b: number) => [number, number];
    readonly studio_has_style: (a: number) => number;
    readonly studio_hit: (a: number, b: number, c: number, d: number) => number;
    readonly studio_issue_fixes: (a: number) => [number, number];
    readonly studio_new: () => number;
    readonly studio_open: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly studio_outline_index: (a: number) => [number, number];
    readonly studio_outlines: (a: number) => [number, number];
    readonly studio_paste: (a: number) => [number, number];
    readonly studio_paste_style: (a: number, b: number, c: number) => [number, number, number];
    readonly studio_plan: (a: number) => [number, number];
    readonly hypot: (a: number, b: number) => number;
    readonly studio_plan_file: (a: number) => [number, number, number, number];
    readonly studio_recolor: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly studio_redo: (a: number) => number;
    readonly studio_reload_fonts: (a: number) => void;
    readonly studio_restore: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly studio_revision: (a: number) => number;
    readonly studio_run_tool: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly studio_select: (a: number, b: number, c: number) => void;
    readonly studio_set_params: (a: number, b: number, c: number, d: number, e: number) => [number, number];
    readonly studio_set_settings: (a: number, b: number, c: number) => [number, number];
    readonly studio_set_text: (a: number, b: number, c: number, d: number) => [number, number];
    readonly studio_settings: (a: number) => [number, number];
    readonly studio_shapes: (a: number) => [number, number];
    readonly studio_stitch_owners: (a: number) => [number, number];
    readonly studio_stitch_points: (a: number) => [number, number];
    readonly studio_stitch_runs: (a: number) => [number, number];
    readonly studio_to_svg: (a: number) => [number, number, number, number];
    readonly studio_transform: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number) => [number, number];
    readonly studio_undo: (a: number) => number;
    readonly thread_chart: (a: number, b: number) => [number, number];
    readonly thread_charts: () => [number, number];
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
