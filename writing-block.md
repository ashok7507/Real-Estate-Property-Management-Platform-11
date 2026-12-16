# Real Estate Property Management Platform

A full-stack Real Estate Property Management Platform built using Angular 14, Spring Boot 2.7.4, Java 8, and MariaDB.

This project helps users manage property owners, properties, property availability, rental status, and dashboard statistics through a web-based application.

---

## 1. Project Overview

The application provides:

- Dashboard with property and owner statistics.
- Owner management (Create, Read, Update, Delete).
- Property management (Create, Read, Update, Delete).
- Property-to-owner relationship.
- Property search and owner-based property listing.
- Available and rented property status.
- Guided FAQ chatbot with predefined responses.
- Responsive frontend layout.

### Technology Stack

| Component | Technology |
|---|---|
| Frontend | Angular 14 |
| Programming Language | TypeScript |
| Backend | Spring Boot 2.7.4 |
| Backend Language | Java 8 |
| Build Tool | Maven |
| ORM | Spring Data JPA / Hibernate |
| Database | MariaDB |
| Frontend Web Server | NGINX |
| Containerization | Docker |
| Container Orchestration | Kubernetes / Amazon EKS (deployment guide) |
| Frontend Hosting | Amazon S3 + CloudFront (deployment guide) |
| Database Hosting | Amazon RDS MariaDB (deployment guide) |
| Container Registry | Amazon ECR (deployment guide) |

---

## 2. Application Architecture

```text
                  USER / BROWSER
                        |
                        v
                ANGULAR FRONTEND
                    Port 4200
                        |
                  REST API Calls
                        |
                        v
                SPRING BOOT BACKEND
                    Port 8080
                        |
                  Spring Data JPA
                        |
                        v
                   MARIADB
                  realestate_db
                     /    \
                    /      \
               owners    properties
                             |
                          owner_id
                             |
                         owners.id
```

### Application Flow

1. The user opens the Angular application in a browser.
2. Angular displays the dashboard, owners, and properties pages.
3. Angular services send HTTP requests to Spring Boot REST APIs.
4. Spring Boot controllers receive the requests.
5. Service and repository layers process database operations.
6. MariaDB stores and returns application data.
7. The backend returns JSON responses to Angular.
8. Angular displays the updated information.

---

## 3. GitHub Repository

Repository:

https://github.com/ashok7507/Real-Estate-Property-Management-Platform

Clone the project:

```bash
git clone https://github.com/ashok7507/Real-Estate-Property-Management-Platform.git
```

Go to the project directory:

```bash
cd Real-Estate-Property-Management-Platform
```

Verify the folders:

```bash
ls -la
```

Expected structure:

```text
Real-Estate-Property-Management-Platform/
|
|-- angular-frontend/
|
|-- spring-backend/
|
|-- .gitignore
|
|-- springbackend.sql
|
|-- README.md
```

Note: `springbackend.sql` is a sample workers database script. It is not the actual schema for this Real Estate application. Follow the database schema in this README instead.

---

## 4. Prerequisites

Install the following software:

| Software | Requirement |
|---|---|
| Git | Installed |
| Java | Java 8 |
| Maven | Maven Wrapper is included |
| Node.js | Node.js 16 for the frontend Docker build |
| npm | Included with Node.js |
| MariaDB | Compatible MariaDB server |
| Docker | For containerization |
| AWS CLI | For AWS deployment |
| kubectl | For EKS deployment |

Verify installations:

```bash
git --version
java -version
node --version
npm --version
docker --version
```

Verify Maven Wrapper:

```bash
cd spring-backend
./mvnw -version
cd ..
```

Important:

- The backend project targets Java 8.
- The frontend package uses Angular 14.
- The frontend Dockerfile uses Node.js 16 Alpine.
- Use compatible tool versions when reproducing the project.

---

## 5. Database Setup

The application uses MariaDB.

Database name:

```text
realestate_db
```

### 5.1 Connect to MariaDB

```bash
mariadb -u YOUR_DB_USERNAME -p
```

Enter your database password.

### 5.2 Create the database

Run inside the MariaDB prompt:

```sql
CREATE DATABASE realestate_db;

USE realestate_db;
```

### 5.3 Create the owners table

```sql
CREATE TABLE owners (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100),
    email VARCHAR(150) UNIQUE,
    phone VARCHAR(20)
);
```

### 5.4 Create the properties table

```sql
CREATE TABLE properties (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    property_type VARCHAR(50),
    location VARCHAR(200),
    price DECIMAL(15,2),
    bedrooms INT,
    bathrooms INT,
    status VARCHAR(50),
    owner_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_property_owner
        FOREIGN KEY (owner_id) REFERENCES owners(id)
);
```

### 5.5 Verify the tables

```sql
SHOW TABLES;

DESCRIBE owners;

DESCRIBE properties;
```

Expected tables:

```text
owners
properties
```

### 5.6 Understand the relationship

The `owners` table stores owner details.

The `properties` table stores property details.

The `owner_id` column in the properties table references the `id` column in the owners table.

This represents a one-to-many relationship:

- One owner can have multiple properties.
- Each property can be associated with an owner.

### 5.7 Exit MariaDB

```sql
EXIT;
```

---

## 6. Backend Setup – Spring Boot

Backend folder:

```text
spring-backend/
```

### 6.1 Backend project structure

```text
spring-backend/
|
|-- src/
|   |
|   |-- main/
|       |
|       |-- java/
|       |   |
|       |   |-- com/example/springbackend/
|       |       |
|       |       |-- SpringBackendApplication.java
|       |       |
|       |       |-- controller/
|       |       |-- service/
|       |       |-- repository/
|       |       |-- model/
|       |       |-- dto/
|       |
|       |-- resources/
|
|-- pom.xml
|-- mvnw
|-- mvnw.cmd
|-- dockerfile
```

### 6.2 Backend layers

| Layer | Responsibility |
|---|---|
| Controller | Receives HTTP requests |
| Service | Contains application business logic |
| Repository | Communicates with the database |
| Model | Represents database entities |
| DTO | Transfers dashboard data |

### 6.3 Backend dependencies

The project uses:

- Spring Web
- Spring Data JPA
- MariaDB JDBC Driver
- Lombok
- Spring Boot DevTools
- Spring Boot Test

### 6.4 Configure database connection

Go to the backend directory:

```bash
cd spring-backend
```

The backend configuration uses environment variables:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=none
spring.jpa.show-sql=true

spring.datasource.hikari.connection-timeout=30000
```

Create a `.env` file in the backend directory.

Use your own database connection details:

```text
DB_URL=jdbc:mariadb://YOUR_DB_HOST:3306/realestate_db
DB_USERNAME=YOUR_DB_USERNAME
DB_PASSWORD=YOUR_DB_PASSWORD
```

Important:

- Replace the placeholders with your database connection details.
- Do not commit `.env` to GitHub.
- Never share database passwords.
- `ddl-auto=none` means Hibernate will not automatically create the tables.
- Create the database tables before starting the backend.

### 6.5 Load environment variables

On Linux:

```bash
set -a
source .env
set +a
```

### 6.6 Build the backend

```bash
./mvnw clean package -DskipTests
```

This command:

1. Cleans previous build files.
2. Compiles Java source code.
3. Packages the application into a JAR file.
4. Skips automated tests for this build.

Expected JAR:

```text
target/spring-backend-v1.jar
```

Verify:

```bash
ls -lh target/spring-backend-v1.jar
```

### 6.7 Run the backend

```bash
java -jar target/spring-backend-v1.jar
```

The backend runs on port:

```text
8080
```

Keep this terminal running.

Open another terminal to test the APIs.

---

## 7. Backend API Testing

Base URL:

```text
http://localhost:8080
```

### 7.1 Owner APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/owners` | Get all owners |
| GET | `/api/v1/owners/{id}` | Get owner by ID |
| POST | `/api/v1/owners` | Create owner |
| PUT | `/api/v1/owners/{id}` | Update owner |
| DELETE | `/api/v1/owners/{id}` | Delete owner |

Get all owners:

```bash
curl -i http://localhost:8080/api/v1/owners
```

Get owner by ID:

```bash
curl -i http://localhost:8080/api/v1/owners/1
```

Create an owner:

```bash
curl -i -X POST http://localhost:8080/api/v1/owners \
-H "Content-Type: application/json" \
-d '{
  "firstName": "Rahul",
  "lastName": "Sharma",
  "email": "rahul@example.com",
  "phone": "9876543210"
}'
```

Update an owner:

```bash
curl -i -X PUT http://localhost:8080/api/v1/owners/1 \
-H "Content-Type: application/json" \
-d '{
  "firstName": "Rahul",
  "lastName": "Patil",
  "email": "rahul@example.com",
  "phone": "9876543210"
}'
```

Delete an owner:

```bash
curl -i -X DELETE http://localhost:8080/api/v1/owners/1
```

### 7.2 Property APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/properties` | Get all properties |
| GET | `/api/v1/properties/{id}` | Get property by ID |
| GET | `/api/v1/properties/owner/{ownerId}` | Get properties by owner |
| POST | `/api/v1/properties` | Create property |
| PUT | `/api/v1/properties/{id}` | Update property |
| DELETE | `/api/v1/properties/{id}` | Delete property |

Get all properties:

```bash
curl -i http://localhost:8080/api/v1/properties
```

Get property by ID:

```bash
curl -i http://localhost:8080/api/v1/properties/1
```

Get properties by owner:

```bash
curl -i http://localhost:8080/api/v1/properties/owner/1
```

Create a property:

```bash
curl -i -X POST http://localhost:8080/api/v1/properties \
-H "Content-Type: application/json" \
-d '{
  "title": "2 BHK Apartment",
  "description": "Residential apartment",
  "propertyType": "Apartment",
  "location": "Pune",
  "price": 5500000,
  "bedrooms": 2,
  "bathrooms": 2,
  "status": "AVAILABLE",
  "owner": {
    "id": 1
  }
}'
```

Update and delete operations use the same endpoints with PUT and DELETE methods.

Important: Use an existing owner ID when creating a property.

### 7.3 Dashboard API

Endpoint:

```text
GET /api/v1/dashboard/stats
```

Test:

```bash
curl -i http://localhost:8080/api/v1/dashboard/stats
```

Example response:

```json
{
  "totalOwners": 3,
  "totalProperties": 3,
  "availableProperties": 1,
  "rentedProperties": 1,
  "totalPropertyValue": 107699981.00
}
```

The values above are an example. Actual values depend on the database records.

---

## 8. Frontend Setup – Angular

Frontend directory:

```text
angular-frontend/
```

### 8.1 Frontend project structure

```text
angular-frontend/
|
|-- src/
|   |
|   |-- app/
|       |
|       |-- components/
|       |   |-- dashboard/
|       |   |-- owners/
|       |   |-- properties/
|       |   |-- chatbot/
|       |
|       |-- models/
|       |-- services/
|
|-- package.json
|-- package-lock.json
|-- angular.json
|-- dockerfile
```

### 8.2 Install dependencies

```bash
cd angular-frontend
npm install
```

This installs the dependencies listed in `package.json`.

### 8.3 Configure backend API URLs

The current frontend contains hardcoded API URLs in these files:

```text
src/app/services/owner.service.ts

src/app/services/property.service.ts

src/app/components/dashboard/dashboard.component.ts
```

For local development, update the API base URLs in those files to:

```text
http://localhost:8080
```

The respective endpoint paths should remain:

```text
/api/v1/owners

/api/v1/properties

/api/v1/dashboard/stats
```

For AWS deployment, replace the local API host with the actual HTTPS backend API domain before building the frontend.

### 8.4 Start Angular

```bash
npm start
```

Or:

```bash
ng serve --host 0.0.0.0
```

Angular development server:

```text
http://localhost:4200
```

Open the application in your browser.

### 8.5 Build Angular

```bash
npm run build
```

Build output:

```text
dist/angular-frontend/
```

Verify:

```bash
ls -la dist/angular-frontend/
```

---

## 9. Frontend and Backend Integration

The frontend communicates with the backend through Angular services.

Owner service:

```text
src/app/services/owner.service.ts
```

Property service:

```text
src/app/services/property.service.ts
```

Dashboard API:

```text
src/app/components/dashboard/dashboard.component.ts
```

### Integration flow

1. Start MariaDB.
2. Start Spring Boot backend on port 8080.
3. Verify backend APIs using curl.
4. Update Angular API URLs to the backend address.
5. Start Angular on port 4200.
6. Open the application.
7. Test owner and property operations.

If Angular cannot access the backend, verify the backend URL, CORS configuration, and browser developer console.

The current controllers allow cross-origin requests broadly. Restrict CORS to the actual frontend origin before production deployment.

---

## 10. Docker Containerization

Both frontend and backend contain Dockerfiles named `dockerfile` in lowercase.

### 10.1 Frontend Dockerfile

Location:

```text
angular-frontend/dockerfile
```

Build stages:

1. Node.js 16 Alpine builds the Angular application.
2. NGINX Alpine serves the generated static files.

Build the image:

```bash
cd angular-frontend

docker build -f dockerfile -t realestate-frontend:v1 .
```

Run the container:

```bash
docker run -d --name realestate-frontend -p 80:80 realestate-frontend:v1
```

Open:

```text
http://YOUR_SERVER_PUBLIC_IP
```

### 10.2 Backend Dockerfile

Location:

```text
spring-backend/dockerfile
```

Build stages:

1. Maven with Java 8 builds the Spring Boot JAR.
2. Eclipse Temurin Java 8 JRE runs the JAR.

Build the image:

```bash
cd spring-backend

docker build -f dockerfile -t realestate-backend:v1 .
```

Run the backend container:

```bash
docker run -d \
--name realestate-backend \
-p 8080:8080 \
-e DB_URL="jdbc:mariadb://YOUR_DB_HOST:3306/realestate_db" \
-e DB_USERNAME="YOUR_DB_USERNAME" \
-e DB_PASSWORD="YOUR_DB_PASSWORD" \
realestate-backend:v1
```

Use secure environment-variable handling for real deployments. Avoid putting actual passwords in shell history.

### 10.3 Verify containers

```bash
docker ps
```

View frontend logs:

```bash
docker logs realestate-frontend
```

View backend logs:

```bash
docker logs realestate-backend
```

### 10.4 Stop containers

```bash
docker stop realestate-frontend realestate-backend
```

Remove containers:

```bash
docker rm realestate-frontend realestate-backend
```

---

## 11. AWS Deployment Architecture

The following is a deployment guide. It does not mean that the AWS resources have already been created.

Target architecture:

```text
                 USERS
                   |
                   v
              CLOUDFRONT
                   |
                   v
                S3 BUCKET
             Angular Frontend
                   |
              HTTPS API Calls
                   |
                   v
             EKS / KUBERNETES
              Spring Boot API
                   |
                   v
             AMAZON RDS
               MARIADB
```

Additional AWS services:

| Service | Purpose |
|---|---|
| Amazon S3 | Store Angular static build |
| CloudFront | Deliver frontend through CDN |
| Amazon ECR | Store Docker images |
| Amazon EKS | Run backend containers |
| Amazon RDS | Managed MariaDB database |
| IAM | Control AWS permissions |
| Security Groups | Control network access |

Replace placeholders such as `YOUR_REGION`, `YOUR_ACCOUNT_ID`, and `YOUR_CLUSTER_NAME` with your actual AWS values.

---

## 12. Amazon RDS MariaDB Setup

### 12.1 Create an RDS database

In AWS Console:

1. Open Amazon RDS.
2. Select Create database.
3. Select MariaDB.
4. Choose an appropriate development configuration.
5. Set the database name to `realestate_db`.
6. Configure a strong master username and password.
7. Configure network access.
8. Create the database.

### 12.2 Network configuration

The RDS security group should allow inbound MariaDB traffic on port 3306 only from the appropriate EKS worker-node or pod security group.

Do not expose the database publicly for this application.

### 12.3 Update backend configuration

Use the RDS endpoint:

```text
jdbc:mariadb://YOUR_RDS_ENDPOINT:3306/realestate_db
```

Configure the backend environment variables securely.

The database tables must be created before the backend starts.

For production, use AWS Secrets Manager or another approved secret-management approach.

Note: The backend currently uses environment variables and `ddl-auto=none`. It does not automatically create the database schema.

---

## 13. Amazon ECR Setup

Amazon ECR stores Docker images.

### 13.1 Configure AWS CLI

```bash
aws configure
```

Provide the required AWS credentials and default region securely.

Verify:

```bash
aws sts get-caller-identity
```

### 13.2 Create an ECR repository

```bash
aws ecr create-repository \
--repository-name realestate-backend \
--region YOUR_REGION
```

### 13.3 Authenticate Docker to ECR

```bash
aws ecr get-login-password --region YOUR_REGION | \
docker login --username AWS --password-stdin \
YOUR_ACCOUNT_ID.dkr.ecr.YOUR_REGION.amazonaws.com
```

### 13.4 Build the backend image

From the backend directory:

```bash
docker build -f dockerfile -t realestate-backend:v1 .
```

### 13.5 Tag the image

```bash
docker tag realestate-backend:v1 \
YOUR_ACCOUNT_ID.dkr.ecr.YOUR_REGION.amazonaws.com/realestate-backend:v1
```

### 13.6 Push the image

```bash
docker push \
YOUR_ACCOUNT_ID.dkr.ecr.YOUR_REGION.amazonaws.com/realestate-backend:v1
```

Verify the image in the ECR console.

---

## 14. Amazon EKS Deployment

The project currently does not include Kubernetes manifests. The following is a deployment procedure that requires creating the Kubernetes resources.

### 14.1 Create an EKS cluster

1. Open Amazon EKS.
2. Create a cluster.
3. Configure the cluster IAM role.
4. Select the required VPC and subnets.
5. Create or attach a managed node group.
6. Wait until the cluster and nodes become ready.

### 14.2 Configure kubectl

```bash
aws eks update-kubeconfig \
--region YOUR_REGION \
--name YOUR_CLUSTER_NAME
```

Verify:

```bash
kubectl get nodes
```

### 14.3 Create a namespace

```bash
kubectl create namespace realestate
```

### 14.4 Configure database credentials

Create a Kubernetes Secret using your approved secure process.

Example command with placeholders:

```bash
kubectl create secret generic realestate-db-secret \
--namespace realestate \
--from-literal=DB_URL='jdbc:mariadb://YOUR_RDS_ENDPOINT:3306/realestate_db' \
--from-literal=DB_USERNAME='YOUR_DB_USERNAME' \
--from-literal=DB_PASSWORD='YOUR_DB_PASSWORD'
```

For production, prefer integrating AWS Secrets Manager with Kubernetes rather than maintaining long-lived credentials directly in manifests or shell history.

### 14.5 Create backend deployment

Create a file named `backend-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: realestate-backend
  namespace: realestate
spec:
  replicas: 2
  selector:
    matchLabels:
      app: realestate-backend
  template:
    metadata:
      labels:
        app: realestate-backend
    spec:
      containers:
        - name: backend
          image: YOUR_ACCOUNT_ID.dkr.ecr.YOUR_REGION.amazonaws.com/realestate-backend:v1
          ports:
            - containerPort: 8080
          env:
            - name: DB_URL
              valueFrom:
                secretKeyRef:
                  name: realestate-db-secret
                  key: DB_URL
            - name: DB_USERNAME
              valueFrom:
                secretKeyRef:
                  name: realestate-db-secret
                  key: DB_USERNAME
            - name: DB_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: realestate-db-secret
                  key: DB_PASSWORD
```

Apply:

```bash
kubectl apply -f backend-deployment.yaml
```

### 14.6 Create backend Service

Create `backend-service.yaml`:

```yaml
apiVersion: v1
kind: Service
metadata:
  name: realestate-backend-service
  namespace: realestate
spec:
  type: ClusterIP
  selector:
    app: realestate-backend
  ports:
    - port: 8080
      targetPort: 8080
      protocol: TCP
```

Apply:

```bash
kubectl apply -f backend-service.yaml
```

### 14.7 Verify deployment

```bash
kubectl get deployments -n realestate

kubectl get pods -n realestate

kubectl get services -n realestate
```

View backend logs:

```bash
kubectl logs deployment/realestate-backend -n realestate
```

The Service above is internal to the cluster. To expose the API externally, configure an appropriate AWS Load Balancer or Ingress with HTTPS and a DNS name.

Before production, add suitable readiness and liveness probes, resource requests and limits, and secure network policies.

---

## 15. Angular Deployment – S3 and CloudFront

### 15.1 Configure production API URL

Before building Angular, update the three API URL locations to the actual HTTPS backend API endpoint.

Do not leave the old IP address or `localhost` in the production build.

### 15.2 Build Angular

```bash
cd angular-frontend

npm install

npm run build
```

Build output:

```text
dist/angular-frontend/
```

### 15.3 Create an S3 bucket

1. Open Amazon S3.
2. Create a bucket with a globally unique name.
3. Keep Block Public Access enabled.
4. Upload the Angular build using CloudFront Origin Access Control (OAC).

### 15.4 Upload frontend files

Configure AWS CLI and run:

```bash
aws s3 sync dist/angular-frontend/ \
s3://YOUR_S3_BUCKET_NAME/ --delete
```

### 15.5 Create CloudFront distribution

1. Open Amazon CloudFront.
2. Create a distribution.
3. Select the S3 bucket as origin.
4. Configure Origin Access Control.
5. Allow CloudFront to read the private bucket.
6. Configure HTTPS.
7. Configure the default root object as `index.html`.
8. Configure SPA routing so Angular routes resolve correctly.
9. Update the S3 bucket policy as instructed by CloudFront.

### 15.6 Verify frontend

Open the CloudFront distribution domain in a browser.

Test:

- Dashboard page.
- Owners page.
- Properties page.
- Add and edit forms.
- API connectivity.
- Browser console for errors.

---

## 16. Application Features and Testing

### Dashboard

Displays:

- Total owners.
- Total properties.
- Available properties.
- Rented properties.
- Total property value.
- Recent properties.

### Owner Management

Users can:

- View owners.
- Add a new owner.
- Edit owner information.
- Delete an owner.

### Property Management

Users can:

- View properties.
- Add properties.
- Edit property details.
- Delete properties.
- Associate properties with owners.
- View properties by owner.

### Property Status

The application uses these status values:

```text
AVAILABLE
RENTED
```

### Guided FAQ Chatbot

The chatbot provides predefined guided options, including:

- Property Details.
- Available Properties.
- Property Price.
- Owner Information.
- Contact Us.

It is a fixed-response FAQ chatbot, not an AI model. Its answers are not dynamically retrieved from the database.

---

## 17. Troubleshooting

### Backend cannot connect to MariaDB

Check:

- MariaDB is running.
- Database name is correct.
- Database username and password are correct.
- Database endpoint is reachable.
- Security group permits the required connection.
- Database tables exist.

### Backend fails to start

Check Java:

```bash
java -version
```

Check backend logs and confirm environment variables are loaded.

### Angular cannot call backend APIs

Check:

- Backend is running.
- API URL is correct.
- Port 8080 is reachable.
- CORS allows the frontend origin.
- Browser developer console for network errors.

### Angular build fails

Run:

```bash
npm install
npm run build
```

Check the error output and Node.js compatibility.

### Docker container exits

Check:

```bash
docker ps -a

docker logs realestate-backend

docker logs realestate-frontend
```

### Kubernetes pod fails

Check:

```bash
kubectl get pods -n realestate

kubectl describe pod YOUR_POD_NAME -n realestate

kubectl logs YOUR_POD_NAME -n realestate
```

### Database connection fails from EKS

Check:

- RDS endpoint.
- RDS port 3306.
- EKS-to-RDS network connectivity.
- RDS security group rules.
- Kubernetes Secret values.
- Database schema.

---

## 18. Security Best Practices

- Never commit `.env` files.
- Never store passwords in source code.
- Use IAM roles with least privilege.
- Keep RDS private.
- Restrict security group inbound rules.
- Use HTTPS for frontend and backend traffic.
- Restrict CORS to the actual frontend domain.
- Use AWS Secrets Manager for production credentials.
- Keep Docker base images updated.
- Avoid exposing database ports publicly.
- Do not include private keys or truststores in public repositories.
- Configure appropriate logging and monitoring.

The backend currently uses broad CORS configuration. Restrict it before production deployment.

If the RDS connection requires a custom truststore, ensure the truststore is securely made available to the backend container. The current backend Dockerfile does not copy a truststore into the image.

---

## 19. Cleanup

### Stop local Docker containers

```bash
docker stop realestate-frontend realestate-backend
```

### Remove containers

```bash
docker rm realestate-frontend realestate-backend
```

### Remove local images

```bash
docker rmi realestate-frontend:v1 realestate-backend:v1
```

### Kubernetes cleanup

```bash
kubectl delete namespace realestate
```

### AWS cleanup

When the deployment is no longer needed, review and remove resources carefully:

- EKS cluster and node groups.
- Load balancers.
- ECR images and repositories.
- S3 bucket contents and bucket.
- CloudFront distribution.
- RDS database.
- Related security groups and networking resources.

Take backups before deleting databases. Check for ongoing AWS charges.

---

## 20. Final Verification Checklist

- [ ] Git repository cloned.
- [ ] Prerequisites installed.
- [ ] MariaDB database created.
- [ ] Owners table created.
- [ ] Properties table created.
- [ ] Backend environment configured.
- [ ] Backend successfully built.
- [ ] Backend running on port 8080.
- [ ] Owner APIs tested.
- [ ] Property APIs tested.
- [ ] Dashboard API tested.
- [ ] Angular dependencies installed.
- [ ] Frontend API URLs configured.
- [ ] Angular running on port 4200.
- [ ] Frontend and backend integration verified.
- [ ] Docker frontend image built.
- [ ] Docker backend image built.
- [ ] Containers tested.
- [ ] AWS deployment completed, if required.

---

## 21. Future Improvements

Possible future enhancements:

- Authentication and authorization.
- Role-based access control.
- Property image uploads.
- Search, sorting, and pagination.
- Advanced reporting.
- Automated tests.
- Jenkins or GitHub Actions CI/CD.
- Kubernetes Ingress and HTTPS.
- Prometheus and Grafana monitoring.
- Centralized logging.
- AWS Secrets Manager integration.

---

## 22. Conclusion

The Real Estate Property Management Platform demonstrates a full-stack application using Angular, Spring Boot, Java, and MariaDB.

It provides practical learning experience in:

- Frontend development.
- REST API development.
- Database integration.
- CRUD operations.
- Docker containerization.
- Kubernetes orchestration.
- AWS cloud deployment.

Use this README as a step-by-step learning and deployment guide. Verify each stage before moving to the next.
