/*
 * Blog Tag model.
 */

import * as z from "zod/v4";
import { remap as remap$ } from "@ominity/api-typescript/lib/primitives";
import {
    HalLinks$inboundSchema,
    Paginated,
    buildPaginated,
} from "@ominity/api-typescript/models";

/** @internal */
export const BlogTag$inboundSchema = z
    .object({
        resource: z.string().optional(),
        id: z.number().int(),
        name: z.string(),
        slug: z.string(),
        isVisible: z.boolean().optional(),
        routes: z.record(z.string(), z.any()).optional(),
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
    })
    .loose()
    .transform((v) => {
        return remap$(v, {
            _links: "links",
        });
    });

export type BlogTag = z.output<typeof BlogTag$inboundSchema>;

/** @internal */
export const BlogTag$outboundSchema = z
    .object({
        resource: z.string().optional(),
        id: z.number().int(),
        name: z.string(),
        slug: z.string(),
        isVisible: z.boolean().optional(),
        routes: z.record(z.string(), z.any()).optional(),
        updatedAt: z
            .date()
            .transform((v) => v.toISOString())
            .optional(),
        createdAt: z
            .date()
            .transform((v) => v.toISOString())
            .optional(),
        links: HalLinks$inboundSchema.optional(),
    })
    .loose()
    .transform((v) => {
        return remap$(v, {
            links: "_links",
        });
    });

export type BlogTagsListResponse = Paginated<BlogTag>;

/** @internal */
export const BlogTagsListResponse$inboundSchema = z
    .object({
        _embedded: z.object({
            tags: z.array(BlogTag$inboundSchema),
        }),
        count: z.number().int(),
        _links: HalLinks$inboundSchema.optional(),
    })
    .loose()
    .transform((v) => buildPaginated(v._embedded.tags, v.count, v._links));
