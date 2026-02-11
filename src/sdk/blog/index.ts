/*
 * SDK module: Blog
 */

import { ClientSDK } from "@ominity/api-typescript/lib/sdks";
import { Posts } from "./posts.js";
import { Categories } from "./categories.js";
import { Tags } from "./tags.js";

export class Blog extends ClientSDK {
  private _posts?: Posts;
  private _categories?: Categories;
  private _tags?: Tags;

  get posts(): Posts {
    return (this._posts ??= new Posts(this._options));
  }

  get categories(): Categories {
    return (this._categories ??= new Categories(this._options));
  }

  get tags(): Tags {
    return (this._tags ??= new Tags(this._options));
  }
}
