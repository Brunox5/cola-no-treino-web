const LEGACY_COVER_IMAGES: Record<string, string> = {
  "https://gw8hy3fdcv.ufs.sh/f/ccoBDpLoAPCO3y8pQ6GBg8iqe9pP2JrHjwd1nfKtVSQskI0v":
    "/covers/forca-superiores.jpg",
  "https://gw8hy3fdcv.ufs.sh/f/ccoBDpLoAPCOW3fJmqZe4yoUcwvRPQa8kmFprzNiC30hqftL":
    "/covers/forca-superior-corre.jpg",
  "https://gw8hy3fdcv.ufs.sh/f/ccoBDpLoAPCOgCHaUgNGronCvXmSzAMs1N3KgLdE5yHT6Ykj":
    "/covers/potencia-pernas.jpg",
  "https://gw8hy3fdcv.ufs.sh/f/ccoBDpLoAPCO85RVu3morROwZk5NPhs1jzH7X8TyEvLUCGxY":
    "/covers/atletico-corpo-inteiro.jpg",
};

export const REST_DAY_COVER_IMAGE = "/covers/descanso-praia.jpg";

export function resolveWorkoutCoverImage(coverImageUrl?: string | null) {
  if (!coverImageUrl) return undefined;
  return LEGACY_COVER_IMAGES[coverImageUrl] ?? coverImageUrl;
}
