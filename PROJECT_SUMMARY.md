# CoBuy SDK Project Summary

## Project Overview
`cobuy-sdk` is a **TypeScript-based SDK** built with **React** and **Vite**. It is designed to be embedded into third-party e-commerce websites to enable "CoBuy" (group buying) functionality. It allows merchants to display a widget on their product pages that lets users join groups to unlock discounts.

## Core Architecture

### 1. Entry Point & Global API (`src/index.tsx`)
The SDK exposes a global `CoBuy` object to the window, which serves as the primary interface for the host website.
*   **`init(config)`**: Initializes the SDK.
    *   Sets up the global configuration (Merchant Key, Theme).
    *   Injects necessary CSS styles into the document `<head>`.
    *   Creates a hidden root element (`#cobuy-modal-root`) and renders the global `Modal` component into it.
*   **`renderWidget(config)`**: Renders the "Buy with CoBuy" button into a specific DOM element on the host page.

### 2. State Management (`src/lib/store.ts`)
The project uses a custom **Singleton Store** (`CoBuyStore`) instead of a complex library like Redux.
*   **State**: Manages `config`, `widgets` list, `isModalOpen` (visibility of the modal), and `activeGroup` (current group buying session data).
*   **Persistence**: It attempts to persist the active group session to `localStorage` so the state survives page reloads.
*   **Reactivity**: Uses a simple subscription pattern (`listeners`, `subscribe`, `notify`) to update React components when state changes.

### 3. Components
*   **`Widget` (`src/components/Widget.tsx`)**:
    *   The embedded component rendered on the product page.
    *   Displays a "Save up to X%" message and a button.
    *   **Action**: Clicking it updates the store to open the modal and initializes a mock group session.
*   **`Modal` (`src/components/Modal.tsx`)**:
    *   The main overlay UI that appears over the host website.
    *   **Functionality**:
        *   Shows group progress (e.g., "1/3 members joined").
        *   Allows the user to "Join Group".
        *   Simulates a "Group Complete" state.
        *   Triggers the `onCheckout` callback when the group is full and the user proceeds.

### 4. Styling (`src/inject-styles.ts`)
*   The SDK bundles its CSS (from `Widget.css`, `Modal.css`, `index.css`) as inline strings.
*   The `injectStyles()` function creates a `<style>` tag with ID `cobuy-sdk-styles` and appends it to the document head, ensuring the SDK looks correct on any website without requiring external CSS files.

## Integration Flow (How it works for the user)

1.  **Setup**: The merchant includes the SDK script and calls `CoBuy.init()` with their key and theme preferences (colors, border radius).
2.  **Display**: The merchant calls `CoBuy.renderWidget()` targeting a container on their product page (e.g., `#product-actions`).
3.  **User Interaction**:
    *   A shopper sees the "Buy with CoBuy" widget.
    *   They click the button, opening the **Group Buy Lobby** modal.
    *   They click "Join Group", which updates the progress bar.
    *   Once the group requirements are met (simulated in this demo), a "Proceed to Checkout" button appears.
4.  **Checkout**: Clicking "Proceed to Checkout" triggers the `onCheckout` callback provided in the configuration, allowing the host site to redirect the user to their payment flow with the group discount applied.

## Tech Stack
*   **Language**: TypeScript
*   **Framework**: React (v19)
*   **Build Tool**: Vite (configured for library mode to output UMD/ES modules)
*   **Styling**: CSS Modules / Plain CSS injected via JS
