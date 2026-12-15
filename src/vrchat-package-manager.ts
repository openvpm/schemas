import { z } from "zod";
import { UnityPackageManifestSchema } from "./unity-package-manager.js";

/**
 * Schema for VRChat Package Manager package manifest.
 *
 * @see https://vcc.docs.vrchat.com/vpm/packages/#vpm-manifest-additions
 */
export const VRChatPackageManifestSchema = UnityPackageManifestSchema.extend({
  /** The name displayed in the VRChat Creator Companion. */
  displayName: z.string().min(1),

  /** Information about the package author. */
  author: z
    .object({
      /** The author's name. */
      name: z.string().min(1),

      /** The author's email address. */
      email: z.email(),

      /** The URL of the author's website. */
      url: z.url().optional(),
    })
    .catchall(z.unknown()),

  /** The direct download URL of the package ZIP archive. */
  url: z.url(),

  /** A map of VPM package names to semantic version ranges. */
  vpmDependencies: z.record(z.string(), z.string()).optional(),

  /** Legacy folder paths to remove, with optional asset GUIDs as values. */
  legacyFolders: z.record(z.string(), z.string()).optional(),

  /** Legacy file paths to remove, with optional asset GUIDs as values. */
  legacyFiles: z.record(z.string(), z.string()).optional(),

  /** The names of legacy packages to remove from the project. */
  legacyPackages: z.array(z.string()).optional(),
});

export type VRChatPackageManifest = z.infer<typeof VRChatPackageManifestSchema>;

/**
 * Schema for a VRChat Package Manager repo listing.
 *
 * @see https://vcc.docs.vrchat.com/vpm/repos/#format
 */
export const VRChatRepoListingSchema = z
  .object({
    /** The name of the repository. */
    name: z.string().min(1),

    /** The unique identifier of the repository. */
    id: z.string().min(1),

    /** The URL of the repo listing, which may be omitted for local listings. */
    url: z.url().optional(),

    /** The author of the repository. */
    author: z.string().min(1),

    /** A description of the repository. */
    description: z.string().optional(),

    /** A map of package names to their listing entries. */
    packages: z.record(
      z.string(),
      z
        .object({
          /** A map of semantic versions to their package manifests. */
          versions: z.record(
            z.string(),
            VRChatPackageManifestSchema.extend({
              /** The SHA-256 checksum of the package ZIP archive. */
              zipSHA256: z.string().optional(),
            }),
          ),
        })
        .catchall(z.unknown()),
    ),
  })
  .catchall(z.unknown());

export type VRChatRepoListing = z.infer<typeof VRChatRepoListingSchema>;
