# Real Estate Property Management Platform

A full-stack web application for managing real estate owners and properties. The platform provides a dashboard, owner management, property management, and a button-based guided chatbot.

## 1. Project Overview

The application follows a three-tier architecture:

- **Frontend:** Angular 14
- **Backend:** Spring Boot 2.7.4 (Java 8)
- **Database:** MariaDB hosted on Amazon RDS

### Application Features

- Dashboard with property and owner statistics.
- Owner management (Create, Read, Update, Delete).
- Property management (Create, Read, Update, Delete).
- Property information including type, location, price, bedrooms, bathrooms and status.
- Property status tracking: AVAILABLE and RENTED.
- Dashboard showing recent properties and total property portfolio value.
- Guided FAQ chatbot with predefined clickable options.
- Automatic chatbot scrolling when new messages appear.
- Responsive application layout.

**Chatbot note:** The current chatbot uses predefined responses and button-based navigation. It is not an AI/LLM chatbot and its responses are not dynamically generated from the database.

## 2. Architecture

```text
                    Users
                      |
                      v
              Angular Frontend
                 (Port 4200)
                      |
                      | HTTP REST API
                      v
              Spring Boot Backend
                 (Port 8080)
                      |
                      | JDBC / JPA
                      v
               Amazon RDS
                 MariaDB
```

### Planned AWS Deployment Architecture

```text
                    Users
                      |
                      v
             Amazon S3 / CloudFront
                 Angular Frontend
                      |
                      | HTTPS REST API
                      v
                Amazon EKS
             Spring Boot Backend
                      |
                      | MariaDB connection
                      v
                Amazon RDS
                  MariaDB
```

The AWS architecture above is the deployment target. Complete the deployment steps in section 11 and verify each resource before considering the application production-ready.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Angular 14 |
| Language | TypeScript |
| Frontend styling | HTML, CSS |
| Backend | Spring Boot 2.7.4 |
| Backend language | Java 8 |
| ORM | Spring Data JPA / Hibernate |
| Database driver | MariaDB JDBC |
| Database | MariaDB on Amazon RDS |
| Build tool | Maven |
| Frontend package manager | npm |
| Containerization | Docker |
| Frontend web server | NGINX |
| Cloud deployment target | AWS S3, EKS, RDS |
| Container registry target | Amazon ECR |

## 4. Project Folder Structure

```text
Real-Estate-Property-Management-Platform/
|
|-- README.md
|-- .gitignore
|-- springbackend.sql
|
|-- angular-frontend/
|   |-- dockerfile
|   |-- package.json
|   |-- package-lock.json
|   |-- angular.json
|   |
|   |-- src/
|       |-- app/
|           |-- components/
|           |   |-- dashboard/
|           |   |-- owners/
|           |   |-- properties/
|           |   |-- chatbot/
|           |
|           |-- models/
|           |   |-- owner.ts
|           |   |-- property.ts
|           |
|           |-- services/
|           |   |-- owner.service.ts
|           |   |-- property.service.ts
|           |
|           |-- app.component.ts
|           |-- app.component.html
|           |-- app.component.css
|           |-- app.module.ts
|
|-- spring-backend/
    |-- dockerfile
    |-- pom.xml
    |-- mvnw
    |-- .gitignore
    |
    |-- src/
        |-- main/
            |-- java/com/example/springbackend/
            |   |-- controller/
            |   |-- dto/
            |   |-- model/
            |   |-- repository/
            |   |-- service/
            |   |-- SpringBackendApplication.java
            |
            |-- resources/
                |-- application.properties
```

## 5. Prerequisites

Install the following software before running the application manually.

| Software | Required |
|---|---|
| Java JDK | 8 |
| Maven | 3.x, or use Maven Wrapper |
| Node.js | 16 or compatible version for Angular 14 |
| npm | Compatible with installed Node.js |
| Angular CLI | 14.x |
| MariaDB | RDS instance or local MariaDB |
| Git | Latest stable version |
| Docker | For container builds |
| AWS CLI | For AWS deployment |
| kubectl | For EKS management |

Check installed versions:

```bash
java -version
mvn -version
node -v
npm -v
git --version
docker --version
```

## 6. Database Setup - MariaDB / Amazon RDS

The backend connects to MariaDB using environment variables.

The database configuration is:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=none
spring.jpa.show-sql=true

spring.datasource.hikari.connection-timeout=30000
```

### Step 1: Create an RDS database

1. Open AWS Management Console.
2. Navigate to Amazon RDS.
3. Create a MariaDB database instance.
4. Configure the database username and password.
5. Select the appropriate VPC and subnet group.
6. Configure security groups.
7. Record the RDS endpoint and database port.

### Step 2: Create the application database

Connect to your RDS instance using a database client:

```sql
CREATE DATABASE realestate_db;
```

Select the database:

```sql
USE realestate_db;
SELECT DATABASE();
```
Create owners table   

```sql
CREATE TABLE owners (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100),
    email VARCHAR(150) UNIQUE,
    phone VARCHAR(20)
);
```
Create properties Table  
```sql
CREATE TABLE properties (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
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
    FOREIGN KEY (owner_id)
    REFERENCES owners(id)
);
```
Tables verify  

```bash
SHOW TABLES;

DESC owners;

DESC properties;
```

### Step 3: Configure RDS security

The RDS security group must allow MariaDB traffic from the backend's security group.

For the standard MariaDB port:

```text
Protocol: TCP
Port: 3306
Source: Backend security group
```

Avoid opening the database to the entire internet.

## 7. Run Backend Manually

Navigate to the backend:

```bash
cd spring-backend
```
Java installation  
```bash
sudo apt update
sudo apt install openjdk-8-jdk -y
```
```bash
java -version
javac -version
```
```bash
mvn -version
```
```bash
sudo apt install maven -y  
```
```bash 
cd ~/Real-Estate-Property-Management-Platform/spring-backend

sudo mkdir -p /etc/ssl/aws-rds

sudo curl -o /etc/ssl/aws-rds/global-bundle.pem \
https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem  
```  
```bash  
ls -l /etc/ssl/aws-rds/global-bundle.pem  
```
Create a local `.env` file:

```bash
DB_URL='jdbc:mariadb://YOUR-RDS-ENDPOINT:3306/realestate_db?sslMode=verify-full&serverSslCert=/etc/ssl/aws-rds/global-bundle.pem'
DB_USERNAME=YOUR_DB_USERNAME
DB_PASSWORD=YOUR_DB_PASSWORD
```   
```bash  
set -a
source .env
set +a
``` 

```bash
mvn clean package -DskipTests
```
verify  

```bash
cd /target/spring-backend-v1.jar
```  
```bash  
curl -i http://localhost:8080/  
```  
```bash  
curl -i http://localhost:8080/actuator/health  
```  
```bash  
curl -i http://localhost:8080/  
```
  




