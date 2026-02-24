export const getImagePath = (path: string) => {
  // I production build, tilføj /portfolio prefix
  // I development, brug relative path
  const isProd = process.env.NODE_ENV === 'production';
  return isProd ? `/portfolio${path}` : path;
};