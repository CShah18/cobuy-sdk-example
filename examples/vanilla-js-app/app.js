// Initialize the SDK
// We check if CoBuy is available (it should be loaded from the script tag)
document.addEventListener('DOMContentLoaded', () => {
    if (typeof CoBuy === 'undefined') {
        console.error('CoBuy SDK not loaded!');
        return;
    }

    // 1. Initialize with your Merchant Key
    CoBuy.init({
        merchantKey: "pk_test_123456789",
        theme: {
            primaryColor: "#2563eb", // Blue-600
            primaryHoverColor: "#1d4ed8", // Blue-700
            borderRadius: "6px"
        }
    });

    // 2. Render the widget
    CoBuy.renderWidget({
        productId: "prod_headphones_001",
        container: "#cobuy-widget-container",
        onCheckout: (data) => {
            console.log("CoBuy Checkout Initiated:", data);
            
            // Simulate redirect to checkout
            const params = new URLSearchParams({
                productId: data.productId,
                groupId: data.groupId,
                discount: "true"
            });
            
            alert(`Redirecting to checkout...\nGroup ID: ${data.groupId}\nProduct: ${data.productId}`);
            // window.location.href = `/checkout?${params.toString()}`;
        }
    });
});
