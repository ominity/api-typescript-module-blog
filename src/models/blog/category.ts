/*
 * Blog Category model.
 */

import * as z from "zod/v4";
import { remap as remap$ } from "@ominity/api-typescript/lib/primitives";
import {
    HalLinks$inboundSchema,
    Paginated,
    buildPaginated,
} from "@ominity/api-typescript/models";

/** @internal */
export const BlogCategory$inboundSchema = z
    .object({
        resource: z.string().optional(),
        id: z.number().int(),
        name: z.string(),
        slug: z.string(),
        description: z.string().optional(),
        isVisible: z.boolean().optional(),
        parentId: z.nullable(z.number().int()).optional(),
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

export type BlogCategory = z.output<typeof BlogCategory$inboundSchema>;

/** @internal */
export const BlogCategory$outboundSchema = z
    .object({
        resource: z.string().optional(),
        id: z.number().int(),
        name: z.string(),
        slug: z.string(),
        description: z.string().optional(),
        isVisible: z.boolean().optional(),
        parentId: z.nullable(z.number().int()).optional(),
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

export type BlogCategoriesListResponse = Paginated<BlogCategory>;

/** @internal */
export const BlogCategoriesListResponse$inboundSchema = z
    .object({
        _embedded: z.object({
            categories: z.array(BlogCategory$inboundSchema),
        }),
        count: z.number().int(),
        _links: HalLinks$inboundSchema.optional(),
    })
    .loose()
    .transform((v) => buildPaginated(v._embedded.categories, v.count, v._links));
