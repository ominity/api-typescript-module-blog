/*
 * Blog Post model.
 *
 * Rename these types and fields for your module.
 */

import * as z from "zod/v4";
import { remap as remap$ } from "@ominity/api-typescript/lib/primitives";
import {
  HalLinks$inboundSchema,
  buildPaginated,
  Paginated,
} from "@ominity/api-typescript/models";
import { BlogCategory$inboundSchema, BlogCategory$outboundSchema } from "./category.js";
import { Publisher$inboundSchema, Publisher$outboundSchema } from "./publisher.js";

/** @internal */
export const BlogPost$inboundSchema = z
  .object({
    resource: z.string().optional(),
    id: z.number().int(),
    title: z.string(),
    slug: z.string(),
    image: z.nullable(z.string()).optional(),
    status: z.string().optional(),
    teaser: z.string().optional(),
    teaserImage: z.nullable(z.string()).optional(),
    content: z.string().optional(),
    categoryId: z.number().int().optional(),
    publisherId: z.number().int().optional(),
    meta: z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      keywords: z.string().optional(),
      og: z.object({
        title: z.string().optional(),
        description: z.string().optional(),
        image: z.string().optional(),
      }).optional(),
    }).optional(),
    timeToRead: z.number().int().optional(),
    routes: z.record(z.string(), z.any()).optional(),
    publishedAt: z
      .nullable(
        z
          .string()
          .datetime({ offset: true })
          .transform((v) => new Date(v))
      )
      .optional(),
    updatedAt: z
      .string()
      .datetime({ offset: true })
      .transform((v) => new Date(v))
      .optional(),
    createdAt: z
      .string()
      .datetime({ offset: true })
      .transform((v) => new Date(v))
      .optional(),
    _links: HalLinks$inboundSchema.optional(),
    _embedded: z
      .object({
        category: BlogCategory$inboundSchema.optional(),
        publisher: Publisher$inboundSchema.optional(),
      })
      .optional(),
  })
  .loose()
  .transform((v) => {
    return remap$(v, {
      _links: "links",
      _embedded: "embedded",
    });
  });

export type BlogPost = z.output<typeof BlogPost$inboundSchema>;

/** @internal */
export const BlogPost$outboundSchema = z
  .object({
    resource: z.string().optional(),
    id: z.number().int(),
    title: z.string(),
    slug: z.string(),
    image: z.nullable(z.string()).optional(),
    status: z.string().optional(),
    teaser: z.string().optional(),
    teaserImage: z.nullable(z.string()).optional(),
    content: z.string().optional(),
    categoryId: z.number().int().optional(),
    publisherId: z.number().int().optional(),
    meta: z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      keywords: z.string().optional(),
      og: z.object({
        title: z.string().optional(),
        description: z.string().optional(),
        image: z.string().optional(),
      }).optional(),
    }).optional(),
    timeToRead: z.number().int().optional(),
    routes: z.record(z.string(), z.any()).optional(),
    publishedAt: z
      .nullable(
        z
          .date()
          .transform((v) => v.toISOString())
      )
      .optional(),
    updatedAt: z
      .date()
      .transform((v) => v.toISOString())
      .optional(),
    createdAt: z
      .date()
      .transform((v) => v.toISOString())
      .optional(),
    links: HalLinks$inboundSchema.optional(),
    embedded: z
      .object({
        category: BlogCategory$outboundSchema.optional(),
        publisher: Publisher$outboundSchema.optional(),
      })
      .optional(),
  })
  .loose()
  .transform((v) => {
    return remap$(v, {
      links: "_links",
      embedded: "_embedded",
    });
  });

export type BlogPostsListResponse = Paginated<BlogPost>;

/** @internal */
export const BlogPostsListResponse$inboundSchema = z
  .object({
    _embedded: z.object({
      posts: z.array(BlogPost$inboundSchema),
    }),
    count: z.number().int(),
    _links: HalLinks$inboundSchema.optional(),
  })
  .loose()
  .transform((v) => buildPaginated(v._embedded.posts, v.count, v["_links"]));
