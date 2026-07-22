import { useState } from 'react';
import { Topbar } from '../components/Topbar';
import { Search, Minus, Plus, Trash2, Printer, Save, CreditCard, Wallet } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  stock: number;
}

export function Billing() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 1, name: 'Rice (1kg)', price: 65, quantity: 2, stock: 150 },
    { id: 2, name: 'Wheat Flour (5kg)', price: 280, quantity: 1, stock: 80 },
    { id: 3, name: 'Sugar (1kg)', price: 45, quantity: 3, stock: 200 },
  ]);

  const [discount, setDiscount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const products = [
    { id: 4, name: 'Cooking Oil (1L)', price: 180, stock: 45 },
    { id: 5, name: 'Tea Powder (250g)', price: 125, stock: 60 },
    { id: 6, name: 'Coffee Powder (200g)', price: 160, stock: 35 },
    { id: 7, name: 'Salt (1kg)', price: 22, stock: 300 },
    { id: 8, name: 'Red Chilli Powder (100g)', price: 85, stock: 90 },
    { id: 9, name: 'Turmeric Powder (100g)', price: 75, stock: 110 },
  ];

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, Math.min(item.stock, item.quantity + delta)) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const addToCart = (product: typeof products[0]) => {
    const existing = cartItems.find(item => item.id === product.id);
    if (existing) {
      updateQuantity(product.id, 1);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.05; // 5% tax
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal + tax - discountAmount;

  return (
    <div className="h-screen flex flex-col">
      <Topbar
        kicker="TRANSACTIONS"
        title="Billing"
        subtitle="Quick and efficient checkout"
        metaPills={[
          { label: 'Cart Items', value: cartItems.length.toString() },
        ]}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Cart & Products */}
        <div className="flex-1 flex flex-col p-6 overflow-hidden">
          {/* Product Search */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-[40px] pl-10 pr-4 rounded-[10px] border border-input bg-input-background focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </div>
          </div>

          {/* Quick Add Products */}
          <div className="mb-4">
            <div className="text-xs text-muted-foreground tracking-wider mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              QUICK ADD
            </div>
            <div className="grid grid-cols-3 gap-2">
              {products.slice(0, 6).map((product) => (
                <button
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="bg-card rounded-[10px] p-3 text-left border border-border hover:border-primary hover:bg-secondary transition-all"
                >
                  <div className="font-medium text-sm truncate">{product.name}</div>
                  <div className="text-xs text-muted-foreground">Stock: {product.stock}</div>
                  <div className="font-semibold text-sm mt-1" style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>
                    ₹{product.price}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Cart Table */}
          <div className="flex-1 bg-card rounded-[14px] shadow-[0_8px_20px_rgba(28,52,31,0.08)] overflow-hidden flex flex-col">
            <div className="bg-gradient-to-r from-primary to-primary-hover text-white px-4 py-3">
              <div className="grid grid-cols-12 gap-4 text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                <div className="col-span-5">Product</div>
                <div className="col-span-2 text-right">Price</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {cartItems.length === 0 ? (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🛒</div>
                    <div className="text-sm">Cart is empty</div>
                  </div>
                </div>
              ) : (
                <div>
                  {cartItems.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`grid grid-cols-12 gap-4 px-4 py-4 items-center border-b border-border hover:bg-secondary transition-colors ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-background'
                      }`}
                    >
                      <div className="col-span-5 font-medium text-sm">{item.name}</div>
                      <div className="col-span-2 text-right text-sm">₹{item.price}</div>
                      <div className="col-span-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center rounded-md bg-secondary hover:bg-border transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-md bg-secondary hover:bg-border transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="col-span-1 text-right font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                        ₹{item.price * item.quantity}
                      </div>
                      <div className="col-span-1 text-right">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-destructive/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel - Summary & Payment */}
        <div className="w-[400px] bg-card border-l border-border p-6 flex flex-col">
          <div className="text-xs text-muted-foreground tracking-wider mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            ORDER SUMMARY
          </div>

          <div className="flex-1">
            {/* Summary Details */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax (5%)</span>
                <span className="font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm items-center">
                <span className="text-muted-foreground">Discount</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(Math.max(0, Math.min(100, Number(e.target.value))))}
                    className="w-16 h-7 px-2 text-right rounded-md border border-input bg-input-background focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  />
                  <span className="text-sm">%</span>
                  <span className="font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                    -₹{discountAmount.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="border-t border-border pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg" style={{ fontFamily: 'var(--font-heading)' }}>Total</span>
                  <span className="text-2xl font-bold text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
                    ₹{total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="mb-6 p-4 rounded-[10px] bg-secondary border border-border">
              <div className="text-xs text-muted-foreground mb-2">Customer</div>
              <input
                type="text"
                placeholder="Enter customer name (optional)"
                className="w-full h-[36px] px-3 rounded-[8px] border border-input bg-white focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
            </div>

            {/* Payment Method */}
            <div className="mb-6">
              <div className="text-xs text-muted-foreground tracking-wider mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                PAYMENT METHOD
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button className="h-[48px] flex items-center justify-center gap-2 rounded-[10px] border-2 border-primary bg-primary text-primary-foreground transition-all">
                  <Wallet className="w-5 h-5" />
                  <span className="text-sm font-semibold">Cash</span>
                </button>
                <button className="h-[48px] flex items-center justify-center gap-2 rounded-[10px] border-2 border-border bg-white hover:border-primary hover:bg-secondary transition-all">
                  <CreditCard className="w-5 h-5" />
                  <span className="text-sm font-semibold">Card</span>
                </button>
              </div>
            </div>

            {/* Loyalty Points */}
            <div className="mb-6 p-4 rounded-[10px] bg-gradient-to-r from-[#e07a1f]/10 to-[#e07a1f]/5 border border-[#e07a1f]/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Loyalty Points</span>
                <span className="text-sm font-semibold text-[#e07a1f]" style={{ fontFamily: 'var(--font-heading)' }}>
                  +{Math.floor(total / 10)} pts
                </span>
              </div>
              <div className="text-xs text-muted-foreground">
                Customer will earn {Math.floor(total / 10)} points with this purchase
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <button className="w-full h-[48px] bg-primary hover:bg-primary-hover text-primary-foreground rounded-[10px] transition-all duration-200 flex items-center justify-center gap-2 font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
              <CreditCard className="w-5 h-5" />
              Complete Payment
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button className="h-[40px] border-2 border-border hover:border-primary rounded-[10px] transition-all flex items-center justify-center gap-2 text-sm font-medium">
                <Save className="w-4 h-4" />
                Save
              </button>
              <button className="h-[40px] border-2 border-border hover:border-primary rounded-[10px] transition-all flex items-center justify-center gap-2 text-sm font-medium">
                <Printer className="w-4 h-4" />
                Print
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
