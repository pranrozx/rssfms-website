
export const generateMetaTags = ({ title, description, keywords, image, url }) => {
  return {
    title,
    description,
    keywords,
    'og:title': title,
    'og:description': description,
    'og:image': image,
    'og:url': url,
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image,
    canonical: url,
    charset: 'utf-8',
    viewport: 'width=device-width, initial-scale=1'
  };
};
