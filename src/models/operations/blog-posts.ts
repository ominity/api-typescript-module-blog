/*
 * Blog posts operations.
 *
 * Rename these types and fields for your module.
 */

import * as z from "zod/v4";
import {
  BlogPost,
  BlogPostsListResponse,
} from "../blog/post.js";

export type PostsListParams = {
  page?: number | undefined;
  limit?: number | undefined;
  include?: string | string[] | undefined;
  filter?: Record<string, unknown> | string | undefined;
  sort?: string | string[] | undefined;
};

export type PostGetParams = {
  include?: string | string[] | undefined;
};

export type ListPostsRequest = PostsListParams;
export type ListPostsResponse = BlogPostsListResponse;

export type GetPostRequest = PostGetParams & {
  id: number | string;
};

export type GetPostResponse = BlogPost;

/** @internal */
export const PostsListParams$outboundSchema: z.ZodType<PostsListParams> = z
  .object({
    page: z.number().int().optional(),
    limit: z.number().int().optional(),
    include: z.union([z.string(), z.array(z.string())]).optional(),
    filter: z.union([z.string(), z.record(z.string(), z.any())]).optional(),
    sort: z.union([z.string(), z.array(z.string())]).optional(),
  })
  .loose();

/** @internal */
export const PostGetParams$outboundSchema: z.ZodType<PostGetParams> = z
  .object({
    include: z.union([z.string(), z.array(z.string())]).optional(),
  })
  .loose();

/** @internal */
export const GetPostRequest$outboundSchema: z.ZodType<GetPostRequest> = z
  .object({
    id: z.union([z.string(), z.number()]),
    include: z.union([z.string(), z.array(z.string())]).optional(),
  })
  .loose();
