import GiftMessageInput from "../../components/GiftMessageInput";

export default function CheckoutPage() {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      {/* Simulated checkout order */}
      <div className="border p-4 rounded mb-4">
        <p>Cart ID: cart_123</p>
        <p>Items: 2</p>
        <p>Total: $120</p>
      </div>

      {/* Gift Message Component */}
      <GiftMessageInput cartId="cart_123" />

      <button className="mt-6 w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
        Place Order
      </button>
    </div>
  );
}
