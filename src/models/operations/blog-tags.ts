/*
 * Blog tags operations.
 */

import * as z from "zod/v4";
import {
    BlogTag,
    BlogTagsListResponse,
} from "../blog/tag.js";

export type ListTagsRequest = {
    page?: number | undefined;
    limit?: number | undefined;
    include?: string | string[] | undefined;
    filter?: Record<string, unknown> | string | undefined;
    sort?: string | string[] | undefined;
};

export type ListTagsResponse = BlogTagsListResponse;

export type GetTagRequest = {
    id: number | string;
    include?: string | string[] | undefined;
};

export type GetTagResponse = BlogTag;

/** @internal */
export const ListTagsRequest$outboundSchema: z.ZodType<ListTagsRequest> = z
    .object({
        page: z.number().int().optional(),
        limit: z.number().int().optional(),
        include: z.union([z.string(), z.array(z.string())]).optional(),
        filter: z.union([z.string(), z.record(z.string(), z.any())]).optional(),
        sort: z.union([z.string(), z.array(z.string())]).optional(),
    })
    .loose();

/** @internal */
export const GetTagRequest$outboundSchema: z.ZodType<GetTagRequest> = z
    .object({
        id: z.union([z.string(), z.number()]),
        include: z.union([z.string(), z.array(z.string())]).optional(),
    })
    .loose();
