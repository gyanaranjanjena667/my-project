# Microservice-based Application with Dynamic Form Builder

This project consists of two NestJS microservices (Product and Order Management) and a Next.js frontend application with a dynamic form builder.

## 🏗️ Architecture

### Backend Services
- **Product Service** (Port 3001, Microservice Port 4001)
- **Order Service** (Port 3002, Microservice Port 4002)

### Frontend
- **Next.js Application** (Port 3000)

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- NestJS CLI (`npm i -g @nestjs/cli`)
- PostgreSQL (v12 or higher)

## 🚀 Setup Instructions

### Database Setup

1. **Install PostgreSQL** (if not already installed)
   - macOS: `brew install postgresql`
   - Linux: `sudo apt-get install postgresql`
   - Windows: Download from [PostgreSQL website](https://www.postgresql.org/download/)

2. **Start PostgreSQL service**
   ```bash
   # macOS
   brew services start postgresql
   
   # Linux
   sudo systemctl start postgresql
   ```

3. **Create databases**
   ```bash
   # Connect to PostgreSQL
   psql -U postgres
   
   # Create databases
   CREATE DATABASE product_db;
   CREATE DATABASE order_db;
   
   # Exit psql
   \q
   ```

### Backend Setup

#### 1. Product Service

```bash
cd backend/product-service

# Copy environment file
cp .env.example .env

# Edit .env file with your database credentials
# DB_HOST=localhost
# DB_PORT=5432
# DB_USERNAME=postgres
# DB_PASSWORD=your_password
# DB_NAME=product_db
# DB_SYNCHRONIZE=true

# Install dependencies
npm install

# Start service
npm run start:dev
```

Service will run on:
- REST API: http://localhost:3001
- Microservice: TCP port 4001

**Note:** The database tables will be automatically created on first run (synchronize: true).

#### 2. Order Service

```bash
cd backend/order-service

# Copy environment file
cp .env.example .env

# Edit .env file with your database credentials
# DB_HOST=localhost
# DB_PORT=5432
# DB_USERNAME=postgres
# DB_PASSWORD=your_password
# DB_NAME=order_db
# DB_SYNCHRONIZE=true

# Install dependencies
npm install

# Start service
npm run start:dev
```

Service will run on:
- REST API: http://localhost:3002
- Microservice: TCP port 4002

**Important:** 
- Start Product Service before Order Service, as Order Service depends on Product Service.
- Make sure PostgreSQL is running before starting the services.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Application will run on: http://localhost:3000

## 📡 API Endpoints

### Product Service (http://localhost:3001)

- `GET /products` - Get all products
- `GET /products/:id` - Get product by ID
- `POST /products` - Create a new product
  ```json
  {
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "stock": 50
  }
  ```
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### Order Service (http://localhost:3002)

- `GET /orders` - Get all orders
- `GET /orders/with-products` - Get all orders with product details
- `GET /orders/:id` - Get order by ID
- `POST /orders` - Create a new order
  ```json
  {
    "productId": 1,
    "quantity": 2
  }
  ```
- `PUT /orders/:id` - Update order
- `DELETE /orders/:id` - Delete order

## 🎯 Example Workflow

1. **Create a Product:**
   ```bash
   curl -X POST http://localhost:3001/products \
     -H "Content-Type: application/json" \
     -d '{
       "name": "iPhone 15",
       "description": "Latest iPhone model",
       "price": 999,
       "stock": 100
     }'
   ```

2. **Create an Order:**
   ```bash
   curl -X POST http://localhost:3002/orders \
     -H "Content-Type: application/json" \
     -d '{
       "productId": 1,
       "quantity": 2
     }'
   ```

3. **Get Orders with Products:**
   ```bash
   curl http://localhost:3002/orders/with-products
   ```

## 🎨 Frontend Features

### Dynamic Form Builder

The frontend application includes a dynamic form builder that:

- Renders form fields based on JSON configuration
- Supports three field types:
  - **TEXT**: Text input with validation
  - **LIST**: Dropdown select
  - **RADIO**: Radio button group
- Validates fields based on JSON rules (required, minLength, maxLength)
- Saves form data to localStorage
- Responsive design using Material UI

### Modifying Form Fields

Edit `frontend/src/utils/form.json` to change:
- Field labels
- Field types (TEXT, LIST, RADIO)
- Required/optional status
- Default values
- Validation rules

Example: Change "Full Name" to "Name" and make it optional:
```json
{
  "id": 1,
  "name": "Name",
  "fieldType": "TEXT",
  "required": false,
  ...
}
```

## 🏛️ Microservice Communication

The Order Service communicates with the Product Service using NestJS microservices (TCP transport):

1. Order Service receives a request to create an order
2. Order Service calls Product Service via TCP (port 4001)
3. Product Service validates and returns product details
4. Order Service calculates total price and creates the order

## 📁 Project Structure

```
my-project/
├── backend/
│   ├── product-service/
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── product/
│   │   │   └── dto/
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── order-service/
│       ├── src/
│       │   ├── main.ts
│       │   ├── app.module.ts
│       │   ├── order/
│       │   └── dto/
│       ├── package.json
│       └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── utils/
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## 🧪 Testing

### Test Product Creation
```bash
curl -X POST http://localhost:3001/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Test Product", "price": 100, "stock": 10}'
```

### Test Order Creation
```bash
curl -X POST http://localhost:3002/orders \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": 2}'
```

### Test Combined Data
```bash
curl http://localhost:3002/orders/with-products
```

## 🔧 Technologies Used

### Backend
- NestJS
- TypeScript
- NestJS Microservices (TCP Transport)
- TypeORM (PostgreSQL)
- @nestjs/config (Environment Variables)
- class-validator, class-transformer

### Frontend
- Next.js 14
- React 18
- TypeScript
- Material UI (MUI)
- React Hook Form
- Zod (for validation)

## 📝 Notes

- **Database**: PostgreSQL is used for data persistence
- **Environment Variables**: Each service uses `.env` file for configuration
- **Auto-sync**: Database tables are automatically created/updated (synchronize: true) - disable in production
- **CORS**: Enabled for localhost:3000
- **Services Dependency**: Both services must be running for order creation to work
- **Production**: Set `DB_SYNCHRONIZE=false` in production and use migrations instead

## 🐛 Troubleshooting

1. **Database Connection Errors:**
   - Verify PostgreSQL is running: `pg_isready` or `psql -U postgres`
   - Check database credentials in `.env` files
   - Ensure databases `product_db` and `order_db` exist
   - Check PostgreSQL port (default: 5432)

2. **Order Service can't connect to Product Service:**
   - Ensure Product Service is running on port 4001
   - Check that both services are on the same network

3. **CORS errors:**
   - Verify frontend is running on port 3000
   - Check CORS configuration in both services

4. **Form not rendering:**
   - Check `form.json` syntax
   - Verify all required dependencies are installed

5. **TypeORM Errors:**
   - Ensure all database dependencies are installed: `npm install`
   - Check entity imports in modules
   - Verify `synchronize` is set correctly in `.env`

## 📄 License

MIT

