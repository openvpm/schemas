import { z } from "zod";

/**
 * Schema for Unity Package Manager package manifest.
 *
 * @see https://docs.unity3d.com/2022.3/Documentation/Manual/upm-manifestPkg.html
 */
export const UnityPackageManifestSchema = z
  .object({
    /** The unique package identifier in reverse domain notation. */
    name: z.string().min(1),

    /** The semantic version of the package. */
    version: z.string().min(1),

    /** The name displayed in the Unity Editor. */
    displayName: z.string().optional(),

    /** A description of the package. */
    description: z.string().optional(),

    /** Information about the package author. */
    author: z
      .union([
        z.string(),
        z
          .object({
            /** The author's name. */
            name: z.string().min(1),

            /** The author's email address. */
            email: z.email().optional(),

            /** The URL of the author's website. */
            url: z.url().optional(),
          })
          .catchall(z.unknown()),
      ])
      .optional(),

    /** Keywords used to discover the package. */
    keywords: z.array(z.string()).optional(),

    /** The license of the package. */
    license: z.string().optional(),

    /** The minimum supported Unity Editor version in major.minor format. */
    unity: z.string().optional(),

    /** The update and release suffix of the minimum supported Unity Editor version (e.g. 0b4). */
    unityRelease: z.string().optional(),

    /** A map of UPM package names to exact semantic versions. */
    dependencies: z.record(z.string(), z.string()).optional(),

    /** The URL of the package changelog. */
    changelogUrl: z.url().optional(),

    /** The URL of the package license information. */
    licenseUrl: z.url().optional(),

    /** Samples that can be imported into a Unity project. */
    samples: z
      .array(
        z
          .object({
            /** The name displayed for the sample. */
            displayName: z.string().min(1),

            /** A description of the sample. */
            description: z.string(),

            /** The path to the sample directory starting with Samples~/. */
            path: z.string().min(1),
          })
          .catchall(z.unknown()),
      )
      .optional(),

    /** Whether package assets are hidden in the Unity Editor. */
    hideInEditor: z.boolean().optional(),

    /** The type of the package. */
    type: z.string().optional(),
  })
  .catchall(z.unknown());

export type UnityPackageManifest = z.infer<typeof UnityPackageManifestSchema>;

/**
 * Schema for Unity Package Manager package metadata from an npm-compatible registry.
 *
 * @see https://docs.unity3d.com/2022.3/Documentation/Manual/cus-share.html
 * @see https://github.com/npm/registry/blob/main/docs/responses/package-metadata.md
 */
export const UnityPackageMetadataSchema = z
  .object({
    /** The unique identifier of the package. */
    name: z.string().min(1),

    /** A map of published version numbers to version metadata. */
    versions: z.record(
      z.string(),
      z
        .object({
          /** The unique identifier of the package. */
          name: z.string().min(1),

          /** The semantic version of the package. */
          version: z.string().min(1),

          /** Distribution information for the package archive. */
          dist: z
            .object({
              /** The URL of the package tarball. */
              tarball: z.url(),

              /** The SHA-1 checksum of the package tarball. */
              shasum: z.string().optional(),

              /** The subresource integrity string for the package tarball. */
              integrity: z.string().optional(),
            })
            .catchall(z.unknown()),
        })
        .catchall(z.unknown()),
    ),

    /** Distribution tags mapped to package versions. */
    "dist-tags": z.record(z.string(), z.string()).optional(),
  })
  .catchall(z.unknown());

export type UnityPackageMetadata = z.infer<typeof UnityPackageMetadataSchema>;
