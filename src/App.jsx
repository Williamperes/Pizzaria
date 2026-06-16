import { useMemo, useState } from 'react';
import { categories, extras, menuItems, sizeOptions, storeConfig } from './data.js';

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function createCartKey({ productId, size, extrasIds, observation }) {
  return `${productId}-${size}-${extrasIds.sort().join('.')}-${observation.trim().toLowerCase()}`;
}

function Header({ cartCount, onOpenCart }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-content">
        <a href="#home" className="brand" aria-label="Página inicial">
          <span className="brand-icon">🍕</span>
          <div>
            <strong>{storeConfig.name}</strong>
            <small>{storeConfig.openingHours}</small>
          </div>
        </a>

        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Abrir menu">
          ☰
        </button>

        <nav className={open ? 'open' : ''}>
          <a href="#cardapio" onClick={() => setOpen(false)}>Cardápio</a>
          <a href="#promocoes" onClick={() => setOpen(false)}>Promoções</a>
          <a href="#sobre" onClick={() => setOpen(false)}>Sobre</a>
          <a href="#contato" onClick={() => setOpen(false)}>Contato</a>
        </nav>

        <button className="cart-button" onClick={onOpenCart}>
          🛒 <span>{cartCount}</span>
        </button>
      </div>
    </header>
  );
}

function Hero({ onScrollMenu }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-text">
          <span className="eyebrow">Delivery artesanal</span>
          <h1>Pizza quentinha, massa crocante e sabor de pizzaria de verdade.</h1>
          <p>{storeConfig.slogan} Monte seu pedido, escolha adicionais e finalize direto pelo WhatsApp.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={onScrollMenu}>Ver cardápio</button>
            <a className="secondary-btn" href={`https://wa.me/${storeConfig.whatsappNumber}`} target="_blank" rel="noreferrer">
              Falar no WhatsApp
            </a>
          </div>
          <div className="hero-badges">
            <span>🚚 Entrega rápida</span>
            <span>🔥 Forno quente</span>
            <span>⭐ Ingredientes selecionados</span>
          </div>
        </div>
        <div className="hero-card">
          <img
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80"
            alt="Pizza artesanal"
          />
          <div className="floating-offer">
            <strong>10% OFF</strong>
            <span>em pedidos pelo site</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function PromoSection() {
  return (
    <section className="promos" id="promocoes">
      <div className="container promo-grid">
        <article>
          <span>🔥 Promoção</span>
          <h3>Combo família</h3>
          <p>2 pizzas grandes + refrigerante 2L com entrega grátis acima de {formatCurrency(storeConfig.freeDeliveryFrom)}.</p>
        </article>
        <article>
          <span>🎁 Cupom</span>
          <h3>Use PIZZA10</h3>
          <p>Ganhe 10% de desconto no carrinho para pedidos finalizados pelo WhatsApp.</p>
        </article>
        <article>
          <span>⏱️ Agilidade</span>
          <h3>Preparo rápido</h3>
          <p>Pedido organizado com tamanho, adicionais, endereço e forma de pagamento.</p>
        </article>
      </div>
    </section>
  );
}

function ProductCard({ item, onSelect }) {
  return (
    <article className="product-card">
      {item.highlight && <span className="tag">Mais vendida</span>}
      <img src={item.image} alt={item.name} />
      <div className="product-info">
        <div className="product-top">
          <h3>{item.name}</h3>
          <strong>{formatCurrency(item.price)}</strong>
        </div>
        <p>{item.description}</p>
        <button onClick={() => onSelect(item)}>Adicionar</button>
      </div>
    </article>
  );
}

function MenuSection({ onSelectProduct }) {
  const [category, setCategory] = useState('todas');
  const [search, setSearch] = useState('');

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCategory = category === 'todas' || item.category === category;
      const text = `${item.name} ${item.description}`.toLowerCase();
      const matchSearch = text.includes(search.trim().toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [category, search]);

  return (
    <section className="menu-section" id="cardapio">
      <div className="container">
        <div className="section-heading">
          <span>Cardápio online</span>
          <h2>Escolha sua pizza</h2>
          <p>Selecione tamanho, adicionais e observações antes de colocar no carrinho.</p>
        </div>

        <div className="menu-toolbar">
          <div className="category-list">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={cat.id === category ? 'active' : ''}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <input
            type="search"
            placeholder="Buscar sabor..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="product-grid">
          {filteredItems.map((item) => (
            <ProductCard key={item.id} item={item} onSelect={onSelectProduct} />
          ))}
        </div>

        {!filteredItems.length && <div className="empty-state">Nenhum item encontrado no cardápio.</div>}
      </div>
    </section>
  );
}

function ProductModal({ product, onClose, onAdd }) {
  const [size, setSize] = useState(product?.noSize ? 'UN' : 'G');
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [observation, setObservation] = useState('');

  if (!product) return null;

  const selectedSize = sizeOptions.find((item) => item.id === size);
  const basePrice = product.noSize ? product.price : product.price * (selectedSize?.multiplier || 1);
  const extrasPrice = extras
    .filter((extra) => selectedExtras.includes(extra.id))
    .reduce((sum, extra) => sum + extra.price, 0);
  const unitPrice = basePrice + extrasPrice;
  const total = unitPrice * quantity;

  function toggleExtra(extraId) {
    setSelectedExtras((current) =>
      current.includes(extraId) ? current.filter((id) => id !== extraId) : [...current, extraId]
    );
  }

  function handleAdd() {
    onAdd({
      productId: product.id,
      name: product.name,
      image: product.image,
      size,
      sizeLabel: product.noSize ? 'Unidade' : selectedSize.label,
      extrasIds: selectedExtras,
      extrasNames: extras.filter((extra) => selectedExtras.includes(extra.id)).map((extra) => extra.name),
      observation,
      quantity,
      unitPrice,
      key: createCartKey({ productId: product.id, size, extrasIds: selectedExtras, observation })
    });
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="product-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="modal-content">
          <span className="eyebrow">Personalize seu pedido</span>
          <h2>{product.name}</h2>
          <p>{product.description}</p>

          {!product.noSize && (
            <div className="option-block">
              <h4>Tamanho</h4>
              <div className="size-list">
                {sizeOptions.map((option) => (
                  <button
                    key={option.id}
                    className={size === option.id ? 'active' : ''}
                    onClick={() => setSize(option.id)}
                  >
                    <strong>{option.label}</strong>
                    <small>{option.slices}</small>
                  </button>
                ))}
              </div>
            </div>
          )}

          {!product.noSize && (
            <div className="option-block">
              <h4>Adicionais</h4>
              <div className="extras-list">
                {extras.map((extra) => (
                  <label key={extra.id}>
                    <input
                      type="checkbox"
                      checked={selectedExtras.includes(extra.id)}
                      onChange={() => toggleExtra(extra.id)}
                    />
                    <span>{extra.name}</span>
                    <strong>+ {formatCurrency(extra.price)}</strong>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="option-block">
            <h4>Observação</h4>
            <textarea
              placeholder="Ex.: sem cebola, massa bem assada, cortar em mais pedaços..."
              value={observation}
              onChange={(event) => setObservation(event.target.value)}
            />
          </div>

          <div className="modal-footer">
            <div className="quantity-control">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <div className="modal-price">
              <small>Total</small>
              <strong>{formatCurrency(total)}</strong>
            </div>
            <button className="primary-btn" onClick={handleAdd}>Adicionar ao carrinho</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, cart, onClose, onIncrease, onDecrease, onRemove, onClear, totals, onCheckout }) {
  return (
    <aside className={`cart-drawer ${open ? 'open' : ''}`}>
      <div className="cart-header">
        <div>
          <h2>Seu pedido</h2>
          <span>{cart.length} item(ns) no carrinho</span>
        </div>
        <button onClick={onClose}>×</button>
      </div>

      <div className="cart-list">
        {!cart.length && <div className="empty-cart">Seu carrinho está vazio.</div>}
        {cart.map((item) => (
          <div className="cart-item" key={item.key}>
            <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <strong>{item.name}</strong>
              <small>{item.sizeLabel}</small>
              {!!item.extrasNames.length && <small>{item.extrasNames.join(', ')}</small>}
              {item.observation && <small>Obs.: {item.observation}</small>}
              <span>{formatCurrency(item.unitPrice)}</span>
            </div>
            <div className="cart-actions">
              <button onClick={() => onDecrease(item.key)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => onIncrease(item.key)}>+</button>
              <button className="remove" onClick={() => onRemove(item.key)}>🗑</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div><span>Subtotal</span><strong>{formatCurrency(totals.subtotal)}</strong></div>
        <div><span>Desconto</span><strong>- {formatCurrency(totals.discount)}</strong></div>
        <div><span>Entrega</span><strong>{totals.deliveryFee === 0 ? 'Grátis' : formatCurrency(totals.deliveryFee)}</strong></div>
        <div className="total"><span>Total</span><strong>{formatCurrency(totals.total)}</strong></div>
        <button className="primary-btn" disabled={!cart.length} onClick={onCheckout}>Finalizar pedido</button>
        {!!cart.length && <button className="ghost-btn" onClick={onClear}>Limpar carrinho</button>}
      </div>
    </aside>
  );
}

function Checkout({ cart, totals, fulfillmentType, setFulfillmentType }) {
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '', reference: '' });
  const [payment, setPayment] = useState('Pix');
  const [changeFor, setChangeFor] = useState('');
  const [coupon, setCoupon] = useState('PIZZA10');

  function updateCustomer(field, value) {
    setCustomer((current) => ({ ...current, [field]: value }));
  }

  function buildMessage() {
    const items = cart.map((item) => {
      const extrasText = item.extrasNames.length ? `\n   Adicionais: ${item.extrasNames.join(', ')}` : '';
      const obsText = item.observation ? `\n   Obs.: ${item.observation}` : '';
      return `• ${item.quantity}x ${item.name} (${item.sizeLabel}) - ${formatCurrency(item.unitPrice * item.quantity)}${extrasText}${obsText}`;
    }).join('\n');

    const addressText = fulfillmentType === 'delivery'
      ? `Endereço: ${customer.address}\nReferência: ${customer.reference || 'Não informado'}`
      : 'Retirada no balcão';

    return `Olá! Quero finalizar meu pedido na ${storeConfig.name}.\n\n` +
      `Cliente: ${customer.name}\nTelefone: ${customer.phone}\n${addressText}\n\n` +
      `Itens:\n${items}\n\n` +
      `Subtotal: ${formatCurrency(totals.subtotal)}\n` +
      `Desconto: - ${formatCurrency(totals.discount)}\n` +
      `Entrega: ${totals.deliveryFee === 0 ? 'Grátis' : formatCurrency(totals.deliveryFee)}\n` +
      `Total: ${formatCurrency(totals.total)}\n\n` +
      `Pagamento: ${payment}${payment === 'Dinheiro' && changeFor ? `\nTroco para: ${formatCurrency(changeFor)}` : ''}\n` +
      `Cupom informado: ${coupon || 'Nenhum'}`;
  }

  function handleFinish(event) {
    event.preventDefault();
    if (!cart.length) return alert('Adicione pelo menos um item ao carrinho.');
    if (!customer.name || !customer.phone) return alert('Informe nome e telefone.');
    if (fulfillmentType === 'delivery' && !customer.address) return alert('Informe o endereço para entrega.');
    const text = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/${storeConfig.whatsappNumber}?text=${text}`, '_blank');
  }

  return (
    <section className="checkout" id="checkout">
      <div className="container checkout-grid">
        <div>
          <div className="section-heading left">
            <span>Finalização</span>
            <h2>Dados para o pedido</h2>
            <p>Preencha os dados e envie tudo organizado direto para o WhatsApp da pizzaria.</p>
          </div>
          <form className="checkout-form" onSubmit={handleFinish}>
            <div className="form-row">
              <input placeholder="Nome" value={customer.name} onChange={(e) => updateCustomer('name', e.target.value)} />
              <input placeholder="Telefone" value={customer.phone} onChange={(e) => updateCustomer('phone', e.target.value)} />
            </div>

            <div className="delivery-toggle">
              <button type="button" className={fulfillmentType === 'delivery' ? 'active' : ''} onClick={() => setFulfillmentType('delivery')}>Entrega</button>
              <button type="button" className={fulfillmentType === 'pickup' ? 'active' : ''} onClick={() => setFulfillmentType('pickup')}>Retirada</button>
            </div>

            {fulfillmentType === 'delivery' && (
              <>
                <input placeholder="Endereço completo" value={customer.address} onChange={(e) => updateCustomer('address', e.target.value)} />
                <input placeholder="Ponto de referência" value={customer.reference} onChange={(e) => updateCustomer('reference', e.target.value)} />
              </>
            )}

            <div className="form-row">
              <select value={payment} onChange={(e) => setPayment(e.target.value)}>
                <option>Pix</option>
                <option>Cartão na entrega</option>
                <option>Dinheiro</option>
              </select>
              <input placeholder="Cupom" value={coupon} onChange={(e) => setCoupon(e.target.value.toUpperCase())} />
            </div>

            {payment === 'Dinheiro' && (
              <input placeholder="Troco para quanto?" value={changeFor} onChange={(e) => setChangeFor(e.target.value)} />
            )}

            {payment === 'Pix' && <div className="pix-box">Chave Pix: <strong>{storeConfig.pixKey}</strong></div>}

            <button className="primary-btn full" type="submit">Finalizar pelo WhatsApp</button>
          </form>
        </div>

        <div className="checkout-summary">
          <h3>Resumo</h3>
          {cart.map((item) => (
            <div className="summary-item" key={item.key}>
              <span>{item.quantity}x {item.name}</span>
              <strong>{formatCurrency(item.unitPrice * item.quantity)}</strong>
            </div>
          ))}
          <hr />
          <div><span>Subtotal</span><strong>{formatCurrency(totals.subtotal)}</strong></div>
          <div><span>Desconto</span><strong>- {formatCurrency(totals.discount)}</strong></div>
          <div><span>Entrega</span><strong>{totals.deliveryFee === 0 ? 'Grátis' : formatCurrency(totals.deliveryFee)}</strong></div>
          <div className="summary-total"><span>Total</span><strong>{formatCurrency(totals.total)}</strong></div>
        </div>
      </div>
    </section>
  );
}

function AboutContact() {
  return (
    <>
      <section className="about" id="sobre">
        <div className="container about-grid">
          <div>
            <span className="eyebrow">Sobre a pizzaria</span>
            <h2>Tradição, forno quente e pedido sem complicação.</h2>
            <p>
              A {storeConfig.name} trabalha com massas artesanais, molho preparado na casa e ingredientes selecionados.
              O cardápio online facilita a montagem do pedido e envia tudo direto para atendimento no WhatsApp.
            </p>
          </div>
          <div className="about-card">
            <strong>{storeConfig.phone}</strong>
            <span>{storeConfig.address}</span>
            <span>{storeConfig.openingHours}</span>
          </div>
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="container contact-card">
          <div>
            <span className="eyebrow">Contato</span>
            <h2>Fale com a pizzaria</h2>
            <p>Tire dúvidas, acompanhe seu pedido ou solicite atendimento direto pelo WhatsApp.</p>
          </div>
          <a className="primary-btn" href={`https://wa.me/${storeConfig.whatsappNumber}`} target="_blank" rel="noreferrer">Abrir WhatsApp</a>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [fulfillmentType, setFulfillmentType] = useState('delivery');

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const discount = subtotal > 0 ? subtotal * (storeConfig.discountPercent / 100) : 0;
    const deliveryFee = fulfillmentType === 'pickup' || subtotal >= storeConfig.freeDeliveryFrom || subtotal === 0 ? 0 : storeConfig.deliveryFee;
    const total = Math.max(0, subtotal - discount + deliveryFee);
    return { subtotal, discount, deliveryFee, total };
  }, [cart, fulfillmentType]);

  function addToCart(item) {
    setCart((current) => {
      const existing = current.find((cartItem) => cartItem.key === item.key);
      if (existing) {
        return current.map((cartItem) =>
          cartItem.key === item.key ? { ...cartItem, quantity: cartItem.quantity + item.quantity } : cartItem
        );
      }
      return [...current, item];
    });
    setCartOpen(true);
  }

  function increase(key) {
    setCart((current) => current.map((item) => item.key === key ? { ...item, quantity: item.quantity + 1 } : item));
  }

  function decrease(key) {
    setCart((current) => current
      .map((item) => item.key === key ? { ...item, quantity: item.quantity - 1 } : item)
      .filter((item) => item.quantity > 0));
  }

  function scrollMenu() {
    document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' });
  }

  function goCheckout() {
    setCartOpen(false);
    setTimeout(() => document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' }), 100);
  }

  return (
    <>
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <main>
        <Hero onScrollMenu={scrollMenu} />
        <PromoSection />
        <MenuSection onSelectProduct={setSelectedProduct} />
        <Checkout
          cart={cart}
          totals={totals}
          fulfillmentType={fulfillmentType}
          setFulfillmentType={setFulfillmentType}
        />
        <AboutContact />
      </main>
      <footer>
        <div className="container footer-content">
          <strong>🍕 {storeConfig.name}</strong>
          <span>{storeConfig.address}</span>
          <span>{storeConfig.openingHours}</span>
        </div>
      </footer>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onIncrease={increase}
        onDecrease={decrease}
        onRemove={(key) => setCart((current) => current.filter((item) => item.key !== key))}
        onClear={() => setCart([])}
        totals={totals}
        onCheckout={goCheckout}
      />
      {cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)} />}
    </>
  );
}
