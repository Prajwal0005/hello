import { Topbar } from '../components/Topbar';
import { Plus, Edit, Trash2 } from 'lucide-react';

export function Products() {
  const products = [
    { id: 1, name: 'Rice (1kg)', sku: 'RICE001', category: 'Grains', price: 65, stock: 150, status: 'In Stock' },
    { id: 2, name: 'Wheat Flour (5kg)', sku: 'FLOUR005', category: 'Grains', price: 280, stock: 80, status: 'In Stock' },
    { id: 3, name: 'Sugar (1kg)', sku: 'SUGAR001', category: 'Sweeteners', price: 45, stock: 200, status: 'In Stock' },
    { id: 4, name: 'Cooking Oil (1L)', sku: 'OIL001', category: 'Oils', price: 180, stock: 45, status: 'In Stock' },
    { id: 5, name: 'Tea Powder (250g)', sku: 'TEA250', category: 'Beverages', price: 125, stock: 60, status: 'In Stock' },
    { id: 6, name: 'Coffee Powder (200g)', sku: 'COFFEE200', category: 'Beverages', price: 160, stock: 8, status: 'Low Stock' },
  ];

  return (
    <div>
      <Topbar
        kicker="INVENTORY"
        title="Products"
        subtitle="Manage your product catalog"
        metaPills={[
          { label: 'Total Products', value: '1,234' },
        ]}
        action={
          <button className="h-[40px] px-4 bg-primary hover:bg-primary-hover text-primary-foreground rounded-[10px] transition-all flex items-center gap-2 font-medium">
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        }
      />

      <div className="p-8">
        <div className="bg-card rounded-[14px] shadow-[0_8px_20px_rgba(28,52,31,0.08)] overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-primary-hover text-white px-6 py-3">
            <div className="grid grid-cols-8 gap-4 text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
              <div className="col-span-2">Product Name</div>
              <div>SKU</div>
              <div>Category</div>
              <div className="text-right">Price</div>
              <div className="text-right">Stock</div>
              <div className="text-center">Status</div>
              <div className="text-center">Actions</div>
            </div>
          </div>

          <div>
            {products.map((product, idx) => (
              <div
                key={product.id}
                className={`grid grid-cols-8 gap-4 px-6 py-4 items-center border-b border-border hover:bg-secondary transition-colors ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-background'
                }`}
              >
                <div className="col-span-2 font-semibold text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                  {product.name}
                </div>
                <div className="text-sm text-muted-foreground">{product.sku}</div>
                <div className="text-sm">{product.category}</div>
                <div className="text-sm text-right font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                  ₹{product.price}
                </div>
                <div className="text-sm text-right">{product.stock}</div>
                <div className="text-center">
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    product.status === 'In Stock' 
                      ? 'bg-[#4d9c5d]/10 text-[#4d9c5d]' 
                      : 'bg-[#e07a1f]/10 text-[#e07a1f]'
                  }`}>
                    {product.status}
                  </span>
                </div>
                <div className="text-center flex items-center justify-center gap-2">
                  <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-primary/10 transition-colors">
                    <Edit className="w-4 h-4 text-primary" />
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-destructive/10 transition-colors">
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
