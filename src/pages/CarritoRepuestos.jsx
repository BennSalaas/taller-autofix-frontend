import { useEffect, useState } from "react";

const REPUESTOS = [
    { id: 1, nombre: "Filtro de aceite", precio: 8990 },
    { id: 2, nombre: "Pastillas de freno delanteras", precio: 24990 },
    { id: 3, nombre: "Bujías iridio (set 4)", precio: 31990 },
    { id: 4, nombre: "Filtro de aire motor", precio: 12990 },
];

export default function CarritoRepuestos() {
    const [carrito, setCarrito] = useState(() => {
        try {
            const saved = localStorage.getItem("carrito_repuestos");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [mensaje, setMensaje] = useState("");

    useEffect(() => {
        localStorage.setItem("carrito_repuestos", JSON.stringify(carrito));
    }, [carrito]);

    const agregar = (item) => {
        setMensaje("");
        setCarrito((prev) => {
            const existe = prev.find((i) => i.id === item.id);
            if (existe) {
                return prev.map((i) =>
                    i.id === item.id ? { ...i, cantidad: i.cantidad + 1 } : i
                );
            }
            return [...prev, { ...item, cantidad: 1 }];
        });
    };

    const cambiarCantidad = (id, delta) => {
        setCarrito((prev) =>
            prev
                .map((i) => (i.id === id ? { ...i, cantidad: i.cantidad + delta } : i))
                .filter((i) => i.cantidad > 0)
        );
    };

    const eliminar = (id) => {
        setCarrito((prev) => prev.filter((i) => i.id !== id));
    };

    const vaciar = () => {
        setCarrito([]);
        localStorage.removeItem("carrito_repuestos");
    };

    const total = carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

    const confirmarCompra = () => {
        if (carrito.length === 0) {
            setMensaje("El carrito está vacío.");
            return;
        }
        vaciar();
        setMensaje("Compra registrada correctamente.");
    };

    return (
        <div>
            <h2>Repuestos</h2>
            <ul>
                {REPUESTOS.map((item) => (
                    <li key={item.id}>
            <span>
              {item.nombre} — ${item.precio.toLocaleString("es-CL")}
            </span>
                        <button type="button" onClick={() => agregar(item)}>
                            Agregar
                        </button>
                    </li>
                ))}
            </ul>

            <h2>Carrito</h2>
            {carrito.length === 0 ? (
                <p>No hay repuestos en el carrito.</p>
            ) : (
                <>
                    <ul>
                        {carrito.map((item) => (
                            <li key={item.id}>
                <span>
                  {item.nombre} x{item.cantidad} ($
                    {(item.precio * item.cantidad).toLocaleString("es-CL")})
                </span>
                                <button type="button" onClick={() => cambiarCantidad(item.id, 1)}>
                                    +
                                </button>
                                <button type="button" onClick={() => cambiarCantidad(item.id, -1)}>
                                    -
                                </button>
                                <button type="button" onClick={() => eliminar(item.id)}>
                                    Quitar
                                </button>
                            </li>
                        ))}
                    </ul>
                    <p>
                        <strong>Total: ${total.toLocaleString("es-CL")}</strong>
                    </p>
                    <button type="button" onClick={confirmarCompra}>
                        Confirmar compra
                    </button>
                    <button type="button" onClick={vaciar}>
                        Vaciar
                    </button>
                </>
            )}

            {mensaje && <div className="text-success small">{mensaje}</div>}
        </div>
    );
}