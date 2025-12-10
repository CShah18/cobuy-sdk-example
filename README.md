# CoBuy Embedded SDK

The CoBuy SDK allows brands to embed the entire group-buying experience directly into their product pages.

## Features

- Compact widget on the product page
- Modal-based group lobby
- Start/join group flows
- Social sharing
- Checkout integration

## Installation

### Method 1: Script Tag (CDN)

Add the following script to your HTML file (e.g., in `<head>` or before `</body>`):

```html
<script src="https://cdn.cobuy.app/sdk/v1.js"></script>
<!-- For local testing, point to the built file: -->
<!-- <script src="./dist/cobuy-sdk.iife.js"></script> -->
```

Initialize the SDK:

```html
<script>
  // Initialize with your Merchant Key
  CoBuy.init({ merchantKey: "BRAND_KEY" });

  // Render the widget on your product page
  CoBuy.renderWidget({
    productId: "SKU123",
    container: "#cobuy-widget-container", // Selector or HTMLElement
    onCheckout: (data) => {
      console.log("Proceed to checkout with:", data);
      // Your checkout logic here
      // e.g. window.location.href = '/checkout?groupId=' + data.groupId;
    }
  });
</script>
```

Ensure you have a container element in your HTML:

```html
<div id="cobuy-widget-container"></div>
```

### Method 2: NPM Package

Install the package:

```bash
npm install cobuy-sdk
```

Usage in React/Next.js/Vue/etc:

```javascript
import CoBuy from 'cobuy-sdk';

// Initialize once (e.g. in App.js or useEffect)
CoBuy.init({ merchantKey: "BRAND_KEY" });

// Render widget
// In React, you might want to use a ref for the container
useEffect(() => {
  CoBuy.renderWidget({
    productId: "SKU123",
    container: widgetRef.current,
    onCheckout: (data) => {
      // Handle checkout
    }
  });
}, []);
```

## Customization

The SDK injects its own styles. You can override them using CSS if needed, targeting classes starting with `.cobuy-`.

## Development

1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Build SDK: `npm run build`
