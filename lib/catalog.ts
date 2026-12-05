import data from "../catalog/manifest.json";import type {Item} from "./catalog-types";
// Manifest control kinds and release assets are checked before the production build.
export const items=data.items as Item[];export const findItem=(slug:string)=>items.find(i=>i.slug===slug);