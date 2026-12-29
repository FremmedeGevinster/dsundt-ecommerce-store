# DSundt Ecommerce Store (Demo)

A full-stack demo webshop with Google sign-in, favorites, a shopping cart with live stock checks, and Stripe payments confirmed by a webhook.

**Live demo:** https://dsundt.netlify.app

**On first load needs 1 minute loading time for backend server. Free plan puts backend to sleep after 15 minutes of inactivity**

> **Test mode only.** No real money is charged. Pay with Stripe's test card `4242 4242 4242 4242`, any future expiry date and any CVC.
>
> **The backend runs on a free plan and sleeps when it's not in use.** The first visit after a quiet period can take up to a minute while the server wakes up. The site shows a message and retries automatically.

## Screenshots

| Home | Categories |
|---|---|
| ![Home page](docs/screenshots/home.png) | ![Categories with sale, out-of-stock and favorite items](docs/screenshots/categories.png) |

| Product page | Cart with stock check |
|---|---|
| ![Product page](docs/screenshots/product.png) | ![Cart showing a stock limit error](docs/screenshots/cart.png) |

| Order confirmation | Order history |
|---|---|
| ![Order confirmation](docs/screenshots/orderconfirmation.png) | ![Order history](docs/screenshots/orders.png) |

---

## About this project

I built this project to learn full-stack development: React, an Express backend, authentication, a database and payments working together. I wrote most of the application myself, without AI, to learn how the code and the systems behind it work. Towards the end, I used AI to help clean up the design and add some finishing touches.

## Features

- **Google sign-in** with Firebase Authentication
- **Product catalog** with categories, search, sale prices, pagination and adjustable products per page
- **Product pages** with an image gallery and "You may also like" suggestions from the same category
- **Favorites**, saved per user
- **Shopping cart** with quantities you can type or change with + / −, saved between visits
- **Stock checks at checkout:** ordering more than is in stock is blocked, with the error shown on that item
- **Stripe Checkout** for payment
- **Order confirmation page** that waits for the payment to be confirmed and updates automatically
- **Order history** with dates, items and totals
- **Responsive design** built with Tailwind CSS

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React (Create React App), React Router, Context API, Tailwind CSS |
| Backend | Node.js, Express |
| Auth | Firebase Authentication (Google), Firebase Admin SDK for token verification |
| Database | Cloud Firestore |
| Payments | Stripe Checkout and Stripe webhooks |
| Hosting | Netlify (frontend), Render (backend) |

## How it works

```mermaid
sequenceDiagram
    participant B as Browser (React)
    participant S as Backend (Express)
    participant F as Firestore
    participant P as Stripe

    B->>S: Load products
    S->>F: Read products
    B->>S: Checkout (Firebase ID token + product ids and quantities)
    S->>S: Verify token, read fresh prices and stock
    S->>P: Create Checkout Session
    B->>P: Pay on Stripe's page
    P->>S: Webhook: checkout.session.completed (signed)
    S->>F: Reduce stock (transaction), save order
    B->>F: Confirmation page listens for the order
    F-->>B: Order appears, cart is cleared
```

## Key decisions

**The server is the source of truth for anything that matters.**
The browser only sends product ids and quantities at checkout. The backend looks up prices and stock in Firestore itself, so a user can't change what they pay by editing the request.

**Authentication through Firebase ID tokens.**
Every protected request sends the user's Firebase ID token in the `Authorization` header. The backend verifies it with the Firebase Admin SDK and takes the user id from the verified token, never from the request body or URL.
An earlier version of this project used its own JWT in a cookie on top of Firebase. It is removed as it was unneccesary and made room for security flaws. 

**Orders are created by the Stripe webhook, not by the success page.**
A success page can be opened without paying, or never reached if the customer closes the tab. Orders are saved only when Stripe sends a signed `checkout.session.completed` event, and the signature is always checked.

**The webhook is consistent.**
Stripe can deliver the same event more than once. Orders are saved under their order id, and stock is reduced in a Firestore transaction that records which orders it has already handled. Delivering an event twice changes nothing the second time.

**Stock is reduced before the order is saved.**
The confirmation page shows the order as soon as it appears in Firestore and then reloads the products. Reducing stock first means the page always sees the updated stock.

## Security

- **Secrets stay on the server.** The Stripe secret key, the webhook signing secret and the Firebase service account are only set as environment variables on the backend. They are not in the repository.
- **Firestore security rules** only let a signed-in user read their own orders. Everything else is denied to the browser. All other data goes through the backend, which uses the Admin SDK.
- **CORS** only allows requests from the frontend's own address.
- **Rate limiting** on checkout: at most 3 attempts per minute per visitor.
- The Firebase web config in the frontend is public by design. Access is controlled by the security rules and Firebase Auth's authorized domains.

## Known limitations

These are deliberate simplifications for a demo project:

- **Stock is checked when checkout starts and reduced when payment completes.** If two customers check out the last item at the same time, both payments can succeed. A production shop would reserve stock for a short time during checkout.
- **The product catalog is managed by a script.** Products are uploaded to Firestore with a one-time script (`node controllers/productController.js`) and can be edited in the Firebase console. A real shop would have an admin panel.
- **Shipping is free and fixed,** and the shipping method is a placeholder.
- **The free backend plan sleeps after inactivity,** which delays the first request.
- **Footer links are for display only.**

## Running it locally

### Prerequisites

- Node.js
- A Firebase project with Google sign-in and Firestore enabled
- A Stripe account (test mode)
- The [Stripe CLI](https://docs.stripe.com/stripe-cli), to receive webhooks locally

### 1. Clone and install

```bash
git clone https://github.com/FremmedeGevinster/dsundt-ecommerce-store.git
cd dsundt-ecommerce-store

cd backend && npm install
cd ../frontend && npm install
```

### 2. Environment variables

Copy the example files and fill in your own values:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

**backend/.env**

| Variable | What it is |
|---|---|
| `CLIENT_URL` | The frontend's address, e.g. `http://localhost:3000` |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_...`) |
| `ENDPOINT_SECRET` | Stripe webhook signing secret (`whsec_...`), printed by `stripe listen` |
| `FIREBASE_PROJECT_ID` | From your Firebase service account |
| `FIREBASE_CLIENT_EMAIL` | From your Firebase service account |
| `FIREBASE_PRIVATE_KEY` | From your Firebase service account, on one line with `\n` |

**frontend/.env**

| Variable | What it is |
|---|---|
| `REACT_APP_API_URL` | The backend's address, e.g. `http://localhost:4000` |
| `REACT_APP_FIREBASE_*` | Your Firebase web app config |

### 3. Upload the products

From the `backend` folder:

```bash
node controllers/productController.js
```

This uploads the product list to the `products` collection in Firestore. Running it again resets the products and stock.

### 4. Start everything

Use three terminals:

```bash
# 1. Backend
cd backend && npm run dev

# 2. Frontend
cd frontend && npm start

# 3. Forward Stripe webhooks to the local backend
stripe listen --forward-to localhost:4000/webhook
```

Open http://localhost:3000.

## Credits

- Product data and images from [DummyJSON](https://dummyjson.com).
