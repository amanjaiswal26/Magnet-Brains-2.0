<h1> BuyBuddy - Full-Stack E-Commerce Website</h1>

<p>
    BuyBuddy is a fully functional e-commerce platform built with the <strong>MERN stack</strong> (MongoDB, Express, React, Node.js). 
    It includes essential e-commerce features like product browsing, filtering, user authentication, order management, and an integrated payment gateway using <strong>Stripe</strong>. 
    An admin panel is also provided for managing products and orders efficiently.
</p>

<hr>

<h2>Features</h2>

<h3>User Features</h3>
<ul>
    <li> <strong>Home Page</strong> – Browse featured and new products.</li>
    <li> <strong>Product Listing</strong> – View all products with filters for category, price, and more.</li>
    <li> <strong>Cart Management</strong> – Add, remove, and adjust quantities in the cart.</li>
    <li> <strong>Secure Checkout</strong> – Make payments using Stripe.</li>
    <li> <strong>Order History</strong> – View past orders and their status.</li>
    <li> <strong>User Authentication</strong> – Register, login, and manage profile.</li>
</ul>

<h3>Admin Features</h3>
<ul>
    <li> <strong>Manage Products</strong> – Add, update, and delete products.</li>
    <li> <strong>Order Management</strong> – View all orders and update their status.</li>
    <li><strong>Category Management</strong> – Create and manage product categories and subcategories.</li>
</ul>

<hr>

<h2> Tech Stack</h2>

<h3>Frontend:</h3>
<ul>
    <li>React (with Hooks and Context API)</li>
    <li>Axios for HTTP requests</li>
</ul>

<h3>Backend:</h3>
<ul>
    <li>Node.js</li>
    <li>Express.js</li>
    <li>MongoDB (Mongoose ORM)</li>
</ul>

<h3>Payment Integration:</h3>
<ul>
    <li>Stripe Payment Gateway</li>
</ul>

<h3>Authentication:</h3>
<ul>
    <li>JWT (JSON Web Tokens)</li>
    <li>bcrypt for password hashing</li>
</ul>

<hr>

<h2> Installation</h2>

<h3>1. Clone the Repository</h3>
<pre>
<code>
git clone then the link from the github 
cd Assessment-2(Magnet Brains)
</code>
</pre>

<h3>2. Install Dependencies</h3>

<strong>Frontend</strong>
<pre>
<code>
cd frontend
npm install
</code>
</pre>

<strong>Backend</strong>
<pre>
<code>
cd backend
npm install
</code>
</pre>

<h3>3. Create a <code>.env</code> file in the <code>/backend</code> folder</h3>
<p>Add the following environment variables:</p>
<pre>
<code>
MONGO_URI=&lt;your-mongodb-uri&gt;
JWT_SECRET=&lt;your-jwt-secret&gt;
STRIPE_SECRET_KEY=&lt;your-stripe-secret-key&gt;
CLOUDINARY_NAME =""
CLOUDINARY_API_KEY =""
CLOUDINARY_SECRET_KEY =""
ADMIN_EMAIL=
ADMIN_PASSWORD=
PORT=
</code>
</pre>

<h3>3. Create a <code>.env</code> file in the <code>/frontend</code> folder</h3>
<p>Add the following environment variables:</p>
<pre>
<code>
VITE_BACKEND_URL=
</code>
</pre>

<h3>3. Create a <code>.env</code> file in the <code>/admin</code> folder</h3>
<p>Add the following environment variables:</p>
<pre>
<code>
VITE_BACKEND_URL=
</code>
</pre>

<h3>4. Start the Development Server</h3>

<strong>Backend:</strong>
<pre>
<code>
cd backend
npm start server
</code>
</pre>

<strong>Frontend:</strong>
<pre>
<code>
cd frontend
npm run dev
</code>
</pre>
<strong>Admin:</strong>
<pre>
<code>
cd admin
npm run dev
</code>
</pre>
<hr>






