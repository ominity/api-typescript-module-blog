/*
 * Blog Publisher model.
 */

import * as z from "zod/v4";
import { remap as remap$ } from "@ominity/api-typescript/lib/primitives";
import { HalLinks$inboundSchema } from "@ominity/api-typescript/models";

/** @internal */
export const Publisher$inboundSchema = z
    .object({
        resource: z.string().optional(),
        id: z.number().int(),
        name: z.string(),
        email: z.string().optional(),
        avatar: z.nullable(z.string()).optional(),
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

export type Publisher = z.output<typeof Publisher$inboundSchema>;

/** @internal */
export const Publisher$outboundSchema = z
    .object({
        resource: z.string().optional(),
        id: z.number().int(),
        name: z.string(),
        email: z.string().optional(),
        avatar: z.nullable(z.string()).optional(),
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
