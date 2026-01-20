/**
 * Converts a standard GitHub file URL to a raw.githubusercontent.com URL.
 * 
 * Rules:
 * 1. Replace https://github.com/ with https://raw.githubusercontent.com/
 * 2. Remove /blob/ from the path (it's usually the 3rd segment after user/repo)
 * 3. Remove query strings
 * 4. Preserve URL-encoded characters
 */
export const convertToRawUrl = (input: string): string => {
  if (!input || !input.trim()) {
    throw new Error('Input sequence missing');
  }

  let url: URL;
  try {
    url = new URL(input.trim());
  } catch (e) {
    throw new Error('Invalid URL syntax');
  }

  // Check if it's already a raw link
  if (url.hostname === 'raw.githubusercontent.com') {
    throw new Error('Target is already raw');
  }

  // Validate Hostname
  if (url.hostname !== 'github.com' && url.hostname !== 'www.github.com') {
    throw new Error('Invalid domain target');
  }

  // Path format: /user/repo/blob/branch/file
  // Split path into segments
  const pathSegments = url.pathname.split('/').filter(Boolean);

  // Basic validation: User and Repo (at least 2 segments)
  if (pathSegments.length < 2) {
    throw new Error('Missing repository data');
  }

  // Check for 'blob' vs 'tree' vs other
  // Expected index of 'blob' is 2: /user/repo/blob/...
  const segmentType = pathSegments[2];

  if (segmentType === 'tree') {
    throw new Error('Target is a directory not a file');
  }

  if (segmentType !== 'blob') {
     // Fallback check for missing blob segment or incorrect structure
    throw new Error('Missing blob segment');
  }

  // Ensure there is content after /blob/ (branch and filename)
  if (pathSegments.length < 4) {
    throw new Error('Incomplete file path');
  }

  // Remove the 'blob' segment
  // We verified it is at index 2
  pathSegments.splice(2, 1);

  // Reconstruct the URL
  // Domain: raw.githubusercontent.com
  // Path: /user/repo/branch/file
  const newPath = pathSegments.join('/');
  
  return `https://raw.githubusercontent.com/${newPath}`;
};