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
