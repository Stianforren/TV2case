
/**
 *   max width for image -- for large screens
 */
export const MaxWidthMap : Record<string, string> = {
    '32:9': "60rem",
    '16:9' : "30rem"
}

/**
 * set width of element to wanted size -- to make the page apear similer for different screensizes
 */
export const WidthMap : Record<string, string> = {
    '32:9': "80vw",
    '16:9' : "30vw"
}

/**
 * 
 * @param originalImageSRC - original image
 * @param maxWidth - max width for given image
 * @returns correct image type (list or poster) based on the maxWidth, along with scaling if needed
 */
export function getImageSrc(originalImageSRC : string, maxWidth : string) : string {
    if (maxWidth === '15rem') return `${originalImageSRC}?location=moviePoster`
    if (maxWidth === '60rem') return `${originalImageSRC}?width=3200&height=900`
    return originalImageSRC
}