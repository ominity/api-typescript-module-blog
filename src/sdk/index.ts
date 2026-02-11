/*
 * Module entrypoint.
 *
 * Rename "bookings" and types for your module.
 */

import type {
  Ominity,
  OminityModuleDefinition,
} from "@ominity/api-typescript";
import { Blog } from "./blog/index.js";

export { Blog } from "./blog/index.js";

export type BlogModule = Blog;

export function blogModule(): OminityModuleDefinition<
  Ominity,
  "blog",
  Blog
> {
  return {
    name: "blog",
    init(client: Ominity) {
      return new Blog(client._options);
    },
  };
}

export const BlogModule = blogModule();

declare module "@ominity/api-typescript" {
  interface OminityModules {
    blog: Blog;
  }
}
