# Employee & Department Management Frontend

This is the frontend for the **Employee & Department Management API** project. It is built using **React** and communicates with the Spring Boot backend via REST API calls. Users can view, add, and search employees by department or joining month.

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone <frontend-repository-url>
cd Department-Management-Frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure API Base URL
Open `src/api.js` and set the base URL to your backend:

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8090", // Update with your backend URL
});

export default api;
```

### 4. Run the Frontend
```bash
npm start
```
This will start the development server on `http://localhost:3000`.

## 📋 Features

- **View All Employees**: Lists all employees with their department and date of joining.
- **Add Employee**: Add a new employee with name, email, dateOfJoining, and department.
- **Search Employees**:
  - Search employees by department ID.
  - Search employees by joining month.
- **Live Search**: Type the department ID or month in the search box and press Enter to filter results.

## 🔗 Example API Usage

- **Get All Employees**: `GET /employees`
- **Get Employees by Department**: `GET /employees/department/{deptId}`
- **Get Employees by Joining Month**: `GET /employees/joined-in/{month}`
- **Add Employee**: `POST /employees`
