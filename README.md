# 🍕 Pizzaria React Delivery

Projeto de **site completo para pizzaria** desenvolvido em **React.js com Vite**, com cardápio online, carrinho de compras, seleção de tamanho, adicionais, checkout, pagamento simulado e finalização pelo WhatsApp.

---

## 📌 Visão geral

O projeto foi convertido de uma estrutura HTML/JavaScript tradicional para uma aplicação moderna em **React.js**, utilizando componentes reutilizáveis, estado com `useState`, cálculos com `useMemo` e fluxo de pedido organizado.

É uma base pronta para pizzarias, restaurantes, lanchonetes ou aulas de React com foco em projeto real.

---

## ✨ Funcionalidades implementadas

- Página inicial com banner comercial;
- Cardápio com categorias;
- Busca por sabor;
- Cards de produtos;
- Modal de personalização do pedido;
- Escolha de tamanho da pizza;
- Adicionais pagos;
- Campo de observação;
- Carrinho lateral;
- Aumentar, diminuir e remover itens;
- Cálculo de subtotal, desconto, entrega e total;
- Entrega ou retirada no balcão;
- Frete grátis acima de valor configurado;
- Área de checkout;
- Formulário com nome, telefone, endereço e referência;
- Pagamento simulado por Pix, cartão na entrega ou dinheiro;
- Campo de cupom;
- Finalização do pedido pelo WhatsApp;
- Layout responsivo.

---

## 🧰 Tecnologias utilizadas

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Google Fonts

---

## 📁 Estrutura

```txt
pizzaria-react/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── data.js
    ├── main.jsx
    └── styles.css
```

---

## 🚀 Como executar

```bash
npm install
npm run dev
```

Acesse no navegador:

```txt
http://localhost:5173
```

---

## 🏗️ Build de produção

```bash
npm run build
npm run preview
```

---

## ⚙️ Onde alterar dados da pizzaria

Edite o arquivo:

```txt
src/data.js
```

Nesse arquivo você pode alterar:

- nome da pizzaria;
- telefone;
- endereço;
- número do WhatsApp;
- taxa de entrega;
- valor mínimo para frete grátis;
- chave Pix;
- horários de funcionamento;
- categorias;
- sabores;
- preços;
- imagens;
- adicionais.

### Alterar WhatsApp

Procure por:

```js
whatsappNumber: '5548999999999'
```

Use o formato:

```txt
55 + DDD + número
```

Exemplo:

```js
whatsappNumber: '55489988887777'
```

---

## 💳 Pagamento

O pagamento é **simulado no front-end**. O sistema monta a mensagem do pedido e envia para o WhatsApp.

Para pagamento real, seria necessário integrar com:

- Mercado Pago;
- Stripe;
- PagSeguro;
- Pagar.me;
- Efí/Gerencianet.

---

## 🌐 Deploy

Pode publicar em:

- Vercel;
- Netlify;
- GitHub Pages;
- Render.

Configuração padrão:

```txt
Build command: npm run build
Output directory: dist
```

---


## Imagens locais

As imagens do cardápio foram ajustadas para usar arquivos locais em SVG dentro de:

```txt
public/images
```

Isso evita erro quando algum link externo de imagem sair do ar ou bloquear acesso.

Exemplo de uso no React:

```js
image: '/images/pepperoni.svg'
```
