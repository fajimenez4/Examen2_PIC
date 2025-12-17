import { LitElement, html, css } from 'lit';
import './component_btn';

export class ProductoCard extends LitElement {

    static properties = {
        nombre: { type: String },
        precio: { type: Number },
        cantidad: { type: Number }
    };

    constructor() {
        super();
        this.nombre = 'Producto';
        this.precio = 0;
        this.cantidad = 1;
    }

    static styles = css`
        .card {
        border: 1px solid #ccc;
        padding: 16px;
        width: 260px;
        font-family: Arial, sans-serif;
        }
        .total {
        font-weight: bold;
        margin-top: 10px;
        }
    `;

    _manejarAccion = (e) => {
        if (e.detail === 'sumar') {
            this.cantidad++;
        }

        if (e.detail === 'restar' && this.cantidad > 1) {
            this.cantidad--;
        }
    };

    render() {
        return html`
        <div class="card" @accion-btn=${this._manejarAccion}>
            <h3>${this.nombre}</h3>
            <p>Precio unitario: $${this.precio}</p>
            <p>Cantidad: ${this.cantidad}</p>

            <componente-btn texto="+ Aumentar" accion="sumar"></componente-btn>
            <componente-btn texto="- Disminuir" accion="restar"></componente-btn>

            <p class="total">Total: $${this.precio * this.cantidad}</p>
        </div>
        `;
    }
}

customElements.define('producto-card', ProductoCard);
