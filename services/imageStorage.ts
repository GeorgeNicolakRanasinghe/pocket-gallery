
import { File, Directory, Paths } from "expo-file-system";

const artworkDirectory = new Directory(
  Paths.document,
  "saved-artworks"
);

export async function downloadArtworkImage(
  artworkId: number,
  imageUrl: string
): Promise<string | null> {
  try {
    artworkDirectory.create({
      intermediates: true,
      idempotent: true,
    });

    const imageFile = new File(
      artworkDirectory,
      `${artworkId}.jpg`
    );

    if (imageFile.exists && (imageFile.size ?? 0) > 0) {
      return imageFile.uri;
    }

    const downloadedFile = await File.downloadFileAsync(
      imageUrl,
      imageFile,
      {
        idempotent: true,
      }
    );

    return downloadedFile.uri;
  } catch (error) {
    console.warn("Artwork image download failed:", error);

    try {
      const partialFile = new File(
        artworkDirectory,
        `${artworkId}.jpg`
      );

      if (partialFile.exists) {
        partialFile.delete();
      }
    } catch (cleanupError) {
      console.warn("Image cleanup failed:", cleanupError);
    }

    return null;
  }
}

export function deleteArtworkImage(
  localImageUri: string | null
): void {
  if (!localImageUri) return;

  try {
    const imageFile = new File(localImageUri);

    if (imageFile.exists) {
      imageFile.delete();
    }
  } catch (error) {
    console.warn("Artwork image deletion failed:", error);
  }
}

export function localImageExists(
  localImageUri: string | null
): boolean {
  if (!localImageUri) return false;

  try {
    const imageFile = new File(localImageUri);

    return imageFile.exists && (imageFile.size ?? 0) > 0;
  } catch {
    return false;
  }
}
