"use client"

import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react"
import { useCart } from "../contexts/CartContext"

export default function Cart() {
  const { state, dispatch } = useCart()

  const handleCheckout = () => {
    // Simulate checkout process
    alert("Redirecting to checkout...")
    dispatch({ type: "CLEAR_CART" })
  }

  return (
    <>
      {/* Cart Overlay */}
      {state.isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          onClick={() => dispatch({ type: "TOGGLE_CART" })}
        />
      )}

      {/* Cart Sidebar */}
      <div
        className={`fixed right-0 top-0 h-full w-96 bg-gray-900 border-l border-violet-500/20 transform transition-transform duration-500 z-50 ${
          state.isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-violet-500/20">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <ShoppingBag className="w-6 h-6 mr-2 text-violet-400" />
              Cart ({state.items.length})
            </h2>
            <button
              onClick={() => dispatch({ type: "TOGGLE_CART" })}
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {state.items.length === 0 ? (
            <div className="text-center text-gray-400 mt-20">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {state.items.map((item) => (
                <div key={item.id} className="bg-gray-800/50 rounded-lg p-4 border border-violet-500/20">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-white font-semibold">{item.title}</h3>
                      <p className="text-violet-400">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() =>
                          dispatch({
                            type: "UPDATE_QUANTITY",
                            payload: { id: item.id, quantity: item.quantity - 1 },
                          })
                        }
                        className="w-8 h-8 bg-violet-600 hover:bg-violet-700 rounded-full flex items-center justify-center transition-colors duration-300"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="text-white w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() =>
                          dispatch({
                            type: "UPDATE_QUANTITY",
                            payload: { id: item.id, quantity: item.quantity + 1 },
                          })
                        }
                        className="w-8 h-8 bg-violet-600 hover:bg-violet-700 rounded-full flex items-center justify-center transition-colors duration-300"
                      >
                        <Plus size={16} />
                      </button>
                      <button
                        onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}
                        className="w-8 h-8 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-colors duration-300 ml-2"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {state.items.length > 0 && (
          <div className="p-6 border-t border-violet-500/20">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xl font-bold text-white">Total:</span>
              <span className="text-2xl font-bold text-violet-400">${state.total.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold py-4 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  )
}
