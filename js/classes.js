export class Cliente {
  constructor(nome, email, _id = null) {
    this.nome = nome;
    this.email = email;
    this._id = _id;
  }

  static fromAPI(data) {
    return new Cliente(data.nome, data.email, data._id);
  }

  toJSON() {
    return {
      nome: this.nome,
      email: this.email
    };
  }
}
