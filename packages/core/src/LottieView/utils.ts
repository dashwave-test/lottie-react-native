import { Image, Platform } from 'react-native';

function parsePossibleSources(source):
  | {
      sourceURL?: string;
      sourceJson?: string;
      sourceName?: string;
      sourceDotLottieURI?: string;
      imageAssetsFolder?: string;
    }
  | undefined {
  const uri = (source as any).uri;
  const imageAssetsFolder = (source as any).imageAssetsFolder;

  if (typeof source === 'string') {
    return { sourceName: source };
  }

  if (typeof source === 'object' && !uri) {
    return { 
      sourceJson: JSON.stringify(source),
      imageAssetsFolder: imageAssetsFolder
    };
  }

  if (typeof source === 'object' && uri) {
    // uri contains .lottie extension return sourceDotLottieURI
    if (uri.includes('.lottie')) {
      return { 
        sourceDotLottieURI: uri,
        imageAssetsFolder: imageAssetsFolder
      };
    }

    return { 
      sourceURL: uri,
      imageAssetsFolder: imageAssetsFolder
    };
  }

  if (typeof source === 'number') {
    const resolvedSource = Image.resolveAssetSource(source);
    return { 
      sourceDotLottieURI: resolvedSource.uri,
      imageAssetsFolder: imageAssetsFolder
    };
  }

  return undefined;
}

/**
 * Ensures the imageAssetsFolder path is properly formatted for the platform
 * This is particularly important for Android which needs a specific path format
 */
function formatImageAssetsFolder(imageAssetsFolder?: string): string | undefined {
  if (!imageAssetsFolder) {
    return undefined;
  }

  // For Android, ensure the path is properly formatted
  if (Platform.OS === 'android') {
    // Remove any leading slashes
    let formattedPath = imageAssetsFolder.replace(/^\/+/, '');
    
    // Ensure there's no trailing slash
    formattedPath = formattedPath.replace(/\/+$/, '');
    
    return formattedPath;
  }

  return imageAssetsFolder;
}

export { parsePossibleSources, formatImageAssetsFolder };