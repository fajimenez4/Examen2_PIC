import { LitElement, html, css } from 'lit';

export class ComponenteBtn extends LitElement {

    static properties = {
        texto: { type: String },
        accion: { type: String }
    };

    constructor() {
        super();
        this.texto = '';
        this.accion = '';
    }

    static styles = css`
    button {
      padding: 6px 12px;
      margin: 4px;
      cursor: pointer;
      font-size: 14px;
    }
  `;

    _emitirEvento() {
        this.dispatchEvent(
            new CustomEvent('accion-btn', {
                detail: this.accion,
                bubbles: true,
                composed: true
            })
        );
    }

    render() {
        return html`
      <button @click=${() => this._emitirEvento()}>
        ${this.texto}
      </button>
    `;
    }
}

customElements.define('componente-btn', ComponenteBtn);
