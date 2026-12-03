import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'bluethread.cart'

const CartContext = createContext(null)

function readStoredCart() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const addItem = useCallback((product, options = {}) => {
    const size = options.size || 'M'
    const quantity = Math.max(1, options.quantity || 1)
    const key = `${product.id}-${size}`

    setItems((previous) => {
      const existing = previous.find((item) => item.key === key)
      if (existing) {
        return previous.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }
      return [
        ...previous,
        {
          key,
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          size,
          quantity,
        },
      ]
    })

    setIsOpen(true)
  }, [])

  const updateQuantity = useCallback((key, quantity) => {
    setItems((previous) =>
      previous.flatMap((item) => {
        if (item.key !== key) return [item]
        if (quantity < 1) return []
        return [{ ...item, quantity }]
      }),
    )
  }, [])

  const removeItem = useCallback((key) => {
    setItems((previous) => previous.filter((item) => item.key !== key))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const count = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0)

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      isOpen,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, count, subtotal, isOpen, openCart, closeCart, addItem, updateQuantity, removeItem, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside a CartProvider')
  return context
}
