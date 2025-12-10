# CoBuy SDK Project Summary & Technical Documentation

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

## Integration Flow (User Experience)
1.  **Setup**: The merchant includes the SDK script and calls `CoBuy.init()` with their key and theme preferences.
2.  **Display**: The merchant calls `CoBuy.renderWidget()` targeting a container on their product page.
3.  **User Interaction**:
    *   A shopper sees the "Buy with CoBuy" widget.
    *   They click the button, opening the **Group Buy Lobby** modal.
    *   They click "Join Group", which updates the progress bar.
    *   Once the group requirements are met, a "Proceed to Checkout" button appears.
4.  **Checkout**: Clicking "Proceed to Checkout" triggers the `onCheckout` callback, allowing the host site to redirect the user to their payment flow with the discount applied.

## Tech Stack
*   **Language**: TypeScript
*   **Framework**: React (v19)
*   **Build Tool**: Vite (configured for library mode to output UMD/ES modules)
*   **Styling**: CSS Modules / Plain CSS injected via JS

---

## Technical Deep Dive: Store & Hooks

### 1. `src/lib/store.ts` (The Brain)
This file implements a **Singleton State Manager** using the **Observer Pattern**. Since this is an SDK that might need to run outside of the React component tree (e.g., initialized by a vanilla JS script tag), it cannot rely solely on React Context.

*   **Singleton Pattern**: The class `CoBuyStore` is instantiated once as `export const store = new CoBuyStore();`. This ensures there is only one source of truth for the entire webpage.
*   **State Container**: It holds the application state in plain class properties (`activeGroup`, `isModalOpen`, etc.).
*   **Observer Pattern (`subscribe` & `notify`)**:
    *   **`subscribe(listener)`**: Allows external code (like React components) to register a callback function.
    *   **`notify()`**: When state changes (e.g., inside `setActiveGroup`), this method iterates through all `listeners` and executes them.

### 2. `src/lib/hooks.ts` (The Bridge)
This file contains a custom React hook `useCoBuyStore` that bridges the gap between the **imperative** vanilla JS store and **declarative** React components.

*   **`useState`**: Creates a local copy of the store's state inside the React component.
*   **`useEffect`**: Handles synchronization.
    1.  Runs once when the component mounts.
    2.  Calls `store.subscribe(update)`.
    3.  Whenever the store changes (via `notify()`), the `update` function runs, calling `setState`.
    4.  This forces the React component to re-render with the fresh data.

### 3. How "Already Joined" Status is Tracked
The system knows a user has joined or is part of a group primarily through **Local Storage Persistence** implemented in `store.ts`.

**The Mechanism:**
1.  **Saving State**:
    In `store.ts`, the `setActiveGroup` method serializes the group object to JSON and saves it in the browser's `localStorage` under the key `'cobuy_active_group'`.
    ```typescript
    if (group) {
      localStorage.setItem('cobuy_active_group', JSON.stringify(group));
    }
    ```

2.  **Restoring State**:
    In the `constructor` of `CoBuyStore`, the SDK checks `localStorage` immediately upon initialization.
    ```typescript
    const saved = localStorage.getItem('cobuy_active_group');
    if (saved) {
      this.activeGroup = JSON.parse(saved);
    }
    ```
    This ensures that if the page is refreshed or the user navigates back, the `store.activeGroup` is populated, indicating an active session.

---

## Areas for Future Research & Improvement

### 1. Backend Integration
*   **Current State**: The SDK currently uses mock data (`Math.random()`) and local state.
*   **Research Needed**: Design the API contract for:
    *   `POST /groups`: Creating a new group.
    *   `POST /groups/:id/join`: Joining a group.
    *   `GET /groups/:id`: Polling for status updates.

### 2. Real-time Updates
*   **Current State**: Updates happen only on user interaction.
*   **Research Needed**: Implement **WebSockets** or **Server-Sent Events (SSE)** so the "Members Joined" count updates live for all users on the page without refreshing.

### 3. Multiple Active Groups
*   **Current State**: The `CoBuyStore` only holds a single `activeGroup`.
*   **Research Needed**: Refactor the store to support a map of active groups (e.g., `Record<ProductId, GroupData>`) if the user can be in multiple group buys simultaneously (e.g., for different products in a cart).

### 4. Style Isolation (Shadow DOM)
*   **Current State**: Styles are injected globally into the `<head>`. This risks CSS conflicts with the host website.
*   **Research Needed**: Evaluate wrapping the Widget and Modal in a **Shadow DOM** to ensure perfect style isolation.

### 5. Cross-Tab Synchronization
*   **Current State**: `localStorage` is used for persistence, but changes in one tab don't immediately update other open tabs.
*   **Research Needed**: Add a `window.addEventListener('storage', ...)` listener in `store.ts` to sync state across multiple open tabs of the same store.

