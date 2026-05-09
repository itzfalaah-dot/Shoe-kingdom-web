# Shoe Kingdom — E-Commerce Website
**Built by Beezo Media | beezomedia.com**

---

## 📁 Project Structure

```
shoe-kingdom/
├── index.html              ← Home page
├── products.html           ← Shop / Catalog page
├── product.html            ← Single product detail
├── cart.html               ← Shopping cart
├── checkout.html           ← Checkout with all payment options
├── order-confirm.html      ← Order confirmation
├── wishlist.html           ← Wishlist
├── about.html              ← About Us + Contact
├── policy.html             ← All policy pages (dynamic)
├── firestore.rules         ← Copy to Firebase Console > Rules
│
├── assets/
│   ├── css/
│   │   ├── style.css       ← Global styles
│   │   └── home.css        ← Home page styles
│   ├── js/
│   │   ├── firebase-config.js  ← Firebase config
│   │   └── main.js             ← Shared JS (cart, wishlist, etc.)
│   └── logo.png            ← ⚠️ Add your logo here
│
└── admin/
    ├── index.html          ← Admin login
    ├── dashboard.html      ← Dashboard with stats
    ├── products.html       ← Add/Edit/Delete products
    ├── categories.html     ← Categories & Collections
    ├── orders.html         ← Orders management
    ├── homepage.html       ← Home page builder
    ├── banners.html        ← Hero banner management
    ├── payments.html       ← Payment gateway settings
    ├── delivery.html       ← Delivery charge settings
    ├── customize.html      ← Theme, colors, fonts, social links
    ├── policies.html       ← All policy text editors
    ├── about-editor.html   ← About page editor
    ├── messages.html       ← Contact messages inbox
    ├── admin.css           ← Admin styles
    └── admin.js            ← Admin shared JS
```

---

## 🚀 Setup Steps

### 1. Add Your Logo
- Place your `logo.png` file inside `/assets/` folder

### 2. Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Your project: `shoe-kingdom-ad257`
3. Go to **Authentication** → **Sign-in method** → Enable **Email/Password**
4. Create your admin account: **Authentication** → **Users** → **Add User**
   - Use any email (e.g. `admin@shoekingdom.lk`) and strong password
5. Go to **Firestore Database** → **Rules**
6. Paste the contents of `firestore.rules` → **Publish**

### 3. Deploy to Netlify
1. Zip the entire `shoe-kingdom` folder
2. Go to [netlify.com](https://netlify.com)
3. Drag & drop the zip file
4. Your site is live! ✅

### 4. First-Time Admin Setup
1. Visit `yoursite.netlify.app/admin/`
2. Login with the email/password you created in Firebase Auth
3. Go to **Theme & Colors** → Set your store info, phone, social links → Save
4. Go to **Categories & Collections** → Add your product categories
5. Go to **Products** → Add your products
6. Go to **Payment Settings** → Configure your payment methods
7. Go to **Delivery Settings** → Set delivery charges
8. Go to **Banners** → Add your hero banner images
9. Go to **Home Page Builder** → Set up featured sections

---

## 💳 Payment Methods
| Method | Setup |
|--------|-------|
| COD | Enabled by default |
| Bank Transfer | Add up to 5 bank accounts in admin |
| PayHere | Add Merchant ID in admin → Payment Settings |
| KOKO | Add API credentials in admin |
| Payzy | Add API credentials in admin |

---

## 🖼️ Adding Product Images
1. Upload image to [PostImages.org](https://postimages.org)
2. Copy the **Direct Link** (starts with `https://i.postimg.cc/...`)
3. Paste in admin → Products → Image URL fields

---

## 📱 Features
- ✅ Responsive (mobile-first)
- ✅ Homepage hero slideshow (no dark overlay)
- ✅ 6 collection showcase sections (8 products each, horizontal scroll)
- ✅ 3 featured tabs: Best Seller, New Arrival, Most Wanted
- ✅ Product detail with size selector, gallery, tabs
- ✅ Cart (localStorage)
- ✅ Wishlist (localStorage)
- ✅ Checkout with 5 payment methods
- ✅ Order management in admin
- ✅ Theme customization (colors, fonts, social links)
- ✅ All policies editable from admin
- ✅ Contact form with messages inbox
- ✅ Firestore security rules included

---

**© 2025 Shoe Kingdom Badulla | Made by [Beezo Media](https://www.beezomedia.com)**
