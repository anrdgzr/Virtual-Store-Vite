import { create } from "zustand";
import { persist } from "zustand/middleware";
import { produce } from "immer";

const calcularCantidadVariantes = (variantes) =>
    variantes.reduce((acc, v) => acc + Number(v.cantidad || 0), 0);

const useCartStore = create(
    persist(
        (set) => ({
            cart: [],
            open: false,

            actions: {
                addToCart: (product, variantes) =>
                    set(
                        produce((state) => {
                            const existing = state.cart.find((item) => item.id === (product._id || product.id));

                            if (existing) {
                                variantes.forEach((variante) => {
                                    const existingVariant = existing.variantes.find(
                                        (v) => v.sku === variante.sku
                                    );

                                    if (existingVariant) {
                                        existingVariant.cantidad += Number(variante.cantidad);
                                    } else {
                                        existing.variantes.push({
                                            sku: variante.sku,
                                            atributo: variante.atributo,
                                            cantidad: Number(variante.cantidad),
                                        });
                                    }
                                });

                                existing.totalCantidad = calcularCantidadVariantes(existing.variantes);
                                existing.subtotal = existing.precioBase * existing.totalCantidad;
                            } else {
                                const variantesNormalizadas = variantes.map((v) => ({
                                    sku: v.sku,
                                    atributo: v.atributo,
                                    cantidad: Number(v.cantidad),
                                }));

                                const totalCantidad = calcularCantidadVariantes(variantesNormalizadas);

                                state.cart.push({
                                    id: product._id || product.id,
                                    nombre: product.nombre,
                                    imagenes: product.imagenes,
                                    marca: product.marca,
                                    precioBase: product.precioBase,
                                    variantes: variantesNormalizadas,
                                    totalCantidad,
                                    subtotal: product.precioBase * totalCantidad,
                                });
                            }
                        })
                    ),

                removeFromCart: (id) =>
                    set(
                        produce((state) => {
                            state.cart = state.cart.filter((item) => item.id !== id);
                        })
                    ),

                clearCart: () =>
                    set(
                        produce((state) => {
                            state.cart = [];
                        })
                    ),
                setOpen: (value) =>
                    set(
                        produce((state) => {
                            state.open = value;
                        })
                    ),

                setGeneralValue: (key, value) =>
                    set(
                        produce((state) => {
                            state[key] = value;
                        })
                    ),
            },
        }),
        {
            name: "tactical-cart-storage",
            partialize: (state) => ({ cart: state.cart })
        }
    )
);

// HOOKS
export const useCartStoreData = () => useCartStore((state) => state.cart);
export const useCartStoreOpen = () => useCartStore((state) => state.open);
export const useCartStoreAddToCart = () => useCartStore((state) => state.actions.addToCart);
export const useCartStoreRemoveFromCart = () => useCartStore((state) => state.actions.removeFromCart);
export const useCartStoreClearCart = () => useCartStore((state) => state.actions.clearCart);
export const useCartStoreSetGenValue = () => useCartStore((state) => state.actions.setGeneralValue);
export const useCartStoreSetOpen = () => useCartStore((state) => state.actions.setOpen);

export const useCartStoreGetTotal = () =>
    useCartStore((state) =>
        state.cart.reduce((total, item) => total + (item.subtotal || 0), 0)
    );

export const useCartStoreGetItemCount = () =>
    useCartStore((state) =>
        state.cart.reduce((total, item) => {
            const cantidadVariantes = item.variantes?.reduce(
                (subTotal, variante) => subTotal + Number(variante.cantidad || 0),
                0
            ) || 0;
            return total + cantidadVariantes;
        }, 0)
    );