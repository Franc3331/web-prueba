import { shopifyFetch } from './index';

export async function getShopifyProducts() {
  const query = `
    query getProducts {
      products(first: 10) {
        edges {
          node {
            id
            title
            handle
            description
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 1) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
          }
        }
      }
    }
  `;

  const response = await shopifyFetch<any>({ query });
  
  return response.body.data.products.edges.map((edge: any) => {
    const product = edge.node;
    return {
      id: product.id,
      name: product.title,
      handle: product.handle,
      description: product.description,
      price: parseFloat(product.priceRange.minVariantPrice.amount),
      image: product.images.edges[0]?.node.url || '/keyboard.png'
    };
  });
}

export async function getProductsByCollection(collectionHandle: string) {
  const query = `
    query getCollectionProducts($handle: String!) {
      collection(handle: $handle) {
        products(first: 10) {
          edges {
            node {
              id
              title
              handle
              description
              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
              }
              images(first: 1) {
                edges {
                  node {
                    url
                    altText
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const response = await shopifyFetch<any>({ 
    query, 
    variables: { handle: collectionHandle } 
  });
  
  if (!response.body.data.collection) return [];

  return response.body.data.collection.products.edges.map((edge: any) => {
    const product = edge.node;
    return {
      id: product.id,
      name: product.title,
      handle: product.handle,
      description: product.description,
      price: parseFloat(product.priceRange.minVariantPrice.amount),
      image: product.images.edges[0]?.node.url || '/keyboard.png'
    };
  });
}
