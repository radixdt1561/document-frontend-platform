const ALLOWED_API = /^https:\/\/[a-z0-9-]+\.execute-api\.[a-z0-9-]+\.amazonaws\.com$/;
const ALLOWED_S3  = /^https:\/\/[a-z0-9.-]+\.s3\.[a-z0-9-]+\.amazonaws\.com\//;

export function assertApiUrl(url: string | undefined): string {
  if (!url || !ALLOWED_API.test(url))
    throw new Error(`Invalid NEXT_PUBLIC_API_URL: "${url}"`);
  return url;
}

export function assertS3Url(url: string): string {
  if (!ALLOWED_S3.test(url))
    throw new Error('Untrusted S3 upload URL rejected');
  return url;
}
