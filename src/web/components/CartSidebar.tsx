import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '../lib/store';

export function CartSidebar() {
  const { items, isOpen, setIsOpen, removeItem, updateFormat, getTotal } = useCartStore();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-card border-l border-border shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2 className="font-outfit text-lg font-semibold">Your Cart</h2>
              <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-4" />
                <p className="text-lg font-medium text-muted-foreground">Your cart is empty</p>
                <p className="text-sm text-muted-foreground/60 mt-1">Add some fresh beats to get started!</p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setIsOpen(false)}
                >
                  Browse Music
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.track.id}
                    className="flex gap-3 p-3 bg-secondary/30 rounded-xl border border-border"
                  >
                    <img
                      src={item.track.coverUrl}
                      alt={item.track.title}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate">{item.track.title}</h3>
                      <p className="text-xs text-muted-foreground truncate">{item.track.artist}</p>
                      
                      {/* Format selector */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateFormat(item.track.id, 'mp3')}
                          className={`px-2 py-0.5 rounded text-xs font-medium transition-colors ${
                            item.format === 'mp3'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-secondary text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          MP3
                        </button>
                        <button
                          onClick={() => updateFormat(item.track.id, 'mp4')}
                          className={`px-2 py-0.5 rounded text-xs font-medium transition-colors ${
                            item.format === 'mp4'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-secondary text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          MP4
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeItem(item.track.id)}
                        className="p-1.5 hover:bg-destructive/10 hover:text-destructive rounded-md transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-primary">${item.track.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-border p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-2xl font-bold">${getTotal().toFixed(2)}</span>
              </div>
              <Button className="w-full py-6 text-lg font-semibold" size="lg">
                Checkout
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Secure checkout powered by Stripe
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
