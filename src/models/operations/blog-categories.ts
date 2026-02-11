/*
 * Blog categories operations.
 */

import * as z from "zod/v4";
import {
    BlogCategory,
    BlogCategoriesListResponse,
} from "../blog/category.js";

export type ListCategoriesRequest = {
    page?: number | undefined;
    limit?: number | undefined;
    include?: string | string[] | undefined;
    filter?: Record<string, unknown> | string | undefined;
    sort?: string | string[] | undefined;
};

export type ListCategoriesResponse = BlogCategoriesListResponse;

export type GetCategoryRequest = {
    id: number | string;
    include?: string | string[] | undefined;
};

export type GetCategoryResponse = BlogCategory;

/** @internal */
export const ListCategoriesRequest$outboundSchema: z.ZodType<ListCategoriesRequest> = z
    .object({
        page: z.number().int().optional(),
        limit: z.number().int().optional(),
        include: z.union([z.string(), z.array(z.string())]).optional(),
        filter: z.union([z.string(), z.record(z.string(), z.any())]).optional(),
        sort: z.union([z.string(), z.array(z.string())]).optional(),
    })
    .loose();

/** @internal */
export const GetCategoryRequest$outboundSchema: z.ZodType<GetCategoryRequest> = z
    .object({
        id: z.union([z.string(), z.number()]),
        include: z.union([z.string(), z.array(z.string())]).optional(),
    })
    .loose();
