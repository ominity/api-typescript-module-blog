/*
 * Blog posts SDK.
 */

import { ClientSDK, RequestOptions } from "@ominity/api-typescript/lib/sdks";
import { unwrapAsync } from "@ominity/api-typescript/types/fp";
import * as operations from "../../models/operations/index.js";
import { postsGet } from "../../funcs/blog/postsGet.js";
import { postsList } from "../../funcs/blog/postsList.js";

export class Posts extends ClientSDK {
  async list(
    request?: operations.PostsListParams | undefined,
    options?: RequestOptions,
  ): Promise<operations.ListPostsResponse> {
    return unwrapAsync(postsList(
      this,
      request || {},
      options,
    ));
  }

  async get(
    request: operations.GetPostRequest,
    options?: RequestOptions,
  ): Promise<operations.GetPostResponse> {
    return unwrapAsync(postsGet(
      this,
      request,
      options,
    ));
  }
}
