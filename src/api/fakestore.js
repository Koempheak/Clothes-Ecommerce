const BASE_URL =
  (import.meta.env && import.meta.env.VITE_API_BASE_URL) || 'https://fakestoreapi.com'

/** Only these Fake Store API categories belong to a clothing store. */
export const CLOTHING_CATEGORIES = ["men's clothing", "women's clothing"]

export const CATEGORY_SLUGS = {
  "men's clothing": 'mens',
  "women's clothing": 'womens',
}

const SLUG_TO_CATEGORY = Object.fromEntries(
  Object.entries(CATEGORY_SLUGS).map(([category, slug]) => [slug, category]),
)

export function slugForCategory(category) {
  return CATEGORY_SLUGS[category] || null
}

export function categoryFromSlug(slug) {
  return SLUG_TO_CATEGORY[slug] || null
}

/** Translation key for a category name. */
export function categoryLabelKey(category) {
  return category === "men's clothing" ? 'categories.men' : 'categories.women'
}

async function request(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal })
  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}`)
  }
  return response.json()
}

export function isClothing(product) {
  return CLOTHING_CATEGORIES.includes(product.category)
}

export function fetchProducts(signal) {
  return request('/products', signal)
}

export function fetchProduct(id, signal) {
  return request(`/products/${id}`, signal)
}

export function fetchCategories(signal) {
  return request('/products/categories', signal)
}

export function fetchProductsByCategory(category, signal) {
  return request(`/products/category/${encodeURIComponent(category)}`, signal)
}

/** All clothing products (men's and women's), sorted by rating for a "featured" feel. */
export async function fetchClothingProducts(signal) {
  const products = await request('/products', signal)
  return products.filter(isClothing)
}

export async function fetchRelatedProducts(category, excludeId, limit = 4, signal) {
  const products = await request(`/products/category/${encodeURIComponent(category)}`, signal)
  return products.filter((product) => product.id !== Number(excludeId)).slice(0, limit)
}
