/**
 * Items of a collection as its view gives them: the view's fields over the
 * item's own. With a whole collection the item keeps its reader text; with
 * a frame (src/reading/frame-of.ts) it has none.
 */
export type WithView<Item, Built> = Omit<Item, keyof Built> & Built;
