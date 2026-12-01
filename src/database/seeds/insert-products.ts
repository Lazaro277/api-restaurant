import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    await knex("products").del();

    await knex("products").insert([
        { name: "Pão de alho", price: "12.90" },
        { name: "Bolinho de bacalhau", price: "24.90" },
        { name: "Pastel de carne", price: "8.50" },
        { name: "Batata frita", price: "18.90" },
        { name: "Onion rings", price: "19.90" },
        { name: "Camarão empanado", price: "39.90" },
        { name: "Salada caesar", price: "32.90" },
        { name: "Salada verde", price: "26.90" },
        { name: "Feijoada", price: "49.90" },
        { name: "Bife à cavalo", price: "54.90" },
        { name: "Frango à passarinho", price: "44.90" },
        { name: "Parmegiana de frango", price: "46.90" },
        { name: "Parmegiana de carne", price: "52.90" },
        { name: "Picadinho", price: "38.90" },
        { name: "Moqueca de peixe", price: "58.90" },
        { name: "Filé mignon ao molho madeira", price: "69.90" },
        { name: "Lasanha à bolonhesa", price: "42.90" },
        { name: "Espaguete ao alho e óleo", price: "34.90" },
        { name: "Risoto de camarão", price: "56.90" },
        { name: "Pizza margherita", price: "48.90" },
        { name: "Pizza portuguesa", price: "52.90" },
        { name: "Hambúrguer artesanal", price: "39.90" },
        { name: "Suco de laranja", price: "9.90" },
        { name: "Refrigerante lata", price: "7.50" },
        { name: "Água mineral", price: "5.50" },
        { name: "Tiramisu", price: "18.90" },
        { name: "Pudim de leite", price: "14.90" },
    ]);
};
