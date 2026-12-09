import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [carrito, setCarrito] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('autofix_carrito')) || [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('autofix_carrito', JSON.stringify(carrito));
    }, [carrito]);

    const agregarProducto = (producto, cantidad = 1) => {
        if (!producto || producto.stock <= 0) {
            return { ok: false, mensaje: 'Este producto no tiene stock disponible.' };
        }
        let resultado = { ok: true, mensaje: 'Producto agregado al carrito.' };

        setCarrito((prev) => {
            const existe = prev.find((item) => item.id === producto.id);
            if (existe) {
                const nuevaCantidad = existe.cantidad + cantidad;
                if (nuevaCantidad > producto.stock) {
                    resultado = {
                        ok: false,
                        mensaje: `Stock máximo alcanzado (${producto.stock} unidades disponibles).`,
                    };
                    return prev;
                }
                return prev.map((item) =>
                    item.id === producto.id ? { ...item, cantidad: nuevaCantidad, stock: producto.stock } : item
                );
            }
            if (cantidad > producto.stock) {
                resultado = {
                    ok: false,
                    mensaje: `Solo hay ${producto.stock} unidades en stock.`,
                };
                return prev;
            }
            return [...prev, { ...producto, cantidad }];
        });

        return resultado;
    };

    const actualizarCantidad = (id, nuevaCantidad) => {
        if (nuevaCantidad <= 0) {
            eliminarProducto(id);
            return;
        }
        setCarrito((prev) =>
            prev.map((item) => {
                if (item.id !== id) return item;
                const tope = Math.min(nuevaCantidad, item.stock);
                return { ...item, cantidad: tope };
            })
        );
    };

    const eliminarProducto = (id) => {
        setCarrito((prev) => prev.filter((item) => item.id !== id));
    };

    const vaciarCarrito = () => setCarrito([]);

    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    const iva = Math.round(subtotal * 0.19);
    const total = subtotal + iva;

    return (
        <CartContext.Provider
            value={{
                carrito,
                agregarProducto,
                actualizarCantidad,
                eliminarProducto,
                vaciarCarrito,
                totalItems,
                subtotal,
                iva,
                total,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);